import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const apiRoot = process.cwd();
const workspaceRoot = path.resolve(apiRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const collectionPath = path.join(outputsDir, "zhongcheng-wenshang-api-contract-collection.json");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-api-contract-collection-gate.md");
const enforce = process.argv.includes("--enforce");

function fail(message) {
  throw new Error(message);
}

function readText(relativePath) {
  return fs.readFileSync(path.join(apiRoot, relativePath), "utf8");
}

function routeKey(endpoint) {
  return `${endpoint.method} ${endpoint.path}`;
}

if (!fs.existsSync(collectionPath)) {
  fail("Missing outputs/zhongcheng-wenshang-api-contract-collection.json");
}

const collection = JSON.parse(fs.readFileSync(collectionPath, "utf8"));
const app = readText("src/http/app.mjs");
const permissions = readText("src/domain/permissions.mjs");
const service = readText("src/services/mvpService.mjs");
const packageJson = JSON.parse(readText("package.json"));

const expectedRoutes = [
  "GET /health",
  "GET /ready",
  "POST /auth/dev-login",
  "POST /auth/wechat-login",
  "GET /mvp/home-summary",
  "GET /learning-items",
  "POST /learning-items",
  "POST /learning-items/:itemId/complete",
  "POST /shares",
  "GET /shares/:sourceCode",
  "GET /activities",
  "POST /activities",
  "POST /activities/:activityId/registrations",
  "GET /registrations",
  "POST /registrations/:registrationId/check-in",
  "GET /organizer/registrations",
  "POST /organizer/registrations/:registrationId/check-in",
  "GET /courses",
  "POST /courses/:courseId/leads",
  "GET /course-leads",
  "PATCH /course-leads/:leadId/status",
  "POST /course-leads/:leadId/conversion",
  "GET /organizer-applications",
  "POST /organizer-applications",
  "POST /organizer-applications/:applicationId/review",
  "GET /pii-access-requests",
  "POST /pii-access-requests",
  "POST /pii-access-requests/:requestId/review",
  "POST /pii-access-grants/:grantId/revoke",
  "GET /data-rights-requests",
  "POST /data-rights-requests",
  "POST /data-rights-requests/:requestId/review",
  "GET /member/contribution",
  "GET /analytics/pmf",
  "GET /analytics/attribution",
  "GET /audit-logs",
  "GET /exports/registrations.csv",
  "GET /exports/course-leads.csv",
];

const endpoints = collection.endpoints ?? [];
const routeSet = new Set(endpoints.map(routeKey));

for (const expectedRoute of expectedRoutes) {
  if (!routeSet.has(expectedRoute)) {
    fail(`API contract collection missing route: ${expectedRoute}`);
  }
}

for (const endpoint of endpoints) {
  const marker = `"${endpoint.method}", "${endpoint.path}"`;
  if (!app.includes(marker)) {
    fail(`API contract route is not implemented in src/http/app.mjs: ${routeKey(endpoint)}`);
  }

  if (endpoint.auth && (!Array.isArray(endpoint.roles) || endpoint.roles.length === 0)) {
    fail(`Authenticated endpoint must declare roles: ${routeKey(endpoint)}`);
  }

  if (endpoint.path.includes("/exports/")) {
    const text = JSON.stringify(endpoint);
    for (const markerText of ["includePii", "Masked by default", "active PII grant", "no-store"]) {
      if (!text.includes(markerText)) {
        fail(`Export endpoint missing privacy marker ${markerText}: ${routeKey(endpoint)}`);
      }
    }
  }

  if (
    [
      "POST /activities/:activityId/registrations",
      "POST /courses/:courseId/leads",
      "POST /organizer-applications",
    ].includes(routeKey(endpoint))
  ) {
    if (!endpoint.privacyConsent) {
      fail(`Personal-data collection endpoint must require privacyConsent: ${routeKey(endpoint)}`);
    }
  }
}

for (const marker of [
  "notProductionReady",
  "does not prove deployed HTTPS service",
  "trialReadinessEndpoint",
  "exportsMaskedByDefault",
  "fullPhoneExportRequiresIncludePiiAndActiveGrant",
  "separate reviewer",
  "revocation",
]) {
  if (!JSON.stringify(collection).includes(marker)) {
    fail(`API contract collection missing boundary marker: ${marker}`);
  }
}

for (const marker of ["member", "operator", "organizer", "compliance", "pii:request", "pii:review", "dataRights:request", "dataRights:review"]) {
  if (!permissions.includes(marker) && !JSON.stringify(collection).includes(marker)) {
    fail(`Permission or role marker missing from contract/permissions: ${marker}`);
  }
}

for (const marker of [
  "assertPrivacyConsent",
  "requireActivePiiGrantIfNeeded",
  "applyExportPrivacy",
  "Missing active PII access grant",
  "PII access request cannot be self-reviewed",
  "revokePiiAccessGrant",
  "createDataRightsRequest",
  "listDataRightsRequests",
  "reviewDataRightsRequest",
  "Data rights request cannot be self-reviewed",
  "manual handling only",
]) {
  if (!service.includes(marker)) {
    fail(`MVP service missing privacy marker required by contract: ${marker}`);
  }
}

if (!packageJson.scripts?.["verify:api-contract"]) {
  fail("package.json missing verify:api-contract script.");
}

if (!app.includes("readinessChecks") || !app.includes('"GET", "/ready"')) {
  fail("API app missing /ready readiness endpoint implementation.");
}

const generatedAt = new Date().toISOString();
const lines = [
  "# Zhongcheng Wenshang API Contract Collection Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  "Conclusion: API_CONTRACT_COLLECTION_READY",
  "",
  "This gate proves that the implemented API routes have a machine-readable handoff contract with auth, role, privacy, PII export, and compliance boundaries. It does not prove real deployment, WeChat platform setup, legal/privacy sign-off, PostgreSQL evidence, or pilot readiness.",
  "",
  "## Summary",
  "",
  `- Contract file: outputs/zhongcheng-wenshang-api-contract-collection.json`,
  `- Endpoint count: ${endpoints.length}`,
  `- Expected implemented routes checked: ${expectedRoutes.length}`,
  "- Exports are documented as masked by default with `includePii` plus active grant for full phone access.",
  "- Personal-data collection endpoints are documented with `privacyConsent`.",
  "",
  "## Boundary",
  "",
  "- `API_CONTRACT_COLLECTION_READY` is a technical handoff control only.",
  "- Do not claim the API is production-ready or pilot-ready from this gate.",
  "- Any new route must be added to the contract and this verifier before handoff.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log("API contract collection status: API_CONTRACT_COLLECTION_READY");
console.log(`Report: ${reportPath}`);

if (enforce && false) {
  process.exitCode = 1;
}
