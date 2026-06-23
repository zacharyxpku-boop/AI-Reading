import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";

const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const enforce = process.argv.includes("--enforce");

function check(id, label, status, evidence, requiredForTrial = true) {
  return { id, label, status, evidence, requiredForTrial };
}

function masked(value) {
  if (!value) return "(empty)";
  if (value.length <= 8) return "***";
  return `${value.slice(0, 4)}***${value.slice(-4)}`;
}

let config;
let configError = null;
try {
  config = readRuntimeConfig(process.env);
} catch (error) {
  configError = error;
  config = {
    nodeEnv: process.env.NODE_ENV ?? "development",
    dataStore: process.env.DATA_STORE ?? "memory",
    databaseUrl: process.env.DATABASE_URL ?? "",
    corsOrigin: process.env.CORS_ORIGIN ?? "",
    jwtSecret: process.env.JWT_SECRET ?? "",
    wechatAppId: process.env.WECHAT_APP_ID ?? "",
    wechatAppSecret: process.env.WECHAT_APP_SECRET ?? "",
    host: process.env.HOST ?? "",
    devLoginEnabled: process.env.DEV_LOGIN_ENABLED ? process.env.DEV_LOGIN_ENABLED === "true" : process.env.NODE_ENV !== "production",
    rateLimitMax: Number(process.env.RATE_LIMIT_MAX ?? 0),
    authRateLimitMax: Number(process.env.AUTH_RATE_LIMIT_MAX ?? 0),
  };
}

const databaseUrl = config.databaseUrl || "";
const corsOrigin = config.corsOrigin || "";
const hasDatabaseUrl = Boolean(databaseUrl);
const databaseUrlLooksLocal =
  databaseUrl.includes("127.0.0.1") ||
  databaseUrl.includes("localhost") ||
  databaseUrl.includes("zhongcheng_dev_password");
const corsIsExplicitHttps = corsOrigin.startsWith("https://") && corsOrigin !== "*";
const jwtLooksSet = Boolean(config.jwtSecret && config.jwtSecret.length >= 32);
const wechatAppIdLooksSet = Boolean(config.wechatAppId && config.wechatAppId.startsWith("wx") && config.wechatAppId.length >= 10);
const wechatSecretLooksSet = Boolean(config.wechatAppSecret && config.wechatAppSecret.length >= 16);
const hostIsLocalOnly = ["127.0.0.1", "localhost", ""].includes(config.host || "");
const rateLimitsConfigured = Number(config.rateLimitMax) > 0 && Number(config.authRateLimitMax) > 0 && Number(config.authRateLimitMax) <= Number(config.rateLimitMax);
const devLoginDisabled = config.devLoginEnabled === false;

const checks = [
  check(
    "runtime-config-valid",
    "Runtime config can be read",
    configError ? "FAIL" : "PASS",
    configError ? configError.message : "readRuntimeConfig() succeeded.",
  ),
  check(
    "node-env-production",
    "NODE_ENV is production",
    config.nodeEnv === "production" ? "PASS" : "FAIL",
    `NODE_ENV=${config.nodeEnv || "(empty)"}`,
  ),
  check(
    "postgres-store",
    "DATA_STORE uses PostgreSQL",
    config.dataStore === "postgres" ? "PASS" : "FAIL",
    `DATA_STORE=${config.dataStore || "(empty)"}`,
  ),
  check(
    "database-url",
    "DATABASE_URL is present and not local/dev",
    hasDatabaseUrl && !databaseUrlLooksLocal ? "PASS" : "FAIL",
    hasDatabaseUrl
      ? `DATABASE_URL=${databaseUrlLooksLocal ? "local/dev value detected" : "present"}`
      : "DATABASE_URL is missing.",
  ),
  check(
    "cors-origin",
    "CORS_ORIGIN is explicit HTTPS",
    corsIsExplicitHttps ? "PASS" : "FAIL",
    `CORS_ORIGIN=${corsOrigin || "(empty)"}`,
  ),
  check(
    "jwt-secret",
    "JWT_SECRET is configured",
    jwtLooksSet ? "PASS" : "FAIL",
    `JWT_SECRET=${masked(config.jwtSecret)}`,
  ),
  check(
    "wechat-credentials",
    "WeChat credentials are configured",
    wechatAppIdLooksSet && wechatSecretLooksSet ? "PASS" : "FAIL",
    `WECHAT_APP_ID=${masked(config.wechatAppId)}, WECHAT_APP_SECRET=${masked(config.wechatAppSecret)}`,
  ),
  check(
    "dev-login-disabled",
    "Development login is disabled",
    devLoginDisabled ? "PASS" : "FAIL",
    `DEV_LOGIN_ENABLED=${config.devLoginEnabled}`,
  ),
  check(
    "network-bind",
    "HOST is not local-only",
    !hostIsLocalOnly ? "PASS" : "FAIL",
    `HOST=${config.host || "(empty)"}`,
    false,
  ),
  check(
    "rate-limits",
    "Rate limits are configured",
    rateLimitsConfigured ? "PASS" : "FAIL",
    `RATE_LIMIT_MAX=${config.rateLimitMax}, AUTH_RATE_LIMIT_MAX=${config.authRateLimitMax}`,
    false,
  ),
];

const hardFailures = checks.filter((entry) => entry.requiredForTrial && entry.status === "FAIL");
const status = hardFailures.length === 0 ? "TRIAL_BACKEND_READY" : "TRIAL_BACKEND_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang API Trial Backend Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the API process is configured as a real controlled-trial backend. It does not prove legal approval, payment readiness, backup policy, or cloud monitoring.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- FAIL means this backend must stay local/internal and cannot support real owner data.",
  "- PASS would only mean the process environment is shaped for a controlled trial; it still needs migration evidence, smoke tests, backups, monitoring, and compliance sign-off.",
  "",
  "## Required To Clear This Gate",
  "",
  "- Set `NODE_ENV=production`.",
  "- Set `DATA_STORE=postgres` and point `DATABASE_URL` at the approved trial database, not localhost.",
  "- Set explicit HTTPS `CORS_ORIGIN` for the miniapp/backend domain.",
  "- Configure real `WECHAT_APP_ID`, `WECHAT_APP_SECRET`, and a strong `JWT_SECRET`.",
  "- Keep `DEV_LOGIN_ENABLED=false` in every trial or production environment.",
  "- Run migrations, seeds only where appropriate, PostgreSQL integration tests, and smoke tests against the deployed backend.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-backend-gate.md");
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Trial backend status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && hardFailures.length > 0) {
  console.error(`Hard failures: ${hardFailures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
