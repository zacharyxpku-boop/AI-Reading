import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-remote-repository-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-remote-repository-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-remote-repository-evidence-gate.md");
const enforce = process.argv.includes("--enforce");

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function hasMetadataValue(text, label) {
  return new RegExp(`^- ${label}:\\s*\\S+`, "im").test(text);
}

function markdownCells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

function rowStatus(text, item, expected) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  return Boolean(line && new RegExp(`\\|\\s*${expected}\\s*\\|`, "i").test(line) && !/TODO|Missing/i.test(line));
}

function repositoryRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, redactedValueOrReference, evidenceFile, status] = cells;
  return Boolean(
    cells.length >= 4 &&
      redactedValueOrReference &&
      evidenceFile &&
      /^Ready$/i.test(status),
  );
}

function evidenceRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|sample only|template only|draft|pending|not yet pushed|not yet run|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, reviewer, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      /remote|origin|commit|branch|ci|workflow|run|artifact|access|permission|review|ticket|evidence|report/i.test(evidenceReference ?? "") &&
      reviewer &&
      /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") &&
      /^Ready$/i.test(status ?? ""),
  );
}

function rowStatusAny(text, item, expectedValues) {
  return expectedValues.some((expected) => rowStatus(text, item, expected));
}

function gateActualResult(text, gate, expected) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${gate} |`));
  if (!line || /TODO|Missing|UNKNOWN/i.test(line)) return false;
  const cells = markdownCells(line);
  const actualResult = cells[2] ?? "";
  return actualResult === `\`${expected}\`` || actualResult === expected;
}

const template = readFile(templatePath);
const evidence = readFile(evidencePath);

const requiredTemplateSections = [
  "Submission Metadata",
  "Remote Repository Evidence",
  "Remote Origin Evidence",
  "Commit and Branch Evidence",
  "CI Run Evidence",
  "Team Access Evidence",
  "Required Command Outputs",
  "Required Gate Results",
  "Redaction Checklist",
  "Forbidden Content",
];

const repositoryItems = [
  "Approved remote origin URL",
  "Main branch pushed",
  "Handoff commit exists on remote",
  "Technical team has repository access",
  "Branch protection or review rule configured",
  "CI workflow visible on remote",
  "Successful CI run URL",
  "Readiness report artifact available",
];

const remoteOriginEvidenceItems = [
  "Approved remote provider and organization",
  "Origin URL matches approved repository",
  "Remote repository visibility confirmed",
  "Default branch is main",
];

const commitBranchEvidenceItems = [
  "Local handoff commit hash",
  "Remote main branch contains handoff commit",
  "Clean working tree captured after handoff commit",
  "Protected branch rule evidence",
];

const ciRunEvidenceItems = [
  "CI workflow file exists on remote",
  "Successful CI run URL",
  "CI run commit matches handoff commit",
  "CI artifact or log retention reference",
];

const teamAccessEvidenceItems = [
  "Technical owner access approved",
  "Reviewer or maintainer role assigned",
  "Access invite acceptance confirmed",
  "Handoff receipt confirmation recorded",
];

const requiredCommands = [
  "git remote -v",
  "git branch --show-current",
  "git rev-parse HEAD",
  "git status --short",
  "git ls-remote --heads origin main",
  "verify-ci-readiness.mjs",
];

const requiredGates = [
  ["Source control readiness gate", "SOURCE_CONTROL_READY"],
  ["CI workflow readiness gate", "CI_WORKFLOW_READY"],
  ["Release provenance report", "RELEASE_PROVENANCE_RECORDED"],
];

const redactionItems = [
  "Personal GitHub account email",
  "Private access token",
  "Invite-only collaborator list beyond role names",
  "CI logs containing secrets",
  "Deployment secrets",
];

const forbiddenPatterns = [
  /ghp_[A-Za-z0-9_]{20,}/,
  /github_pat_[A-Za-z0-9_]+/,
  /-----BEGIN (?:OPENSSH|RSA|EC|DSA) PRIVATE KEY-----/,
  /AWS_SECRET_ACCESS_KEY|ALIYUN_ACCESS_KEY_SECRET|TENCENT_SECRET_KEY/i,
  /DATABASE_URL\s*=\s*\S+/i,
  /JWT_SECRET\s*=\s*\S+/i,
  /WECHAT_APP_SECRET\s*=\s*\S+/i,
  /\b1[3-9]\d{9}\b/,
  /sample only|template only|draft|pending access|not yet pushed|not yet run|to be confirmed|TBC/i,
  /screenshot only|manual note only|local only|local commit only|ci template only|fake remote/i,
];

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, repositoryItems) &&
  includesAll(template, remoteOriginEvidenceItems) &&
  includesAll(template, commitBranchEvidenceItems) &&
  includesAll(template, ciRunEvidenceItems) &&
  includesAll(template, teamAccessEvidenceItems) &&
  includesAll(template, requiredCommands) &&
  requiredGates.every(([, expected]) => template.includes(expected)) &&
  includesAll(template, redactionItems) &&
  includesAll(template, ["sample-only", "local commit only", "CI template only", "fake remote"]);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Repository owner", "Related handoff commit"].every((label) => hasMetadataValue(evidence, label));
const repositoryEvidenceReady = evidenceExists && repositoryItems.every((item) => repositoryRowReady(evidence, item));
const remoteOriginEvidenceReady = evidenceExists && remoteOriginEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const commitBranchEvidenceReady = evidenceExists && commitBranchEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const ciRunEvidenceReady = evidenceExists && ciRunEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const teamAccessEvidenceReady = evidenceExists && teamAccessEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const commandsPresent = evidenceExists && requiredCommands.every((command) => evidence.includes(command));
const gateResultsReady = evidenceExists && requiredGates.every(([gate, expected]) => gateActualResult(evidence, gate, expected));
const redactionReady = evidenceExists && redactionItems.every((item) => rowStatusAny(evidence, item, ["Redacted", "Not Applicable"]));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent = evidenceExists && !forbiddenPatterns.some((pattern) => pattern.test(evidence));

const checks = [
  check(
    "template-ready",
    "Remote repository evidence template exists and covers required sections",
    templateReady,
    templateReady ? "Template covers metadata, repository evidence, commands, gates, redaction, and forbidden content." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled remote repository evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-remote-repository-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-remote-repository-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitted by, role, date, repository owner, and related handoff commit are present." : "Submission metadata is missing.",
  ),
  check(
    "repository-evidence-ready",
    "Remote repository evidence rows are ready with references",
    repositoryEvidenceReady,
    repositoryEvidenceReady ? "All remote repository rows are marked Ready and include redacted value/reference plus evidence file." : "One or more remote repository rows is missing Ready status, redacted value/reference, or evidence file.",
  ),
  check(
    "remote-origin-evidence-ready",
    "Remote origin evidence is traceable and reviewed",
    remoteOriginEvidenceReady,
    remoteOriginEvidenceReady ? "Remote origin rows include evidence references, reviewers, dates, and Ready status." : "One or more remote origin rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "commit-branch-evidence-ready",
    "Commit and branch evidence is traceable and reviewed",
    commitBranchEvidenceReady,
    commitBranchEvidenceReady ? "Commit/branch rows include evidence references, reviewers, dates, and Ready status." : "One or more commit/branch rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "ci-run-evidence-ready",
    "CI run evidence is traceable and reviewed",
    ciRunEvidenceReady,
    ciRunEvidenceReady ? "CI run rows include evidence references, reviewers, dates, and Ready status." : "One or more CI run rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "team-access-evidence-ready",
    "Technical team access evidence is traceable and reviewed",
    teamAccessEvidenceReady,
    teamAccessEvidenceReady ? "Team access rows include evidence references, reviewers, dates, and Ready status." : "One or more team access rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "commands-present",
    "Required command outputs are present",
    commandsPresent,
    commandsPresent ? "All required command labels are present." : "One or more required command output blocks is missing.",
  ),
  check(
    "gate-results-ready",
    "Required source, CI, and provenance gates passed",
    gateResultsReady,
    gateResultsReady ? "Required source-control, CI, and provenance gate rows contain the required labels." : "One or more required gate result rows is missing or not ready.",
  ),
  check(
    "redaction-ready",
    "Secrets and private account data are redacted",
    redactionReady,
    redactionReady ? "All required redaction rows are marked Redacted or Not Applicable." : "One or more redaction rows is incomplete.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "no-forbidden-content",
    "Filled evidence does not include tokens, private keys, secrets, or raw phone numbers",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden repository evidence patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "REMOTE_REPOSITORY_EVIDENCE_READY" : "REMOTE_REPOSITORY_EVIDENCE_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Remote Repository Evidence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether shareable remote repository and CI evidence has been submitted. It does not create a remote repository, grant access, run CI, deploy services, or prove pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-remote-repository-evidence.md` from the template.",
  "- Mark all remote repository rows as exact `Ready` and include both a redacted value/reference and an evidence file.",
  "- Provide traceable remote-origin evidence for approved provider/organization, repository URL, visibility, default branch, reviewer, and date.",
  "- Provide traceable commit/branch evidence for local handoff commit, remote main branch containing that commit, clean working tree, branch protection, reviewer, and date.",
  "- Provide traceable CI evidence for workflow file on remote, successful CI run URL, matching commit, artifact/log retention, reviewer, and date.",
  "- Provide traceable team-access evidence for technical owner access, maintainer/reviewer role, invite acceptance, handoff receipt, reviewer, and date.",
  "- Include redacted command output for remote, branch, commit, clean status, remote main branch, and CI readiness gate.",
  "- Record `SOURCE_CONTROL_READY`, `CI_WORKFLOW_READY`, and `RELEASE_PROVENANCE_RECORDED`.",
  "- Redact personal account details, access tokens, CI secrets, deployment credentials, and unrelated private repository data.",
  "- Keep sample-only, template-only, draft, local-only, local-commit-only, CI-template-only, fake-remote, screenshot-only, manual-note-only, pending-access, not-yet-pushed, and not-yet-run evidence out of the file.",
  "- Rerun this gate and then rerun `scripts\\verify.ps1`.",
  "",
  "## Boundary",
  "",
  "Do not treat local git commits or CI templates as shareable technical-team handoff evidence while this gate is `REMOTE_REPOSITORY_EVIDENCE_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Remote repository evidence status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
