import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const requiredFiles = [
  "README.md",
  "package.json",
  ".env.local.example",
  ".env.trial.example",
  ".dockerignore",
  "Dockerfile",
  "docker-compose.yml",
  "docs/container-deployment.md",
  "docs/trial-config-handoff.md",
  "docs/backup-restore-drill.md",
  "docs/trial-deployment-handoff.md",
  "db/README.md",
  "db/migrations/001_initial_schema.sql",
  "db/migrations/002_privacy_consent.sql",
  "db/migrations/003_pii_access_requests.sql",
  "db/migrations/004_pii_access_grants.sql",
  "db/migrations/005_data_rights_requests.sql",
  "db/seeds/001_dev_seed.sql",
  "src/config/runtimeConfig.mjs",
  "src/data/repositoryContract.mjs",
  "src/domain/permissions.mjs",
  "src/data/inMemoryDatabase.mjs",
  "src/data/migrationRunner.mjs",
  "src/data/repositories.mjs",
  "src/data/postgresRepositories.mjs",
  "src/data/postgresPool.mjs",
  "src/data/repositoryFactory.mjs",
  "src/services/mvpService.mjs",
  "src/services/tokenService.mjs",
  "src/services/wechatCode2Session.mjs",
  "src/http/app.mjs",
  "src/http/security.mjs",
  "src/server.mjs",
  "scripts/db-migrate.mjs",
  "scripts/db-seed.mjs",
  "scripts/verify-postgres-local.mjs",
  "scripts/verify-database-handoff.mjs",
  "scripts/verify-api-contract-collection.mjs",
  "scripts/verify-wechat-login-chain.mjs",
  "scripts/verify-observability-handoff.mjs",
  "scripts/verify-http-security-headers.mjs",
  "scripts/verify-trial-config-handoff.mjs",
  "scripts/verify-backup-restore-drill.mjs",
  "scripts/verify-container-handoff.mjs",
  "scripts/verify-trial-backend.mjs",
  "scripts/verify-trial-smoke.mjs",
  "tests/auth.test.mjs",
  "tests/api.test.mjs",
  "tests/postgresIntegration.test.mjs",
  "tests/postgresRepository.test.mjs",
  "tests/rbac.test.mjs",
  "tests/runtimeConfig.test.mjs",
];

for (const file of requiredFiles) {
  const absolutePath = path.join(root, file);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Missing required file: ${file}`);
  }
  if (file.endsWith(".mjs")) {
    execFileSync(process.execPath, ["--check", absolutePath], { stdio: "pipe" });
  }
}

const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
if (!readme.includes("It is not production-ready")) {
  throw new Error("README must explicitly state that the API scaffold is not production-ready.");
}
if (!readme.includes("Do not use the in-memory repository for real users")) {
  throw new Error("README must explicitly reject in-memory repository for real users.");
}
if (!readme.includes("docs/trial-deployment-handoff.md")) {
  throw new Error("README must link the trial deployment handoff runbook.");
}
if (!readme.includes("docs/container-deployment.md") || !readme.includes("verify:container-handoff")) {
  throw new Error("README must link container deployment handoff and verifier.");
}

const trialDeploymentHandoff = fs.readFileSync(path.join(root, "docs/trial-deployment-handoff.md"), "utf8");
for (const marker of [
  "Hard Stop Conditions",
  "NODE_ENV",
  "DATA_STORE",
  "DATABASE_URL",
  "CORS_ORIGIN",
  "DEV_LOGIN_ENABLED",
  "WECHAT_APP_ID",
  "WECHAT_APP_SECRET",
  "JWT_SECRET",
  "docs/trial-config-handoff.md",
  "npm.cmd run verify:trial-config-handoff",
  "TRIAL_CONFIG_HANDOFF_READY",
  "npm.cmd run db:migrate",
  "npm.cmd run verify:trial-backend",
  "TRIAL_BACKEND_READY",
  "npm.cmd run verify:trial-smoke",
  "TRIAL_API_SMOKE_READY",
  "verify-trial-environment.mjs",
  "TRIAL_ENVIRONMENT_READY",
  "verify-wechat-evidence.mjs",
  "WECHAT_EVIDENCE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "NOT_READY_FOR_REAL_PILOT",
  "Rollback Plan",
  "Data Handling Rules",
]) {
  if (!trialDeploymentHandoff.includes(marker)) {
    throw new Error(`Trial deployment handoff missing required marker: ${marker}`);
  }
}

const migration = fs.readFileSync(path.join(root, "db/migrations/001_initial_schema.sql"), "utf8");
const privacyMigration = fs.readFileSync(path.join(root, "db/migrations/002_privacy_consent.sql"), "utf8");
const piiAccessMigration = fs.readFileSync(path.join(root, "db/migrations/003_pii_access_requests.sql"), "utf8");
const dataRightsMigration = fs.readFileSync(path.join(root, "db/migrations/005_data_rights_requests.sql"), "utf8");
for (const table of [
  "users",
  "members",
  "learning_items",
  "learning_completions",
  "activities",
  "share_links",
  "registrations",
  "checkins",
  "courses",
  "course_leads",
  "conversions",
  "point_ledger",
  "attribution_events",
  "organizer_applications",
  "audit_logs",
]) {
  if (!migration.includes(`CREATE TABLE ${table}`)) {
    throw new Error(`Migration missing table: ${table}`);
  }
}
for (const marker of [
  "CREATE TYPE user_role",
  "CREATE TYPE industry_type",
  "CHECK (member_price <= original_price)",
  "CREATE INDEX idx_audit_logs_actor_created_at",
  "UNIQUE (user_id, learning_item_id)",
  "UNIQUE (user_id, city)",
]) {
  if (!migration.includes(marker)) {
    throw new Error(`Migration missing required marker: ${marker}`);
  }
}
for (const marker of ["privacy_consent_at", "registrations", "course_leads", "organizer_applications"]) {
  if (!privacyMigration.includes(marker)) {
    throw new Error(`Privacy migration missing required marker: ${marker}`);
  }
}
for (const marker of ["pii_access_requests", "requester_id", "dataset", "fields", "reviewed_by", "CHECK (reviewed_by IS NULL OR reviewed_by <> requester_id)"]) {
  if (!piiAccessMigration.includes(marker)) {
    throw new Error(`PII access migration missing required marker: ${marker}`);
  }
}
for (const marker of [
  "data_rights_requests",
  "data_rights_request_type",
  "requester_id",
  "handled_by",
  "requested_change",
  "verification_note",
  "CHECK (requester_id <> handled_by)",
]) {
  if (!dataRightsMigration.includes(marker)) {
    throw new Error(`Data rights migration missing required marker: ${marker}`);
  }
}

const service = fs.readFileSync(path.join(root, "src/services/mvpService.mjs"), "utf8");
for (const marker of [
  "createLearningItem",
  "createActivity",
  "listRegistrations",
  "listOrganizerRegistrations",
  "completeLearning",
  "createShare",
  "resolveShareSource",
  "registerActivity",
  "checkInActivity",
  "assistCheckInActivity",
  "submitCourseLead",
  "listCourseLeads",
  "updateCourseLeadStatus",
  "recordConversion",
  "submitOrganizerApplication",
  "listOrganizerApplications",
  "reviewOrganizerApplication",
  "memberContribution",
  "attributionSummary",
  "listAuditLogs",
  "exportRegistrations",
  "exportCourseLeads",
  "normalizeExportFilters",
  "applyExportPrivacy",
  "publicUser",
  "user: publicUser(user)",
  "Do not expose WeChat session key",
  "maskPhone",
  "includePii",
  "requireActivePiiGrantIfNeeded",
  "Missing active PII access grant",
  "expiresAt",
  "assertPrivacyConsent",
  "Privacy consent is required",
  "createPiiAccessRequest",
  "listPiiAccessRequests",
  "reviewPiiAccessRequest",
  "revokePiiAccessGrant",
  "pii:request",
  "pii:review",
  "PII access request cannot be self-reviewed",
  "createDataRightsRequest",
  "listDataRightsRequests",
  "reviewDataRightsRequest",
  "dataRights:request",
  "dataRights:review",
  "Data rights request cannot be self-reviewed",
  "manual handling only",
  "findActiveGrant",
  "listOrganizerRegistrations(user)",
  "applyExportPrivacy(rows, { includePii: false })",
]) {
  if (!service.includes(marker)) {
    throw new Error(`MVP service missing marker: ${marker}`);
  }
}

const app = fs.readFileSync(path.join(root, "src/http/app.mjs"), "utf8");
for (const marker of ['"POST", "/learning-items"', '"POST", "/activities"', '"GET", "/shares/:sourceCode"', '"GET", "/registrations"', '"GET", "/organizer/registrations"', '"POST", "/organizer/registrations/:registrationId/check-in"', '"GET", "/course-leads"', '"PATCH", "/course-leads/:leadId/status"', '"GET", "/organizer-applications"', '"GET", "/pii-access-requests"', '"POST", "/pii-access-requests"', '"POST", "/pii-access-requests/:requestId/review"', '"POST", "/pii-access-grants/:grantId/revoke"', '"GET", "/data-rights-requests"', '"POST", "/data-rights-requests"', '"POST", "/data-rights-requests/:requestId/review"', '"GET", "/member/contribution"', '"GET", "/analytics/attribution"', '"GET", "/audit-logs"', '"GET", "/exports/registrations.csv"', '"GET", "/exports/course-leads.csv"', "createLearningItem", "createActivity"]) {
  if (!app.includes(marker)) {
    throw new Error(`HTTP app missing operator create route marker: ${marker}`);
  }
}
for (const marker of ["x-request-id", "api.access", "api.error", "durationMs", "repositoryMode", "Internal server error", "createSecurityHeaders", "x-content-type-options", "referrer-policy"]) {
  if (!app.includes(marker)) {
    throw new Error(`HTTP app missing observability marker: ${marker}`);
  }
}

const postgresRepository = fs.readFileSync(path.join(root, "src/data/postgresRepositories.mjs"), "utf8");
for (const marker of [
  "withTransaction",
  "BEGIN",
  "COMMIT",
  "ROLLBACK",
  "findBySourceCode",
  "INSERT INTO learning_items",
  "INSERT INTO activities",
  "listRegistrations",
  "listLeads",
  "updateStatus",
  "memberContribution",
  "attributionSummary",
  "audit_logs",
  "FROM organizer_applications",
  "INSERT INTO checkins",
  "INSERT INTO conversions",
  "INSERT INTO audit_logs",
  "privacy_consent_at",
  "pii_access_requests",
  "pii_access_grants",
  "piiAccess.request",
  "piiAccess.review",
  "piiAccess.revoke",
  "data_rights_requests",
  "dataRights.request",
  "dataRights.review",
  "findActiveGrant",
]) {
  if (!postgresRepository.includes(marker)) {
    throw new Error(`PostgreSQL repository missing required marker: ${marker}`);
  }
}

const runtimeConfig = fs.readFileSync(path.join(root, "src/config/runtimeConfig.mjs"), "utf8");
for (const marker of ["DATA_STORE", "DATABASE_URL", "WECHAT_APP_ID", "WECHAT_APP_SECRET", "JWT_SECRET", "CORS_ORIGIN", "DEV_LOGIN_ENABLED", "RATE_LIMIT_MAX", "AUTH_RATE_LIMIT_MAX", "postgres", "memory"]) {
  if (!runtimeConfig.includes(marker)) {
    throw new Error(`Runtime config missing required marker: ${marker}`);
  }
}

const security = fs.readFileSync(path.join(root, "src/http/security.mjs"), "utf8");
for (const marker of ["createCorsHeaders", "createRateLimiter", "getClientIp", "x-forwarded-for"]) {
  if (!security.includes(marker)) {
    throw new Error(`HTTP security module missing required marker: ${marker}`);
  }
}

const repositoryFactory = fs.readFileSync(path.join(root, "src/data/repositoryFactory.mjs"), "utf8");
for (const marker of ["createPostgresRepositories", "createPostgresPool", "Development-only in-memory repository"]) {
  if (!repositoryFactory.includes(marker)) {
    throw new Error(`Repository factory missing required marker: ${marker}`);
  }
}

const migrationRunner = fs.readFileSync(path.join(root, "src/data/migrationRunner.mjs"), "utf8");
for (const marker of ["schema_migrations", "applyMigrations", "applySeeds", "BEGIN", "COMMIT", "ROLLBACK"]) {
  if (!migrationRunner.includes(marker)) {
    throw new Error(`Migration runner missing required marker: ${marker}`);
  }
}

const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
for (const scriptName of ["db:migrate", "db:seed", "verify:postgres", "verify:postgres:local", "verify:database-handoff", "verify:database-handoff:enforce", "verify:api-contract", "verify:api-contract:enforce", "verify:wechat-login-chain", "verify:wechat-login-chain:enforce", "verify:observability-handoff", "verify:observability-handoff:enforce", "verify:http-security-headers", "verify:http-security-headers:enforce", "verify:trial-config-handoff", "verify:trial-config-handoff:enforce", "verify:backup-restore-drill", "verify:backup-restore-drill:enforce", "verify:trial-backend", "verify:trial-backend:enforce", "verify:trial-smoke", "verify:trial-smoke:enforce"]) {
  if (!packageJson.scripts?.[scriptName]) {
    throw new Error(`package.json missing script: ${scriptName}`);
  }
}

const composeFile = fs.readFileSync(path.join(root, "docker-compose.yml"), "utf8");
for (const marker of ["postgres:16-alpine", "zhongcheng_wenshang", "15432", "pg_isready"]) {
  if (!composeFile.includes(marker)) {
    throw new Error(`docker-compose.yml missing required marker: ${marker}`);
  }
}

const dockerfile = fs.readFileSync(path.join(root, "Dockerfile"), "utf8");
for (const marker of ["node:20-alpine", "npm ci --omit=dev", "NODE_ENV=production", "USER app", "HEALTHCHECK", "src/server.mjs"]) {
  if (!dockerfile.includes(marker)) {
    throw new Error(`Dockerfile missing required marker: ${marker}`);
  }
}

const dockerignore = fs.readFileSync(path.join(root, ".dockerignore"), "utf8");
for (const marker of ["node_modules", ".env", ".env.*", "!.env.trial.example"]) {
  if (!dockerignore.includes(marker)) {
    throw new Error(`.dockerignore missing required marker: ${marker}`);
  }
}

const containerDeployment = fs.readFileSync(path.join(root, "docs/container-deployment.md"), "utf8");
for (const marker of ["DATA_STORE=postgres", "DEV_LOGIN_ENABLED=false", "TRIAL_BACKEND_READY", "TRIAL_API_SMOKE_READY", "not proof that the backend has been deployed"]) {
  if (!containerDeployment.includes(marker)) {
    throw new Error(`Container deployment handoff missing required marker: ${marker}`);
  }
}

const containerHandoffVerifier = fs.readFileSync(path.join(root, "scripts/verify-container-handoff.mjs"), "utf8");
for (const marker of ["API_CONTAINER_HANDOFF_READY", "Dockerfile", ".dockerignore", "zhongcheng-wenshang-api-container-handoff-gate.md"]) {
  if (!containerHandoffVerifier.includes(marker)) {
    throw new Error(`Container handoff verifier missing required marker: ${marker}`);
  }
}

const envExample = fs.readFileSync(path.join(root, ".env.local.example"), "utf8");
for (const marker of ["DATA_STORE=postgres", "DATABASE_URL=postgres://", "CORS_ORIGIN=*", "DEV_LOGIN_ENABLED=true", "TRIAL_API_BASE_URL=", "TRIAL_EXPECTED_CORS_ORIGIN=", "WECHAT_APP_ID=", "JWT_SECRET="]) {
  if (!envExample.includes(marker)) {
    throw new Error(`.env.local.example missing required marker: ${marker}`);
  }
}

const localPostgresVerifier = fs.readFileSync(path.join(root, "scripts/verify-postgres-local.mjs"), "utf8");
for (const marker of ["docker", "compose", "db-migrate.mjs", "db-seed.mjs", "postgresIntegration.test.mjs"]) {
  if (!localPostgresVerifier.includes(marker)) {
    throw new Error(`Local PostgreSQL verifier missing required marker: ${marker}`);
  }
}

const databaseHandoffVerifier = fs.readFileSync(path.join(root, "scripts/verify-database-handoff.mjs"), "utf8");
for (const marker of ["DATABASE_HANDOFF_READY", "schema_migrations", "005_data_rights_requests.sql", "verify:postgres:local", "zhongcheng-wenshang-database-handoff-gate.md"]) {
  if (!databaseHandoffVerifier.includes(marker)) {
    throw new Error(`Database handoff verifier missing required marker: ${marker}`);
  }
}

const trialBackendVerifier = fs.readFileSync(path.join(root, "scripts/verify-trial-backend.mjs"), "utf8");
for (const marker of ["TRIAL_BACKEND_NOT_READY", "NODE_ENV", "DATA_STORE", "DATABASE_URL", "CORS_ORIGIN", "WECHAT_APP_ID", "JWT_SECRET", "zhongcheng-wenshang-trial-backend-gate.md"]) {
  if (!trialBackendVerifier.includes(marker)) {
    throw new Error(`Trial backend verifier missing required marker: ${marker}`);
  }
}

const trialSmokeVerifier = fs.readFileSync(path.join(root, "scripts/verify-trial-smoke.mjs"), "utf8");
for (const marker of ["TRIAL_API_SMOKE_NOT_READY", "TRIAL_API_BASE_URL", "TRIAL_EXPECTED_CORS_ORIGIN", "/health", "repositoryMode", "/auth/dev-login", "/auth/wechat-login", "session_key", "zhongcheng-wenshang-trial-api-smoke-gate.md"]) {
  if (!trialSmokeVerifier.includes(marker)) {
    throw new Error(`Trial API smoke verifier missing required marker: ${marker}`);
  }
}

const seedSql = fs.readFileSync(path.join(root, "db/seeds/001_dev_seed.sql"), "utf8");
for (const marker of [
  "dev-member-openid",
  "dev-operator-openid",
  "dev-compliance-openid",
  "周口餐饮酒店老板公益读书会",
  "餐饮门店增长 30 天实战营",
]) {
  if (!seedSql.includes(marker)) {
    throw new Error(`Seed SQL missing marker: ${marker}`);
  }
}

for (const marker of ["dev-organizer-openid", "Zhoukou Organizer", "'organizer', 'Zhoukou'"]) {
  if (!seedSql.includes(marker)) {
    throw new Error(`Seed SQL missing organizer city-scope marker: ${marker}`);
  }
}

const wechatClient = fs.readFileSync(path.join(root, "src/services/wechatCode2Session.mjs"), "utf8");
for (const marker of ["jscode2session", "WECHAT_APP_ID", "WECHAT_APP_SECRET", "authorization_code"]) {
  if (!wechatClient.includes(marker)) {
    throw new Error(`WeChat client missing required marker: ${marker}`);
  }
}

const tokenService = fs.readFileSync(path.join(root, "src/services/tokenService.mjs"), "utf8");
for (const marker of ["HS256", "timingSafeEqual", "JWT_SECRET"]) {
  if (!tokenService.includes(marker)) {
    throw new Error(`Token service missing required marker: ${marker}`);
  }
}

const wechatLoginChainVerifier = fs.readFileSync(path.join(root, "scripts/verify-wechat-login-chain.mjs"), "utf8");
for (const marker of ["WECHAT_LOGIN_CHAIN_READY", "publicUser", "session_key", "openid-from-test", "unionid-from-test", "zhongcheng-wenshang-wechat-login-chain-gate.md"]) {
  if (!wechatLoginChainVerifier.includes(marker)) {
    throw new Error(`WeChat login chain verifier missing required marker: ${marker}`);
  }
}

const observabilityVerifier = fs.readFileSync(path.join(root, "scripts/verify-observability-handoff.mjs"), "utf8");
for (const marker of ["API_OBSERVABILITY_HANDOFF_READY", "x-request-id", "api.access", "api.error", "zhongcheng-wenshang-api-observability-handoff-gate.md"]) {
  if (!observabilityVerifier.includes(marker)) {
    throw new Error(`API observability handoff verifier missing required marker: ${marker}`);
  }
}

const httpSecurityHeadersVerifier = fs.readFileSync(path.join(root, "scripts/verify-http-security-headers.mjs"), "utf8");
for (const marker of ["HTTP_SECURITY_HEADERS_READY", "cache-control", "x-content-type-options", "referrer-policy", "zhongcheng-wenshang-http-security-headers-gate.md"]) {
  if (!httpSecurityHeadersVerifier.includes(marker)) {
    throw new Error(`HTTP security headers verifier missing required marker: ${marker}`);
  }
}

const trialConfigHandoff = fs.readFileSync(path.join(root, "docs/trial-config-handoff.md"), "utf8");
for (const marker of ["Required Runtime Variables", "Forbidden Values", "Setup Order", "Redaction Rules", "TRIAL_API_BASE_URL", "TRIAL_EXPECTED_CORS_ORIGIN", "NOT_READY_FOR_REAL_PILOT"]) {
  if (!trialConfigHandoff.includes(marker)) {
    throw new Error(`Trial config handoff missing required marker: ${marker}`);
  }
}

const trialConfigHandoffVerifier = fs.readFileSync(path.join(root, "scripts/verify-trial-config-handoff.mjs"), "utf8");
for (const marker of ["TRIAL_CONFIG_HANDOFF_READY", "docs/trial-config-handoff.md", "verify:trial-backend", "verify:trial-smoke", "zhongcheng-wenshang-trial-config-handoff-gate.md"]) {
  if (!trialConfigHandoffVerifier.includes(marker)) {
    throw new Error(`Trial config handoff verifier missing required marker: ${marker}`);
  }
}

const backupRestoreDrill = fs.readFileSync(path.join(root, "docs/backup-restore-drill.md"), "utf8");
for (const marker of ["pg_dump", "pg_restore", "RESTORE_DATABASE_URL", "Validation Queries", "data_rights_requests", "RTO/RPO", "BACKUP_RESTORE_DRILL_PACK_READY", "DATA_PROTECTION_EVIDENCE_READY"]) {
  if (!backupRestoreDrill.includes(marker)) {
    throw new Error(`Backup restore drill pack missing required marker: ${marker}`);
  }
}

const backupRestoreDrillVerifier = fs.readFileSync(path.join(root, "scripts/verify-backup-restore-drill.mjs"), "utf8");
for (const marker of ["BACKUP_RESTORE_DRILL_PACK_READY", "docs/backup-restore-drill.md", "verify:backup-restore-drill", "data_rights_requests", "zhongcheng-wenshang-backup-restore-drill-gate.md"]) {
  if (!backupRestoreDrillVerifier.includes(marker)) {
    throw new Error(`Backup restore drill verifier missing required marker: ${marker}`);
  }
}

console.log("API scaffold verification passed.");
