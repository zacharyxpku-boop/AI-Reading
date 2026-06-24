import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-current-status-dashboard.md");

function readOutput(fileName) {
  const filePath = path.join(outputsDir, fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function existsOutput(fileName) {
  return fs.existsSync(path.join(outputsDir, fileName));
}

function matchOne(text, pattern, fallback = "UNKNOWN") {
  return text.match(pattern)?.[1]?.trim() ?? fallback;
}

function gateStatus(text) {
  return matchOne(text, /^Conclusion:\s*([A-Z0-9_]+)/m);
}

function intakeNumber(text, label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return Number(matchOne(text, new RegExp(`^- ${escaped}:\\s*(\\d+)`, "m"), "0"));
}

const readiness = readOutput("zhongcheng-wenshang-trial-readiness-gate.md");
const environmentGate = readOutput("zhongcheng-wenshang-trial-environment-gate.md");
const containerHandoffGate = readOutput("zhongcheng-wenshang-api-container-handoff-gate.md");
const apiTrialComposeGate = readOutput("zhongcheng-wenshang-api-trial-compose-gate.md");
const databaseHandoffGate = readOutput("zhongcheng-wenshang-database-handoff-gate.md");
const apiContractCollectionGate = readOutput("zhongcheng-wenshang-api-contract-collection-gate.md");
const wechatLoginChainGate = readOutput("zhongcheng-wenshang-wechat-login-chain-gate.md");
const apiObservabilityHandoffGate = readOutput("zhongcheng-wenshang-api-observability-handoff-gate.md");
const httpSecurityHeadersGate = readOutput("zhongcheng-wenshang-http-security-headers-gate.md");
const trialConfigHandoffGate = readOutput("zhongcheng-wenshang-trial-config-handoff-gate.md");
const trialEnvFileGate = readOutput("zhongcheng-wenshang-trial-env-file-gate.md");
const backupRestoreDrillGate = readOutput("zhongcheng-wenshang-backup-restore-drill-gate.md");
const backupRestoreEvidencePackGate = readOutput("zhongcheng-wenshang-backup-restore-evidence-pack-gate.md");
const migrationRollbackRunbookGate = readOutput("zhongcheng-wenshang-migration-rollback-runbook-gate.md");
const backendGate = readOutput("zhongcheng-wenshang-trial-backend-gate.md");
const smokeGate = readOutput("zhongcheng-wenshang-trial-api-smoke-gate.md");
const miniappApiContractAlignmentGate = readOutput("zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md");
const miniappApiFlowGate = readOutput("zhongcheng-wenshang-miniapp-api-flow-gate.md");
const mockFallbackBoundaryGate = readOutput("zhongcheng-wenshang-mock-fallback-boundary-gate.md");
const devLoginBoundaryGate = readOutput("zhongcheng-wenshang-dev-login-boundary-gate.md");
const operationsRehearsalGate = readOutput("zhongcheng-wenshang-operations-rehearsal-gate.md");
const complianceCopyGate = readOutput("zhongcheng-wenshang-compliance-copy-gate.md");
const externalBlockerDependencyMapGate = readOutput("zhongcheng-wenshang-external-blocker-dependency-map-gate.md");
const firstEventSopPackGate = readOutput("zhongcheng-wenshang-first-event-sop-pack-gate.md");
const operationsFirstEventRunbookGate = readOutput("zhongcheng-wenshang-operations-first-event-runbook-gate.md");
const operationsEvidenceSequenceGate = readOutput("zhongcheng-wenshang-operations-evidence-sequence-gate.md");
const repositorySecretRedactionGate = readOutput("zhongcheng-wenshang-repository-secret-redaction-gate.md");
const pilotMetricsEvidenceGate = readOutput("zhongcheng-wenshang-pilot-metrics-evidence-gate.md");
const pilotMetricsRunbookGate = readOutput("zhongcheng-wenshang-pilot-metrics-runbook-gate.md");
const dataProtectionRunbookGate = readOutput("zhongcheng-wenshang-data-protection-runbook-gate.md");
const wechatPlatformRunbookGate = readOutput("zhongcheng-wenshang-wechat-platform-runbook-gate.md");
const wechatScreenshotManifestGate = readOutput("zhongcheng-wenshang-wechat-screenshot-manifest-gate.md");
const legalPrivacyWordingPackGate = readOutput("zhongcheng-wenshang-legal-privacy-wording-pack-gate.md");
const legalPrivacySequenceGate = readOutput("zhongcheng-wenshang-legal-privacy-sequence-gate.md");
const remoteRepositoryHandoffRunbookGate = readOutput("zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md");
const ownerDecisionRunbookGate = readOutput("zhongcheng-wenshang-owner-decision-runbook-gate.md");
const businessDecisionSequenceGate = readOutput("zhongcheng-wenshang-business-decision-sequence-gate.md");
const technicalDeploymentRunbookGate = readOutput("zhongcheng-wenshang-technical-deployment-runbook-gate.md");
const technicalEvidenceSequenceGate = readOutput("zhongcheng-wenshang-technical-evidence-sequence-gate.md");
const acceptedEvidenceTemplatePackGate = readOutput("zhongcheng-wenshang-accepted-evidence-template-pack-gate.md");
const firstPilotResourceRequestGate = readOutput("zhongcheng-wenshang-first-pilot-resource-request-gate.md");
const ownerEvidenceWorkbenchGate = readOutput("zhongcheng-wenshang-owner-evidence-workbench-gate.md");
const ownerEvidenceTaskBoardGate = readOutput("zhongcheng-wenshang-owner-evidence-task-board-gate.md");
const ownerEvidencePacketMapGate = readOutput("zhongcheng-wenshang-owner-evidence-packet-map-gate.md");
const evidenceIntakeChecklistGate = readOutput("zhongcheng-wenshang-evidence-intake-checklist-gate.md");
const configTemplateGate = readOutput("zhongcheng-wenshang-trial-config-template-gate.md");
const wechatEvidenceGate = readOutput("zhongcheng-wenshang-wechat-evidence-gate.md");
const wechatPlatformEvidenceGate = readOutput("zhongcheng-wenshang-wechat-platform-evidence-gate.md");
const dataProtectionEvidenceGate = readOutput("zhongcheng-wenshang-data-protection-evidence-gate.md");
const businessDecisionGate = readOutput("zhongcheng-wenshang-business-decision-gate.md");
const technicalDeploymentEvidenceGate = readOutput("zhongcheng-wenshang-technical-deployment-evidence-gate.md");
const operationsFirstEventGate = readOutput("zhongcheng-wenshang-operations-first-event-gate.md");
const legalPrivacyGate = readOutput("zhongcheng-wenshang-legal-privacy-signoff-gate.md");
const sourceControlGate = readOutput("zhongcheng-wenshang-source-control-readiness-gate.md");
const remoteRepositoryEvidenceGate = readOutput("zhongcheng-wenshang-remote-repository-evidence-gate.md");
const ciReadinessGate = readOutput("zhongcheng-wenshang-ci-readiness-gate.md");
const handoffManifestGate = readOutput("zhongcheng-wenshang-handoff-artifact-manifest-gate.md");
const goLiveHandoffGate = readOutput("zhongcheng-wenshang-technical-go-live-handoff-gate.md");
const releaseReviewPacketGate = readOutput("zhongcheng-wenshang-release-review-packet-gate.md");
const releaseProvenance = readOutput("zhongcheng-wenshang-release-provenance-report.md");
const intakeStatus = readOutput("zhongcheng-wenshang-evidence-intake-status-report.md");

const gates = [
  {
    name: "Final readiness",
    status: gateStatus(readiness),
    evidence: "outputs/zhongcheng-wenshang-trial-readiness-gate.md",
  },
  {
    name: "Miniapp environment",
    status: gateStatus(environmentGate),
    evidence: "outputs/zhongcheng-wenshang-trial-environment-gate.md",
  },
  {
    name: "API container handoff",
    status: gateStatus(containerHandoffGate),
    evidence: "outputs/zhongcheng-wenshang-api-container-handoff-gate.md",
  },
  {
    name: "API trial compose",
    status: gateStatus(apiTrialComposeGate),
    evidence: "outputs/zhongcheng-wenshang-api-trial-compose-gate.md",
  },
  {
    name: "API database handoff",
    status: gateStatus(databaseHandoffGate),
    evidence: "outputs/zhongcheng-wenshang-database-handoff-gate.md",
  },
  {
    name: "API contract collection",
    status: gateStatus(apiContractCollectionGate),
    evidence: "outputs/zhongcheng-wenshang-api-contract-collection-gate.md",
  },
  {
    name: "WeChat login chain",
    status: gateStatus(wechatLoginChainGate),
    evidence: "outputs/zhongcheng-wenshang-wechat-login-chain-gate.md",
  },
  {
    name: "API observability handoff",
    status: gateStatus(apiObservabilityHandoffGate),
    evidence: "outputs/zhongcheng-wenshang-api-observability-handoff-gate.md",
  },
  {
    name: "HTTP security headers",
    status: gateStatus(httpSecurityHeadersGate),
    evidence: "outputs/zhongcheng-wenshang-http-security-headers-gate.md",
  },
  {
    name: "Trial config handoff",
    status: gateStatus(trialConfigHandoffGate),
    evidence: "outputs/zhongcheng-wenshang-trial-config-handoff-gate.md",
  },
  {
    name: "Trial env file preflight",
    status: gateStatus(trialEnvFileGate),
    evidence: "outputs/zhongcheng-wenshang-trial-env-file-gate.md",
  },
  {
    name: "Backup restore drill",
    status: gateStatus(backupRestoreDrillGate),
    evidence: "outputs/zhongcheng-wenshang-backup-restore-drill-gate.md",
  },
  {
    name: "Backup restore evidence pack",
    status: gateStatus(backupRestoreEvidencePackGate),
    evidence: "outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md",
  },
  {
    name: "Migration rollback runbook",
    status: gateStatus(migrationRollbackRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md",
  },
  {
    name: "API backend environment",
    status: gateStatus(backendGate),
    evidence: "outputs/zhongcheng-wenshang-trial-backend-gate.md",
  },
  {
    name: "Remote API smoke",
    status: gateStatus(smokeGate),
    evidence: "outputs/zhongcheng-wenshang-trial-api-smoke-gate.md",
  },
  {
    name: "Miniapp API contract alignment",
    status: gateStatus(miniappApiContractAlignmentGate),
    evidence: "outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md",
  },
  {
    name: "Miniapp API flow",
    status: gateStatus(miniappApiFlowGate),
    evidence: "outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md",
  },
  {
    name: "Mock fallback boundary",
    status: gateStatus(mockFallbackBoundaryGate),
    evidence: "outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md",
  },
  {
    name: "Dev login boundary",
    status: gateStatus(devLoginBoundaryGate),
    evidence: "outputs/zhongcheng-wenshang-dev-login-boundary-gate.md",
  },
  {
    name: "Operations rehearsal",
    status: gateStatus(operationsRehearsalGate),
    evidence: "outputs/zhongcheng-wenshang-operations-rehearsal-gate.md",
  },
  {
    name: "Compliance copy guard",
    status: gateStatus(complianceCopyGate),
    evidence: "outputs/zhongcheng-wenshang-compliance-copy-gate.md",
  },
  {
    name: "External blocker dependency map",
    status: gateStatus(externalBlockerDependencyMapGate),
    evidence: "outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md",
  },
  {
    name: "First event SOP pack",
    status: gateStatus(firstEventSopPackGate),
    evidence: "outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md",
  },
  {
    name: "Operations first-event runbook",
    status: gateStatus(operationsFirstEventRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md",
  },
  {
    name: "Operations evidence sequence",
    status: gateStatus(operationsEvidenceSequenceGate),
    evidence: "outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md",
  },
  {
    name: "Repository secret redaction guard",
    status: gateStatus(repositorySecretRedactionGate),
    evidence: "outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md",
  },
  {
    name: "Pilot metrics evidence",
    status: gateStatus(pilotMetricsEvidenceGate),
    evidence: "outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md",
  },
  {
    name: "Pilot metrics runbook",
    status: gateStatus(pilotMetricsRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md",
  },
  {
    name: "Data protection runbook",
    status: gateStatus(dataProtectionRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-data-protection-runbook-gate.md",
  },
  {
    name: "WeChat platform runbook",
    status: gateStatus(wechatPlatformRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md",
  },
  {
    name: "WeChat screenshot manifest",
    status: gateStatus(wechatScreenshotManifestGate),
    evidence: "outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md",
  },
  {
    name: "Legal/privacy wording pack",
    status: gateStatus(legalPrivacyWordingPackGate),
    evidence: "outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md",
  },
  {
    name: "Legal/privacy sequence",
    status: gateStatus(legalPrivacySequenceGate),
    evidence: "outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md",
  },
  {
    name: "Remote repository handoff runbook",
    status: gateStatus(remoteRepositoryHandoffRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md",
  },
  {
    name: "Owner decision runbook",
    status: gateStatus(ownerDecisionRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md",
  },
  {
    name: "Business decision sequence",
    status: gateStatus(businessDecisionSequenceGate),
    evidence: "outputs/zhongcheng-wenshang-business-decision-sequence-gate.md",
  },
  {
    name: "Technical deployment runbook",
    status: gateStatus(technicalDeploymentRunbookGate),
    evidence: "outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md",
  },
  {
    name: "Technical evidence sequence",
    status: gateStatus(technicalEvidenceSequenceGate),
    evidence: "outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md",
  },
  {
    name: "Accepted evidence template pack",
    status: gateStatus(acceptedEvidenceTemplatePackGate),
    evidence: "outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md",
  },
  {
    name: "First pilot resource request",
    status: gateStatus(firstPilotResourceRequestGate),
    evidence: "outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md",
  },
  {
    name: "Owner evidence workbench",
    status: gateStatus(ownerEvidenceWorkbenchGate),
    evidence: "outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md",
  },
  {
    name: "Owner evidence task board",
    status: gateStatus(ownerEvidenceTaskBoardGate),
    evidence: "outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md",
  },
  {
    name: "Owner evidence packet map",
    status: gateStatus(ownerEvidencePacketMapGate),
    evidence: "outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md",
  },
  {
    name: "Evidence intake checklist",
    status: gateStatus(evidenceIntakeChecklistGate),
    evidence: "outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md",
  },
  {
    name: "Trial config template",
    status: gateStatus(configTemplateGate),
    evidence: "outputs/zhongcheng-wenshang-trial-config-template-gate.md",
  },
  {
    name: "WeChat evidence",
    status: gateStatus(wechatEvidenceGate),
    evidence: "outputs/zhongcheng-wenshang-wechat-evidence-gate.md",
  },
  {
    name: "WeChat platform evidence",
    status: gateStatus(wechatPlatformEvidenceGate),
    evidence: "outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md",
  },
  {
    name: "Data protection evidence",
    status: gateStatus(dataProtectionEvidenceGate),
    evidence: "outputs/zhongcheng-wenshang-data-protection-evidence-gate.md",
  },
  {
    name: "Business decision",
    status: gateStatus(businessDecisionGate),
    evidence: "outputs/zhongcheng-wenshang-business-decision-gate.md",
  },
  {
    name: "Technical deployment evidence",
    status: gateStatus(technicalDeploymentEvidenceGate),
    evidence: "outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md",
  },
  {
    name: "Operations first event",
    status: gateStatus(operationsFirstEventGate),
    evidence: "outputs/zhongcheng-wenshang-operations-first-event-gate.md",
  },
  {
    name: "Legal/privacy sign-off",
    status: gateStatus(legalPrivacyGate),
    evidence: "outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md",
  },
  {
    name: "Source control readiness",
    status: gateStatus(sourceControlGate),
    evidence: "outputs/zhongcheng-wenshang-source-control-readiness-gate.md",
  },
  {
    name: "Remote repository evidence",
    status: gateStatus(remoteRepositoryEvidenceGate),
    evidence: "outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md",
  },
  {
    name: "CI workflow readiness",
    status: gateStatus(ciReadinessGate),
    evidence: "outputs/zhongcheng-wenshang-ci-readiness-gate.md",
  },
  {
    name: "Handoff artifact manifest",
    status: gateStatus(handoffManifestGate),
    evidence: "outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md",
  },
  {
    name: "Technical go-live handoff",
    status: gateStatus(goLiveHandoffGate),
    evidence: "outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md",
  },
  {
    name: "Release review packet",
    status: gateStatus(releaseReviewPacketGate),
    evidence: "outputs/zhongcheng-wenshang-release-review-packet-gate.md",
  },
  {
    name: "Release provenance",
    status: gateStatus(releaseProvenance),
    evidence: "outputs/zhongcheng-wenshang-release-provenance-report.md",
  },
];

const totalItems = intakeNumber(intakeStatus, "Total intake items");
const missingItems = intakeNumber(intakeStatus, "Missing intake items");
const completedItems = intakeNumber(intakeStatus, "Completed intake items");
const topOwner = matchOne(intakeStatus, /^- Owner with most missing items:\s*(.+)$/m, "UNKNOWN");
const nextMove = matchOne(
  intakeStatus,
  /^- (Collect the missing evidence from .+)$/m,
  "Collect missing evidence from the top blocker owner.",
);

const supportFiles = [
  ["Release review packet", "zhongcheng-wenshang-release-review-packet-index.md"],
  ["Unified trial gate report", "zhongcheng-wenshang-unified-trial-gate-report.md"],
  ["Source control readiness gate", "zhongcheng-wenshang-source-control-readiness-gate.md"],
  ["Remote repository evidence gate", "zhongcheng-wenshang-remote-repository-evidence-gate.md"],
  ["Remote repository evidence template", "zhongcheng-wenshang-remote-repository-evidence-template.md"],
  ["Remote repository handoff runbook", "zhongcheng-wenshang-remote-repository-handoff-runbook.md"],
  ["Remote repository handoff runbook gate", "zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md"],
  ["WeChat platform evidence gate", "zhongcheng-wenshang-wechat-platform-evidence-gate.md"],
  ["WeChat platform evidence template", "zhongcheng-wenshang-wechat-platform-evidence-template.md"],
  ["WeChat screenshot manifest template", "zhongcheng-wenshang-wechat-screenshot-manifest-template.md"],
  ["WeChat screenshot manifest gate", "zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"],
  ["Data protection evidence gate", "zhongcheng-wenshang-data-protection-evidence-gate.md"],
  ["Data protection evidence template", "zhongcheng-wenshang-data-protection-evidence-template.md"],
  ["Backup restore evidence template", "zhongcheng-wenshang-backup-restore-evidence-template.md"],
  ["Backup restore evidence pack gate", "zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"],
  ["CI workflow readiness gate", "zhongcheng-wenshang-ci-readiness-gate.md"],
  ["Business decision gate", "zhongcheng-wenshang-business-decision-gate.md"],
  ["Business decision evidence template", "zhongcheng-wenshang-business-decision-evidence-template.md"],
  ["Owner decision evidence runbook", "zhongcheng-wenshang-owner-decision-evidence-runbook.md"],
  ["Owner decision runbook gate", "zhongcheng-wenshang-owner-decision-runbook-gate.md"],
  ["Business decision sequence", "zhongcheng-wenshang-business-decision-sequence.md"],
  ["Business decision sequence gate", "zhongcheng-wenshang-business-decision-sequence-gate.md"],
  ["Technical deployment evidence gate", "zhongcheng-wenshang-technical-deployment-evidence-gate.md"],
  ["Technical deployment evidence template", "zhongcheng-wenshang-technical-deployment-evidence-template.md"],
  ["Technical deployment evidence runbook", "zhongcheng-wenshang-technical-deployment-evidence-runbook.md"],
  ["Technical deployment runbook gate", "zhongcheng-wenshang-technical-deployment-runbook-gate.md"],
  ["Technical evidence sequence", "zhongcheng-wenshang-technical-evidence-sequence.md"],
  ["Technical evidence sequence gate", "zhongcheng-wenshang-technical-evidence-sequence-gate.md"],
  ["Legal/privacy sign-off gate", "zhongcheng-wenshang-legal-privacy-signoff-gate.md"],
  ["Legal/privacy sign-off template", "zhongcheng-wenshang-legal-privacy-signoff-template.md"],
  ["Legal/privacy sequence", "zhongcheng-wenshang-legal-privacy-sequence.md"],
  ["Legal/privacy sequence gate", "zhongcheng-wenshang-legal-privacy-sequence-gate.md"],
  ["Operations first event gate", "zhongcheng-wenshang-operations-first-event-gate.md"],
  ["Operations rehearsal gate", "zhongcheng-wenshang-operations-rehearsal-gate.md"],
  ["Operations first-event evidence runbook", "zhongcheng-wenshang-operations-first-event-evidence-runbook.md"],
  ["Operations first-event runbook gate", "zhongcheng-wenshang-operations-first-event-runbook-gate.md"],
  ["Operations evidence sequence", "zhongcheng-wenshang-operations-evidence-sequence.md"],
  ["Operations evidence sequence gate", "zhongcheng-wenshang-operations-evidence-sequence-gate.md"],
  ["Compliance copy guard", "zhongcheng-wenshang-compliance-copy-gate.md"],
  ["External blocker dependency map", "zhongcheng-wenshang-external-blocker-dependency-map-gate.md"],
  ["First event SOP pack", "zhongcheng-wenshang-first-event-sop-pack.md"],
  ["First event SOP pack gate", "zhongcheng-wenshang-first-event-sop-pack-gate.md"],
  ["Repository secret redaction guard", "zhongcheng-wenshang-repository-secret-redaction-gate.md"],
  ["Pilot metrics evidence template", "zhongcheng-wenshang-pilot-metrics-evidence-template.md"],
  ["Pilot metrics evidence gate", "zhongcheng-wenshang-pilot-metrics-evidence-gate.md"],
  ["Pilot metrics evidence runbook", "zhongcheng-wenshang-pilot-metrics-evidence-runbook.md"],
  ["Pilot metrics runbook gate", "zhongcheng-wenshang-pilot-metrics-runbook-gate.md"],
  ["Data protection runbook gate", "zhongcheng-wenshang-data-protection-runbook-gate.md"],
  ["WeChat platform submission runbook", "zhongcheng-wenshang-wechat-platform-runbook-gate.md"],
  ["WeChat screenshot manifest gate", "zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"],
  ["Legal/privacy wording pack", "zhongcheng-wenshang-legal-privacy-wording-pack.md"],
  ["Legal/privacy wording pack gate", "zhongcheng-wenshang-legal-privacy-wording-pack-gate.md"],
  ["Operations first event template", "zhongcheng-wenshang-operations-first-event-evidence-template.md"],
  ["Handoff artifact manifest gate", "zhongcheng-wenshang-handoff-artifact-manifest-gate.md"],
  ["Handoff artifact manifest JSON", "zhongcheng-wenshang-handoff-artifact-manifest.json"],
  ["Technical go-live handoff pack", "zhongcheng-wenshang-technical-go-live-handoff-pack.md"],
  ["Technical go-live handoff gate", "zhongcheng-wenshang-technical-go-live-handoff-gate.md"],
  ["Release review packet gate", "zhongcheng-wenshang-release-review-packet-gate.md"],
  ["API container handoff gate", "zhongcheng-wenshang-api-container-handoff-gate.md"],
  ["API trial compose gate", "zhongcheng-wenshang-api-trial-compose-gate.md"],
  ["API database handoff gate", "zhongcheng-wenshang-database-handoff-gate.md"],
  ["API contract collection", "zhongcheng-wenshang-api-contract-collection.json"],
  ["API contract collection gate", "zhongcheng-wenshang-api-contract-collection-gate.md"],
  ["WeChat login chain gate", "zhongcheng-wenshang-wechat-login-chain-gate.md"],
  ["API observability handoff gate", "zhongcheng-wenshang-api-observability-handoff-gate.md"],
  ["HTTP security headers gate", "zhongcheng-wenshang-http-security-headers-gate.md"],
  ["Trial config handoff gate", "zhongcheng-wenshang-trial-config-handoff-gate.md"],
  ["Trial env file preflight gate", "zhongcheng-wenshang-trial-env-file-gate.md"],
  ["Backup restore drill gate", "zhongcheng-wenshang-backup-restore-drill-gate.md"],
  ["Backup restore evidence pack gate", "zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"],
  ["Migration rollback runbook gate", "zhongcheng-wenshang-migration-rollback-runbook-gate.md"],
  ["Miniapp API contract alignment gate", "zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md"],
  ["Miniapp API flow gate", "zhongcheng-wenshang-miniapp-api-flow-gate.md"],
  ["Mock fallback boundary gate", "zhongcheng-wenshang-mock-fallback-boundary-gate.md"],
  ["Dev login boundary gate", "zhongcheng-wenshang-dev-login-boundary-gate.md"],
  ["Trial config template gate", "zhongcheng-wenshang-trial-config-template-gate.md"],
  ["Release provenance report", "zhongcheng-wenshang-release-provenance-report.md"],
  ["Evidence intake checklist", "zhongcheng-wenshang-evidence-intake-checklist.md"],
  ["Evidence intake checklist gate", "zhongcheng-wenshang-evidence-intake-checklist-gate.md"],
  ["Evidence intake status report", "zhongcheng-wenshang-evidence-intake-status-report.md"],
  ["Accepted evidence template pack", "zhongcheng-wenshang-accepted-evidence-template-pack.md"],
  ["Accepted evidence template pack gate", "zhongcheng-wenshang-accepted-evidence-template-pack-gate.md"],
  ["First pilot resource request", "zhongcheng-wenshang-first-pilot-resource-request.md"],
  ["First pilot resource request gate", "zhongcheng-wenshang-first-pilot-resource-request-gate.md"],
  ["Owner evidence workbench", "zhongcheng-wenshang-owner-evidence-workbench.md"],
  ["Owner evidence workbench gate", "zhongcheng-wenshang-owner-evidence-workbench-gate.md"],
  ["Owner evidence task board", "zhongcheng-wenshang-owner-evidence-task-board.md"],
  ["Owner evidence task board JSON", "zhongcheng-wenshang-owner-evidence-task-board.json"],
  ["Owner evidence task board gate", "zhongcheng-wenshang-owner-evidence-task-board-gate.md"],
  ["Owner evidence packet map", "zhongcheng-wenshang-owner-evidence-packet-map.md"],
  ["Owner evidence packet map JSON", "zhongcheng-wenshang-owner-evidence-packet-map.json"],
  ["Owner evidence packet map gate", "zhongcheng-wenshang-owner-evidence-packet-map-gate.md"],
  ["Fake evidence sample pack", "zhongcheng-wenshang-fake-evidence-sample-pack.md"],
  ["Trial deployment handoff closure", "zhongcheng-wenshang-trial-deployment-handoff-closure.md"],
];

const hardBlockers = [
  ["Business", "Confirm first city, AppID ownership, no-payment decision, organizer boundary, and success criteria."],
  ["Business Sequence", "Use the business decision sequence to collect the five Business Owner tasks in dependency order before filling business decision evidence."],
  ["Resource Request", "Use the first pilot resource request packet as the owner-facing list before filling evidence templates."],
  ["Evidence Workbench", "Use the owner evidence workbench as the review-meeting board to assign owner packets and map each packet to evidence files and gates."],
  ["Evidence Task Board", "Use the owner evidence task board to track all 49 evidence tasks by ID, owner, missing status, priority score, blocking gates, and rerun command."],
  ["Evidence Packet Map", "Use the owner evidence packet map to route all 49 evidence tasks to packet evidence files, verifier commands, target gates, reviewers, and redaction rules."],
  ["Metrics", "Fill the pilot metrics evidence file with first-city measurement window, targets, denominators, baselines, and exclusion rules after hard gates pass."],
  ["Metrics Runbook", "Use the pilot metrics runbook before filling metrics evidence so mock data, staff rehearsals, and prohibited benefit claims stay out of PMF review."],
  ["Business Gate", "Fill and approve the business decision evidence file, then rerun the business decision gate."],
  ["Technical", "Provide HTTPS API, PostgreSQL deployment, WeChat credentials, JWT, production miniapp config, candidate env preflight, and gate reports."],
  ["Technical Compose", "Review compose.trial.example.yml as a deployment-shape handoff before filling technical deployment evidence; it is not deployed backend proof."],
  ["Technical Sequence", "Use the technical evidence sequence to collect the 29 Technical owner tasks in dependency order before filling technical deployment evidence."],
  ["Technical Gate", "Fill and approve the technical deployment evidence file, then rerun the technical deployment evidence gate."],
  ["WeChat Platform", "Provide AppID ownership, service category, legal domains, ICP/domain/HTTPS proof, privacy guide, legal text URLs, tester/developer roles, upload version, and payment boundary evidence."],
  ["WeChat Platform Runbook", "Use the WeChat platform submission runbook before filling platform evidence; the runbook is not platform readiness evidence by itself."],
  ["WeChat Platform Gate", "Fill and approve the WeChat platform evidence file, then rerun the WeChat platform evidence gate."],
  ["WeChat Screenshots", "Use the screenshot manifest before filling WeChat DevTools or phone evidence; the manifest gate is structure only, not screenshot proof."],
  ["Data Protection", "Provide backup policy, restore drill, RTO/RPO, monitoring, audit retention, PII export tracking, PII expiry/revocation, deletion/correction, and incident escalation evidence."],
  ["Data Protection Runbook", "Use the data-protection trial runbook to rehearse backup, restore, monitoring, audit, PII export, deletion/correction, and incident response before filling evidence."],
  ["Backup Restore Drill", "Use the backup restore drill pack to prepare PostgreSQL restore, validation query, RTO/RPO, cleanup, and redaction evidence before filling data-protection evidence."],
  ["Backup Restore Evidence", "Fill the backup restore evidence template after a real non-production restore drill; the pack gate is structure only, not restore proof."],
  ["Migration Rollback", "Review the migration rollback runbook before applying database migrations; it is a procedure gate, not proof that a real restore succeeded."],
  ["Redaction Guard", "Keep real secrets, raw PII, local .env files, and local-only proof out of repository handoff artifacts."],
  ["Data Protection Gate", "Fill and approve the data protection evidence file, then rerun the data protection evidence gate before collecting real owner personal data."],
  ["Source Control", "Provide a clean git commit and shareable remote repository for technical handoff provenance."],
  ["Remote Repository Runbook", "Follow the remote repository handoff runbook before filling remote evidence; the runbook is not remote proof by itself."],
  ["Remote Repository Evidence", "Fill the remote repository evidence file with origin URL, remote commit, access, branch rule, CI run URL, and readiness artifacts."],
  ["CI", "Push to the approved remote repository and attach a successful CI run URL to technical evidence."],
  ["Handoff Control", "Regenerate the artifact manifest after final changes and verify checksums before handoff."],
  ["Go-Live Control", "Use the technical go-live handoff pack as the command order and rollback standard."],
  ["Operations", "Provide first event plan, redacted seed owner summary, invitation script, check-in SOP, and follow-up SOP."],
  ["Operations SOP", "Use the first-event SOP pack for internal rehearsal, then submit filled first-event evidence only after hard gates pass."],
  ["Operations Sequence", "Use the operations evidence sequence to collect the seven Operations tasks in dependency order before filling first-event evidence."],
  ["Operations Gate", "Fill and approve the first-event evidence file, then rerun the operations first-event gate."],
  ["Legal", "Provide privacy policy, user agreement, data scope, organizer/member wording, points wording, and PII access sign-off."],
  ["Legal Wording", "Review the legal/privacy wording pack before filling final sign-off; the wording pack is not legal approval by itself."],
  ["Legal Sequence", "Use the legal/privacy sequence to collect the eight Legal And Compliance tasks in dependency order before filling legal/privacy sign-off evidence."],
  ["Legal Gate", "Fill and approve the legal/privacy sign-off file, then rerun the legal/privacy gate."],
];

const currentLabel = gateStatus(readiness);
const generatedAt = new Date().toISOString();
const lines = [
  "# Zhongcheng Wenshang Current Status Dashboard",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Current label: ${currentLabel}`,
  "",
  "This dashboard is generated from existing gate reports and evidence-intake files. It does not inspect WeChat DevTools, real devices, deployed services, screenshots, secrets, or legal signatures.",
  "",
  "## Executive Snapshot",
  "",
  `- Pilot-ready claim allowed: ${currentLabel === "READY_FOR_CONTROLLED_WECHAT_TRIAL" ? "YES" : "NO"}`,
  `- Evidence intake: ${completedItems}/${totalItems} completed, ${missingItems} missing`,
  `- Owner with most missing evidence: ${topOwner}`,
  "- Current work is still productization, governance, and readiness preparation.",
  "- Do not collect real owner PII or run an external pilot until the final readiness gate passes.",
  "",
  "## Gate Status",
  "",
  "| Gate | Status | Evidence |",
  "|---|---|---|",
  ...gates.map((gate) => `| ${gate.name} | ${gate.status} | ${gate.evidence} |`),
  "",
  "## Intake Status",
  "",
  "| Metric | Value |",
  "|---|---:|",
  `| Total intake items | ${totalItems} |`,
  `| Missing intake items | ${missingItems} |`,
  `| Completed intake items | ${completedItems} |`,
  "",
  "## Support Pack Availability",
  "",
  "| Asset | Available | File |",
  "|---|---|---|",
  ...supportFiles.map(([label, file]) => `| ${label} | ${existsOutput(file) ? "YES" : "NO"} | outputs/${file} |`),
  "",
  "## Next Owner Actions",
  "",
  "| Owner | Next Action |",
  "|---|---|",
  ...hardBlockers.map(([owner, action]) => `| ${owner} | ${action} |`),
  "",
  "## Next Control Move",
  "",
  `- ${nextMove}`,
  "- After any evidence is submitted, rerun `node .\\scripts\\evidence-intake-status.mjs` and `node .\\scripts\\trial-readiness-audit.mjs`.",
  "",
  "## Non-Negotiable Boundary",
  "",
  "Do not relabel this project as pilot-ready, production-ready, or real-user ready until `outputs/zhongcheng-wenshang-trial-readiness-gate.md` says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Project dashboard status: ${currentLabel}`);
console.log(`Missing intake items: ${missingItems}`);
console.log(`Report: ${reportPath}`);
