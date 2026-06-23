import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const apiRoot = path.join(workspaceRoot, "work", "zhongcheng-wenshang-api");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-config-template-gate.md");
const enforce = process.argv.includes("--enforce");

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, status, evidence, requiredForTrial = false) {
  return { id, label, status, evidence, requiredForTrial };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

const apiTemplatePath = path.join(apiRoot, ".env.trial.example");
const miniappDocPath = path.join(miniappRoot, "docs", "trial-environment-config.md");
const apiTemplate = readFile(apiTemplatePath);
const miniappDoc = readFile(miniappDocPath);

const requiredApiMarkers = [
  "NODE_ENV=production",
  "DATA_STORE=postgres",
  "DATABASE_URL=postgres://<app_user>:<strong_password>@<approved-postgres-host>:5432/<trial_database>?sslmode=require",
  "CORS_ORIGIN=https://<approved-trial-origin>",
  "DEV_LOGIN_ENABLED=false",
  "WECHAT_APP_ID=wx<real-miniapp-appid>",
  "WECHAT_APP_SECRET=<real-miniapp-secret>",
  "JWT_SECRET=<strong-random-jwt-secret>",
  "TRIAL_API_BASE_URL=https://<deployed-api-origin>",
  "TRIAL_EXPECTED_CORS_ORIGIN=https://<approved-trial-origin>",
];

const requiredMiniappMarkers = [
  "project.config.json",
  "config/env.js",
  "production.apiBaseUrl",
  "getEnvironment()",
  "touristappid",
  "TRIAL_API_SMOKE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "NOT_READY_FOR_REAL_PILOT",
];

const checks = [
  check(
    "api-template-exists",
    "API trial env template exists",
    apiTemplate ? "PASS" : "FAIL",
    apiTemplate ? "work/zhongcheng-wenshang-api/.env.trial.example exists." : "Missing API trial env template.",
  ),
  check(
    "api-template-markers",
    "API trial env template covers required runtime and smoke variables",
    includesAll(apiTemplate, requiredApiMarkers) ? "PASS" : "FAIL",
    includesAll(apiTemplate, requiredApiMarkers)
      ? "All required API trial variable markers are present."
      : "One or more required API trial variable markers are missing.",
  ),
  check(
    "api-template-no-real-secret",
    "API trial env template does not contain obvious real secrets",
    /<[^>\r\n]+>/.test(apiTemplate) && !/session_key|access_token|sk_live|AKIA|eyJ[A-Za-z0-9_-]+\./i.test(apiTemplate)
      ? "PASS"
      : "FAIL",
    "Template must use placeholders and must not contain token-like values.",
  ),
  check(
    "miniapp-config-doc-exists",
    "Miniapp trial config handoff exists",
    miniappDoc ? "PASS" : "FAIL",
    miniappDoc ? "work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md exists." : "Missing miniapp trial config handoff.",
  ),
  check(
    "miniapp-config-doc-markers",
    "Miniapp trial config handoff covers AppID, API URL, environment, and gates",
    includesAll(miniappDoc, requiredMiniappMarkers) ? "PASS" : "FAIL",
    includesAll(miniappDoc, requiredMiniappMarkers)
      ? "All required miniapp trial config markers are present."
      : "One or more required miniapp config markers are missing.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "TRIAL_CONFIG_TEMPLATE_READY" : "TRIAL_CONFIG_TEMPLATE_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang Trial Config Template Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the deployment handoff includes non-secret templates for the trial backend and miniapp environment. It does not prove that real values have been provisioned or approved.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- PASS means the technical team has a safer template for real trial configuration.",
  "- PASS does not mean a real AppID, database, HTTPS backend, WeChat login, or legal sign-off exists.",
  "- The final readiness label must remain `NOT_READY_FOR_REAL_PILOT` until all hard gates pass with real evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Trial config template status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
