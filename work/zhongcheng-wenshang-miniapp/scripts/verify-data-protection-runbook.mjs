import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const apiRoot = path.join(workspaceRoot, "work", "zhongcheng-wenshang-api");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(apiRoot, "docs", "data-protection-trial-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-data-protection-runbook-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Hard Stop Conditions",
  "Required Owners",
  "Backup Policy Minimum",
  "Restore Drill Procedure",
  "Monitoring And Alert Procedure",
  "Audit Retention Procedure",
  "PII Access And Export Procedure",
  "Data Deletion And Correction Procedure",
  "Incident Response Procedure",
  "Evidence File Mapping",
  "Final Boundary",
];

const requiredMarkers = [
  "non-production database",
  "RTO/RPO",
  "/health",
  "/auth/wechat-login",
  "export.registrations",
  "export.courseLeads",
  "pii:request",
  "pii:review",
  "pii:revoke",
  "includePii=true",
  "expiresAt",
  "data deletion/correction",
  "incident response",
  "raw phone",
  "openid",
  "unionid",
  "session_key",
  "DATABASE_URL",
  "DATA_PROTECTION_EVIDENCE_READY",
  "does not permit collecting real restaurant or hotel owner personal data",
];

const forbiddenPositiveClaims = [
  /\bDATA_PROTECTION_EVIDENCE_READY means the runbook is enough\b/i,
  /\bproduction-ready\b/i,
  /\bpilot-ready\b/i,
  /\bcollect real restaurant or hotel owner personal data now\b/i,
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
    "Data protection trial runbook exists",
    Boolean(runbook),
    runbook ? "work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md exists." : "Runbook is missing.",
  ),
  check(
    "sections-ready",
    "Runbook contains required data-protection sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Runbook covers backup, restore, monitoring, audit, PII, deletion/correction, incident response, and redaction markers",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim data-protection evidence or pilot readiness by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "DATA_PROTECTION_RUNBOOK_READY" : "DATA_PROTECTION_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Data Protection Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the data-protection rehearsal runbook exists and covers backup, restore, monitoring, audit retention, PII export, deletion/correction, incident response, and redaction boundaries. It does not prove the real controls have been executed.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `DATA_PROTECTION_RUNBOOK_READY` means the team has a rehearsable procedure.",
  "- It does not mean `DATA_PROTECTION_EVIDENCE_READY`.",
  "- It does not prove backups, restore, monitoring, audit retention, deletion/correction, or incident response have been configured in a real environment.",
  "- It does not permit collecting real restaurant or hotel owner personal data.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Data protection runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
