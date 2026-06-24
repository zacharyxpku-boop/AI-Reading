import http from "node:http";
import crypto from "node:crypto";
import { createDatabase } from "../data/inMemoryDatabase.mjs";
import { createRepositories } from "../data/repositories.mjs";
import { createMvpService } from "../services/mvpService.mjs";
import { createCorsHeaders, createRateLimiter, getClientIp } from "./security.mjs";

function createSecurityHeaders() {
  return {
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
  };
}

function json(statusCode, body, corsHeaders = createCorsHeaders()) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...createSecurityHeaders(),
      ...corsHeaders,
    },
    body: JSON.stringify(body),
  };
}

function empty(statusCode, corsHeaders = createCorsHeaders()) {
  return {
    statusCode,
    headers: {
      ...createSecurityHeaders(),
      ...corsHeaders,
    },
    body: "",
  };
}

function escapeCsv(value) {
  const text = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

function toCsv(columns, rows) {
  const header = columns.map((column) => escapeCsv(column.label)).join(",");
  const body = rows.map((row) => columns.map((column) => escapeCsv(row[column.key])).join(","));
  return [header, ...body].join("\r\n");
}

function csv(statusCode, filename, body, corsHeaders = createCorsHeaders()) {
  return {
    statusCode,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="${filename}"`,
      ...createSecurityHeaders(),
      ...corsHeaders,
    },
    body: `\uFEFF${body}`,
  };
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    const error = new Error("Invalid JSON body");
    error.statusCode = 400;
    throw error;
  }
}

function match(method, pathname, pattern) {
  const requestParts = pathname.split("/").filter(Boolean);
  const patternParts = pattern.split("/").filter(Boolean);
  if (requestParts.length !== patternParts.length) return null;

  const params = {};
  for (let index = 0; index < patternParts.length; index += 1) {
    const expected = patternParts[index];
    const actual = requestParts[index];
    if (expected.startsWith(":")) {
      params[expected.slice(1)] = actual;
    } else if (expected !== actual) {
      return null;
    }
  }
  return { method, params };
}

async function getUserFromRequest(req, repositories, tokenService) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return null;

  try {
    const rawToken = auth.slice("Bearer ".length);
    const payload = tokenService
      ? tokenService.verify(rawToken)
      : JSON.parse(Buffer.from(rawToken, "base64url").toString("utf8"));
    return repositories.users.findById(payload.userId);
  } catch {
    return null;
  }
}

export function createApp({
  database = createDatabase(),
  repositories: injectedRepositories,
  repositoryMode = "memory",
  nodeEnv = "development",
  tokenService,
  code2SessionClient,
  corsOrigin = "*",
  devLoginEnabled = true,
  rateLimitWindowMs = 60_000,
  rateLimitMax = 120,
  authRateLimitMax = 20,
  rateLimiter: injectedRateLimiter,
  accessLogger = (entry) => console.log(JSON.stringify(entry)),
  errorLogger = (entry) => console.error(JSON.stringify(entry)),
} = {}) {
  const repositories = injectedRepositories ?? createRepositories(database);
  const service = createMvpService(repositories);
  const rateLimiter = injectedRateLimiter ?? createRateLimiter({ windowMs: rateLimitWindowMs, max: rateLimitMax });
  const readinessChecks = () => {
    const checks = {
      productionRuntime: nodeEnv === "production",
      postgresRepository: repositoryMode === "postgres",
      explicitHttpsCors: typeof corsOrigin === "string" && corsOrigin.startsWith("https://") && corsOrigin !== "*",
      devLoginDisabled: devLoginEnabled === false,
      wechatLoginConfigured: Boolean(code2SessionClient),
      tokenSigningConfigured: Boolean(tokenService),
      rateLimitsConfigured: Number(rateLimitMax) > 0 && Number(authRateLimitMax) > 0 && Number(authRateLimitMax) <= Number(rateLimitMax),
    };
    return {
      ok: Object.values(checks).every(Boolean),
      checks,
    };
  };

  const routes = [
    ["GET", "/health", ({ corsHeaders }) => json(200, { ok: true, service: "zhongcheng-wenshang-api", repositoryMode }, corsHeaders)],
    ["GET", "/ready", ({ corsHeaders }) => {
      const readiness = readinessChecks();
      return json(
        readiness.ok ? 200 : 503,
        {
          ok: readiness.ok,
          service: "zhongcheng-wenshang-api",
          repositoryMode,
          nodeEnv,
          readiness: readiness.checks,
        },
        corsHeaders,
      );
    }],
    ["POST", "/auth/dev-login", async ({ body, corsHeaders }) => {
      if (!devLoginEnabled) {
        return json(404, { ok: false, error: "Route not found" }, corsHeaders);
      }
      return json(200, { ok: true, data: await service.devLogin(body.role) }, corsHeaders);
    }],
    ["POST", "/auth/wechat-login", async ({ body, corsHeaders }) =>
      json(200, { ok: true, data: await service.wechatLogin({ code: body.code, code2SessionClient, tokenService }) }, corsHeaders)],
    ["GET", "/mvp/home-summary", async ({ user, corsHeaders }) => json(200, { ok: true, data: await service.homeSummary(user) }, corsHeaders)],
    ["GET", "/learning-items", async ({ corsHeaders }) => json(200, { ok: true, data: await service.listLearningItems() }, corsHeaders)],
    ["POST", "/learning-items", async ({ user, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.createLearningItem(user, body) }, corsHeaders)],
    ["POST", "/learning-items/:itemId/complete", async ({ user, params, corsHeaders }) =>
      json(200, { ok: true, data: await service.completeLearning(user, params.itemId) }, corsHeaders)],
    ["POST", "/shares", async ({ user, body, corsHeaders }) => json(201, { ok: true, data: await service.createShare(user, body) }, corsHeaders)],
    ["GET", "/shares/:sourceCode", async ({ params, corsHeaders }) =>
      json(200, { ok: true, data: await service.resolveShareSource(params.sourceCode) }, corsHeaders)],
    ["GET", "/activities", async ({ corsHeaders }) => json(200, { ok: true, data: await service.listActivities() }, corsHeaders)],
    ["POST", "/activities", async ({ user, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.createActivity(user, body) }, corsHeaders)],
    ["POST", "/activities/:activityId/registrations", async ({ user, params, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.registerActivity(user, params.activityId, body) }, corsHeaders)],
    ["GET", "/registrations", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.listRegistrations(user) }, corsHeaders)],
    ["POST", "/registrations/:registrationId/check-in", async ({ user, params, corsHeaders }) =>
      json(200, { ok: true, data: await service.checkInActivity(user, params.registrationId) }, corsHeaders)],
    ["GET", "/organizer/registrations", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.listOrganizerRegistrations(user) }, corsHeaders)],
    ["POST", "/organizer/registrations/:registrationId/check-in", async ({ user, params, corsHeaders }) =>
      json(200, { ok: true, data: await service.assistCheckInActivity(user, params.registrationId) }, corsHeaders)],
    ["GET", "/courses", async ({ corsHeaders }) => json(200, { ok: true, data: await service.listCourses() }, corsHeaders)],
    ["POST", "/courses/:courseId/leads", async ({ user, params, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.submitCourseLead(user, params.courseId, body) }, corsHeaders)],
    ["GET", "/course-leads", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.listCourseLeads(user) }, corsHeaders)],
    ["PATCH", "/course-leads/:leadId/status", async ({ user, params, body, corsHeaders }) =>
      json(200, { ok: true, data: await service.updateCourseLeadStatus(user, params.leadId, body) }, corsHeaders)],
    ["POST", "/course-leads/:leadId/conversion", async ({ user, params, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.recordConversion(user, params.leadId, body) }, corsHeaders)],
    ["GET", "/organizer-applications", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.listOrganizerApplications(user) }, corsHeaders)],
    ["POST", "/organizer-applications", async ({ user, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.submitOrganizerApplication(user, body) }, corsHeaders)],
    ["POST", "/organizer-applications/:applicationId/review", async ({ user, params, body, corsHeaders }) =>
      json(200, { ok: true, data: await service.reviewOrganizerApplication(user, params.applicationId, body) }, corsHeaders)],
    ["GET", "/pii-access-requests", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.listPiiAccessRequests(user) }, corsHeaders)],
    ["POST", "/pii-access-requests", async ({ user, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.createPiiAccessRequest(user, body) }, corsHeaders)],
    ["POST", "/pii-access-requests/:requestId/review", async ({ user, params, body, corsHeaders }) =>
      json(200, { ok: true, data: await service.reviewPiiAccessRequest(user, params.requestId, body) }, corsHeaders)],
    ["POST", "/pii-access-grants/:grantId/revoke", async ({ user, params, body, corsHeaders }) =>
      json(200, { ok: true, data: await service.revokePiiAccessGrant(user, params.grantId, body) }, corsHeaders)],
    ["GET", "/data-rights-requests", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.listDataRightsRequests(user) }, corsHeaders)],
    ["POST", "/data-rights-requests", async ({ user, body, corsHeaders }) =>
      json(201, { ok: true, data: await service.createDataRightsRequest(user, body) }, corsHeaders)],
    ["POST", "/data-rights-requests/:requestId/review", async ({ user, params, body, corsHeaders }) =>
      json(200, { ok: true, data: await service.reviewDataRightsRequest(user, params.requestId, body) }, corsHeaders)],
    ["GET", "/member/contribution", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.memberContribution(user) }, corsHeaders)],
    ["GET", "/analytics/pmf", async ({ user, corsHeaders }) => json(200, { ok: true, data: await service.pmfMetrics(user) }, corsHeaders)],
    ["GET", "/analytics/attribution", async ({ user, corsHeaders }) =>
      json(200, { ok: true, data: await service.attributionSummary(user) }, corsHeaders)],
    ["GET", "/audit-logs", async ({ user, corsHeaders }) => json(200, { ok: true, data: await service.listAuditLogs(user) }, corsHeaders)],
    ["GET", "/exports/registrations.csv", async ({ user, query, corsHeaders }) =>
      csv(
        200,
        "zhongcheng-registrations.csv",
        toCsv(
          [
            { key: "createdAt", label: "createdAt" },
            { key: "activityTitle", label: "activityTitle" },
            { key: "name", label: "name" },
            { key: "phone", label: "phone" },
            { key: "businessName", label: "businessName" },
            { key: "city", label: "city" },
            { key: "status", label: "status" },
            { key: "sourceMemberId", label: "sourceMemberId" },
          ],
          await service.exportRegistrations(user, query),
        ),
        corsHeaders,
      )],
    ["GET", "/exports/course-leads.csv", async ({ user, query, corsHeaders }) =>
      csv(
        200,
        "zhongcheng-course-leads.csv",
        toCsv(
          [
            { key: "createdAt", label: "createdAt" },
            { key: "courseTitle", label: "courseTitle" },
            { key: "name", label: "name" },
            { key: "phone", label: "phone" },
            { key: "businessName", label: "businessName" },
            { key: "note", label: "note" },
            { key: "status", label: "status" },
            { key: "sourceMemberId", label: "sourceMemberId" },
          ],
          await service.exportCourseLeads(user, query),
        ),
        corsHeaders,
      )],
  ];

  return async function app(req, res) {
    const startedAt = Date.now();
    const requestId = req.headers["x-request-id"]?.toString() || crypto.randomUUID();
    const corsHeaders = createCorsHeaders({ corsOrigin }, req.headers.origin);
    let statusForLog = 500;
    let pathnameForLog = "";

    function send(response) {
      statusForLog = response.statusCode;
      res.writeHead(response.statusCode, {
        ...response.headers,
        "x-request-id": requestId,
      });
      res.end(response.body);
    }

    try {
      if (req.method === "OPTIONS") {
        const response = empty(204, corsHeaders);
        send(response);
        return;
      }

      const url = new URL(req.url, "http://localhost");
      pathnameForLog = url.pathname;
      const limiterKey = `${getClientIp(req)}:${url.pathname.startsWith("/auth/") ? "auth" : "api"}`;
      const limiterResult = rateLimiter.check(limiterKey, url.pathname.startsWith("/auth/") ? authRateLimitMax : rateLimitMax);
      if (!limiterResult.allowed) {
        const response = json(429, { ok: false, error: "Too many requests" }, corsHeaders);
        response.headers = {
          ...response.headers,
          "retry-after": String(Math.max(Math.ceil((limiterResult.resetAt - Date.now()) / 1000), 1)),
        };
        send(response);
        return;
      }

      const route = routes
        .filter(([method]) => method === req.method)
        .map(([method, pattern, handler]) => ({ matched: match(method, url.pathname, pattern), handler }))
        .find((entry) => entry.matched);

      if (!route) {
        const response = json(404, { ok: false, error: "Route not found" }, corsHeaders);
        send(response);
        return;
      }

      const body = ["POST", "PUT", "PATCH"].includes(req.method) ? await readJson(req) : {};
      const user = await getUserFromRequest(req, repositories, tokenService);
      const query = Object.fromEntries(url.searchParams.entries());
      const response = await route.handler({ req, user, body, params: route.matched.params, query, corsHeaders });
      send(response);
    } catch (error) {
      const statusCode = error.statusCode ?? 500;
      if (statusCode >= 500) {
        errorLogger({
          level: "error",
          event: "api.error",
          requestId,
          method: req.method,
          path: pathnameForLog || new URL(req.url, "http://localhost").pathname,
          statusCode,
          errorType: error.name ?? "Error",
        });
      }
      const errorMessage = statusCode === 500 ? "Internal server error" : (error.message ?? "Internal server error");
      const response = json(statusCode, { ok: false, error: errorMessage, requestId }, corsHeaders);
      send(response);
    } finally {
      accessLogger({
        level: "info",
        event: "api.access",
        requestId,
        method: req.method,
        path: pathnameForLog || new URL(req.url, "http://localhost").pathname,
        statusCode: statusForLog,
        durationMs: Date.now() - startedAt,
        repositoryMode,
      });
    }
  };
}

export function createServer(options) {
  return http.createServer(createApp(options));
}
