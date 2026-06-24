import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-backup-restore-evidence-template.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-backup-restore-evidence-pack-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function readWorkspace(relativePath) {
  const filePath = path.join(workspaceRoot, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const template = fs.existsSync(templatePath) ? fs.readFileSync(templatePath, "utf8") : "";
const backupRestoreDrill = read("docs/backup-restore-drill.md");
const dataProtectionRunbook = read("docs/data-protection-trial-runbook.md");
const dataProtectionTemplate = readWorkspace("outputs/zhongcheng-wenshang-data-protection-evidence-template.md");
const packageJson = JSON.parse(read("package.json") || "{}");

const requiredSections = [
  "## Submission Metadata",
  "## Drill Preconditions",
  "## Drill Command Evidence",
  "## Validation Query Evidence",
  "## RTO/RPO Evidence",
  "## Cleanup And Redaction Evidence",
  "## Required Gate Results",
  "## Forbidden Evidence",
  "## Boundary",
];

const requiredMarkers = [
  "pg_dump",
  "pg_restore",
  "RESTORE_DATABASE_URL",
  "schema_migrations",
  "pii_access_requests",
  "pii_access_grants",
  "data_rights_requests",
  "Observed RTO",
  "Observed RPO",
  "Restored database destroyed or locked",
  "No raw PII or secrets retained in evidence",
  "BACKUP_RESTORE_DRILL_PACK_READY",
  "MIGRATION_ROLLBACK_RUNBOOK_READY",
  "DATA_PROTECTION_RUNBOOK_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "does not prove backup or restore readiness",
];

const forbiddenPositiveClaims = [
  /\bbackup restore evidence template proves backup readiness\b/i,
  /\bbackup restore evidence template proves restore readiness\b/i,
  /\bproduction-ready\b/i,
  /\breal owner data can be collected\b/i,
];

const forbiddenHits = forbiddenPositiveClaims
  .map((pattern) => pattern.source)
  .filter((source, index) => forbiddenPositiveClaims[index].test(template));

const checks = [
  check(
    "template-exists",
    "Backup restore evidence template exists",
    Boolean(template),
    template ? "outputs/zhongcheng-wenshang-backup-restore-evidence-template.md exists." : "Missing backup restore evidence template.",
  ),
  check(
    "sections-ready",
    "Template contains required evidence sections",
    includesAll(template, requiredSections),
    "Template must cover metadata, preconditions, command evidence, validation queries, RTO/RPO, cleanup, gates, forbidden evidence, and boundary.",
  ),
  check(
    "markers-ready",
    "Template covers PostgreSQL restore evidence, validation, cleanup, and gate markers",
    includesAll(template, requiredMarkers),
    "Template must name restore commands, validation tables, RTO/RPO, cleanup, redaction, and required gate labels.",
  ),
  check(
    "drill-links-template",
    "Backup restore drill pack routes teams to the evidence template",
    includesAll(backupRestoreDrill, ["zhongcheng-wenshang-backup-restore-evidence-template.md", "BACKUP_RESTORE_EVIDENCE_PACK_READY"]),
    "docs/backup-restore-drill.md must reference the evidence template and evidence-pack gate.",
  ),
  check(
    "data-protection-runbook-link",
    "Data protection runbook references backup restore evidence pack",
    includesAll(dataProtectionRunbook, ["zhongcheng-wenshang-backup-restore-evidence-template.md", "BACKUP_RESTORE_EVIDENCE_PACK_READY"]),
    "docs/data-protection-trial-runbook.md must link restore drill evidence collection to data-protection evidence.",
  ),
  check(
    "data-protection-template-link",
    "Data protection evidence template references backup restore evidence template",
    includesAll(dataProtectionTemplate, ["zhongcheng-wenshang-backup-restore-evidence-template.md", "BACKUP_RESTORE_EVIDENCE_PACK_READY"]),
    "Data protection evidence template must route restore drill evidence to this pack.",
  ),
  check(
    "package-script",
    "package.json exposes backup restore evidence pack verifier",
    packageJson.scripts?.["verify:backup-restore-evidence-pack"] === "node scripts/verify-backup-restore-evidence-pack.mjs" &&
      packageJson.scripts?.["verify:backup-restore-evidence-pack:enforce"] === "node scripts/verify-backup-restore-evidence-pack.mjs --enforce" &&
      String(packageJson.scripts?.verify || "").includes("verify-backup-restore-evidence-pack.mjs"),
    "package.json must expose normal and enforce commands and include the gate in npm verify.",
  ),
  check(
    "no-positive-readiness-claims",
    "Template avoids positive production or evidence claims",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "BACKUP_RESTORE_EVIDENCE_PACK_READY" : "BACKUP_RESTORE_EVIDENCE_PACK_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang Backup Restore Evidence Pack Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the repository contains a structured backup/restore evidence template and wiring from the technical drill pack into data-protection evidence. It does not run pg_dump, run pg_restore, prove a backup exists, prove restore success, or approve real owner data collection.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- PASS means the team has a structured evidence packet for a future real restore drill.",
  "- PASS does not mean `DATA_PROTECTION_EVIDENCE_READY`.",
  "- Real data-protection readiness still requires filled, redacted evidence from an approved non-production restore drill plus legal/privacy sign-off.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Backup restore evidence pack status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
