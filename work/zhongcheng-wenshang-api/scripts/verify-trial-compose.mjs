import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-api-trial-compose-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, status, evidence) {
  return { id, label, status, evidence };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function excludesAll(text, markers) {
  return markers.every((marker) => !text.includes(marker));
}

const compose = read("compose.trial.example.yml");
const packageJson = JSON.parse(read("package.json") || "{}");
const containerDoc = read("docs/container-deployment.md");
const deploymentRunbook = read("docs/trial-deployment-handoff.md");

const checks = [
  check(
    "compose-exists",
    "Controlled-trial compose example exists",
    compose ? "PASS" : "FAIL",
    compose ? "compose.trial.example.yml exists." : "Missing compose.trial.example.yml.",
  ),
  check(
    "compose-api-service",
    "Compose defines API service using the production Dockerfile",
    includesAll(compose, ["api:", "build:", "dockerfile: Dockerfile", "image: zhongcheng-wenshang-api:trial", "NODE_ENV: production"])
      ? "PASS"
      : "FAIL",
    "Compose must define an API service built from Dockerfile with production NODE_ENV.",
  ),
  check(
    "compose-real-backend-boundary",
    "Compose keeps trial runtime on PostgreSQL and disables development login",
    includesAll(compose, ["DATA_STORE: postgres", 'DEV_LOGIN_ENABLED: "false"', "DATABASE_URL:", "CORS_ORIGIN:", "WECHAT_APP_ID:", "WECHAT_APP_SECRET:", "JWT_SECRET:"])
      ? "PASS"
      : "FAIL",
    "Compose must require PostgreSQL, approved CORS, WeChat credentials, JWT secret, and disabled dev login.",
  ),
  check(
    "compose-secret-placeholders",
    "Compose uses required secret placeholders instead of committed values",
    includesAll(compose, ["${DATABASE_URL:?", "${CORS_ORIGIN:?", "${WECHAT_APP_ID:?", "${WECHAT_APP_SECRET:?", "${JWT_SECRET:?"]) &&
      excludesAll(compose, ["session_key", "openid=", "unionid=", "wx123456", "postgres://user:password", "JWT_SECRET: test"])
      ? "PASS"
      : "FAIL",
    "Compose must fail closed when secret values are not supplied and must not contain fake real-looking credentials.",
  ),
  check(
    "compose-healthcheck",
    "Compose defines external process healthcheck",
    includesAll(compose, ["healthcheck:", "fetch('http://127.0.0.1:8787/health')", "interval: 30s", "retries: 3"])
      ? "PASS"
      : "FAIL",
    "Compose must expose a healthcheck for the API container.",
  ),
  check(
    "compose-migration-job",
    "Compose includes a one-off migration profile",
    includesAll(compose, ["migrate:", "profiles:", "- migrate", "npm", "db:migrate", "DATA_STORE: postgres"])
      ? "PASS"
      : "FAIL",
    "Compose must include a migration job so schema setup is explicit before trial traffic.",
  ),
  check(
    "package-script",
    "Package exposes trial compose verification script",
    packageJson.scripts?.["verify:trial-compose"] === "node scripts/verify-trial-compose.mjs" ? "PASS" : "FAIL",
    `package.json verify:trial-compose=${packageJson.scripts?.["verify:trial-compose"] || "(missing)"}`,
  ),
  check(
    "docs-reference-compose",
    "Deployment docs reference compose example without claiming deployment",
    includesAll(containerDoc, ["compose.trial.example.yml", "verify:trial-compose", "not proof that the backend has been deployed"]) &&
      includesAll(deploymentRunbook, ["compose.trial.example.yml", "API_TRIAL_COMPOSE_READY", "does not prove the backend is deployed"])
      ? "PASS"
      : "FAIL",
    "Container and trial deployment docs must route technical owners through the compose verifier and preserve the boundary.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "API_TRIAL_COMPOSE_READY" : "API_TRIAL_COMPOSE_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang API Trial Compose Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks that a controlled-trial API compose template exists and fails closed around production environment variables. It does not run Docker, deploy the API, create PostgreSQL, configure WeChat, or approve real owner data collection.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `API_TRIAL_COMPOSE_READY` only means the repository contains a safer deployment-shape example.",
  "- It does not mean `TRIAL_BACKEND_READY`.",
  "- It does not mean `TRIAL_API_SMOKE_READY`.",
  "- It does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.",
  "- It does not authorize real restaurant or hotel owner invitations.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`API trial compose status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
