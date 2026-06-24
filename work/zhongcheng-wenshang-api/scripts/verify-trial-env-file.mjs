import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-env-file-gate.md");
const enforce = process.argv.includes("--enforce");
const envFileArgIndex = process.argv.indexOf("--env-file");
const envFilePath =
  envFileArgIndex >= 0 && process.argv[envFileArgIndex + 1]
    ? path.resolve(root, process.argv[envFileArgIndex + 1])
    : path.join(root, ".env.trial.example");
const isTemplateMode = path.basename(envFilePath) === ".env.trial.example";

const requiredKeys = [
  "NODE_ENV",
  "HOST",
  "PORT",
  "DATA_STORE",
  "DATABASE_URL",
  "POSTGRES_SSL",
  "POSTGRES_MAX_CONNECTIONS",
  "CORS_ORIGIN",
  "DEV_LOGIN_ENABLED",
  "RATE_LIMIT_WINDOW_MS",
  "RATE_LIMIT_MAX",
  "AUTH_RATE_LIMIT_MAX",
  "WECHAT_APP_ID",
  "WECHAT_APP_SECRET",
  "JWT_SECRET",
  "TRIAL_API_BASE_URL",
  "TRIAL_EXPECTED_CORS_ORIGIN",
];

function parseEnv(text) {
  const values = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    values[key] = rawValue.replace(/^["']|["']$/g, "");
  }
  return values;
}

function hasPlaceholder(value) {
  return /<[^>]+>/.test(value || "");
}

function isLocalUrl(value) {
  return /localhost|127\.0\.0\.1|0\.0\.0\.0|zhongcheng_dev_password/i.test(value || "");
}

function masked(value) {
  if (!value) return "(empty)";
  if (hasPlaceholder(value)) return "(placeholder)";
  if (value.length <= 8) return "***";
  return `${value.slice(0, 4)}***${value.slice(-4)}`;
}

function check(id, label, pass, evidence, requiredForRealEnv = true) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence, requiredForRealEnv };
}

const envFileExists = fs.existsSync(envFilePath);
const envText = envFileExists ? fs.readFileSync(envFilePath, "utf8") : "";
const envValues = parseEnv(envText);
const missingKeys = requiredKeys.filter((key) => !Object.prototype.hasOwnProperty.call(envValues, key));
const placeholderKeys = Object.entries(envValues)
  .filter(([, value]) => hasPlaceholder(value))
  .map(([key]) => key);

const nodeEnv = envValues.NODE_ENV || "";
const host = envValues.HOST || "";
const dataStore = envValues.DATA_STORE || "";
const databaseUrl = envValues.DATABASE_URL || "";
const postgresSsl = envValues.POSTGRES_SSL || "";
const corsOrigin = envValues.CORS_ORIGIN || "";
const devLoginEnabled = envValues.DEV_LOGIN_ENABLED || "";
const rateLimitMax = Number(envValues.RATE_LIMIT_MAX || 0);
const authRateLimitMax = Number(envValues.AUTH_RATE_LIMIT_MAX || 0);
const trialBaseUrl = envValues.TRIAL_API_BASE_URL || "";
const expectedCorsOrigin = envValues.TRIAL_EXPECTED_CORS_ORIGIN || "";
const wechatAppId = envValues.WECHAT_APP_ID || "";
const wechatSecret = envValues.WECHAT_APP_SECRET || "";
const jwtSecret = envValues.JWT_SECRET || "";

const checks = [
  check(
    "env-file-exists",
    "Candidate env file exists",
    envFileExists,
    envFileExists ? path.relative(root, envFilePath).replaceAll("\\", "/") : `Missing ${envFilePath}`,
    false,
  ),
  check(
    "required-keys",
    "All controlled-trial keys are present",
    envFileExists && missingKeys.length === 0,
    missingKeys.length === 0 ? `${requiredKeys.length} required keys present.` : `Missing: ${missingKeys.join(", ")}`,
    false,
  ),
  check("node-env-production", "NODE_ENV is production", nodeEnv === "production", `NODE_ENV=${nodeEnv || "(empty)"}`),
  check(
    "host-bind",
    "HOST is deployable",
    host === "0.0.0.0" || (!["", "localhost", "127.0.0.1"].includes(host) && !hasPlaceholder(host)),
    `HOST=${host || "(empty)"}`,
  ),
  check("postgres-store", "DATA_STORE uses PostgreSQL", dataStore === "postgres", `DATA_STORE=${dataStore || "(empty)"}`),
  check(
    "database-url-shape",
    "DATABASE_URL is PostgreSQL, non-local, and SSL-shaped",
    databaseUrl.startsWith("postgres://") &&
      !isLocalUrl(databaseUrl) &&
      (databaseUrl.includes("sslmode=require") || postgresSsl === "true"),
    hasPlaceholder(databaseUrl)
      ? "DATABASE_URL=(placeholder)"
      : `DATABASE_URL=${databaseUrl ? "postgres URL present" : "(empty)"}, POSTGRES_SSL=${postgresSsl || "(empty)"}`,
  ),
  check(
    "cors-origin-https",
    "CORS_ORIGIN is explicit HTTPS",
    corsOrigin.startsWith("https://") && corsOrigin !== "*" && !isLocalUrl(corsOrigin),
    `CORS_ORIGIN=${hasPlaceholder(corsOrigin) ? "(placeholder)" : corsOrigin || "(empty)"}`,
  ),
  check(
    "dev-login-disabled",
    "Development login stays disabled",
    devLoginEnabled === "false",
    `DEV_LOGIN_ENABLED=${devLoginEnabled || "(empty)"}`,
  ),
  check(
    "rate-limits",
    "Rate limits are positive and auth is stricter",
    rateLimitMax > 0 && authRateLimitMax > 0 && authRateLimitMax <= rateLimitMax,
    `RATE_LIMIT_MAX=${envValues.RATE_LIMIT_MAX || "(empty)"}, AUTH_RATE_LIMIT_MAX=${envValues.AUTH_RATE_LIMIT_MAX || "(empty)"}`,
  ),
  check(
    "wechat-credentials-shape",
    "WeChat credentials are present and not echoed",
    wechatAppId.startsWith("wx") && Boolean(wechatSecret),
    `WECHAT_APP_ID=${masked(wechatAppId)}, WECHAT_APP_SECRET=${masked(wechatSecret)}`,
  ),
  check(
    "jwt-secret-shape",
    "JWT_SECRET is present and not echoed",
    Boolean(jwtSecret) && (isTemplateMode ? hasPlaceholder(jwtSecret) : jwtSecret.length >= 32),
    `JWT_SECRET=${masked(jwtSecret)}`,
  ),
  check(
    "remote-smoke-targets",
    "Remote smoke URLs are explicit HTTPS",
    trialBaseUrl.startsWith("https://") &&
      expectedCorsOrigin.startsWith("https://") &&
      !isLocalUrl(trialBaseUrl) &&
      !isLocalUrl(expectedCorsOrigin),
    `TRIAL_API_BASE_URL=${hasPlaceholder(trialBaseUrl) ? "(placeholder)" : trialBaseUrl || "(empty)"}, TRIAL_EXPECTED_CORS_ORIGIN=${hasPlaceholder(expectedCorsOrigin) ? "(placeholder)" : expectedCorsOrigin || "(empty)"}`,
  ),
  check(
    "placeholder-boundary",
    isTemplateMode ? "Template keeps placeholders for secrets and external URLs" : "Real candidate env file has no placeholders",
    isTemplateMode ? placeholderKeys.length >= 6 : placeholderKeys.length === 0,
    placeholderKeys.length === 0 ? "No placeholders found." : `Placeholder keys: ${placeholderKeys.join(", ")}`,
  ),
];

const requiredFailures = checks.filter((entry) => entry.requiredForRealEnv && entry.status === "FAIL");
const structuralFailures = checks.filter((entry) => !entry.requiredForRealEnv && entry.status === "FAIL");
const status =
  structuralFailures.length > 0 || requiredFailures.length > 0
    ? "TRIAL_ENV_FILE_NOT_READY"
    : isTemplateMode
      ? "TRIAL_ENV_FILE_TEMPLATE_READY"
      : "TRIAL_ENV_FILE_READY";

const lines = [
  "# Zhongcheng Wenshang Trial Env File Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  `Mode: ${isTemplateMode ? "template" : "candidate"}`,
  "",
  "This gate checks the shape of a controlled-trial API environment file without printing raw secrets. It does not prove that the values were deployed, that the backend is reachable, that WeChat approved the AppID, or that legal/privacy sign-off exists.",
  "",
  "## Command",
  "",
  "- Template check: `npm.cmd run verify:trial-env-file`",
  "- Candidate check: `node scripts/verify-trial-env-file.mjs --env-file <path-to-secure-env-file>`",
  "- Enforced candidate check: `node scripts/verify-trial-env-file.mjs --env-file <path-to-secure-env-file> --enforce`",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `TRIAL_ENV_FILE_TEMPLATE_READY` means only that `.env.trial.example` is a complete non-secret template.",
  "- `TRIAL_ENV_FILE_READY` means a supplied candidate env file has the expected shape, but still is not deployment evidence.",
  "- Real trial readiness still requires `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, miniapp production config, WeChat evidence, data-protection evidence, source-control evidence, and legal/privacy sign-off.",
  "- Do not commit real `.env` files or attach raw secrets to evidence reports.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Trial env file status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && status !== "TRIAL_ENV_FILE_READY") {
  process.exitCode = 1;
}
