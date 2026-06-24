import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(outputsDir, "zhongcheng-wenshang-owner-decision-evidence-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-owner-decision-runbook-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Required Owners",
  "Hard Stop Conditions",
  "Decision Sequence",
  "Command Order",
  "Evidence File Mapping",
  "Redaction Rules",
  "Required Evidence Packet",
  "Final Boundary",
];

const requiredMarkers = [
  "First trial city and scope",
  "Enterprise WeChat Mini Program AppID ownership",
  "First-release no-payment decision",
  "Organizer boundary",
  "Pilot success criteria",
  "Privacy policy approval",
  "User agreement approval",
  "Personal-data scope approval",
  "Explicit rejection of multi-level distribution",
  "team commission",
  "pull-head income",
  "permanent regional income",
  "guaranteed return",
  "cash-equivalent points",
  "automatic settlement",
  "BUSINESS_DECISION_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "verify-business-decision-evidence.mjs",
  "verify-legal-privacy-signoff.mjs",
  "verify-wechat-platform-evidence.mjs",
  "verify-data-protection-evidence.mjs",
  "evidence-intake-status.mjs",
  "trial-readiness-audit.mjs",
  "run-trial-gates.mjs",
  "raw AppSecret",
  "Payment account credentials",
  "Owner phone lists",
  "openid",
  "unionid",
  "session_key",
  "Access tokens",
  "JWT",
  "does not permit collecting real restaurant or hotel owner personal data",
  "does not approve WeChat Pay",
  "NOT_READY_FOR_REAL_PILOT",
];

const forbiddenPositiveClaims = [
  /\bBUSINESS_DECISION_READY means this runbook is enough\b/i,
  /\bLEGAL_PRIVACY_SIGNOFF_READY means this runbook is enough\b/i,
  /\bWECHAT_PLATFORM_EVIDENCE_READY means this runbook is enough\b/i,
  /\bDATA_PROTECTION_EVIDENCE_READY means this runbook is enough\b/i,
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
    "Owner decision evidence runbook exists",
    Boolean(runbook),
    runbook ? "outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md exists." : "Runbook is missing.",
  ),
  check(
    "sections-ready",
    "Runbook contains required owner-decision sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Runbook covers owner decisions, legal approvals, commands, evidence files, redaction, and boundaries",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim business, legal, WeChat, data-protection, pilot, or production readiness by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OWNER_DECISION_RUNBOOK_READY" : "OWNER_DECISION_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Owner Decision Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the business/legal owner decision runbook exists and covers decision sequence, legal approvals, command order, evidence mapping, redaction, and hard-stop boundaries. It does not prove owner approval exists.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `OWNER_DECISION_RUNBOOK_READY` means a business/legal evidence procedure exists.",
  "- It does not mean `BUSINESS_DECISION_READY`.",
  "- It does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- It does not mean `WECHAT_PLATFORM_EVIDENCE_READY` or `DATA_PROTECTION_EVIDENCE_READY`.",
  "- It does not authorize external pilot, WeChat release, payment, data collection, or production readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Owner decision runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
