import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-backup-restore-drill-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function hasAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const drill = read("docs/backup-restore-drill.md");
const dataProtectionRunbook = read("docs/data-protection-trial-runbook.md");
const dbReadme = read("db/README.md");
const packageJson = JSON.parse(read("package.json") || "{}");

const requiredSections = [
  "Hard Stop Conditions",
  "Required Inputs",
  "Drill Command Shape",
  "Validation Queries",
  "Required Evidence Rows",
  "RTO/RPO Record",
  "Cleanup",
  "Gate Boundary",
];

const requiredMarkers = [
  "pg_dump",
  "pg_restore",
  "RESTORE_DATABASE_URL",
  "npm.cmd run db:migrate",
  "npm.cmd run verify:postgres",
  "schema_migrations",
  "pii_access_requests",
  "pii_access_grants",
  "data_rights_requests",
  "RTO",
  "RPO",
  "DATA_PROTECTION_EVIDENCE_READY",
  "BACKUP_RESTORE_DRILL_PACK_READY",
];

const forbiddenPositiveClaims = [
  /\bBACKUP_RESTORE_DRILL_PACK_READY means backups are configured\b/i,
  /\bBACKUP_RESTORE_DRILL_PACK_READY means .*restore drill has already passed\b/i,
  /\bBACKUP_RESTORE_DRILL_PACK_READY means .*real owner data can be collected\b/i,
  /\bproduction-ready\b/i,
];

const forbiddenHits = forbiddenPositiveClaims
  .map((pattern, index) => ({ pattern: pattern.source, hit: forbiddenPositiveClaims[index].test(drill) }))
  .filter((entry) => entry.hit)
  .map((entry) => entry.pattern);

const checks = [
  check(
    "drill-doc-exists",
    "Backup restore drill pack exists",
    Boolean(drill),
    drill ? "docs/backup-restore-drill.md exists." : "Missing docs/backup-restore-drill.md.",
  ),
  check(
    "sections-ready",
    "Drill pack contains required sections",
    requiredSections.every((section) => drill.includes(`## ${section}`)),
    "Pack must cover hard stops, inputs, commands, validation queries, evidence rows, RTO/RPO, cleanup, and boundary.",
  ),
  check(
    "markers-ready",
    "Drill pack covers PostgreSQL restore and evidence markers",
    hasAll(drill, requiredMarkers),
    "Pack must cover pg_dump/pg_restore or provider equivalent, restore URL, migration/test commands, validation tables, RTO/RPO, and evidence boundary.",
  ),
  check(
    "data-protection-link",
    "Data protection runbook links the backup restore drill pack",
    hasAll(dataProtectionRunbook, ["docs/backup-restore-drill.md", "BACKUP_RESTORE_DRILL_PACK_READY"]),
    "Data protection runbook must route teams to this technical drill pack without treating it as real evidence.",
  ),
  check(
    "db-readme-boundary",
    "Database README keeps backup restore as a separate real-evidence requirement",
    hasAll(dbReadme, ["backup", "restore", "not evidence of production database readiness"]),
    "Database README must keep local database work separate from real backup/restore readiness.",
  ),
  check(
    "package-script",
    "package.json exposes backup restore drill verifier",
    Boolean(packageJson.scripts?.["verify:backup-restore-drill"] && packageJson.scripts?.["verify:backup-restore-drill:enforce"]),
    "package.json must expose verify:backup-restore-drill and enforce variant.",
  ),
  check(
    "no-positive-readiness-claims",
    "Drill pack avoids positive production or evidence claims",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden positive readiness claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "BACKUP_RESTORE_DRILL_PACK_READY" : "BACKUP_RESTORE_DRILL_PACK_INCOMPLETE";

const lines = [
  "# Zhongcheng Wenshang Backup Restore Drill Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate proves only that a technical backup/restore rehearsal pack exists and is wired into the handoff. It does not prove backups, a restore drill, RTO/RPO acceptance, monitoring, legal approval, or real pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- PASS means the technical team has a repeatable drill checklist to prepare evidence.",
  "- PASS does not mean `DATA_PROTECTION_EVIDENCE_READY`.",
  "- Do not collect real restaurant or hotel owner personal data until real data-protection evidence and final readiness gates pass.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Backup restore drill status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
