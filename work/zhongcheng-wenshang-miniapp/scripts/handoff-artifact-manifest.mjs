import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const manifestPath = path.join(outputsDir, "zhongcheng-wenshang-handoff-artifact-manifest.json");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-handoff-artifact-manifest-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredArtifacts = [
  ["root", "AGENTS.md"],
  ["root", "scripts/verify.ps1"],
  ["root", ".github/workflows/trial-readiness.yml"],
  ["api", "work/zhongcheng-wenshang-api/package.json"],
  ["api", "work/zhongcheng-wenshang-api/src/server.mjs"],
  ["api", "work/zhongcheng-wenshang-api/src/services/mvpService.mjs"],
  ["api", "work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs"],
  ["api", "work/zhongcheng-wenshang-api/tests/api.test.mjs"],
  ["api", "work/zhongcheng-wenshang-api/Dockerfile"],
  ["api", "work/zhongcheng-wenshang-api/compose.trial.example.yml"],
  ["api", "work/zhongcheng-wenshang-api/.env.trial.example"],
  ["api", "work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md"],
  ["api", "work/zhongcheng-wenshang-api/docs/trial-config-handoff.md"],
  ["api", "work/zhongcheng-wenshang-api/docs/backup-restore-drill.md"],
  ["api", "work/zhongcheng-wenshang-api/docs/migration-rollback-runbook.md"],
  ["api", "work/zhongcheng-wenshang-api/docs/container-deployment.md"],
  ["api", "work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md"],
  ["api", "work/zhongcheng-wenshang-api/db/README.md"],
  ["api", "work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-database-handoff.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-api-contract-collection.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-wechat-login-chain.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-observability-handoff.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-http-security-headers.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-trial-config-handoff.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-trial-env-file.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-backup-restore-drill.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-backup-restore-evidence-pack.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-migration-rollback-runbook.mjs"],
  ["api", "work/zhongcheng-wenshang-api/scripts/verify-trial-compose.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/app.json"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/project.config.json"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/config/env.js"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/services/api/client.js"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/services/api/contracts.js"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/api-flow-check.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp-api-contract-alignment.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-mock-fallback-boundary.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-dev-login-boundary.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-operations-rehearsal.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-compliance-copy-guard.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-external-blocker-dependency-map.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-first-event-sop-pack.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-repository-secret-redaction-guard.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-evidence.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-wording-pack.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-handoff-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-owner-decision-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-runbook.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-accepted-evidence-template-pack.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-first-pilot-resource-request.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-workbench.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-evidence-intake-checklist.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md"],
  ["miniapp", "work/zhongcheng-wenshang-miniapp/docs/wechat-platform-submission-runbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-final-prd.md"],
  ["outputs", "outputs/zhongcheng-wenshang-user-journeys.md"],
  ["outputs", "outputs/zhongcheng-wenshang-role-permissions.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-architecture.md"],
  ["outputs", "outputs/zhongcheng-wenshang-database-schema.md"],
  ["outputs", "outputs/zhongcheng-wenshang-api-spec.md"],
  ["outputs", "outputs/zhongcheng-wenshang-miniapp-migration-plan.md"],
  ["outputs", "outputs/zhongcheng-wenshang-launch-readiness-review.md"],
  ["outputs", "outputs/zhongcheng-wenshang-pilot-ops-playbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-compliance-review.md"],
  ["outputs", "outputs/zhongcheng-wenshang-development-backlog.md"],
  ["outputs", "outputs/zhongcheng-wenshang-next-30-days-plan.md"],
  ["outputs", "outputs/zhongcheng-wenshang-business-decision-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-business-decision-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md"],
  ["outputs", "outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-api-trial-compose-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-database-handoff-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-api-contract-collection.json"],
  ["outputs", "outputs/zhongcheng-wenshang-api-contract-collection-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-wechat-login-chain-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-api-observability-handoff-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-http-security-headers-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-trial-config-handoff-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-trial-env-file-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-backup-restore-drill-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-dev-login-boundary-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md"],
  ["outputs", "outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-operations-first-event-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-operations-rehearsal-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-compliance-copy-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-first-event-sop-pack.md"],
  ["outputs", "outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-data-protection-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-release-review-packet-index.md"],
  ["outputs", "outputs/zhongcheng-wenshang-release-review-packet-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-source-control-readiness-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-remote-repository-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md"],
  ["outputs", "outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-data-protection-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-data-protection-evidence-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-backup-restore-evidence-template.md"],
  ["outputs", "outputs/zhongcheng-wenshang-ci-readiness-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-release-provenance-report.md"],
  ["outputs", "outputs/zhongcheng-wenshang-evidence-intake-checklist.md"],
  ["outputs", "outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-evidence-intake-status-report.md"],
  ["outputs", "outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md"],
  ["outputs", "outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-first-pilot-resource-request.md"],
  ["outputs", "outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-owner-evidence-workbench.md"],
  ["outputs", "outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md"],
  ["outputs", "outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md"],
];

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function fileRecord([group, relativePath]) {
  const absolutePath = path.join(workspaceRoot, relativePath);
  const exists = fs.existsSync(absolutePath);
  const stat = exists ? fs.statSync(absolutePath) : null;
  return {
    group,
    path: relativePath.replaceAll("\\", "/"),
    exists,
    bytes: stat?.size ?? 0,
    sha256: exists ? sha256(absolutePath) : "",
  };
}

function countByGroup(records) {
  return records.reduce((acc, record) => {
    acc[record.group] = (acc[record.group] || 0) + 1;
    return acc;
  }, {});
}

const generatedAt = new Date().toISOString();
const artifacts = requiredArtifacts.map(fileRecord);
const missing = artifacts.filter((artifact) => !artifact.exists);
const manifest = {
  name: "zhongcheng-wenshang-handoff-artifact-manifest",
  generatedAt,
  status: missing.length === 0 ? "HANDOFF_MANIFEST_READY" : "HANDOFF_MANIFEST_INCOMPLETE",
  workspaceRoot,
  artifactCount: artifacts.length,
  missingCount: missing.length,
  groups: countByGroup(artifacts),
  artifacts,
};

const reportLines = [
  "# Zhongcheng Wenshang Handoff Artifact Manifest Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${manifest.status}`,
  "",
  "This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.",
  "",
  "## Summary",
  "",
  `- Artifact count: ${manifest.artifactCount}`,
  `- Missing count: ${manifest.missingCount}`,
  `- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json`,
  "",
  "## Artifacts",
  "",
  "| Group | Path | Exists | Bytes | SHA-256 |",
  "|---|---|---|---:|---|",
  ...artifacts.map((artifact) => `| ${artifact.group} | ${artifact.path} | ${artifact.exists ? "YES" : "NO"} | ${artifact.bytes} | ${artifact.sha256 || "MISSING"} |`),
  "",
  "## Boundary",
  "",
  "- This is a handoff integrity control, not a production readiness claim.",
  "- Any changed artifact after this report must be regenerated before handoff.",
  "- Volatile rollup reports, including the unified gate, dashboard, and final readiness gate, are intentionally excluded because they are regenerated during the same command chain.",
  "- Source control readiness, release provenance, WeChat evidence, backend smoke, and legal/privacy sign-off remain separate gates.",
  "- The external blocker dependency map only proves blocker ownership and evidence routing; it does not clear any external blocker.",
  "- The repository secret redaction guard only proves static handoff hygiene for the current repository artifact; it does not prove real infrastructure readiness.",
  "- The pilot metrics evidence gate only proves measurement evidence is structured and reviewed; it does not approve PMF or production readiness by itself.",
  "- The pilot metrics runbook gate only proves a metrics evidence procedure exists; it does not prove PMF, pilot success, paid-course validation, or production readiness.",
  "- The data protection runbook gate only proves a rehearsal procedure exists; it does not prove real backup, restore, monitoring, retention, or incident evidence.",
  "- The WeChat platform runbook gate only proves a submission procedure exists; it does not prove real WeChat AppID, domain, privacy guide, upload, or platform evidence.",
  "- The legal/privacy wording pack gate only proves review-preparation wording exists; it does not prove legal/privacy sign-off.",
  "- The remote repository handoff runbook gate only proves a source-control handoff procedure exists; it does not prove a remote repository, branch protection, access, or CI run URL.",
  "- The first pilot resource request gate only proves an owner-facing external resource checklist exists; it does not prove any external evidence has been supplied.",
  "- The owner evidence workbench gate only proves a review-meeting board exists; it does not fill evidence, approve legal documents, deploy infrastructure, or authorize a real external pilot.",
  "- The API contract collection gate only proves implemented route documentation is machine-checkable; it does not prove deployment or pilot readiness.",
  "- The WeChat login chain gate only proves local backend structure and auth-response leak controls; it does not prove a real AppID, WeChat platform setup, deployed HTTPS backend, or phone login evidence.",
  "- The API observability handoff gate only proves local requestId and structured-log handoff controls; it does not prove cloud monitoring, alerts, log retention, or incident response evidence.",
  "- The HTTP security headers gate only proves local no-store, nosniff, and no-referrer header controls; it does not prove HTTPS, platform approval, legal/privacy approval, or production security review.",
  "- The trial config handoff gate only proves the repository contains a reviewable configuration checklist and verifier; it does not prove real secrets, deployment, smoke evidence, or platform approval.",
  "- The trial env file gate only proves a template or supplied candidate env file has the expected shape; it does not prove deployment, secret approval, remote smoke, or platform approval.",
  "- The release review packet gate only proves the owner-facing review index covers required gates, commands, roles, and claim boundaries; it does not prove real external evidence.",
  "- The backup restore drill gate only proves a technical rehearsal pack exists; it does not prove real backup, restore, RTO/RPO, or data-protection evidence.",
  "- The backup restore evidence pack gate only proves a structured evidence template exists; it does not prove a real restore drill, backup policy, RTO/RPO acceptance, or data-protection approval.",
  "- The migration rollback runbook gate only proves a migration rollback procedure exists; it does not prove a real migration, restore, production database, or data-protection approval.",
  "- The API trial compose gate only proves a reviewable deployment-shape example exists; it does not prove deployment, PostgreSQL, HTTPS, smoke, or real owner-data readiness.",
  "- The miniapp API contract alignment gate only proves native miniapp wrappers align with the implemented API contract; it does not prove WeChat login, deployment, or pilot readiness.",
  "- The mock fallback boundary gate only proves development mock fallback fails closed outside allowed environments; it does not prove real backend availability.",
  "- The dev login boundary gate only proves development login fails closed outside allowed environments; it does not prove real WeChat login readiness.",
  "- The evidence intake checklist gate only proves the 49-item evidence source table is structurally complete; it does not prove any listed evidence has been submitted or accepted.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Handoff artifact manifest status: ${manifest.status}`);
console.log(`Manifest: ${manifestPath}`);
console.log(`Report: ${reportPath}`);

if (enforce && missing.length > 0) {
  process.exitCode = 1;
}
