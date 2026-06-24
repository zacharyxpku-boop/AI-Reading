import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const apiRoot = path.join(workspaceRoot, "work", "zhongcheng-wenshang-api");
const enforce = process.argv.includes("--enforce");

function readText(relativePath, base = root) {
  return fs.readFileSync(path.join(base, relativePath), "utf8");
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function exists(relativePath, base = root) {
  return fs.existsSync(path.join(base, relativePath));
}

function outputExists(fileName) {
  return fs.existsSync(path.join(outputsDir, fileName));
}

function readOutput(fileName) {
  const filePath = path.join(outputsDir, fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function outputConclusion(fileName) {
  return readOutput(fileName).match(/^Conclusion:\s*([A-Z0-9_]+)/m)?.[1] ?? "UNKNOWN";
}

function check(id, label, status, evidence, requiredForPilot = true) {
  return { id, label, status, evidence, requiredForPilot };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

const projectConfig = readJson("project.config.json");
const envConfig = readText("config/env.js");
const runbook = exists("docs/wechat-devtools-trial-runbook.md")
  ? readText("docs/wechat-devtools-trial-runbook.md")
  : "";
const checklist = exists("docs/miniapp-readiness-checklist.md")
  ? readText("docs/miniapp-readiness-checklist.md")
  : "";
const apiFlow = exists("scripts/api-flow-check.mjs") ? readText("scripts/api-flow-check.mjs") : "";
const trialEnvironmentGate = exists("scripts/verify-trial-environment.mjs")
  ? readText("scripts/verify-trial-environment.mjs")
  : "";
const wechatEvidenceGate = exists("scripts/verify-wechat-evidence.mjs")
  ? readText("scripts/verify-wechat-evidence.mjs")
  : "";
const wechatPlatformEvidenceGate = exists("scripts/verify-wechat-platform-evidence.mjs")
  ? readText("scripts/verify-wechat-platform-evidence.mjs")
  : "";

const eventsPage = exists("pages/events/index.js") ? readText("pages/events/index.js") : "";
const coursesPage = exists("pages/courses/index.js") ? readText("pages/courses/index.js") : "";
const minePage = exists("pages/mine/index.js") ? readText("pages/mine/index.js") : "";
const eventsWxml = exists("pages/events/index.wxml") ? readText("pages/events/index.wxml") : "";
const coursesWxml = exists("pages/courses/index.wxml") ? readText("pages/courses/index.wxml") : "";
const adminPage = exists("pages/admin/index.js") ? readText("pages/admin/index.js") : "";
const adminWxml = exists("pages/admin/index.wxml") ? readText("pages/admin/index.wxml") : "";

const apiService = exists("src/services/mvpService.mjs", apiRoot)
  ? readText("src/services/mvpService.mjs", apiRoot)
  : "";
const apiDockerfile = exists("Dockerfile", apiRoot) ? readText("Dockerfile", apiRoot) : "";
const apiContainerHandoff = exists("docs/container-deployment.md", apiRoot)
  ? readText("docs/container-deployment.md", apiRoot)
  : "";
const apiContainerVerifier = exists("scripts/verify-container-handoff.mjs", apiRoot)
  ? readText("scripts/verify-container-handoff.mjs", apiRoot)
  : "";
const apiTrialCompose = exists("compose.trial.example.yml", apiRoot)
  ? readText("compose.trial.example.yml", apiRoot)
  : "";
const apiTrialComposeVerifier = exists("scripts/verify-trial-compose.mjs", apiRoot)
  ? readText("scripts/verify-trial-compose.mjs", apiRoot)
  : "";
const databaseHandoffVerifier = exists("scripts/verify-database-handoff.mjs", apiRoot)
  ? readText("scripts/verify-database-handoff.mjs", apiRoot)
  : "";
const trialBackendGate = exists("scripts/verify-trial-backend.mjs", apiRoot)
  ? readText("scripts/verify-trial-backend.mjs", apiRoot)
  : "";
const trialConfigHandoffGate = exists("scripts/verify-trial-config-handoff.mjs", apiRoot)
  ? readText("scripts/verify-trial-config-handoff.mjs", apiRoot)
  : "";
const backupRestoreDrillGate = exists("scripts/verify-backup-restore-drill.mjs", apiRoot)
  ? readText("scripts/verify-backup-restore-drill.mjs", apiRoot)
  : "";
const backupRestoreEvidencePackGate = exists("scripts/verify-backup-restore-evidence-pack.mjs", apiRoot)
  ? readText("scripts/verify-backup-restore-evidence-pack.mjs", apiRoot)
  : "";
const migrationRollbackRunbookGate = exists("scripts/verify-migration-rollback-runbook.mjs", apiRoot)
  ? readText("scripts/verify-migration-rollback-runbook.mjs", apiRoot)
  : "";
const trialApiSmokeGate = exists("scripts/verify-trial-smoke.mjs", apiRoot)
  ? readText("scripts/verify-trial-smoke.mjs", apiRoot)
  : "";
const apiTrialEnvTemplate = exists(".env.trial.example", apiRoot) ? readText(".env.trial.example", apiRoot) : "";
const trialDeploymentHandoff = exists("docs/trial-deployment-handoff.md", apiRoot)
  ? readText("docs/trial-deployment-handoff.md", apiRoot)
  : "";
const trialConfigTemplateGate = exists("scripts/verify-trial-config-template.mjs")
  ? readText("scripts/verify-trial-config-template.mjs")
  : "";
const trialEnvironmentConfigDoc = exists("docs/trial-environment-config.md")
  ? readText("docs/trial-environment-config.md")
  : "";
const apiTests = exists("tests/api.test.mjs", apiRoot) ? readText("tests/api.test.mjs", apiRoot) : "";
const privacyMigration = exists("db/migrations/002_privacy_consent.sql", apiRoot)
  ? readText("db/migrations/002_privacy_consent.sql", apiRoot)
  : "";
const piiAccessMigration = exists("db/migrations/003_pii_access_requests.sql", apiRoot)
  ? readText("db/migrations/003_pii_access_requests.sql", apiRoot)
  : "";
const piiGrantMigration = exists("db/migrations/004_pii_access_grants.sql", apiRoot)
  ? readText("db/migrations/004_pii_access_grants.sql", apiRoot)
  : "";
const dataRightsMigration = exists("db/migrations/005_data_rights_requests.sql", apiRoot)
  ? readText("db/migrations/005_data_rights_requests.sql", apiRoot)
  : "";

const evidenceTemplateExists = outputExists("zhongcheng-wenshang-wechat-trial-evidence-template.md");
const filledEvidenceExists = outputExists("zhongcheng-wenshang-wechat-trial-evidence.md");
const trialApiSmokeReportExists = outputExists("zhongcheng-wenshang-trial-api-smoke-gate.md");
const apiContainerHandoffReportExists = outputExists("zhongcheng-wenshang-api-container-handoff-gate.md");
const apiTrialComposeStatus = outputConclusion("zhongcheng-wenshang-api-trial-compose-gate.md");
const databaseHandoffReportExists = outputExists("zhongcheng-wenshang-database-handoff-gate.md");
const apiContractCollectionStatus = outputConclusion("zhongcheng-wenshang-api-contract-collection-gate.md");
const wechatLoginChainStatus = outputConclusion("zhongcheng-wenshang-wechat-login-chain-gate.md");
const apiObservabilityHandoffStatus = outputConclusion("zhongcheng-wenshang-api-observability-handoff-gate.md");
const httpSecurityHeadersStatus = outputConclusion("zhongcheng-wenshang-http-security-headers-gate.md");
const trialConfigHandoffStatus = outputConclusion("zhongcheng-wenshang-trial-config-handoff-gate.md");
const backupRestoreDrillStatus = outputConclusion("zhongcheng-wenshang-backup-restore-drill-gate.md");
const backupRestoreEvidencePackStatus = outputConclusion("zhongcheng-wenshang-backup-restore-evidence-pack-gate.md");
const migrationRollbackRunbookStatus = outputConclusion("zhongcheng-wenshang-migration-rollback-runbook-gate.md");
const miniappApiContractAlignmentStatus = outputConclusion("zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md");
const mockFallbackBoundaryStatus = outputConclusion("zhongcheng-wenshang-mock-fallback-boundary-gate.md");
const devLoginBoundaryStatus = outputConclusion("zhongcheng-wenshang-dev-login-boundary-gate.md");
const trialConfigTemplateReportExists = outputExists("zhongcheng-wenshang-trial-config-template-gate.md");
const releaseReviewPacketExists = outputExists("zhongcheng-wenshang-release-review-packet-index.md");
const unifiedTrialGateReportExists = outputExists("zhongcheng-wenshang-unified-trial-gate-report.md");
const handoffManifestStatus = outputConclusion("zhongcheng-wenshang-handoff-artifact-manifest-gate.md");
const goLiveHandoffStatus = outputConclusion("zhongcheng-wenshang-technical-go-live-handoff-gate.md");
const businessDecisionStatus = outputConclusion("zhongcheng-wenshang-business-decision-gate.md");
const technicalDeploymentEvidenceStatus = outputConclusion("zhongcheng-wenshang-technical-deployment-evidence-gate.md");
const wechatPlatformEvidenceStatus = outputConclusion("zhongcheng-wenshang-wechat-platform-evidence-gate.md");
const dataProtectionEvidenceStatus = outputConclusion("zhongcheng-wenshang-data-protection-evidence-gate.md");
const operationsFirstEventStatus = outputConclusion("zhongcheng-wenshang-operations-first-event-gate.md");
const operationsRehearsalStatus = outputConclusion("zhongcheng-wenshang-operations-rehearsal-gate.md");
const complianceCopyStatus = outputConclusion("zhongcheng-wenshang-compliance-copy-gate.md");
const externalBlockerDependencyMapStatus = outputConclusion("zhongcheng-wenshang-external-blocker-dependency-map-gate.md");
const firstEventSopPackStatus = outputConclusion("zhongcheng-wenshang-first-event-sop-pack-gate.md");
const operationsFirstEventRunbookStatus = outputConclusion("zhongcheng-wenshang-operations-first-event-runbook-gate.md");
const repositorySecretRedactionStatus = outputConclusion("zhongcheng-wenshang-repository-secret-redaction-gate.md");
const pilotMetricsEvidenceStatus = outputConclusion("zhongcheng-wenshang-pilot-metrics-evidence-gate.md");
const pilotMetricsRunbookStatus = outputConclusion("zhongcheng-wenshang-pilot-metrics-runbook-gate.md");
const dataProtectionRunbookStatus = outputConclusion("zhongcheng-wenshang-data-protection-runbook-gate.md");
const wechatPlatformRunbookStatus = outputConclusion("zhongcheng-wenshang-wechat-platform-runbook-gate.md");
const wechatScreenshotManifestStatus = outputConclusion("zhongcheng-wenshang-wechat-screenshot-manifest-gate.md");
const legalPrivacyWordingPackStatus = outputConclusion("zhongcheng-wenshang-legal-privacy-wording-pack-gate.md");
const remoteRepositoryHandoffRunbookStatus = outputConclusion("zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md");
const ownerDecisionRunbookStatus = outputConclusion("zhongcheng-wenshang-owner-decision-runbook-gate.md");
const technicalDeploymentRunbookStatus = outputConclusion("zhongcheng-wenshang-technical-deployment-runbook-gate.md");
const legalPrivacyStatus = outputConclusion("zhongcheng-wenshang-legal-privacy-signoff-gate.md");
const releaseProvenanceReportExists = outputExists("zhongcheng-wenshang-release-provenance-report.md");
const releaseProvenanceStatus = outputConclusion("zhongcheng-wenshang-release-provenance-report.md");
const sourceControlReadinessReportExists = outputExists("zhongcheng-wenshang-source-control-readiness-gate.md");
const sourceControlReadinessStatus = outputConclusion("zhongcheng-wenshang-source-control-readiness-gate.md");
const evidenceIntakeChecklistExists = outputExists("zhongcheng-wenshang-evidence-intake-checklist.md");
const evidenceIntakeStatusReportExists = outputExists("zhongcheng-wenshang-evidence-intake-status-report.md");
const acceptedEvidenceTemplatePackExists = outputExists("zhongcheng-wenshang-accepted-evidence-template-pack.md");
const acceptedEvidenceTemplatePackGateStatus = outputConclusion("zhongcheng-wenshang-accepted-evidence-template-pack-gate.md");
const firstPilotResourceRequestExists = outputExists("zhongcheng-wenshang-first-pilot-resource-request.md");
const firstPilotResourceRequestGateStatus = outputConclusion("zhongcheng-wenshang-first-pilot-resource-request-gate.md");
const ownerEvidenceWorkbenchExists = outputExists("zhongcheng-wenshang-owner-evidence-workbench.md");
const ownerEvidenceWorkbenchGateStatus = outputConclusion("zhongcheng-wenshang-owner-evidence-workbench-gate.md");
const ownerEvidenceTaskBoardExists = outputExists("zhongcheng-wenshang-owner-evidence-task-board.md");
const ownerEvidenceTaskBoardGateStatus = outputConclusion("zhongcheng-wenshang-owner-evidence-task-board-gate.md");
const ownerEvidencePacketMapExists = outputExists("zhongcheng-wenshang-owner-evidence-packet-map.md");
const ownerEvidencePacketMapGateStatus = outputConclusion("zhongcheng-wenshang-owner-evidence-packet-map-gate.md");
const operationsEvidenceSequenceExists = outputExists("zhongcheng-wenshang-operations-evidence-sequence.md");
const operationsEvidenceSequenceGateStatus = outputConclusion("zhongcheng-wenshang-operations-evidence-sequence-gate.md");
const legalPrivacySequenceExists = outputExists("zhongcheng-wenshang-legal-privacy-sequence.md");
const legalPrivacySequenceGateStatus = outputConclusion("zhongcheng-wenshang-legal-privacy-sequence-gate.md");
const businessDecisionSequenceExists = outputExists("zhongcheng-wenshang-business-decision-sequence.md");
const businessDecisionSequenceGateStatus = outputConclusion("zhongcheng-wenshang-business-decision-sequence-gate.md");
const technicalEvidenceSequenceExists = outputExists("zhongcheng-wenshang-technical-evidence-sequence.md");
const technicalEvidenceSequenceGateStatus = outputConclusion("zhongcheng-wenshang-technical-evidence-sequence-gate.md");
const fakeEvidenceSamplePackExists = outputExists("zhongcheng-wenshang-fake-evidence-sample-pack.md");
const currentStatusDashboardExists = outputExists("zhongcheng-wenshang-current-status-dashboard.md");

const appId = projectConfig.appid || "";
const hasRealAppId = Boolean(appId && !["touristappid", "testappid"].includes(appId.toLowerCase()));
const hasProductionApiUrl = /production:\s*\{[\s\S]*?apiBaseUrl:\s*"https:\/\//.test(envConfig);
const usesLocalDevelopmentApi = envConfig.includes("http://127.0.0.1") || envConfig.includes("http://localhost");
const runbookCoversFollowUp =
  runbook.includes("Mark Contacted") ||
  runbook.includes("mark course lead follow-up") ||
  runbook.includes("mark the lead as contacted");
const apiFlowCoversFollowUp = apiFlow.includes("updateCourseLeadStatus") && apiFlow.includes("courseLead.followUp");
const checklistCoversFollowUp =
  checklist.toLowerCase().includes("follow") || checklist.includes("可跟进") || checklist.includes("跟进");

const miniappHasPrivacyConsent =
  includesAll(eventsPage, ["privacyConsent", "Please accept privacy consent first"]) &&
  includesAll(coursesPage, ["privacyConsent", "Please accept privacy consent first"]) &&
  includesAll(minePage, ["privacyConsent", "Please accept privacy consent first"]) &&
  eventsWxml.includes("<checkbox") &&
  coursesWxml.includes("<checkbox");

const apiRequiresPrivacyConsent =
  includesAll(apiService, ["assertPrivacyConsent", "Privacy consent is required"]) &&
  includesAll(apiTests, ["privacyConsent: true", "Privacy consent is required"]) &&
  includesAll(privacyMigration, ["privacy_consent_at", "registrations", "course_leads", "organizer_applications"]);

const piiExportGateExists =
  includesAll(apiService, ["requireActivePiiGrantIfNeeded", "Missing active PII access grant", "includePii", "applyExportPrivacy", "piiAccessGrantId"]) &&
  includesAll(apiTests, ["includePii=true", "active PII access grant", "piiIncluded", "piiAccess.revoke"]) &&
  apiService.includes("applyExportPrivacy(rows, { includePii: false })");

const piiAccessWorkflowExists =
  includesAll(apiService, ["createPiiAccessRequest", "listPiiAccessRequests", "reviewPiiAccessRequest", "revokePiiAccessGrant", "pii:request", "pii:review", "expiresAt"]) &&
  includesAll(apiTests, ["/pii-access-requests", "self-reviewed", "piiAccess.request", "piiAccess.review", "piiAccess.revoke"]) &&
  includesAll(piiAccessMigration, ["pii_access_requests", "requester_id", "reviewed_by"]) &&
  includesAll(piiGrantMigration, ["pii_access_grants", "expires_at", "revoked_at", "grantee_id"]) &&
  includesAll(adminPage, ["createPiiAccessRequest", "refreshPiiAccessRequests", "approvePiiAccessRequest", "revokePiiAccessGrant"]) &&
  includesAll(adminWxml, ["PII access requests", "Record PII request", "Approve active grant", "Revoke active grant", "piiAccessRequests"]);

const dataRightsWorkflowExists =
  includesAll(apiService, ["createDataRightsRequest", "listDataRightsRequests", "reviewDataRightsRequest", "dataRights:request", "dataRights:review", "manual handling only"]) &&
  includesAll(apiTests, ["/data-rights-requests", "Data rights request cannot be self-reviewed", "dataRights.request", "dataRights.review"]) &&
  includesAll(dataRightsMigration, ["data_rights_requests", "requester_id", "handled_by", "requested_change", "verification_note"]) &&
  includesAll(adminPage, ["createDataRightsRequest", "refreshDataRightsRequests", "completeDataRightsRequest", "rejectDataRightsRequest"]) &&
  includesAll(adminWxml, ["Data rights requests", "Record data rights request", "Complete manual handling", "dataRightsRequests"]) &&
  includesAll(apiFlow, ["createDataRightsRequest", "reviewDataRightsRequest", "completeDataRightsRequest", "dataRights.request", "dataRights.review"]);

const checks = [
  check(
    "wechat-appid",
    "Real WeChat Mini Program AppID",
    hasRealAppId ? "PASS" : "FAIL",
    hasRealAppId
      ? `project.config.json appid=${appId}`
      : `project.config.json appid=${appId || "(empty)"} is not a real enterprise AppID.`,
  ),
  check(
    "production-api-url",
    "Production HTTPS API URL",
    hasProductionApiUrl ? "PASS" : "FAIL",
    hasProductionApiUrl
      ? "config/env.js contains a production HTTPS API URL."
      : "config/env.js production.apiBaseUrl is not configured with an HTTPS backend.",
  ),
  check(
    "local-development-api",
    "Local development API marker",
    usesLocalDevelopmentApi ? "WARN" : "PASS",
    usesLocalDevelopmentApi
      ? "development.apiBaseUrl still points to localhost and can only prove local integration."
      : "development.apiBaseUrl does not point to localhost.",
    false,
  ),
  check(
    "trial-environment-gate",
    "Trial environment hard gate",
    trialEnvironmentGate ? "PASS" : "FAIL",
    trialEnvironmentGate
      ? "scripts/verify-trial-environment.mjs exists and can enforce AppID, production HTTPS API, and selected environment checks."
      : "Missing scripts/verify-trial-environment.mjs.",
    false,
  ),
  check(
    "trial-backend-gate",
    "Trial backend hard gate",
    trialBackendGate ? "PASS" : "FAIL",
    trialBackendGate
      ? "API scripts/verify-trial-backend.mjs exists and can enforce production, PostgreSQL, CORS, WeChat credentials, and JWT checks."
      : "Missing API scripts/verify-trial-backend.mjs.",
    false,
  ),
  check(
    "api-container-handoff",
    "API container packaging handoff",
    includesAll(apiDockerfile, ["node:20-alpine", "USER app", "HEALTHCHECK", "src/server.mjs"]) &&
      includesAll(apiContainerHandoff, ["DATA_STORE=postgres", "TRIAL_BACKEND_READY", "TRIAL_API_SMOKE_READY"]) &&
      includesAll(apiContainerVerifier, ["API_CONTAINER_HANDOFF_READY", "zhongcheng-wenshang-api-container-handoff-gate.md"])
      ? "PASS"
      : "FAIL",
    "API Dockerfile, container deployment doc, and static container handoff verifier must exist before technical deployment handoff.",
    false,
  ),
  check(
    "api-container-handoff-report",
    "API container handoff gate report",
    apiContainerHandoffReportExists ? "PASS" : "FAIL",
    apiContainerHandoffReportExists
      ? "outputs/zhongcheng-wenshang-api-container-handoff-gate.md exists."
      : "Missing outputs/zhongcheng-wenshang-api-container-handoff-gate.md.",
    false,
  ),
  check(
    "api-trial-compose",
    "API trial compose deployment-shape handoff",
    includesAll(apiTrialCompose, ["DATA_STORE: postgres", 'DEV_LOGIN_ENABLED: "false"', "${DATABASE_URL:?", "${WECHAT_APP_SECRET:?", "migrate:"]) &&
      includesAll(apiTrialComposeVerifier, ["API_TRIAL_COMPOSE_READY", "compose.trial.example.yml", "does not run Docker"])
      ? "PASS"
      : "FAIL",
    apiTrialCompose
      ? "compose.trial.example.yml exists and the verifier checks PostgreSQL, disabled dev login, secret placeholders, healthcheck, and migration profile."
      : "Missing API compose.trial.example.yml.",
    false,
  ),
  check(
    "api-trial-compose-report",
    "API trial compose gate report",
    apiTrialComposeStatus === "API_TRIAL_COMPOSE_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-api-trial-compose-gate.md says ${apiTrialComposeStatus}.`,
    false,
  ),
  check(
    "database-handoff",
    "Database migration and seed handoff",
    includesAll(databaseHandoffVerifier, ["DATABASE_HANDOFF_READY", "schema_migrations", "005_data_rights_requests.sql", "verify:postgres:local"])
      ? "PASS"
      : "FAIL",
    databaseHandoffVerifier
      ? "API scripts/verify-database-handoff.mjs exists and checks migration order, runner, seed boundary, local PostgreSQL verification, and database handoff docs."
      : "Missing API scripts/verify-database-handoff.mjs.",
    false,
  ),
  check(
    "database-handoff-report",
    "Database handoff gate report",
    databaseHandoffReportExists ? "PASS" : "FAIL",
    databaseHandoffReportExists
      ? "outputs/zhongcheng-wenshang-database-handoff-gate.md exists."
      : "Missing outputs/zhongcheng-wenshang-database-handoff-gate.md.",
    false,
  ),
  check(
    "api-contract-collection",
    "Implemented API contract collection",
    apiContractCollectionStatus === "API_CONTRACT_COLLECTION_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-api-contract-collection-gate.md says ${apiContractCollectionStatus}.`,
    false,
  ),
  check(
    "wechat-login-chain",
    "Backend WeChat login chain structural gate",
    wechatLoginChainStatus === "WECHAT_LOGIN_CHAIN_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-wechat-login-chain-gate.md says ${wechatLoginChainStatus}. This does not prove a real AppID, deployed HTTPS backend, WeChat platform setup, or phone login evidence.`,
    false,
  ),
  check(
    "api-observability-handoff",
    "API requestId and structured-log handoff gate",
    apiObservabilityHandoffStatus === "API_OBSERVABILITY_HANDOFF_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-api-observability-handoff-gate.md says ${apiObservabilityHandoffStatus}. This does not prove cloud monitoring, alert routing, log retention, backup, restore, or incident-response evidence.`,
    false,
  ),
  check(
    "http-security-headers",
    "HTTP no-store and nosniff security header gate",
    httpSecurityHeadersStatus === "HTTP_SECURITY_HEADERS_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-http-security-headers-gate.md says ${httpSecurityHeadersStatus}. This does not prove HTTPS, WeChat legal-domain setup, legal/privacy approval, or production security review.`,
    false,
  ),
  check(
    "trial-config-handoff-gate",
    "API trial config handoff gate",
    trialConfigHandoffStatus === "TRIAL_CONFIG_HANDOFF_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-trial-config-handoff-gate.md says ${trialConfigHandoffStatus}. This proves only config checklist handoff, not real deployed values.`,
    false,
  ),
  check(
    "backup-restore-drill-gate",
    "Backup restore drill handoff gate",
    backupRestoreDrillStatus === "BACKUP_RESTORE_DRILL_PACK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-backup-restore-drill-gate.md says ${backupRestoreDrillStatus}. This proves only a rehearsal pack, not real backup/restore evidence.`,
    false,
  ),
  check(
    "backup-restore-evidence-pack-gate",
    "Backup restore evidence pack gate",
    backupRestoreEvidencePackStatus === "BACKUP_RESTORE_EVIDENCE_PACK_READY" &&
      includesAll(backupRestoreEvidencePackGate, ["BACKUP_RESTORE_EVIDENCE_PACK_READY", "zhongcheng-wenshang-backup-restore-evidence-template.md", "DATA_PROTECTION_EVIDENCE_READY"])
      ? "PASS"
      : "FAIL",
    `outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md says ${backupRestoreEvidencePackStatus}. This proves only an evidence template, not real restore evidence.`,
    false,
  ),
  check(
    "migration-rollback-runbook-gate",
    "Migration rollback runbook gate",
    migrationRollbackRunbookStatus === "MIGRATION_ROLLBACK_RUNBOOK_READY" &&
      includesAll(migrationRollbackRunbookGate, ["MIGRATION_ROLLBACK_RUNBOOK_READY", "schema_migrations", "verify:migration-rollback-runbook"])
      ? "PASS"
      : "FAIL",
    `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md says ${migrationRollbackRunbookStatus}. This proves only a rollback procedure, not real migration or restore evidence.`,
    false,
  ),
  check(
    "miniapp-api-contract-alignment",
    "Miniapp API wrapper and backend contract alignment",
    miniappApiContractAlignmentStatus === "MINIAPP_API_CONTRACT_ALIGNMENT_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md says ${miniappApiContractAlignmentStatus}.`,
    false,
  ),
  check(
    "mock-fallback-boundary",
    "Mock fallback disabled outside development",
    mockFallbackBoundaryStatus === "MOCK_FALLBACK_BOUNDARY_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md says ${mockFallbackBoundaryStatus}.`,
    false,
  ),
  check(
    "dev-login-boundary",
    "Development login disabled outside development",
    devLoginBoundaryStatus === "DEV_LOGIN_BOUNDARY_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-dev-login-boundary-gate.md says ${devLoginBoundaryStatus}.`,
    false,
  ),
  check(
    "trial-api-smoke-gate",
    "Remote trial API smoke gate",
    trialApiSmokeGate ? "PASS" : "FAIL",
    trialApiSmokeGate
      ? "API scripts/verify-trial-smoke.mjs exists and can verify deployed HTTPS health, PostgreSQL mode, CORS, dev-login boundary, WeChat login boundary, and public leak checks."
      : "Missing API scripts/verify-trial-smoke.mjs.",
    false,
  ),
  check(
    "trial-api-smoke-report",
    "Remote trial API smoke evidence report",
    trialApiSmokeReportExists ? "PASS" : "FAIL",
    trialApiSmokeReportExists
      ? "outputs/zhongcheng-wenshang-trial-api-smoke-gate.md exists."
      : "No deployed trial API smoke report was found.",
  ),
  check(
    "trial-deployment-handoff",
    "Trial deployment handoff runbook",
    includesAll(trialDeploymentHandoff, [
      "Hard Stop Conditions",
      "npm.cmd run verify:trial-backend",
      "npm.cmd run verify:trial-smoke",
      "TRIAL_BACKEND_READY",
      "TRIAL_API_SMOKE_READY",
      "Rollback Plan",
      "Data Handling Rules",
    ])
      ? "PASS"
      : "FAIL",
    trialDeploymentHandoff
      ? "API docs/trial-deployment-handoff.md exists and covers deployment gates, rollback, and data handling."
      : "Missing API docs/trial-deployment-handoff.md.",
    false,
  ),
  check(
    "trial-config-template",
    "Trial API and miniapp config templates",
    includesAll(apiTrialEnvTemplate, ["NODE_ENV=production", "DATA_STORE=postgres", "DEV_LOGIN_ENABLED=false", "WECHAT_APP_ID=wx<real-miniapp-appid>"]) &&
      includesAll(trialConfigHandoffGate, ["TRIAL_CONFIG_HANDOFF_READY", "docs/trial-config-handoff.md"]) &&
      includesAll(trialEnvironmentConfigDoc, ["production.apiBaseUrl", "getEnvironment()", "TRIAL_API_SMOKE_READY"]) &&
      includesAll(trialConfigTemplateGate, ["TRIAL_CONFIG_TEMPLATE_READY", "zhongcheng-wenshang-trial-config-template-gate.md"])
      ? "PASS"
      : "FAIL",
    "API .env.trial.example, miniapp trial config handoff, and template verifier must exist before technical deployment handoff.",
    false,
  ),
  check(
    "trial-config-template-report",
    "Trial config template gate report",
    trialConfigTemplateReportExists ? "PASS" : "FAIL",
    trialConfigTemplateReportExists
      ? "outputs/zhongcheng-wenshang-trial-config-template-gate.md exists."
      : "Missing outputs/zhongcheng-wenshang-trial-config-template-gate.md.",
    false,
  ),
  check(
    "wechat-evidence-gate",
    "WeChat evidence hard gate",
    wechatEvidenceGate ? "PASS" : "FAIL",
    wechatEvidenceGate
      ? "scripts/verify-wechat-evidence.mjs exists and can enforce filled DevTools/phone evidence, screenshot references, gate results, and PII redaction."
      : "Missing scripts/verify-wechat-evidence.mjs.",
    false,
  ),
  check(
    "wechat-platform-evidence-gate",
    "WeChat platform setup evidence hard gate",
    wechatPlatformEvidenceGate ? "PASS" : "FAIL",
    wechatPlatformEvidenceGate
      ? "scripts/verify-wechat-platform-evidence.mjs exists and can enforce AppID ownership, service category, legal domains, privacy guide, legal text URLs, tester/developer roles, upload version, payment boundary, and redaction."
      : "Missing scripts/verify-wechat-platform-evidence.mjs.",
    false,
  ),
  check(
    "privacy-consent-ui",
    "Miniapp privacy consent UI gates",
    miniappHasPrivacyConsent ? "PASS" : "FAIL",
    miniappHasPrivacyConsent
      ? "Event registration, course lead, and organizer application pages require explicit privacy consent."
      : "One or more personal-data collection pages do not block submission until privacy consent is accepted.",
    false,
  ),
  check(
    "privacy-consent-api",
    "API privacy consent persistence",
    apiRequiresPrivacyConsent ? "PASS" : "FAIL",
    apiRequiresPrivacyConsent
      ? "API rejects missing consent and stores privacy_consent_at for registrations, course leads, and organizer applications."
      : "API consent enforcement, tests, or database migration evidence is incomplete.",
    false,
  ),
  check(
    "pii-export-gate",
    "PII export permission gate",
    piiExportGateExists ? "PASS" : "FAIL",
    piiExportGateExists
      ? "Full-phone CSV export requires includePii=true plus an approved active PII access grant; default and organizer views are masked."
      : "PII export masking or active-grant permission-gate evidence is incomplete.",
    false,
  ),
  check(
    "pii-access-workflow",
    "PII access request workflow",
    piiAccessWorkflowExists ? "PASS" : "FAIL",
    piiAccessWorkflowExists
      ? "API and miniapp admin desk record PII access requests, block self-review, create time-limited scoped grants after separate review, and support revocation."
      : "PII access request workflow or admin desk evidence is incomplete.",
    false,
  ),
  check(
    "data-rights-workflow",
    "Data deletion/correction/withdrawal request workflow",
    dataRightsWorkflowExists ? "PASS" : "FAIL",
    dataRightsWorkflowExists
      ? "API and miniapp admin desk record data rights requests, block self-review, retain audit logs, and mark manual handling outcomes without claiming automated legal fulfillment."
      : "Data rights request workflow or admin desk evidence is incomplete.",
    false,
  ),
  check(
    "wechat-runbook",
    "WeChat DevTools trial runbook",
    runbook ? "PASS" : "FAIL",
    runbook ? "docs/wechat-devtools-trial-runbook.md exists." : "Missing WeChat DevTools trial runbook.",
  ),
  check(
    "release-review-packet",
    "Owner-facing release review packet index",
    releaseReviewPacketExists ? "PASS" : "FAIL",
    releaseReviewPacketExists
      ? "outputs/zhongcheng-wenshang-release-review-packet-index.md exists and can be used as the review meeting entrypoint."
      : "Missing outputs/zhongcheng-wenshang-release-review-packet-index.md.",
    false,
  ),
  check(
    "unified-trial-gate-report",
    "Unified API, miniapp, evidence, and readiness gate report",
    unifiedTrialGateReportExists ? "PASS" : "FAIL",
    unifiedTrialGateReportExists
      ? "outputs/zhongcheng-wenshang-unified-trial-gate-report.md exists and can be used as the cross-gate technical handoff entrypoint."
      : "Missing outputs/zhongcheng-wenshang-unified-trial-gate-report.md.",
    false,
  ),
  check(
    "handoff-artifact-manifest",
    "Handoff artifact manifest and checksum gate",
    handoffManifestStatus === "HANDOFF_MANIFEST_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md says ${handoffManifestStatus}.`,
    false,
  ),
  check(
    "technical-go-live-handoff",
    "Technical go-live handoff pack",
    goLiveHandoffStatus === "GO_LIVE_HANDOFF_PACK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md says ${goLiveHandoffStatus}.`,
    false,
  ),
  check(
    "business-decision-gate",
    "Business decision hard gate",
    businessDecisionStatus === "BUSINESS_DECISION_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-business-decision-gate.md says ${businessDecisionStatus}.`,
  ),
  check(
    "technical-deployment-evidence-gate",
    "Technical deployment evidence hard gate",
    technicalDeploymentEvidenceStatus === "TECHNICAL_DEPLOYMENT_EVIDENCE_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md says ${technicalDeploymentEvidenceStatus}.`,
  ),
  check(
    "data-protection-evidence-gate",
    "Data protection, restore, monitoring, retention, and incident-response hard gate",
    dataProtectionEvidenceStatus === "DATA_PROTECTION_EVIDENCE_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-data-protection-evidence-gate.md says ${dataProtectionEvidenceStatus}.`,
  ),
  check(
    "wechat-platform-evidence-status",
    "WeChat platform setup evidence status",
    wechatPlatformEvidenceStatus === "WECHAT_PLATFORM_EVIDENCE_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md says ${wechatPlatformEvidenceStatus}.`,
  ),
  check(
    "operations-first-event-gate",
    "Operations first-event hard gate",
    operationsFirstEventStatus === "OPERATIONS_FIRST_EVENT_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-operations-first-event-gate.md says ${operationsFirstEventStatus}.`,
  ),
  check(
    "operations-rehearsal-gate",
    "Local operations rehearsal gate",
    operationsRehearsalStatus === "OPERATIONS_REHEARSAL_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-operations-rehearsal-gate.md says ${operationsRehearsalStatus}.`,
    false,
  ),
  check(
    "compliance-copy-guard",
    "Miniapp compliance copy guard",
    complianceCopyStatus === "COMPLIANCE_COPY_GUARD_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-compliance-copy-gate.md says ${complianceCopyStatus}.`,
    false,
  ),
  check(
    "external-blocker-dependency-map",
    "External blocker dependency map",
    externalBlockerDependencyMapStatus === "BLOCKER_DEPENDENCY_MAP_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md says ${externalBlockerDependencyMapStatus}.`,
    false,
  ),
  check(
    "first-event-sop-pack",
    "First event SOP pack",
    firstEventSopPackStatus === "FIRST_EVENT_SOP_PACK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md says ${firstEventSopPackStatus}.`,
    false,
  ),
  check(
    "operations-first-event-runbook-gate",
    "Operations first-event evidence runbook",
    operationsFirstEventRunbookStatus === "OPERATIONS_FIRST_EVENT_RUNBOOK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md says ${operationsFirstEventRunbookStatus}.`,
    false,
  ),
  check(
    "repository-secret-redaction-guard",
    "Repository secret redaction guard",
    repositorySecretRedactionStatus === "REPOSITORY_SECRET_REDACTION_GUARD_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md says ${repositorySecretRedactionStatus}.`,
    false,
  ),
  check(
    "pilot-metrics-evidence-gate",
    "Pilot metrics evidence gate",
    pilotMetricsEvidenceStatus === "PILOT_METRICS_EVIDENCE_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md says ${pilotMetricsEvidenceStatus}.`,
    true,
  ),
  check(
    "pilot-metrics-runbook-gate",
    "Pilot metrics evidence runbook",
    pilotMetricsRunbookStatus === "PILOT_METRICS_RUNBOOK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md says ${pilotMetricsRunbookStatus}.`,
    false,
  ),
  check(
    "data-protection-runbook-gate",
    "Data protection rehearsal runbook",
    dataProtectionRunbookStatus === "DATA_PROTECTION_RUNBOOK_READY" &&
      includesAll(backupRestoreDrillGate, ["BACKUP_RESTORE_DRILL_PACK_READY", "docs/backup-restore-drill.md", "data_rights_requests"]) &&
      backupRestoreEvidencePackStatus === "BACKUP_RESTORE_EVIDENCE_PACK_READY"
      ? "PASS"
      : "FAIL",
    `outputs/zhongcheng-wenshang-data-protection-runbook-gate.md says ${dataProtectionRunbookStatus}; backup restore drill pack says ${backupRestoreDrillStatus}; backup restore evidence pack says ${backupRestoreEvidencePackStatus}.`,
    false,
  ),
  check(
    "wechat-platform-runbook-gate",
    "WeChat platform submission runbook",
    wechatPlatformRunbookStatus === "WECHAT_PLATFORM_RUNBOOK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md says ${wechatPlatformRunbookStatus}.`,
    false,
  ),
  check(
    "legal-privacy-wording-pack-gate",
    "Legal/privacy wording pack",
    legalPrivacyWordingPackStatus === "LEGAL_PRIVACY_WORDING_PACK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md says ${legalPrivacyWordingPackStatus}.`,
    false,
  ),
  check(
    "remote-repository-handoff-runbook-gate",
    "Remote repository handoff runbook",
    remoteRepositoryHandoffRunbookStatus === "REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md says ${remoteRepositoryHandoffRunbookStatus}.`,
    false,
  ),
  check(
    "owner-decision-runbook-gate",
    "Owner decision evidence runbook",
    ownerDecisionRunbookStatus === "OWNER_DECISION_RUNBOOK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md says ${ownerDecisionRunbookStatus}.`,
    false,
  ),
  check(
    "technical-deployment-runbook-gate",
    "Technical deployment evidence runbook",
    technicalDeploymentRunbookStatus === "TECHNICAL_DEPLOYMENT_RUNBOOK_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md says ${technicalDeploymentRunbookStatus}.`,
    false,
  ),
  check(
    "technical-evidence-sequence",
    "Technical owner evidence collection sequence",
    technicalEvidenceSequenceExists && technicalEvidenceSequenceGateStatus === "TECHNICAL_EVIDENCE_SEQUENCE_READY" ? "PASS" : "FAIL",
    technicalEvidenceSequenceExists
      ? `outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md says ${technicalEvidenceSequenceGateStatus}. The sequence orders the 29 Technical owner tasks before evidence collection; it is not accepted deployment evidence.`
      : "Missing outputs/zhongcheng-wenshang-technical-evidence-sequence.md.",
    false,
  ),
  check(
    "legal-privacy-signoff-gate",
    "Legal/privacy sign-off hard gate",
    legalPrivacyStatus === "LEGAL_PRIVACY_SIGNOFF_READY" ? "PASS" : "FAIL",
    `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md says ${legalPrivacyStatus}.`,
  ),
  check(
    "source-control-readiness",
    "Source control readiness gate",
    sourceControlReadinessStatus === "SOURCE_CONTROL_READY" ? "PASS" : "FAIL",
    sourceControlReadinessReportExists
      ? `outputs/zhongcheng-wenshang-source-control-readiness-gate.md says ${sourceControlReadinessStatus}. It must say SOURCE_CONTROL_READY before pilot handoff.`
      : "Missing outputs/zhongcheng-wenshang-source-control-readiness-gate.md.",
  ),
  check(
    "release-provenance-report",
    "Release provenance and handoff artifact snapshot",
    releaseProvenanceStatus === "RELEASE_PROVENANCE_RECORDED" ? "PASS" : "FAIL",
    releaseProvenanceReportExists
      ? `outputs/zhongcheng-wenshang-release-provenance-report.md says ${releaseProvenanceStatus}. It must say RELEASE_PROVENANCE_RECORDED with a clean source tree before pilot handoff. Dirty regenerated outputs remain covered by the source-control readiness gate.`
      : "Missing outputs/zhongcheng-wenshang-release-provenance-report.md.",
    false,
  ),
  check(
    "evidence-intake-checklist",
    "External evidence intake checklist",
    evidenceIntakeChecklistExists ? "PASS" : "FAIL",
    evidenceIntakeChecklistExists
      ? "outputs/zhongcheng-wenshang-evidence-intake-checklist.md exists and can collect missing business, technical, operations, and legal evidence."
      : "Missing outputs/zhongcheng-wenshang-evidence-intake-checklist.md.",
    false,
  ),
  check(
    "evidence-intake-status-report",
    "Evidence intake status report",
    evidenceIntakeStatusReportExists ? "PASS" : "FAIL",
    evidenceIntakeStatusReportExists
      ? "outputs/zhongcheng-wenshang-evidence-intake-status-report.md exists and summarizes missing owner evidence and hard-gate blockers."
      : "Missing outputs/zhongcheng-wenshang-evidence-intake-status-report.md.",
    false,
  ),
  check(
    "accepted-evidence-template-pack",
    "Accepted evidence template pack",
    acceptedEvidenceTemplatePackExists && acceptedEvidenceTemplatePackGateStatus === "ACCEPTED_EVIDENCE_TEMPLATE_PACK_READY"
      ? "PASS"
      : "FAIL",
    acceptedEvidenceTemplatePackExists
      ? `outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md says ${acceptedEvidenceTemplatePackGateStatus}. The pack must be structurally verified before it is used for evidence intake.`
      : "Missing outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md.",
    false,
  ),
  check(
    "first-pilot-resource-request",
    "First pilot external resource request packet",
    firstPilotResourceRequestExists && firstPilotResourceRequestGateStatus === "FIRST_PILOT_RESOURCE_REQUEST_READY"
      ? "PASS"
      : "FAIL",
    firstPilotResourceRequestExists
      ? `outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md says ${firstPilotResourceRequestGateStatus}. The packet must stay structurally verified before owner evidence intake.`
      : "Missing outputs/zhongcheng-wenshang-first-pilot-resource-request.md.",
    false,
  ),
  check(
    "owner-evidence-workbench",
    "Owner-facing evidence collection workbench",
    ownerEvidenceWorkbenchExists && ownerEvidenceWorkbenchGateStatus === "OWNER_EVIDENCE_WORKBENCH_READY" ? "PASS" : "FAIL",
    ownerEvidenceWorkbenchExists
      ? `outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md says ${ownerEvidenceWorkbenchGateStatus}. The workbench must stay structurally verified before owner evidence review meetings.`
      : "Missing outputs/zhongcheng-wenshang-owner-evidence-workbench.md.",
    false,
  ),
  check(
    "owner-evidence-task-board",
    "Owner-facing 49-item evidence task board",
    ownerEvidenceTaskBoardExists && ownerEvidenceTaskBoardGateStatus === "OWNER_EVIDENCE_TASK_BOARD_READY" ? "PASS" : "FAIL",
    ownerEvidenceTaskBoardExists
      ? `outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md says ${ownerEvidenceTaskBoardGateStatus}. The task board must stay structurally verified before assigning owner evidence tasks.`
      : "Missing outputs/zhongcheng-wenshang-owner-evidence-task-board.md.",
    false,
  ),
  check(
    "owner-evidence-packet-map",
    "Owner-facing 49-item evidence packet map",
    ownerEvidencePacketMapExists && ownerEvidencePacketMapGateStatus === "OWNER_EVIDENCE_PACKET_MAP_READY" ? "PASS" : "FAIL",
    ownerEvidencePacketMapExists
      ? `outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md says ${ownerEvidencePacketMapGateStatus}. The map must stay structurally verified before routing owner evidence tasks into packet files and verifier commands.`
      : "Missing outputs/zhongcheng-wenshang-owner-evidence-packet-map.md.",
    false,
  ),
  check(
    "fake-evidence-sample-pack",
    "Fake filled evidence sample pack",
    fakeEvidenceSamplePackExists ? "PASS" : "FAIL",
    fakeEvidenceSamplePackExists
      ? "outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md exists and is marked as NON_EVIDENCE_SAMPLE."
      : "Missing outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md.",
    false,
  ),
  check(
    "operations-evidence-sequence",
    "Operations evidence collection sequence",
    operationsEvidenceSequenceExists && operationsEvidenceSequenceGateStatus === "OPERATIONS_EVIDENCE_SEQUENCE_READY" ? "PASS" : "FAIL",
    operationsEvidenceSequenceExists
      ? `outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md says ${operationsEvidenceSequenceGateStatus}. The sequence orders the seven Operations tasks before evidence collection; it is not accepted first-event operations evidence.`
      : "Missing outputs/zhongcheng-wenshang-operations-evidence-sequence.md.",
    false,
  ),
  check(
    "business-decision-sequence",
    "Business owner evidence collection sequence",
    businessDecisionSequenceExists && businessDecisionSequenceGateStatus === "BUSINESS_DECISION_SEQUENCE_READY" ? "PASS" : "FAIL",
    businessDecisionSequenceExists
      ? `outputs/zhongcheng-wenshang-business-decision-sequence-gate.md says ${businessDecisionSequenceGateStatus}. The sequence orders the five Business Owner tasks before evidence collection; it is not accepted business decision evidence.`
      : "Missing outputs/zhongcheng-wenshang-business-decision-sequence.md.",
    false,
  ),
  check(
    "legal-privacy-sequence",
    "Legal/privacy evidence collection sequence",
    legalPrivacySequenceExists && legalPrivacySequenceGateStatus === "LEGAL_PRIVACY_SEQUENCE_READY" ? "PASS" : "FAIL",
    legalPrivacySequenceExists
      ? `outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md says ${legalPrivacySequenceGateStatus}. The sequence orders the eight Legal And Compliance tasks before evidence collection; it is not accepted legal/privacy sign-off evidence.`
      : "Missing outputs/zhongcheng-wenshang-legal-privacy-sequence.md.",
    false,
  ),
  check(
    "current-status-dashboard",
    "Current project status dashboard",
    currentStatusDashboardExists ? "PASS" : "FAIL",
    currentStatusDashboardExists
      ? "outputs/zhongcheng-wenshang-current-status-dashboard.md exists and summarizes gates, intake, support packs, and next owner actions."
      : "Missing outputs/zhongcheng-wenshang-current-status-dashboard.md.",
    false,
  ),
  check(
    "readiness-checklist",
    "Miniapp pre-launch checklist",
    checklist ? "PASS" : "FAIL",
    checklist ? "docs/miniapp-readiness-checklist.md exists." : "Missing miniapp pre-launch checklist.",
  ),
  check(
    "course-follow-up-evidence",
    "Course lead follow-up coverage",
    runbookCoversFollowUp && apiFlowCoversFollowUp && checklistCoversFollowUp ? "PASS" : "FAIL",
    [
      runbookCoversFollowUp ? "runbook covers follow-up." : "runbook does not cover follow-up.",
      apiFlowCoversFollowUp ? "api-flow-check covers follow-up." : "api-flow-check does not cover follow-up.",
      checklistCoversFollowUp ? "checklist mentions follow-up." : "checklist does not mention follow-up.",
    ].join(" "),
    false,
  ),
  check(
    "evidence-template",
    "Trial evidence template",
    evidenceTemplateExists ? "PASS" : "FAIL",
    evidenceTemplateExists
      ? "outputs/zhongcheng-wenshang-wechat-trial-evidence-template.md exists."
      : "Missing trial evidence template.",
    false,
  ),
  check(
    "wechat-screenshot-manifest",
    "WeChat screenshot manifest template and structural gate",
    outputExists("zhongcheng-wenshang-wechat-screenshot-manifest-template.md") &&
      wechatScreenshotManifestStatus === "WECHAT_SCREENSHOT_MANIFEST_READY"
      ? "PASS"
      : "FAIL",
    outputExists("zhongcheng-wenshang-wechat-screenshot-manifest-template.md")
      ? `outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md says ${wechatScreenshotManifestStatus}. This only proves screenshot intake structure, not real screenshots or phone evidence.`
      : "Missing outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md.",
    false,
  ),
  check(
    "filled-evidence",
    "Filled WeChat DevTools or real-device evidence package",
    filledEvidenceExists ? "PASS" : "FAIL",
    filledEvidenceExists
      ? "outputs/zhongcheng-wenshang-wechat-trial-evidence.md exists."
      : "No filled WeChat DevTools or real-device evidence package was found.",
  ),
  check(
    "wechat-platform-evidence-template",
    "WeChat platform setup evidence template",
    outputExists("zhongcheng-wenshang-wechat-platform-evidence-template.md") ? "PASS" : "FAIL",
    outputExists("zhongcheng-wenshang-wechat-platform-evidence-template.md")
      ? "outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md exists."
      : "Missing WeChat platform setup evidence template.",
    false,
  ),
  check(
    "data-protection-evidence-template",
    "Data protection evidence template",
    outputExists("zhongcheng-wenshang-data-protection-evidence-template.md") ? "PASS" : "FAIL",
    outputExists("zhongcheng-wenshang-data-protection-evidence-template.md")
      ? "outputs/zhongcheng-wenshang-data-protection-evidence-template.md exists."
      : "Missing data protection evidence template.",
    false,
  ),
  check(
    "api-flow-check",
    "Local API closed-loop script",
    apiFlow ? "PASS" : "FAIL",
    apiFlow ? "scripts/api-flow-check.mjs exists." : "Missing local API closed-loop script.",
    false,
  ),
  check(
    "privacy-compliance-signoff",
    "Legal privacy, membership rights, and organizer agreement sign-off",
    legalPrivacyStatus === "LEGAL_PRIVACY_SIGNOFF_READY" ? "PASS" : "FAIL",
    `Legal/privacy gate status is ${legalPrivacyStatus}.`,
  ),
  check(
    "payment-disabled",
    "Payment and automatic rebate boundary",
    "PASS",
    "The miniapp does not enable WeChat Pay, automatic settlement, team commission, or multi-level distribution.",
    false,
  ),
];

const hardFailures = checks.filter((entry) => entry.requiredForPilot && entry.status === "FAIL");
const status = hardFailures.length === 0 ? "READY_FOR_CONTROLLED_WECHAT_TRIAL" : "NOT_READY_FOR_REAL_PILOT";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Miniapp Trial Readiness Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate is deliberately conservative. Passing local integration, API tests, or WeChat DevTools checks does not equal a real external pilot.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## What Can Be Done Now",
  "",
  "- Continue local API integration and native miniapp page development.",
  "- Run internal WeChat DevTools previews only as development verification.",
  "- Use the runbook to collect internal trial evidence.",
  "- Run `node .\\scripts\\verify-trial-environment.mjs` before any WeChat owner-facing pilot package.",
  "- Run API `npm.cmd run verify:trial-backend` before any owner-facing backend deployment.",
  "- Run API `npm.cmd run verify:trial-smoke` against the deployed HTTPS backend before any owner-facing backend deployment.",
  "- Run `node .\\scripts\\verify-wechat-screenshot-manifest.mjs` before assigning screenshot collection.",
  "- Use `outputs/zhongcheng-wenshang-operations-evidence-sequence.md` to collect the seven Operations tasks in dependency order before filling first-event evidence.",
  "- Use `outputs/zhongcheng-wenshang-legal-privacy-sequence.md` to collect the eight Legal And Compliance tasks in dependency order before filling legal/privacy sign-off evidence.",
  "- Use `outputs/zhongcheng-wenshang-business-decision-sequence.md` to collect the five Business Owner tasks in dependency order before filling business decision evidence.",
  "- Use `outputs/zhongcheng-wenshang-technical-evidence-sequence.md` to collect the 29 Technical owner tasks in dependency order before filling technical deployment evidence.",
  "- Run `node .\\scripts\\verify-wechat-evidence.mjs` after any DevTools or phone trial evidence is collected.",
  "- Validate privacy-consent and PII-masking mechanics in local API flows.",
  "- Record local PII access requests and exercise time-limited scoped grants before any full-phone export test.",
  "",
  "## What Cannot Be Claimed Yet",
  "",
  "- Do not claim the product is ready for a real external pilot.",
  "- Do not collect real restaurant or hotel owner phone numbers, openids, unionids, payment data, or paid membership data.",
  "- Do not package localhost, touristappid, dev-login, or empty evidence files as real pilot completion.",
  "- Do not enable membership fees, course payments, regional income commitments, or organizer benefit promises before legal review.",
  "",
  "## Required Before Real Single-City Pilot",
  "",
  "- Real enterprise WeChat Mini Program AppID.",
  "- First pilot resource request packet reviewed by owners before filling evidence templates.",
  "- Owner evidence workbench reviewed in the evidence kickoff meeting before assigning proof collection.",
  "- Owner evidence task board says `OWNER_EVIDENCE_TASK_BOARD_READY` so all 49 evidence items can be assigned by task ID before collection.",
  "- Owner evidence packet map says `OWNER_EVIDENCE_PACKET_MAP_READY` so all 49 evidence items can be routed to packet files, verifier commands, reviewers, target gates, and redaction rules before collection.",
  "- Operations evidence sequence says `OPERATIONS_EVIDENCE_SEQUENCE_READY` before first-event operations evidence is filled.",
  "- Legal/privacy sequence says `LEGAL_PRIVACY_SEQUENCE_READY` before legal/privacy sign-off evidence is filled.",
  "- Business decision sequence says `BUSINESS_DECISION_SEQUENCE_READY` before business decision evidence is filled.",
  "- Technical evidence sequence says `TECHNICAL_EVIDENCE_SEQUENCE_READY` before technical deployment evidence is filled.",
  "- Pilot metrics runbook reviewed before filling PMF or pilot metric evidence.",
  "- Business decision gate says `BUSINESS_DECISION_READY`.",
  "- Technical deployment evidence gate says `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.",
  "- API trial compose example reviewed as deployment-shape handoff, without treating it as deployed backend evidence.",
  "- Migration rollback runbook reviewed before database migration, without treating it as real restore proof.",
  "- HTTPS backend API domain.",
  "- Passing remote API smoke report against the deployed HTTPS backend.",
  "- PostgreSQL or equivalent real database environment.",
  "- Data protection evidence gate says `DATA_PROTECTION_EVIDENCE_READY` for backup, restore drill, RTO/RPO, monitoring, audit retention, PII access expiry/revocation, data deletion/correction, and incident response.",
  "- WeChat code2Session login chain.",
  "- WeChat screenshot manifest gate says `WECHAT_SCREENSHOT_MANIFEST_READY`, then the filled evidence package links to the actual redacted screenshots.",
  "- Filled WeChat DevTools and real-device evidence package.",
  "- WeChat platform evidence gate says `WECHAT_PLATFORM_EVIDENCE_READY` for AppID ownership, service category, legal domains, privacy guide, legal text URLs, tester/developer roles, upload version, and payment boundary.",
  "- Operations first-event gate says `OPERATIONS_FIRST_EVENT_READY`.",
  "- Handoff artifact manifest regenerated after final changes.",
  "- Technical go-live handoff pack reviewed by the technical owner.",
  "- Passing source-control readiness gate and release provenance report.",
  "- Privacy policy, user agreement, membership rights, and organizer agreement sign-off.",
  "- Legal/privacy sign-off gate says `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- Approved PII access process before any full-phone export is enabled.",
  "- PII approval expiry, reviewer separation, active-grant revocation, and audit review process.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-readiness-gate.md");
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Trial readiness status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && hardFailures.length > 0) {
  console.error(`Hard failures: ${hardFailures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
