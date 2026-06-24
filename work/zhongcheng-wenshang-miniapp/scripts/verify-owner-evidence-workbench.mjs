import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const workbenchPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-workbench.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-workbench-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Hard Boundary",
  "48-Hour Evidence Kickoff Board",
  "Owner Packets",
  "Business Owner Packet",
  "Legal And Compliance Packet",
  "Technical Packet",
  "WeChat Platform Packet",
  "Data Protection Packet",
  "Operations Packet",
  "Metrics Packet",
  "Redaction Rules",
  "Review Meeting Flow",
  "Final Boundary",
];

const requiredMarkers = [
  "OWNER_EVIDENCE_WORKBENCH_READY",
  "NOT_READY_FOR_REAL_PILOT",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "BUSINESS_DECISION_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "WECHAT_EVIDENCE_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "OPERATIONS_FIRST_EVENT_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "PILOT_METRICS_EVIDENCE_READY",
  "REMOTE_REPOSITORY_EVIDENCE_READY",
  "SOURCE_CONTROL_READY",
  "Business Owner",
  "Legal And Compliance",
  "Technical",
  "WeChat Platform Owner",
  "Data Protection Owner",
  "Operations Owner",
  "Metrics Owner",
  "zhongcheng-wenshang-business-decision-evidence.md",
  "zhongcheng-wenshang-legal-privacy-signoff.md",
  "zhongcheng-wenshang-technical-deployment-evidence.md",
  "zhongcheng-wenshang-remote-repository-evidence.md",
  "zhongcheng-wenshang-wechat-platform-evidence.md",
  "zhongcheng-wenshang-data-protection-evidence.md",
  "zhongcheng-wenshang-operations-first-event-evidence.md",
  "zhongcheng-wenshang-pilot-metrics-evidence.md",
  "verify-business-decision-evidence.mjs",
  "verify-legal-privacy-signoff.mjs",
  "verify-technical-deployment-evidence.mjs",
  "verify-remote-repository-evidence.mjs",
  "verify-source-control-readiness.mjs",
  "verify-wechat-evidence.mjs",
  "verify-wechat-platform-evidence.mjs",
  "verify-data-protection-evidence.mjs",
  "verify-operations-first-event.mjs",
  "verify-pilot-metrics-evidence.mjs",
  "evidence-intake-status.mjs",
  "run-trial-gates.mjs",
  "trial-readiness-audit.mjs",
  "Raw AppSecret",
  "Access tokens",
  "JWT secrets",
  "database URLs with passwords",
  "session_key",
  "openid",
  "unionid",
  "raw phone numbers",
  "owner contact lists",
  "payment credentials",
  "does not fill any evidence file",
  "does not approve any legal document",
  "does not authorize a real external pilot",
];

const forbiddenPositiveClaims = [
  /\bOWNER_EVIDENCE_WORKBENCH_READY means evidence is accepted\b/i,
  /\bthis workbench makes the project pilot-ready\b/i,
  /\bthis workbench makes the project production-ready\b/i,
  /\bcollect real restaurant or hotel owner PII because this workbench exists\b/i,
  /\binvite real users because this workbench exists\b/i,
  /\benable payment because this workbench exists\b/i,
  /\bpromise organizer income because this workbench exists\b/i,
];

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const workbench = readFile(workbenchPath);
const sectionChecks = requiredSections.map((marker) => ({
  marker,
  pass: workbench.includes(`## ${marker}`) || workbench.includes(`### ${marker}`),
}));
const markerChecks = requiredMarkers.map((marker) => ({
  marker,
  pass: workbench.includes(marker),
}));
const kickoffRows = workbench
  .split(/\r?\n/)
  .filter((line) => line.startsWith("|") && line.includes("Evidence Packet") === false && line.includes("Target Gate") === false)
  .filter((line) => line.includes("READY") && line.includes("outputs/"));
const commandBlocks = (workbench.match(/```powershell/g) ?? []).length;
const forbiddenHits = forbiddenPositiveClaims
  .map((pattern) => pattern.source)
  .filter((source, index) => forbiddenPositiveClaims[index].test(workbench));

const checks = [
  check(
    "workbench-exists",
    "Owner evidence workbench exists",
    Boolean(workbench),
    workbench ? "outputs/zhongcheng-wenshang-owner-evidence-workbench.md exists." : "Workbench is missing.",
  ),
  check(
    "sections-ready",
    "Workbench contains required owner packet sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Workbench covers owners, target evidence files, target gates, commands, redaction, and boundaries",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "kickoff-board-ready",
    "Workbench includes a kickoff board with owner packets and target gates",
    kickoffRows.length >= 7,
    `Kickoff rows: ${kickoffRows.length}.`,
  ),
  check(
    "command-blocks-ready",
    "Workbench includes owner-specific command blocks",
    commandBlocks >= 7,
    `PowerShell command blocks: ${commandBlocks}.`,
  ),
  check(
    "no-positive-readiness-claims",
    "Workbench does not claim accepted evidence, pilot readiness, production readiness, PII collection, payment, user invitation, or organizer income approval by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OWNER_EVIDENCE_WORKBENCH_READY" : "OWNER_EVIDENCE_WORKBENCH_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Owner Evidence Workbench Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that an owner-facing evidence workbench exists and maps evidence packets to owners, files, gates, command blocks, redaction rules, and hard boundaries. It does not prove evidence has been supplied or accepted.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `OWNER_EVIDENCE_WORKBENCH_READY` means an owner-facing evidence collection board exists.",
  "- It does not mean any evidence file is filled.",
  "- It does not mean any hard readiness gate is ready.",
  "- It does not authorize external pilot, real owner PII collection, WeChat release, payment, organizer income claims, or production readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Owner evidence workbench status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
