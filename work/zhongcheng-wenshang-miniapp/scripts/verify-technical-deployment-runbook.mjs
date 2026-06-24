import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(outputsDir, "zhongcheng-wenshang-technical-deployment-evidence-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-technical-deployment-runbook-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Required Owners",
  "Hard Stop Conditions",
  "Evidence Sequence",
  "Command Order",
  "Evidence File Mapping",
  "Redaction Rules",
  "Required Evidence Packet",
  "Handoff Boundary",
];

const requiredMarkers = [
  "touristappid",
  "production `apiBaseUrl`",
  "DATA_STORE=memory",
  "wildcard CORS",
  "DEV_LOGIN_ENABLED=false",
  "PostgreSQL migration",
  "WeChat code2Session",
  "TRIAL_BACKEND_READY",
  "TRIAL_API_SMOKE_READY",
  "TRIAL_ENVIRONMENT_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "verify:trial-backend",
  "verify:trial-smoke",
  "verify-trial-environment.mjs",
  "verify-technical-deployment-evidence.mjs",
  "run-trial-gates.mjs",
  "DATABASE_URL",
  "WECHAT_APP_SECRET",
  "JWT_SECRET",
  "session_key",
  "openid",
  "unionid",
  "raw phone numbers",
  "does not approve WeChat Pay",
  "does not permit collecting real restaurant or hotel owner personal data",
  "NOT_READY_FOR_REAL_PILOT",
];

const forbiddenPositiveClaims = [
  /\bTECHNICAL_DEPLOYMENT_EVIDENCE_READY means this runbook is enough\b/i,
  /\bTRIAL_BACKEND_READY means this runbook is enough\b/i,
  /\bTRIAL_API_SMOKE_READY means this runbook is enough\b/i,
  /\bTRIAL_ENVIRONMENT_READY means this runbook is enough\b/i,
  /\bthis runbook makes the product pilot-ready\b/i,
  /\bthis runbook makes the product production-ready\b/i,
  /\bcollecting real restaurant or hotel owner personal data is allowed by this runbook\b/i,
];

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const runbook = readFile(runbookPath);
const sectionChecks = requiredSections.map((marker) => ({
  marker,
  pass: runbook.includes(`## ${marker}`),
}));
const markerChecks = requiredMarkers.map((marker) => ({
  marker,
  pass: runbook.includes(marker),
}));
const forbiddenHits = forbiddenPositiveClaims
  .map((pattern) => pattern.source)
  .filter((source, index) => forbiddenPositiveClaims[index].test(runbook));

const checks = [
  check(
    "runbook-exists",
    "Technical deployment evidence runbook exists",
    Boolean(runbook),
    runbook
      ? "outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md exists."
      : "Runbook is missing.",
  ),
  check(
    "sections-ready",
    "Runbook contains required sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Runbook covers technical blockers, command order, evidence files, redaction, and boundary markers",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim deployment evidence, pilot, production, or data-collection readiness by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "TECHNICAL_DEPLOYMENT_RUNBOOK_READY" : "TECHNICAL_DEPLOYMENT_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Technical Deployment Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the technical deployment evidence runbook exists and covers command order, real-environment blockers, evidence mapping, redaction, and hard-stop boundaries. It does not prove a real deployment exists.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `TECHNICAL_DEPLOYMENT_RUNBOOK_READY` means a technical evidence procedure exists.",
  "- It does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.",
  "- It does not mean `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, or `TRIAL_ENVIRONMENT_READY`.",
  "- It does not prove a deployed HTTPS backend, PostgreSQL environment, real WeChat login, or production miniapp configuration.",
  "- It does not authorize external pilot, WeChat release, payment, data collection, or production readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Technical deployment runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
