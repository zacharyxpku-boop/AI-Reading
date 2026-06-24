import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const runbookPath = path.join(outputsDir, "zhongcheng-wenshang-remote-repository-handoff-runbook.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Required Owners",
  "Preflight Rules",
  "Command Order",
  "Required Remote Settings",
  "Required Evidence To Fill",
  "Redaction Rules",
  "Handoff Package Checklist",
  "Hard Stop Conditions",
  "Boundary",
];

const requiredMarkers = [
  "git remote -v",
  "git branch --show-current",
  "git rev-parse HEAD",
  "git status --short",
  "git ls-remote --heads origin main",
  "verify-source-control-readiness.mjs",
  "verify-ci-readiness.mjs",
  "release-provenance-report.mjs",
  "handoff-artifact-manifest.mjs",
  "verify-repository-secret-redaction-guard.mjs",
  "verify.ps1",
  "SOURCE_CONTROL_READY",
  "CI_WORKFLOW_READY",
  "RELEASE_PROVENANCE_RECORDED",
  "REMOTE_REPOSITORY_EVIDENCE_READY",
  "REPOSITORY_SECRET_REDACTION_GUARD_READY",
  "Approved remote origin URL",
  "Successful CI run URL",
  "Branch protection",
  "Readiness reports",
  "Do not treat a local commit",
  "NOT_READY_FOR_REAL_PILOT",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
];

const forbiddenPositiveClaims = [
  /\bREMOTE_REPOSITORY_EVIDENCE_READY means the runbook is enough\b/i,
  /\bSOURCE_CONTROL_READY means the runbook is enough\b/i,
  /\bCI evidence exists because the runbook exists\b/i,
  /\bthis runbook makes the product pilot-ready\b/i,
  /\bthis runbook makes the product production-ready\b/i,
  /\bthis runbook creates a remote repository\b/i,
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
    "Remote repository handoff runbook exists",
    Boolean(runbook),
    runbook ? "outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md exists." : "Runbook is missing.",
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
    "Runbook covers source-control commands, CI, provenance, redaction, evidence, hard stops, and boundary markers",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-positive-readiness-claims",
    "Runbook does not claim remote repository, CI, pilot, or production readiness by itself",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY" : "REMOTE_REPOSITORY_HANDOFF_RUNBOOK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Remote Repository Handoff Runbook Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the remote repository handoff runbook exists and covers source-control commands, CI, release provenance, redaction, evidence collection, hard stops, and boundary language. It does not prove a remote repository exists.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY` means a technical handoff procedure exists.",
  "- It does not mean `REMOTE_REPOSITORY_EVIDENCE_READY`.",
  "- It does not mean `SOURCE_CONTROL_READY`.",
  "- It does not prove a remote repository, branch protection, team access, or CI run URL.",
  "- It does not authorize external pilot, deployment, WeChat release, or production readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Remote repository handoff runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
