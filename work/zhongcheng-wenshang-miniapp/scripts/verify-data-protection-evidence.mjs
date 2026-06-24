import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-data-protection-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-data-protection-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-data-protection-evidence-gate.md");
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

function dataProtectionRowReady(text, item) {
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
  if (!line || /TODO|Missing|sample only|template only|draft|pending|not yet tested|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, reviewer, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      /evidence|report|artifact|record|query|drill|request|audit|review|runbook/i.test(evidenceReference ?? "") &&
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
  "Data Protection Evidence",
  "Restore Drill Evidence",
  "PII Lifecycle Evidence",
  "Incident Response Evidence",
  "Required Commands",
  "Required Gate Results",
  "Redaction Checklist",
  "Forbidden Content",
];

const protectionItems = [
  "Approved backup policy for trial database",
  "Backup schedule and retention period confirmed",
  "Restore drill completed on non-production database",
  "Backup restore evidence packet completed",
  "RTO and RPO accepted by business and technical owners",
  "Monitoring and alerting owner configured",
  "API error and health monitoring configured",
  "Audit log retention period approved",
  "PII export/download tracking process approved",
  "PII access expiry and role revocation process approved",
  "Data deletion and correction request process approved",
  "Incident response contact and escalation path approved",
  "Evidence redaction review completed",
];

const restoreDrillItems = [
  "Restore drill date",
  "Source backup reference",
  "Non-production restore target",
  "Validation query evidence",
  "Measured RTO",
  "Measured RPO",
  "Cleanup confirmation",
];

const piiLifecycleItems = [
  "PII access request sample",
  "PII access approval reviewer",
  "PII access expiry",
  "PII role revocation",
  "Data deletion request workflow",
  "Data correction request workflow",
  "PII export audit trail",
];

const incidentResponseItems = [
  "Incident owner",
  "Escalation channel",
  "Response drill date",
  "Notification decision rule",
  "Post-incident review owner",
];

const requiredCommands = [
  "npm.cmd run verify:trial-backend",
  "npm.cmd run verify:trial-smoke",
  "npm.cmd run verify:backup-restore-evidence-pack",
  "node .\\scripts\\verify-technical-deployment-evidence.mjs",
  "node .\\scripts\\verify-legal-privacy-signoff.mjs",
  "node .\\scripts\\verify-data-protection-evidence.mjs",
];

const requiredGates = [
  ["Backend environment gate", "TRIAL_BACKEND_READY"],
  ["Remote API smoke gate", "TRIAL_API_SMOKE_READY"],
  ["Backup restore evidence pack gate", "BACKUP_RESTORE_EVIDENCE_PACK_READY"],
  ["Technical deployment evidence gate", "TECHNICAL_DEPLOYMENT_EVIDENCE_READY"],
  ["Legal/privacy sign-off gate", "LEGAL_PRIVACY_SIGNOFF_READY"],
];

const redactionItems = [
  "Database URL and password",
  "Backup storage URL or bucket name if private",
  "Cloud account IDs beyond approved owner names",
  "Access tokens or API keys",
  "Raw phone numbers",
  "openid / unionid / session_key",
  "Raw audit log rows containing personal data",
  "Private incident contact phone/email",
];

const forbiddenPatterns = [
  /postgres(?:ql)?:\/\/[^:\s]+:[^@\s]+@/i,
  /DATABASE_URL\s*=\s*\S+/i,
  /backup[_-]?(?:key|secret|token|password)\s*[:=]\s*\S+/i,
  /(?:access[_-]?token|api[_-]?key|jwt[_-]?secret)\s*[:=]\s*[A-Za-z0-9._-]{12,}/i,
  /session_key\s*[:=]\s*[A-Za-z0-9+/=_-]{8,}/i,
  /(?:openid|unionid)\s*[:=]\s*[A-Za-z0-9_-]{8,}/i,
  /\b1[3-9]\d{9}\b/,
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  /localhost|127\.0\.0\.1|memory mode|DATA_STORE\s*=\s*memory/i,
  /sample only|template only|draft|pending drill|not yet tested|to be confirmed|TBC/i,
  /screenshot only|manual note only|skipped test|fake restore|mock backup/i,
];

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, protectionItems) &&
  includesAll(template, restoreDrillItems) &&
  includesAll(template, piiLifecycleItems) &&
  includesAll(template, incidentResponseItems) &&
  includesAll(template, requiredCommands) &&
  requiredGates.every(([, expected]) => template.includes(expected)) &&
  includesAll(template, redactionItems) &&
  includesAll(template, ["sample-only", "pending drill", "screenshot-only", "fake restore"]);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Trial environment", "Data protection owner", "Incident response owner"].every((label) =>
    hasMetadataValue(evidence, label),
  );
const protectionEvidenceReady = evidenceExists && protectionItems.every((item) => dataProtectionRowReady(evidence, item));
const restoreDrillEvidenceReady = evidenceExists && restoreDrillItems.every((item) => evidenceRowReady(evidence, item));
const piiLifecycleEvidenceReady = evidenceExists && piiLifecycleItems.every((item) => evidenceRowReady(evidence, item));
const incidentResponseEvidenceReady = evidenceExists && incidentResponseItems.every((item) => evidenceRowReady(evidence, item));
const commandsPresent = evidenceExists && requiredCommands.every((command) => evidence.includes(command));
const gateResultsReady = evidenceExists && requiredGates.every(([gate, expected]) => gateActualResult(evidence, gate, expected));
const redactionReady = evidenceExists && redactionItems.every((item) => rowStatusAny(evidence, item, ["Redacted", "Not Applicable"]));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent = evidenceExists && !forbiddenPatterns.some((pattern) => pattern.test(evidence));

const checks = [
  check(
    "template-ready",
    "Data protection evidence template exists and covers required sections",
    templateReady,
    templateReady ? "Template covers metadata, backup, restore, monitoring, retention, PII handling, incident response, commands, gates, redaction, and forbidden content." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled data protection evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-data-protection-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-data-protection-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitter, role, date, trial environment, data protection owner, and incident response owner are present." : "Submission metadata is missing.",
  ),
  check(
    "protection-evidence-ready",
    "Data protection rows are ready with references",
    protectionEvidenceReady,
    protectionEvidenceReady ? "All data protection rows are marked Ready and include redacted value/reference plus evidence file." : "One or more data protection evidence rows is missing Ready status, redacted value/reference, or evidence file.",
  ),
  check(
    "restore-drill-evidence-ready",
    "Restore drill evidence is traceable and reviewed",
    restoreDrillEvidenceReady,
    restoreDrillEvidenceReady ? "Restore drill rows include evidence references, reviewers, dates, and Ready status." : "One or more restore drill rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "pii-lifecycle-evidence-ready",
    "PII lifecycle evidence is traceable and reviewed",
    piiLifecycleEvidenceReady,
    piiLifecycleEvidenceReady ? "PII lifecycle rows include evidence references, reviewers, dates, and Ready status." : "One or more PII lifecycle rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "incident-response-evidence-ready",
    "Incident response evidence is traceable and reviewed",
    incidentResponseEvidenceReady,
    incidentResponseEvidenceReady ? "Incident response rows include evidence references, reviewers, dates, and Ready status." : "One or more incident response rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "commands-present",
    "Required command outputs are present",
    commandsPresent,
    commandsPresent ? "All required command labels are present." : "One or more required command output blocks is missing.",
  ),
  check(
    "gate-results-ready",
    "Required backend, smoke, deployment, and legal gates passed",
    gateResultsReady,
    gateResultsReady ? "Required gate rows contain the required ready labels." : "One or more required gate result rows is missing or not ready.",
  ),
  check(
    "redaction-ready",
    "Secrets, PII, private storage, and private contacts are redacted",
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
    "Filled evidence does not include secrets, raw PII, private backup paths, local-only proof, or memory-mode proof",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden data-protection evidence patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "DATA_PROTECTION_EVIDENCE_READY" : "DATA_PROTECTION_EVIDENCE_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Data Protection Evidence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether redacted data-protection evidence has been submitted for a controlled trial. It does not create backups, restore databases, configure monitoring, approve privacy policy, or prove pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-data-protection-evidence.md` from the template.",
  "- Mark all data-protection rows as `Ready` and include both a redacted value/reference and an evidence file.",
  "- Provide traceable restore drill evidence with source backup reference, non-production target, validation query evidence, measured RTO/RPO, cleanup confirmation, reviewer, and date.",
  "- Provide traceable PII lifecycle evidence for access request, reviewer approval, expiry, role revocation, deletion/correction workflow, export audit trail, reviewer, and date.",
  "- Provide traceable incident response evidence for owner, escalation channel, response drill date, notification decision rule, post-incident review owner, reviewer, and date.",
  "- Include redacted command outputs for backend, remote smoke, technical deployment evidence, legal/privacy sign-off, and this gate.",
  "- Record `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`, and `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- Redact database URLs, backup storage details, cloud IDs, tokens, raw phone/openid/unionid/session_key, raw audit log rows, and private incident contacts.",
  "- Keep localhost, memory-mode, skipped-test, unredacted screenshot, sample-only, template-only, draft, pending-drill, not-yet-tested, screenshot-only, manual-note-only, fake-restore, and mock-backup evidence out of the file.",
  "- Rerun this gate and then rerun `scripts\\verify.ps1`.",
  "",
  "## Boundary",
  "",
  "Do not collect real restaurant or hotel owner personal data in a pilot while this gate is `DATA_PROTECTION_EVIDENCE_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Data protection evidence status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
