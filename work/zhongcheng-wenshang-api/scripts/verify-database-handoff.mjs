import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-database-handoff-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, status, evidence) {
  return { id, label, status, evidence };
}

const packageJson = JSON.parse(read("package.json") || "{}");
const dbReadme = read("db/README.md");
const migrationRunner = read("src/data/migrationRunner.mjs");
const postgresIntegrationTest = read("tests/postgresIntegration.test.mjs");
const localPostgresVerifier = read("scripts/verify-postgres-local.mjs");
const trialDeploymentHandoff = read("docs/trial-deployment-handoff.md");
const migrations = fs
  .readdirSync(path.join(root, "db", "migrations"))
  .filter((file) => file.endsWith(".sql"))
  .sort();
const seedFiles = fs
  .readdirSync(path.join(root, "db", "seeds"))
  .filter((file) => file.endsWith(".sql"))
  .sort();

const expectedMigrations = [
  "001_initial_schema.sql",
  "002_privacy_consent.sql",
  "003_pii_access_requests.sql",
  "004_pii_access_grants.sql",
  "005_data_rights_requests.sql",
];

const migrationText = Object.fromEntries(
  expectedMigrations.map((file) => [file, read(`db/migrations/${file}`)]),
);

const checks = [
  check(
    "migration-files",
    "Expected migration files exist in deterministic order",
    expectedMigrations.every((file, index) => migrations[index] === file) ? "PASS" : "FAIL",
    `Found migrations: ${migrations.join(", ") || "(none)"}`,
  ),
  check(
    "migration-runner",
    "Migration runner records schema_migrations and wraps each file in a transaction",
    includesAll(migrationRunner, ["schema_migrations", "applyMigrations", "BEGIN", "COMMIT", "ROLLBACK", "INSERT INTO schema_migrations"])
      ? "PASS"
      : "FAIL",
    "src/data/migrationRunner.mjs must record applied migrations and rollback failed files.",
  ),
  check(
    "seed-runner",
    "Seed runner exists but is separate from migrations",
    packageJson.scripts?.["db:seed"] === "node scripts/db-seed.mjs" && exists("scripts/db-seed.mjs") && seedFiles.includes("001_dev_seed.sql")
      ? "PASS"
      : "FAIL",
    `Seed files: ${seedFiles.join(", ") || "(none)"}`,
  ),
  check(
    "package-scripts",
    "Database scripts are exposed in package.json",
    ["db:migrate", "db:seed", "verify:postgres", "verify:postgres:local", "verify:database-handoff"].every((script) => packageJson.scripts?.[script])
      ? "PASS"
      : "FAIL",
    "package.json must expose migrate, seed, Postgres verification, local Postgres, and database handoff commands.",
  ),
  check(
    "schema-coverage",
    "Initial schema covers MVP tables and audit/attribution structures",
    includesAll(migrationText["001_initial_schema.sql"], [
      "CREATE TABLE users",
      "CREATE TABLE activities",
      "CREATE TABLE registrations",
      "CREATE TABLE course_leads",
      "CREATE TABLE conversions",
      "CREATE TABLE point_ledger",
      "CREATE TABLE attribution_events",
      "CREATE TABLE audit_logs",
    ])
      ? "PASS"
      : "FAIL",
    "001 migration must include core MVP and audit tables.",
  ),
  check(
    "privacy-and-pii-migrations",
    "Privacy consent, PII request, PII grant, and data rights migrations are present",
    includesAll(migrationText["002_privacy_consent.sql"], ["privacy_consent_at", "registrations", "course_leads", "organizer_applications"]) &&
      includesAll(migrationText["003_pii_access_requests.sql"], ["pii_access_requests", "requester_id", "reviewed_by"]) &&
      includesAll(migrationText["004_pii_access_grants.sql"], ["pii_access_grants", "expires_at", "revoked_at", "grantee_id"]) &&
      includesAll(migrationText["005_data_rights_requests.sql"], ["data_rights_requests", "requester_id", "handled_by", "requested_change"])
      ? "PASS"
      : "FAIL",
    "Database must persist privacy consent, PII requests, scoped grants, expiry, revocation, and data deletion/correction request evidence.",
  ),
  check(
    "local-postgres-path",
    "Local PostgreSQL verification path runs Docker, migrations, seeds, and integration test",
    includesAll(localPostgresVerifier, ["docker", "compose", "db-migrate.mjs", "db-seed.mjs", "postgresIntegration.test.mjs"]) &&
      includesAll(postgresIntegrationTest, ["applyMigrations", "applySeeds", "repositoryMode", "postgres"])
      ? "PASS"
      : "FAIL",
    "Local Postgres verifier must exercise the same migration and seed commands as handoff.",
  ),
  check(
    "handoff-doc",
    "Deployment handoff names migration command and required evidence",
    includesAll(trialDeploymentHandoff, ["npm.cmd run db:migrate", "schema_migrations", "Applied migration list", "Do not seed fake production users"])
      ? "PASS"
      : "FAIL",
    "docs/trial-deployment-handoff.md must define production migration order and seed boundary.",
  ),
  check(
    "db-readme-boundary",
    "Database README states local handoff boundary and production evidence gap",
    includesAll(dbReadme, ["DATABASE_HANDOFF_READY", "not evidence of production database readiness", "005_data_rights_requests.sql", "npm.cmd run db:migrate"])
      ? "PASS"
      : "FAIL",
    "db/README.md must distinguish migration handoff readiness from real cloud database evidence.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "DATABASE_HANDOFF_READY" : "DATABASE_HANDOFF_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Database Handoff Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the API repository contains a repeatable PostgreSQL migration, seed, and local integration handoff. It does not connect to a cloud database, prove backup/restore, or approve real owner data collection.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- PASS means the technical team has a deterministic database migration/seed handoff path and local PostgreSQL verification command.",
  "- PASS does not mean the trial database has been provisioned, migrated, backed up, restored, monitored, or legally approved.",
  "- Real pilot readiness still requires technical deployment evidence, data-protection evidence, legal/privacy sign-off, and remote smoke gates.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Database handoff status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
