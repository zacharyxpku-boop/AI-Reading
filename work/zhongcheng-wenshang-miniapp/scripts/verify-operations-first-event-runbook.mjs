import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(outputsDir, "zhongcheng-wenshang-operations-first-event-evidence-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-operations-first-event-runbook-gate.md");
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
  "Final Boundary",
];

const requiredMarkers = [
  "BUSINESS_DECISION_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "TRIAL_ENVIRONMENT_READY",
  "WECHAT_EVIDENCE_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "OPERATIONS_FIRST_EVENT_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "Event topic",
  "Owner pain point",
  "Venue",
  "Host",
  "Date and time",
  "Capacity",
  "Target owner segment",
  "Invitation channel",
  "seed owner list",
  "restaurant count",
  "hotel count",
  "city/district coverage",
  "Invitation script",
  "Registration confirmation script",
  "Check-in SOP",
  "Course-lead follow-up SOP",
  "Organizer candidate criteria",
  "24-hour follow-up owner assignment",
  "exact `Approved`",
  "exact `Ready`",
  "exact `Confirmed`",
  "verify-first-event-sop-pack.mjs",
  "verify-operations-rehearsal.mjs",
  "verify-operations-first-event.mjs",
  "verify-wechat-evidence.mjs",
  "evidence-intake-status.mjs",
  "trial-readiness-audit.mjs",
  "run-trial-gates.mjs",
  "raw phone lists",
  "openid",
  "unionid",
  "session_key",
  "Access tokens",
  "JWT",
  "does not permit inviting real restaurant or hotel owners before all hard gates pass",
  "does not approve WeChat Pay",
  "NOT_READY_FOR_REAL_PILOT",
];

const forbiddenPositiveClaims = [
  /\bOPERATIONS_FIRST_EVENT_READY means this runbook is enough\b/i,
  /\bWECHAT_EVIDENCE_READY means this runbook is enough\b/i,
  /\bREADY_FOR_CONTROLLED_WECHAT_TRIAL means this runbook is enough\b/i,
  /\bthis runbook makes the product pilot-ready\b/i,
  /\bthis runbook proves a real event happened\b/i,
  /\bthis runbook permits inviting real restaurant or hotel owners\b/i,
  /\bthis runbook makes the product production-ready\b/i,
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
    "Operations first-event evidence runbook exists",
    Boolean(runbook),
    runbook
      ? "outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md exists."
      : "Runbook is missing.",
  ),
  check(
    "sections-ready",
    "Runbook contains required operations sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Runbook covers pre-event hard gates, evidence sequence, commands, redaction, and boundaries",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim operations, WeChat, pilot, event, invitation, or production readiness by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OPERATIONS_FIRST_EVENT_RUNBOOK_READY" : "OPERATIONS_FIRST_EVENT_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Operations First Event Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the operations first-event evidence runbook exists and covers pre-event hard gates, evidence sequence, command order, evidence mapping, redaction, and hard-stop boundaries. It does not prove an event happened.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `OPERATIONS_FIRST_EVENT_RUNBOOK_READY` means an operations evidence procedure exists.",
  "- It does not mean `OPERATIONS_FIRST_EVENT_READY`.",
  "- It does not mean `WECHAT_EVIDENCE_READY`.",
  "- It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- It does not prove a real event happened or authorize external invitations.",
  "- It does not authorize payment, organizer income, data collection, or production readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Operations first-event runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
