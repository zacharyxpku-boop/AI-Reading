import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-migration-rollback-runbook-gate.md");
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

const runbook = read("docs/migration-rollback-runbook.md");
const packageJson = JSON.parse(read("package.json") || "{}");
const trialDeploymentHandoff = read("docs/trial-deployment-handoff.md");
const goLivePack = readWorkspace("outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md");

const requiredSections = [
  "## Scope",
  "## Hard Stop Conditions",
  "## Pre-Migration Checklist",
  "## Forward Migration Procedure",
  "## Post-Migration Validation Queries",
  "## Rollback Decision Tree",
  "## Rollback Procedure",
  "## Evidence Record",
  "## Boundary",
];

const requiredMarkers = [
  "MIGRATION_ROLLBACK_RUNBOOK_READY_NOT_DEPLOYED",
  "npm.cmd run db:migrate",
  "npm.cmd run verify:database-handoff",
  "npm.cmd run verify:backup-restore-drill",
  "npm.cmd run verify:trial-backend",
  "npm.cmd run verify:trial-smoke",
  "schema_migrations",
  "pii_access_requests",
  "pii_access_grants",
  "data_rights_requests",
  "Do not edit an already-applied migration file",
  "last approved backup",
  "No approved backup exists",
  "not prove that a real trial database exists",
  "NOT_READY_FOR_REAL_PILOT",
];

const checks = [
  check(
    "runbook-exists",
    "Migration rollback runbook exists",
    Boolean(runbook),
    runbook ? "docs/migration-rollback-runbook.md exists." : "Missing docs/migration-rollback-runbook.md.",
  ),
  check(
    "required-sections",
    "Runbook contains required operational sections",
    includesAll(runbook, requiredSections),
    "Runbook must cover scope, hard stops, pre-checks, forward migration, validation, rollback, evidence, and boundary.",
  ),
  check(
    "required-markers",
    "Runbook contains required commands, tables, and boundaries",
    includesAll(runbook, requiredMarkers),
    "Runbook must name migration commands, schema ledger, privacy tables, backup boundary, and non-pilot-ready status.",
  ),
  check(
    "package-scripts",
    "Package exposes migration rollback runbook verifier",
    packageJson.scripts?.["verify:migration-rollback-runbook"] === "node scripts/verify-migration-rollback-runbook.mjs" &&
      packageJson.scripts?.["verify:migration-rollback-runbook:enforce"] === "node scripts/verify-migration-rollback-runbook.mjs --enforce" &&
      String(packageJson.scripts?.verify || "").includes("verify-migration-rollback-runbook.mjs"),
    "package.json must expose normal and enforce commands and include the gate in npm verify.",
  ),
  check(
    "deployment-handoff-reference",
    "Trial deployment handoff references rollback runbook",
    includesAll(trialDeploymentHandoff, [
      "docs/migration-rollback-runbook.md",
      "MIGRATION_ROLLBACK_RUNBOOK_READY",
      "npm.cmd run verify:migration-rollback-runbook",
    ]),
    "docs/trial-deployment-handoff.md must route migration rollback preparation before real deployment.",
  ),
  check(
    "go-live-pack-reference",
    "Technical go-live pack references migration rollback gate",
    includesAll(goLivePack, [
      "MIGRATION_ROLLBACK_RUNBOOK_READY",
      "npm.cmd run verify:migration-rollback-runbook",
      "zhongcheng-wenshang-migration-rollback-runbook-gate.md",
    ]),
    "Technical go-live handoff pack must include migration rollback command and gate status.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "MIGRATION_ROLLBACK_RUNBOOK_READY" : "MIGRATION_ROLLBACK_RUNBOOK_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang Migration Rollback Runbook Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the API repository contains a reviewable PostgreSQL migration rollback runbook and command wiring. It does not connect to a real database, run a production migration, or prove backup/restore success.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- PASS means the technical team has a migration rollback procedure, evidence checklist, and automated structural gate.",
  "- PASS does not mean the trial database has been migrated, restored, deployed, monitored, or legally approved.",
  "- Real pilot readiness still requires source control, deployed backend, PostgreSQL, WeChat, data-protection, legal/privacy, operations, and metrics evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Migration rollback runbook status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
