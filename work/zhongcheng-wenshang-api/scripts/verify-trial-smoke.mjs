import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const enforce = process.argv.includes("--enforce");
const timeoutMs = Number(process.env.TRIAL_SMOKE_TIMEOUT_MS ?? 8000);
const baseUrlRaw = process.env.TRIAL_API_BASE_URL ?? "";
const expectedCorsOrigin = process.env.TRIAL_EXPECTED_CORS_ORIGIN ?? "";
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-api-smoke-gate.md");

function check(id, label, status, evidence, requiredForTrial = true) {
  return { id, label, status, evidence, requiredForTrial };
}

function redact(text) {
  return String(text)
    .replaceAll(process.env.TRIAL_API_BASE_URL ?? "__missing__", "[TRIAL_API_BASE_URL]")
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer [REDACTED]")
    .replace(/token["']?\s*[:=]\s*["']?[A-Za-z0-9._-]+/gi, "token:[REDACTED]")
    .replace(/secret["']?\s*[:=]\s*["']?[A-Za-z0-9._-]+/gi, "secret:[REDACTED]");
}

function hasPiiOrSecretLeak(text) {
  return (
    /1[3-9]\d{9}/.test(text) ||
    /openid\s*[:=]\s*[A-Za-z0-9_-]{8,}/i.test(text) ||
    /unionid\s*[:=]\s*[A-Za-z0-9_-]{8,}/i.test(text) ||
    /session_key\s*[:=]/i.test(text) ||
    /access_token\s*[:=]/i.test(text) ||
    /jwt\s*[:=]/i.test(text)
  );
}

async function requestJson(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        ...(options.headers ?? {}),
      },
    });
    const text = await response.text();
    let payload = null;
    try {
      payload = text ? JSON.parse(text) : null;
    } catch {
      payload = null;
    }
    return { response, text, payload };
  } finally {
    clearTimeout(timeout);
  }
}

function writeReport({ status, checks }) {
  const lines = [
    "# Zhongcheng Wenshang Trial API Smoke Gate",
    "",
    `Generated at: ${new Date().toISOString()}`,
    "",
    `Conclusion: ${status}`,
    "",
    "This gate checks a deployed trial API URL from outside the process. It does not prove database backups, legal approval, monitoring, or WeChat review approval.",
    "",
    "## Inputs",
    "",
    `- TRIAL_API_BASE_URL: ${baseUrlRaw ? redact(baseUrlRaw) : "(missing)"}`,
    `- TRIAL_EXPECTED_CORS_ORIGIN: ${expectedCorsOrigin || "(missing)"}`,
    "",
    "## Checks",
    "",
    "| ID | Check | Status | Evidence |",
    "|---|---|---|---|",
    ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${redact(entry.evidence).replaceAll("|", "\\|")} |`),
    "",
    "## Required To Clear This Gate",
    "",
    "- Set `TRIAL_API_BASE_URL` to the deployed HTTPS API origin, not localhost.",
    "- Set `TRIAL_EXPECTED_CORS_ORIGIN` to the approved HTTPS miniapp/web origin used by the trial.",
    "- `/health` must return JSON with `ok=true` and `repositoryMode=postgres`.",
    "- `/ready` must return JSON with `ok=true`, production runtime, PostgreSQL repository, disabled dev login, WeChat login configured, and token signing configured.",
    "- CORS must allow only the expected explicit HTTPS origin.",
    "- `/auth/dev-login` must not return a usable development token.",
    "- `/auth/wechat-login` must have an explicit configured boundary and must not expose `session_key`.",
    "- Public health/auth responses must not leak phone numbers, openid, unionid, tokens, or secrets.",
    "",
  ];

  fs.mkdirSync(outputsDir, { recursive: true });
  fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");
}

const checks = [];
let status = "TRIAL_API_SMOKE_NOT_READY";

try {
  const baseUrl = baseUrlRaw ? new URL(baseUrlRaw) : null;
  const isHttps = baseUrl?.protocol === "https:";
  const isLocal =
    baseUrl?.hostname === "localhost" ||
    baseUrl?.hostname === "127.0.0.1" ||
    baseUrl?.hostname === "::1";

  checks.push(
    check(
      "api-base-url",
      "Trial API base URL is HTTPS and non-local",
      baseUrl && isHttps && !isLocal ? "PASS" : "FAIL",
      baseUrlRaw
        ? `TRIAL_API_BASE_URL protocol=${baseUrl?.protocol ?? "(invalid)"}, host=${baseUrl?.hostname ?? "(invalid)"}`
        : "TRIAL_API_BASE_URL is missing.",
    ),
  );

  checks.push(
    check(
      "expected-cors-origin",
      "Expected CORS origin is explicit HTTPS",
      expectedCorsOrigin.startsWith("https://") ? "PASS" : "FAIL",
      expectedCorsOrigin ? `TRIAL_EXPECTED_CORS_ORIGIN=${expectedCorsOrigin}` : "TRIAL_EXPECTED_CORS_ORIGIN is missing.",
    ),
  );

  if (baseUrl && isHttps && !isLocal) {
    const healthUrl = new URL("/health", baseUrl);
    const readyUrl = new URL("/ready", baseUrl);
    const health = await requestJson(healthUrl, expectedCorsOrigin ? { headers: { origin: expectedCorsOrigin } } : {});
    const ready = await requestJson(readyUrl, expectedCorsOrigin ? { headers: { origin: expectedCorsOrigin } } : {});
    const healthText = health.text ?? "";
    const healthRepositoryMode = health.payload?.repositoryMode;
    const readyText = ready.text ?? "";
    const readyChecks = ready.payload?.readiness ?? {};
    const corsHeader = health.response.headers.get("access-control-allow-origin") ?? "";
    const readyCorsHeader = ready.response.headers.get("access-control-allow-origin") ?? "";

    checks.push(
      check(
        "health-reachable",
        "/health is reachable",
        health.response.status === 200 && health.payload?.ok === true ? "PASS" : "FAIL",
        `/health status=${health.response.status}, ok=${health.payload?.ok ?? "(missing)"}`,
      ),
      check(
        "repository-mode",
        "/health reports PostgreSQL repository mode",
        healthRepositoryMode === "postgres" ? "PASS" : "FAIL",
        `repositoryMode=${healthRepositoryMode ?? "(missing)"}`,
      ),
      check(
        "ready-reachable",
        "/ready proves controlled-trial readiness shape",
        ready.response.status === 200 && ready.payload?.ok === true ? "PASS" : "FAIL",
        `/ready status=${ready.response.status}, ok=${ready.payload?.ok ?? "(missing)"}`,
      ),
      check(
        "ready-production-runtime",
        "/ready reports production runtime",
        readyChecks.productionRuntime === true ? "PASS" : "FAIL",
        `productionRuntime=${readyChecks.productionRuntime ?? "(missing)"}`,
      ),
      check(
        "ready-postgres-repository",
        "/ready reports PostgreSQL repository",
        readyChecks.postgresRepository === true ? "PASS" : "FAIL",
        `postgresRepository=${readyChecks.postgresRepository ?? "(missing)"}`,
      ),
      check(
        "ready-wechat-and-token",
        "/ready reports WeChat login and token signing configured",
        readyChecks.wechatLoginConfigured === true && readyChecks.tokenSigningConfigured === true ? "PASS" : "FAIL",
        `wechatLoginConfigured=${readyChecks.wechatLoginConfigured ?? "(missing)"}, tokenSigningConfigured=${readyChecks.tokenSigningConfigured ?? "(missing)"}`,
      ),
      check(
        "ready-dev-login-disabled",
        "/ready reports development login disabled",
        readyChecks.devLoginDisabled === true ? "PASS" : "FAIL",
        `devLoginDisabled=${readyChecks.devLoginDisabled ?? "(missing)"}`,
      ),
      check(
        "cors-origin",
        "CORS allows the expected origin only",
        expectedCorsOrigin && corsHeader === expectedCorsOrigin && readyCorsHeader === expectedCorsOrigin ? "PASS" : "FAIL",
        `/health access-control-allow-origin=${corsHeader || "(missing)"}, /ready access-control-allow-origin=${readyCorsHeader || "(missing)"}`,
      ),
    );

    const devLogin = await requestJson(new URL("/auth/dev-login", baseUrl), {
      method: "POST",
      body: JSON.stringify({ role: "member" }),
      headers: expectedCorsOrigin ? { origin: expectedCorsOrigin } : {},
    });
    const devLoginLooksUsable = devLogin.response.status === 200 && Boolean(devLogin.payload?.data?.token);
    checks.push(
      check(
        "dev-login-disabled",
        "Development login is not exposed on trial backend",
        devLoginLooksUsable ? "FAIL" : "PASS",
        `/auth/dev-login status=${devLogin.response.status}, usableToken=${devLoginLooksUsable}`,
      ),
    );

    const wechatLogin = await requestJson(new URL("/auth/wechat-login", baseUrl), {
      method: "POST",
      body: JSON.stringify({ code: "trial-smoke-invalid-code" }),
      headers: expectedCorsOrigin ? { origin: expectedCorsOrigin } : {},
    });
    const wechatText = wechatLogin.text ?? "";
    const wechatBoundaryOk = [400, 401, 422, 502].includes(wechatLogin.response.status);
    const wechatNotConfigured = wechatLogin.response.status === 501;
    checks.push(
      check(
        "wechat-login-boundary",
        "WeChat login boundary is configured and explicit",
        wechatBoundaryOk ? "PASS" : "FAIL",
        `/auth/wechat-login status=${wechatLogin.response.status}${wechatNotConfigured ? " (not configured)" : ""}`,
      ),
      check(
        "no-session-key-leak",
        "WeChat login response does not expose session_key",
        /session_key/i.test(wechatText) ? "FAIL" : "PASS",
        /session_key/i.test(wechatText) ? "session_key appears in response text." : "No session_key marker found.",
      ),
    );

    const combinedPublicText = [healthText, readyText, devLogin.text, wechatText].join("\n");
    checks.push(
      check(
        "no-public-pii-secret-leak",
        "Public smoke responses do not leak obvious PII or secrets",
        hasPiiOrSecretLeak(combinedPublicText) ? "FAIL" : "PASS",
        hasPiiOrSecretLeak(combinedPublicText)
          ? "Phone/openid/unionid/token/secret-like pattern found in public responses."
          : "No obvious PII or secret pattern found in public responses.",
      ),
    );
  }
} catch (error) {
  checks.push(check("smoke-execution", "Smoke script completed without network/runtime error", "FAIL", error.message));
}

const hardFailures = checks.filter((entry) => entry.requiredForTrial && entry.status === "FAIL");
status = hardFailures.length === 0 ? "TRIAL_API_SMOKE_READY" : "TRIAL_API_SMOKE_NOT_READY";
writeReport({ status, checks });

console.log(`Trial API smoke status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && hardFailures.length > 0) {
  console.error(`Hard failures: ${hardFailures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
