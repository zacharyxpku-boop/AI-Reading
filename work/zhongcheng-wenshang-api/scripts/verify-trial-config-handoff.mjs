import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-config-handoff-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function hasAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const configHandoff = read("docs/trial-config-handoff.md");
const envTemplate = read(".env.trial.example");
const deploymentHandoff = read("docs/trial-deployment-handoff.md");
const containerDeployment = read("docs/container-deployment.md");
const readme = read("README.md");
const trialBackendVerifier = read("scripts/verify-trial-backend.mjs");
const trialSmokeVerifier = read("scripts/verify-trial-smoke.mjs");
const trialEnvFileVerifier = read("scripts/verify-trial-env-file.mjs");

const requiredRuntimeMarkers = [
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

const forbiddenMarkers = [
  "DATA_STORE=memory",
  "DATABASE_URL` pointing at `localhost`",
  "CORS_ORIGIN=*",
  "DEV_LOGIN_ENABLED=true",
  "session_key",
  "JWT values",
];

const checks = [
  check(
    "config-handoff-doc",
    "Trial config handoff document exists",
    Boolean(configHandoff),
    configHandoff ? "docs/trial-config-handoff.md exists." : "Missing docs/trial-config-handoff.md.",
  ),
  check(
    "runtime-variable-table",
    "Handoff lists required runtime variables",
    hasAll(configHandoff, requiredRuntimeMarkers),
    "Document must cover API runtime, database, CORS, auth, WeChat, rate-limit, and remote smoke variables.",
  ),
  check(
    "forbidden-values",
    "Handoff names forbidden production/trial values",
    hasAll(configHandoff, forbiddenMarkers),
    "Document must explicitly reject local data stores, wildcard CORS, dev login, and raw secret/identity leakage.",
  ),
  check(
    "setup-order",
    "Handoff defines setup and verification order",
    hasAll(configHandoff, [
      ".env.trial.example",
      "verify-trial-env-file.mjs --env-file",
      "npm.cmd run verify:postgres",
      "npm.cmd run verify:trial-backend",
      "npm.cmd run verify:trial-smoke",
      "zhongcheng-wenshang-technical-deployment-evidence.md",
      "NOT_READY_FOR_REAL_PILOT",
    ]),
    "Document must route technical owners through migration, backend gate, remote smoke, evidence capture, and final readiness boundary.",
  ),
  check(
    "redaction-rules",
    "Handoff defines redaction and secret storage rules",
    hasAll(configHandoff, ["secret manager", "Do not include raw phone numbers", "rotate it", "outside this repository"]),
    "Document must prevent secrets, raw PII, and identity tokens from being committed or attached as evidence.",
  ),
  check(
    "env-file-preflight",
    "Handoff defines env file template and candidate preflight",
    hasAll(configHandoff, [
      "npm.cmd run verify:trial-env-file",
      "verify-trial-env-file.mjs --env-file",
      "zhongcheng-wenshang-trial-env-file-gate.md",
    ]) &&
      hasAll(readme, ["verify:trial-env-file", "TRIAL_ENV_FILE_TEMPLATE_READY", "TRIAL_ENV_FILE_READY"]) &&
      hasAll(trialEnvFileVerifier, ["TRIAL_ENV_FILE_TEMPLATE_READY", "TRIAL_ENV_FILE_READY", "Do not commit real `.env` files"]),
    "Env file preflight must cover both non-secret template checks and supplied candidate env files without replacing backend or smoke gates.",
  ),
  check(
    "env-template-aligned",
    "Trial env template matches required handoff variables",
    hasAll(envTemplate, requiredRuntimeMarkers) &&
      hasAll(envTemplate, ["NODE_ENV=production", "DATA_STORE=postgres", "DEV_LOGIN_ENABLED=false", "WECHAT_APP_ID=wx<real-miniapp-appid>"]),
    ".env.trial.example must include non-secret placeholders for the same required variables.",
  ),
  check(
    "deployment-doc-links",
    "Deployment handoff links the config handoff and hard gates",
    hasAll(deploymentHandoff, [
      "docs/trial-config-handoff.md",
      "npm.cmd run verify:trial-config-handoff",
      "TRIAL_CONFIG_HANDOFF_READY",
    ]),
    "docs/trial-deployment-handoff.md must route reviewers to the config handoff gate.",
  ),
  check(
    "container-doc-links",
    "Container handoff links the config handoff",
    hasAll(containerDeployment, ["docs/trial-config-handoff.md", "verify:trial-config-handoff"]),
    "docs/container-deployment.md must not make container configuration a separate undocumented path.",
  ),
  check(
    "readme-links",
    "README exposes the config handoff command",
    hasAll(readme, ["verify:trial-config-handoff", "zhongcheng-wenshang-trial-config-handoff-gate.md"]),
    "README must tell technical owners how to run this gate and where the report is written.",
  ),
  check(
    "runtime-gates-separate",
    "Runtime backend and smoke gates remain separate",
    hasAll(trialBackendVerifier, ["TRIAL_BACKEND_NOT_READY", "DATABASE_URL", "WECHAT_APP_ID", "JWT_SECRET"]) &&
      hasAll(trialSmokeVerifier, ["TRIAL_API_SMOKE_NOT_READY", "TRIAL_API_BASE_URL", "TRIAL_EXPECTED_CORS_ORIGIN"]),
    "Config handoff readiness must not replace process-environment or remote HTTPS smoke evidence.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "TRIAL_CONFIG_HANDOFF_READY" : "TRIAL_CONFIG_HANDOFF_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang Trial Config Handoff Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate proves only that the API repository contains a reviewable controlled-trial configuration handoff. It does not prove real secrets, a deployed HTTPS backend, PostgreSQL provisioning, WeChat platform setup, legal approval, or pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- PASS means the technical team has a configuration handoff checklist and verifier.",
  "- PASS does not mean the current environment is configured for a real trial.",
  "- Real trial readiness still requires `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, miniapp production config, WeChat evidence, data protection evidence, operations evidence, source-control evidence, and legal/privacy sign-off.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Trial config handoff status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  console.error(`Failures: ${failures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
