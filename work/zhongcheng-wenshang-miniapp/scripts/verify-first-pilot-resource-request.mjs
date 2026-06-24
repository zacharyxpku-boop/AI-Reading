import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const packetPath = path.join(outputsDir, "zhongcheng-wenshang-first-pilot-resource-request.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-first-pilot-resource-request-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Hard Boundary",
  "Owner Resource Requests",
  "Submission Order",
  "Redaction Rules",
  "Command Order After Evidence Is Submitted",
  "Current Meaning",
];

const requiredMarkers = [
  "RESOURCE_REQUEST_PACKET_READY",
  "Business owner",
  "WeChat platform owner",
  "Technical owner",
  "Source-control owner",
  "Data protection owner",
  "Legal/privacy owner",
  "Operations owner",
  "Metrics owner",
  "Enterprise WeChat Mini Program AppID",
  "Production HTTPS API URL",
  "PostgreSQL or approved database deployment",
  "Remote API smoke result",
  "Approved remote origin URL",
  "Backup policy",
  "Privacy policy",
  "First event plan",
  "Measurement window",
  "verify-business-decision-evidence.mjs",
  "verify-wechat-platform-evidence.mjs",
  "verify-technical-deployment-evidence.mjs",
  "verify-data-protection-evidence.mjs",
  "verify-legal-privacy-signoff.mjs",
  "verify-operations-first-event.mjs",
  "verify-pilot-metrics-evidence.mjs",
  "verify-remote-repository-evidence.mjs",
  "evidence-intake-status.mjs",
  "run-trial-gates.mjs",
  "trial-readiness-audit.mjs",
  "raw AppSecret",
  "access tokens",
  "JWT secrets",
  "database URLs",
  "session keys",
  "openid",
  "unionid",
  "raw phone lists",
  "payment credentials",
  "does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`",
  "does not mean `BUSINESS_DECISION_READY`",
  "does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`",
  "does not mean `WECHAT_PLATFORM_EVIDENCE_READY`",
  "does not mean `DATA_PROTECTION_EVIDENCE_READY`",
  "does not mean `OPERATIONS_FIRST_EVENT_READY`",
  "does not mean `LEGAL_PRIVACY_SIGNOFF_READY`",
  "does not mean `SOURCE_CONTROL_READY`",
  "does not mean `REMOTE_REPOSITORY_EVIDENCE_READY`",
  "NOT_READY_FOR_REAL_PILOT",
];

const forbiddenPositiveClaims = [
  /\bthis request packet makes the product pilot-ready\b/i,
  /\bthis packet makes the product production-ready\b/i,
  /\bRESOURCE_REQUEST_PACKET_READY means evidence exists\b/i,
  /\bRESOURCE_REQUEST_PACKET_READY means gates pass\b/i,
  /\bcollect real restaurant or hotel owner PII because this request packet exists\b/i,
  /\benable payment because this request packet exists\b/i,
];

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const packet = readFile(packetPath);
const sectionChecks = requiredSections.map((marker) => ({
  marker,
  pass: packet.includes(`## ${marker}`),
}));
const markerChecks = requiredMarkers.map((marker) => ({
  marker,
  pass: packet.includes(marker),
}));
const tableRows = packet
  .split("\n")
  .filter((line) => line.startsWith("|") && line.includes("outputs/zhongcheng-wenshang-") && line.includes("verify-"));
const forbiddenHits = forbiddenPositiveClaims
  .map((pattern) => pattern.source)
  .filter((source, index) => forbiddenPositiveClaims[index].test(packet));

const checks = [
  check(
    "packet-exists",
    "First pilot resource request packet exists",
    Boolean(packet),
    packet ? "outputs/zhongcheng-wenshang-first-pilot-resource-request.md exists." : "Packet is missing.",
  ),
  check(
    "sections-ready",
    "Packet contains required request sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Packet maps owners, resources, evidence files, gates, redaction, and readiness boundaries",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "owner-resource-table-ready",
    "Packet includes enough owner resource rows for first-pilot handoff",
    tableRows.length >= 12,
    `Mapped owner resource rows: ${tableRows.length}.`,
  ),
  check(
    "no-positive-readiness-claims",
    "Packet does not claim requested resources, external evidence, pilot readiness, production readiness, data collection, or payment approval by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "FIRST_PILOT_RESOURCE_REQUEST_READY" : "FIRST_PILOT_RESOURCE_REQUEST_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang First Pilot Resource Request Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the owner-facing first-pilot resource request packet exists and maps external resources to evidence files and gates. It does not prove any external resource or evidence has been supplied.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `FIRST_PILOT_RESOURCE_REQUEST_READY` means a resource-request entrypoint exists.",
  "- It does not mean any evidence file is filled.",
  "- It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- It does not authorize external pilot, WeChat release, payment, real owner PII collection, or production readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`First pilot resource request status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
