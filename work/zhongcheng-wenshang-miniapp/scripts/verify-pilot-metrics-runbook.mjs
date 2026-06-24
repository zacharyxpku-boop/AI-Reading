import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(outputsDir, "zhongcheng-wenshang-pilot-metrics-evidence-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-pilot-metrics-runbook-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Required Owners",
  "Hard Stop Conditions",
  "Evidence Sequence",
  "Metric Source Rules",
  "Command Order",
  "Evidence File Mapping",
  "Redaction Rules",
  "Required Evidence Packet",
  "Final Boundary",
];

const requiredMarkers = [
  "Qualified owner registrations",
  "Attendance rate",
  "Course lead rate",
  "24-hour follow-up completion",
  "Manual conversion count",
  "Attribution coverage",
  "Organizer candidate count",
  "PMF learning signal",
  "BUSINESS_DECISION_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
  "OPERATIONS_FIRST_EVENT_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "PILOT_METRICS_EVIDENCE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "PILOT_METRICS_RUNBOOK_READY",
  "verify-business-decision-evidence.mjs",
  "verify-technical-deployment-evidence.mjs",
  "verify-operations-first-event.mjs",
  "verify-legal-privacy-signoff.mjs",
  "verify-data-protection-evidence.mjs",
  "verify-pilot-metrics-evidence.mjs",
  "evidence-intake-status.mjs",
  "trial-readiness-audit.mjs",
  "run-trial-gates.mjs",
  "local mock data",
  "localhost",
  "staff-only rehearsal",
  "raw phone numbers",
  "openid",
  "unionid",
  "session_key",
  "Payment screenshots",
  "team commission",
  "automatic rebate",
  "regional income",
  "cash-equivalent points",
  "It does not mean `PILOT_METRICS_EVIDENCE_READY`",
  "It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`",
  "It does not claim PMF",
  "NOT_READY_FOR_REAL_PILOT",
];

const forbiddenPositiveClaims = [
  /\bPILOT_METRICS_EVIDENCE_READY means this runbook is enough\b/i,
  /\bREADY_FOR_CONTROLLED_WECHAT_TRIAL means this runbook is enough\b/i,
  /\bthis runbook proves PMF\b/i,
  /\bthis runbook proves pilot success\b/i,
  /\bthis runbook approves paid courses\b/i,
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
const metricRows = runbook
  .split("\n")
  .filter((line) => line.startsWith("|") && line.includes("Allowed Source Of Truth") === false && line.includes("Required Denominator") === false)
  .filter((line) => requiredMarkers.slice(0, 8).some((metric) => line.includes(metric)));
const forbiddenHits = forbiddenPositiveClaims
  .map((pattern) => pattern.source)
  .filter((source, index) => forbiddenPositiveClaims[index].test(runbook));

const checks = [
  check(
    "runbook-exists",
    "Pilot metrics evidence runbook exists",
    Boolean(runbook),
    runbook ? "outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md exists." : "Runbook is missing.",
  ),
  check(
    "sections-ready",
    "Runbook contains required metrics evidence sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Runbook covers metrics, hard gates, command order, evidence mapping, forbidden evidence, and boundaries",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "metric-source-rules-ready",
    "Runbook includes source, denominator, and exclusion rules for all required metrics",
    metricRows.length >= 8,
    `Metric source-rule rows: ${metricRows.length}.`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim PMF, pilot success, metrics evidence readiness, pilot readiness, paid-course approval, or data-collection approval by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "PILOT_METRICS_RUNBOOK_READY" : "PILOT_METRICS_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Pilot Metrics Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that a pilot metrics evidence runbook exists and covers source-of-truth, denominator, exclusion, command-order, evidence-mapping, and hard-stop boundaries. It does not prove PMF or metrics evidence exists.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `PILOT_METRICS_RUNBOOK_READY` means a metrics evidence procedure exists.",
  "- It does not mean `PILOT_METRICS_EVIDENCE_READY`.",
  "- It does not mean PMF, pilot success, paid-course validation, organizer qualification, external pilot approval, or production readiness.",
  "- It does not authorize collecting real owner PII, enabling payment, or making organizer income claims.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Pilot metrics runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
