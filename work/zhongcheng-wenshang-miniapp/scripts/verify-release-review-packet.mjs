import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const packetPath = path.join(outputsDir, "zhongcheng-wenshang-release-review-packet-index.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-release-review-packet-gate.md");
const enforce = process.argv.includes("--enforce");

function read(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function hasAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const packet = read(packetPath);
const mustReferenceGates = [
  "zhongcheng-wenshang-trial-readiness-gate.md",
  "zhongcheng-wenshang-unified-trial-gate-report.md",
  "zhongcheng-wenshang-current-status-dashboard.md",
  "zhongcheng-wenshang-source-control-readiness-gate.md",
  "zhongcheng-wenshang-remote-repository-evidence-gate.md",
  "zhongcheng-wenshang-ci-readiness-gate.md",
  "zhongcheng-wenshang-miniapp-api-flow-gate.md",
  "zhongcheng-wenshang-release-provenance-report.md",
  "zhongcheng-wenshang-owner-evidence-task-board-gate.md",
  "zhongcheng-wenshang-owner-evidence-packet-map-gate.md",
  "zhongcheng-wenshang-evidence-intake-checklist-gate.md",
  "zhongcheng-wenshang-handoff-artifact-manifest-gate.md",
  "zhongcheng-wenshang-technical-go-live-handoff-gate.md",
  "zhongcheng-wenshang-operations-evidence-sequence-gate.md",
  "zhongcheng-wenshang-legal-privacy-sequence-gate.md",
  "zhongcheng-wenshang-business-decision-sequence-gate.md",
  "zhongcheng-wenshang-technical-evidence-sequence-gate.md",
  "zhongcheng-wenshang-migration-rollback-runbook-gate.md",
  "zhongcheng-wenshang-backup-restore-evidence-pack-gate.md",
  "zhongcheng-wenshang-trial-env-file-gate.md",
  "zhongcheng-wenshang-trial-backend-gate.md",
  "zhongcheng-wenshang-trial-api-smoke-gate.md",
  "zhongcheng-wenshang-trial-environment-gate.md",
  "zhongcheng-wenshang-wechat-evidence-gate.md",
  "zhongcheng-wenshang-wechat-screenshot-manifest-gate.md",
  "zhongcheng-wenshang-wechat-platform-evidence-gate.md",
  "zhongcheng-wenshang-technical-deployment-evidence-gate.md",
  "zhongcheng-wenshang-data-protection-evidence-gate.md",
  "zhongcheng-wenshang-business-decision-gate.md",
  "zhongcheng-wenshang-operations-first-event-gate.md",
  "zhongcheng-wenshang-legal-privacy-signoff-gate.md",
  "zhongcheng-wenshang-pilot-metrics-evidence-gate.md",
  "zhongcheng-wenshang-repository-secret-redaction-gate.md",
  "zhongcheng-wenshang-compliance-copy-gate.md",
];

const mustReferenceCommands = [
  "scripts\\verify.ps1",
  "run-trial-gates.mjs --enforce",
  "verify:trial-env-file",
  "verify:backup-restore-evidence-pack",
  "verify:migration-rollback-runbook",
  "verify-operations-evidence-sequence.mjs",
  "verify-legal-privacy-sequence.mjs",
  "verify-business-decision-sequence.mjs",
  "verify-technical-evidence-sequence.mjs",
  "verify-miniapp-api-flow-gate.mjs",
  "verify:trial-backend",
  "verify:trial-smoke",
  "verify-trial-environment.mjs",
  "verify-wechat-screenshot-manifest.mjs",
  "verify-wechat-evidence.mjs",
  "verify-technical-deployment-evidence.mjs",
  "verify-business-decision-evidence.mjs",
  "verify-legal-privacy-signoff.mjs",
  "verify-operations-first-event.mjs",
  "verify-owner-evidence-task-board.mjs",
  "verify-owner-evidence-packet-map.mjs",
  "verify-evidence-intake-checklist.mjs",
  "release-provenance-report.mjs",
];

const checks = [
  check(
    "packet-exists",
    "Release review packet exists",
    Boolean(packet),
    packet ? "outputs/zhongcheng-wenshang-release-review-packet-index.md exists." : "Missing release review packet.",
  ),
  check(
    "current-status-boundary",
    "Packet states current product boundary",
    hasAll(packet, ["Current label: `NOT_READY_FOR_REAL_PILOT`", "This is not a production release approval"]),
    "Packet must make the current non-pilot, non-production boundary explicit.",
  ),
  check(
    "required-gates",
    "Packet references required review gates",
    hasAll(packet, mustReferenceGates),
    "Packet must reference all core readiness, source-control, technical, legal, operations, WeChat, evidence, and compliance gates.",
  ),
  check(
    "audience-sections",
    "Packet has role-specific review sections",
    hasAll(packet, ["### Business Owner", "### Operations Team", "### Legal And Compliance", "### Technical Team"]),
    "Packet must guide business, operations, legal/compliance, and technical readers separately.",
  ),
  check(
    "command-checklist",
    "Packet lists required pre-pilot commands",
    hasAll(packet, mustReferenceCommands),
    "Technical section must name root, unified, API, miniapp, evidence, and provenance verification commands.",
  ),
  check(
    "required-pass-conditions",
    "Packet lists required pass conditions",
    hasAll(packet, [
      "READY_FOR_CONTROLLED_WECHAT_TRIAL",
      "TRIAL_BACKEND_READY",
      "TRIAL_API_SMOKE_READY",
      "TRIAL_ENVIRONMENT_READY",
      "WECHAT_EVIDENCE_READY",
      "WECHAT_SCREENSHOT_MANIFEST_READY",
      "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
      "BUSINESS_DECISION_READY",
      "OPERATIONS_FIRST_EVENT_READY",
      "LEGAL_PRIVACY_SIGNOFF_READY",
      "REMOTE_REPOSITORY_EVIDENCE_READY",
      "RELEASE_PROVENANCE_RECORDED",
      "OWNER_EVIDENCE_TASK_BOARD_READY",
      "OWNER_EVIDENCE_PACKET_MAP_READY",
      "EVIDENCE_INTAKE_CHECKLIST_READY",
      "MIGRATION_ROLLBACK_RUNBOOK_READY",
      "BACKUP_RESTORE_EVIDENCE_PACK_READY",
      "OPERATIONS_EVIDENCE_SEQUENCE_READY",
      "LEGAL_PRIVACY_SEQUENCE_READY",
      "BUSINESS_DECISION_SEQUENCE_READY",
      "TECHNICAL_EVIDENCE_SEQUENCE_READY",
      "MINIAPP_API_FLOW_READY",
    ]),
    "Packet must not omit the hard pass conditions for real controlled trial approval.",
  ),
  check(
    "do-not-claim",
    "Packet preserves forbidden claim boundary",
    hasAll(packet, [
      "Real external pilot ready",
      "Production ready",
      "WeChat login complete",
      "Payment, membership fee, refund, or settlement ready",
      "Organizer regional benefit ready",
    ]),
    "Packet must explicitly prevent common false claims.",
  ),
  check(
    "next-action-register",
    "Packet assigns next action evidence",
    hasAll(packet, [
      "Provide real WeChat Mini Program AppID",
      "Preflight candidate API env file",
      "Fill technical deployment evidence",
      "Fill remote repository evidence",
      "Fill legal/privacy sign-off file",
      "Fill operations first-event evidence",
    ]),
    "Packet must route missing evidence to accountable owners.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "RELEASE_REVIEW_PACKET_READY" : "RELEASE_REVIEW_PACKET_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang Release Review Packet Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks that the owner-facing release review packet is complete enough for business, operations, legal/compliance, and technical review. It does not prove that any external evidence has been supplied, approved, deployed, or legally signed off.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- PASS means the review packet contains the required review map, commands, gates, and claim boundaries.",
  "- PASS does not mean the product is pilot-ready, production-ready, deployed, or approved.",
  "- Real pilot readiness still depends on the final readiness gate and filled external evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Release review packet status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  console.error(`Failures: ${failures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
