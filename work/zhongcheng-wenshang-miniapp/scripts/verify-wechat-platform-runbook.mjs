import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(miniappRoot, "docs", "wechat-platform-submission-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-wechat-platform-runbook-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Required Owners",
  "Platform Setup Checklist",
  "Command Order",
  "Evidence File Mapping",
  "Redaction Rules",
  "Hard Stop Conditions",
  "Submission Boundary",
];

const requiredMarkers = [
  "Enterprise Mini Program AppID",
  "Service category",
  "Request legal domain",
  "production HTTPS API",
  "Privacy protection guide",
  "User agreement URL",
  "Privacy policy URL",
  "Developer and tester roles",
  "Upload version",
  "Payment boundary",
  "verify-trial-environment.mjs",
  "verify-wechat-evidence.mjs",
  "verify-business-decision-evidence.mjs",
  "verify-legal-privacy-signoff.mjs",
  "verify-wechat-platform-evidence.mjs",
  "TRIAL_BACKEND_READY",
  "TRIAL_API_SMOKE_READY",
  "TRIAL_ENVIRONMENT_READY",
  "WECHAT_EVIDENCE_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "BUSINESS_DECISION_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "touristappid",
  "WeChat AppSecret",
  "access_token",
  "session_key",
  "openid",
  "unionid",
  "NOT_READY_FOR_REAL_PILOT",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
];

const forbiddenPositiveClaims = [
  /\bWECHAT_PLATFORM_EVIDENCE_READY means the runbook is enough\b/i,
  /\bREADY_FOR_CONTROLLED_WECHAT_TRIAL means the runbook is enough\b/i,
  /\bproduction-ready\b/i,
  /\bpilot-ready\b/i,
  /\bexternal owner invitation is allowed by this runbook\b/i,
  /\bpayment collection is allowed by this runbook\b/i,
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
  .map((pattern, index) => ({ source: pattern.source, hit: forbiddenPositiveClaims[index].test(runbook) }))
  .filter((entry) => entry.hit)
  .map((entry) => entry.source);

const checks = [
  check(
    "runbook-exists",
    "WeChat platform submission runbook exists",
    Boolean(runbook),
    runbook ? "docs/wechat-platform-submission-runbook.md exists." : "Runbook is missing.",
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
    "Runbook covers platform setup, commands, evidence, redaction, hard stops, and boundary markers",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim platform evidence, pilot, production, or payment readiness by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "WECHAT_PLATFORM_RUNBOOK_READY" : "WECHAT_PLATFORM_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang WeChat Platform Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the WeChat platform submission runbook exists and covers setup, command order, evidence mapping, redaction, hard stops, and boundary language. It does not prove the WeChat platform has been configured.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `WECHAT_PLATFORM_RUNBOOK_READY` means the team has a rehearsable WeChat platform submission procedure.",
  "- It does not mean `WECHAT_PLATFORM_EVIDENCE_READY`.",
  "- It does not mean `WECHAT_EVIDENCE_READY`.",
  "- It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- It does not authorize payment collection, paid membership, external owner invitation, or production release.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`WeChat platform runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
