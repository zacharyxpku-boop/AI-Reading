import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const apiRoot = path.join(workspaceRoot, "work", "zhongcheng-wenshang-api");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-unified-trial-gate-report.md");
const enforce = process.argv.includes("--enforce");

function runStep(label, cwd, command, args) {
  const isWindowsCmd = process.platform === "win32" && command.endsWith(".cmd");
  const actualCommand = isWindowsCmd ? (process.env.ComSpec || "C:\\Windows\\System32\\cmd.exe") : command;
  const actualArgs = isWindowsCmd ? ["/d", "/s", "/c", [command, ...args].join(" ")] : args;
  const result = spawnSync(actualCommand, actualArgs, {
    cwd,
    encoding: "utf8",
    shell: false,
  });

  return {
    label,
    command: [command, ...args].join(" "),
    status: result.status ?? 1,
    stdout: (result.stdout || "").trim(),
    stderr: (result.stderr || "").trim(),
    error: result.error?.message || "",
  };
}

function readOutput(fileName) {
  const filePath = path.join(outputsDir, fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function matchOne(text, pattern, fallback = "UNKNOWN") {
  return text.match(pattern)?.[1]?.trim() ?? fallback;
}

function gateStatus(fileName) {
  return matchOne(readOutput(fileName), /^Conclusion:\s*([A-Z0-9_]+)/m);
}

function intakeStatus() {
  const report = readOutput("zhongcheng-wenshang-evidence-intake-status-report.md");
  return {
    conclusion: matchOne(report, /^Conclusion:\s*([A-Z0-9_]+)/m, "INTAKE_STATUS_UNKNOWN"),
    total: matchOne(report, /^- Total intake items:\s*(\d+)/m, "0"),
    missing: matchOne(report, /^- Missing intake items:\s*(\d+)/m, "0"),
    completed: matchOne(report, /^- Completed intake items:\s*(\d+)/m, "0"),
  };
}

const steps = [
  runStep("API container handoff gate", apiRoot, "npm.cmd", ["run", "verify:container-handoff"]),
  runStep("API trial compose gate", apiRoot, "npm.cmd", ["run", "verify:trial-compose"]),
  runStep("API database handoff gate", apiRoot, "npm.cmd", ["run", "verify:database-handoff"]),
  runStep("API contract collection gate", apiRoot, "npm.cmd", ["run", "verify:api-contract"]),
  runStep("WeChat login chain gate", apiRoot, "npm.cmd", ["run", "verify:wechat-login-chain"]),
  runStep("API observability handoff gate", apiRoot, "npm.cmd", ["run", "verify:observability-handoff"]),
  runStep("HTTP security headers gate", apiRoot, "npm.cmd", ["run", "verify:http-security-headers"]),
  runStep("Trial config handoff gate", apiRoot, "npm.cmd", ["run", "verify:trial-config-handoff"]),
  runStep("Trial env file gate", apiRoot, "npm.cmd", ["run", "verify:trial-env-file"]),
  runStep("Backup restore drill gate", apiRoot, "npm.cmd", ["run", "verify:backup-restore-drill"]),
  runStep("Backup restore evidence pack gate", apiRoot, "npm.cmd", ["run", "verify:backup-restore-evidence-pack"]),
  runStep("Migration rollback runbook gate", apiRoot, "npm.cmd", ["run", "verify:migration-rollback-runbook"]),
  runStep("API backend environment gate", apiRoot, "npm.cmd", ["run", "verify:trial-backend"]),
  runStep("Remote API smoke gate", apiRoot, "npm.cmd", ["run", "verify:trial-smoke"]),
  runStep("Miniapp scaffold verification", miniappRoot, process.execPath, ["scripts/verify-miniapp.mjs"]),
  runStep("Miniapp API flow gate", miniappRoot, process.execPath, ["scripts/verify-miniapp-api-flow-gate.mjs"]),
  runStep("Miniapp API contract alignment gate", miniappRoot, process.execPath, ["scripts/verify-miniapp-api-contract-alignment.mjs"]),
  runStep("Mock fallback boundary gate", miniappRoot, process.execPath, ["scripts/verify-mock-fallback-boundary.mjs"]),
  runStep("Dev login boundary gate", miniappRoot, process.execPath, ["scripts/verify-dev-login-boundary.mjs"]),
  runStep("Operations rehearsal gate", miniappRoot, process.execPath, ["scripts/verify-operations-rehearsal.mjs"]),
  runStep("Compliance copy guard", miniappRoot, process.execPath, ["scripts/verify-compliance-copy-guard.mjs"]),
  runStep("External blocker dependency map", miniappRoot, process.execPath, ["scripts/verify-external-blocker-dependency-map.mjs"]),
  runStep("First event SOP pack gate", miniappRoot, process.execPath, ["scripts/verify-first-event-sop-pack.mjs"]),
  runStep("Operations first-event runbook gate", miniappRoot, process.execPath, ["scripts/verify-operations-first-event-runbook.mjs"]),
  runStep("Operations evidence sequence gate", miniappRoot, process.execPath, ["scripts/verify-operations-evidence-sequence.mjs"]),
  runStep("Repository secret redaction guard", miniappRoot, process.execPath, ["scripts/verify-repository-secret-redaction-guard.mjs"]),
  runStep("Pilot metrics evidence gate", miniappRoot, process.execPath, ["scripts/verify-pilot-metrics-evidence.mjs"]),
  runStep("Pilot metrics runbook gate", miniappRoot, process.execPath, ["scripts/verify-pilot-metrics-runbook.mjs"]),
  runStep("Data protection runbook gate", miniappRoot, process.execPath, ["scripts/verify-data-protection-runbook.mjs"]),
  runStep("WeChat platform runbook gate", miniappRoot, process.execPath, ["scripts/verify-wechat-platform-runbook.mjs"]),
  runStep("WeChat screenshot manifest gate", miniappRoot, process.execPath, ["scripts/verify-wechat-screenshot-manifest.mjs"]),
  runStep("Legal/privacy wording pack gate", miniappRoot, process.execPath, ["scripts/verify-legal-privacy-wording-pack.mjs"]),
  runStep("Legal/privacy sequence gate", miniappRoot, process.execPath, ["scripts/verify-legal-privacy-sequence.mjs"]),
  runStep("Remote repository handoff runbook gate", miniappRoot, process.execPath, ["scripts/verify-remote-repository-handoff-runbook.mjs"]),
  runStep("Owner decision runbook gate", miniappRoot, process.execPath, ["scripts/verify-owner-decision-runbook.mjs"]),
  runStep("Business decision sequence gate", miniappRoot, process.execPath, ["scripts/verify-business-decision-sequence.mjs"]),
  runStep("Technical deployment runbook gate", miniappRoot, process.execPath, ["scripts/verify-technical-deployment-runbook.mjs"]),
  runStep("Technical evidence sequence gate", miniappRoot, process.execPath, ["scripts/verify-technical-evidence-sequence.mjs"]),
  runStep("Accepted evidence template pack gate", miniappRoot, process.execPath, ["scripts/verify-accepted-evidence-template-pack.mjs"]),
  runStep("First pilot resource request gate", miniappRoot, process.execPath, ["scripts/verify-first-pilot-resource-request.mjs"]),
  runStep("Owner evidence workbench gate", miniappRoot, process.execPath, ["scripts/verify-owner-evidence-workbench.mjs"]),
  runStep("Owner evidence task board gate", miniappRoot, process.execPath, ["scripts/verify-owner-evidence-task-board.mjs"]),
  runStep("Owner evidence packet map gate", miniappRoot, process.execPath, ["scripts/verify-owner-evidence-packet-map.mjs"]),
  runStep("Evidence intake checklist gate", miniappRoot, process.execPath, ["scripts/verify-evidence-intake-checklist.mjs"]),
  runStep("Trial config template gate", miniappRoot, process.execPath, ["scripts/verify-trial-config-template.mjs"]),
  runStep("Miniapp trial environment gate", miniappRoot, process.execPath, ["scripts/verify-trial-environment.mjs"]),
  runStep("WeChat evidence gate", miniappRoot, process.execPath, ["scripts/verify-wechat-evidence.mjs"]),
  runStep("WeChat platform evidence gate", miniappRoot, process.execPath, ["scripts/verify-wechat-platform-evidence.mjs"]),
  runStep("Data protection evidence gate", miniappRoot, process.execPath, ["scripts/verify-data-protection-evidence.mjs"]),
  runStep("Evidence intake status", miniappRoot, process.execPath, ["scripts/evidence-intake-status.mjs"]),
  runStep("Business decision gate", miniappRoot, process.execPath, ["scripts/verify-business-decision-evidence.mjs"]),
  runStep("Technical deployment evidence gate", miniappRoot, process.execPath, ["scripts/verify-technical-deployment-evidence.mjs"]),
  runStep("Operations first-event gate", miniappRoot, process.execPath, ["scripts/verify-operations-first-event.mjs"]),
  runStep("Legal/privacy sign-off gate", miniappRoot, process.execPath, ["scripts/verify-legal-privacy-signoff.mjs"]),
  runStep("Source control readiness gate", miniappRoot, process.execPath, ["scripts/verify-source-control-readiness.mjs"]),
  runStep("Technical go-live handoff gate", miniappRoot, process.execPath, ["scripts/verify-go-live-handoff-pack.mjs"]),
  runStep("Release review packet gate", miniappRoot, process.execPath, ["scripts/verify-release-review-packet.mjs"]),
  runStep("Release provenance report", miniappRoot, process.execPath, ["scripts/release-provenance-report.mjs"]),
  runStep("Handoff artifact manifest gate", miniappRoot, process.execPath, ["scripts/handoff-artifact-manifest.mjs"]),
  runStep("Current status dashboard", miniappRoot, process.execPath, ["scripts/project-status-dashboard.mjs"]),
  runStep("Final trial readiness audit", miniappRoot, process.execPath, ["scripts/trial-readiness-audit.mjs"]),
];

const gateRows = [
  ["API container handoff", gateStatus("zhongcheng-wenshang-api-container-handoff-gate.md"), "outputs/zhongcheng-wenshang-api-container-handoff-gate.md"],
  ["API trial compose", gateStatus("zhongcheng-wenshang-api-trial-compose-gate.md"), "outputs/zhongcheng-wenshang-api-trial-compose-gate.md"],
  ["API database handoff", gateStatus("zhongcheng-wenshang-database-handoff-gate.md"), "outputs/zhongcheng-wenshang-database-handoff-gate.md"],
  ["API contract collection", gateStatus("zhongcheng-wenshang-api-contract-collection-gate.md"), "outputs/zhongcheng-wenshang-api-contract-collection-gate.md"],
  ["WeChat login chain", gateStatus("zhongcheng-wenshang-wechat-login-chain-gate.md"), "outputs/zhongcheng-wenshang-wechat-login-chain-gate.md"],
  ["API observability handoff", gateStatus("zhongcheng-wenshang-api-observability-handoff-gate.md"), "outputs/zhongcheng-wenshang-api-observability-handoff-gate.md"],
  ["HTTP security headers", gateStatus("zhongcheng-wenshang-http-security-headers-gate.md"), "outputs/zhongcheng-wenshang-http-security-headers-gate.md"],
  ["Trial config handoff", gateStatus("zhongcheng-wenshang-trial-config-handoff-gate.md"), "outputs/zhongcheng-wenshang-trial-config-handoff-gate.md"],
  ["Trial env file", gateStatus("zhongcheng-wenshang-trial-env-file-gate.md"), "outputs/zhongcheng-wenshang-trial-env-file-gate.md"],
  ["Backup restore drill", gateStatus("zhongcheng-wenshang-backup-restore-drill-gate.md"), "outputs/zhongcheng-wenshang-backup-restore-drill-gate.md"],
  ["Backup restore evidence pack", gateStatus("zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"), "outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"],
  ["Migration rollback runbook", gateStatus("zhongcheng-wenshang-migration-rollback-runbook-gate.md"), "outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md"],
  ["API backend environment", gateStatus("zhongcheng-wenshang-trial-backend-gate.md"), "outputs/zhongcheng-wenshang-trial-backend-gate.md"],
  ["Remote API smoke", gateStatus("zhongcheng-wenshang-trial-api-smoke-gate.md"), "outputs/zhongcheng-wenshang-trial-api-smoke-gate.md"],
  ["Miniapp API flow", gateStatus("zhongcheng-wenshang-miniapp-api-flow-gate.md"), "outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md"],
  ["Miniapp API contract alignment", gateStatus("zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md"), "outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md"],
  ["Mock fallback boundary", gateStatus("zhongcheng-wenshang-mock-fallback-boundary-gate.md"), "outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md"],
  ["Dev login boundary", gateStatus("zhongcheng-wenshang-dev-login-boundary-gate.md"), "outputs/zhongcheng-wenshang-dev-login-boundary-gate.md"],
  ["Operations rehearsal", gateStatus("zhongcheng-wenshang-operations-rehearsal-gate.md"), "outputs/zhongcheng-wenshang-operations-rehearsal-gate.md"],
  ["Compliance copy guard", gateStatus("zhongcheng-wenshang-compliance-copy-gate.md"), "outputs/zhongcheng-wenshang-compliance-copy-gate.md"],
  ["External blocker dependency map", gateStatus("zhongcheng-wenshang-external-blocker-dependency-map-gate.md"), "outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md"],
  ["First event SOP pack", gateStatus("zhongcheng-wenshang-first-event-sop-pack-gate.md"), "outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md"],
  ["Operations first-event runbook", gateStatus("zhongcheng-wenshang-operations-first-event-runbook-gate.md"), "outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md"],
  ["Operations evidence sequence", gateStatus("zhongcheng-wenshang-operations-evidence-sequence-gate.md"), "outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md"],
  ["Repository secret redaction guard", gateStatus("zhongcheng-wenshang-repository-secret-redaction-gate.md"), "outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md"],
  ["Pilot metrics evidence", gateStatus("zhongcheng-wenshang-pilot-metrics-evidence-gate.md"), "outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md"],
  ["Pilot metrics runbook", gateStatus("zhongcheng-wenshang-pilot-metrics-runbook-gate.md"), "outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md"],
  ["Data protection runbook", gateStatus("zhongcheng-wenshang-data-protection-runbook-gate.md"), "outputs/zhongcheng-wenshang-data-protection-runbook-gate.md"],
  ["WeChat platform runbook", gateStatus("zhongcheng-wenshang-wechat-platform-runbook-gate.md"), "outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md"],
  ["WeChat screenshot manifest", gateStatus("zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"), "outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"],
  ["Legal/privacy wording pack", gateStatus("zhongcheng-wenshang-legal-privacy-wording-pack-gate.md"), "outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md"],
  ["Legal/privacy sequence", gateStatus("zhongcheng-wenshang-legal-privacy-sequence-gate.md"), "outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md"],
  ["Remote repository handoff runbook", gateStatus("zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md"), "outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md"],
  ["Owner decision runbook", gateStatus("zhongcheng-wenshang-owner-decision-runbook-gate.md"), "outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md"],
  ["Business decision sequence", gateStatus("zhongcheng-wenshang-business-decision-sequence-gate.md"), "outputs/zhongcheng-wenshang-business-decision-sequence-gate.md"],
  ["Technical deployment runbook", gateStatus("zhongcheng-wenshang-technical-deployment-runbook-gate.md"), "outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md"],
  ["Technical evidence sequence", gateStatus("zhongcheng-wenshang-technical-evidence-sequence-gate.md"), "outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md"],
  ["Accepted evidence template pack", gateStatus("zhongcheng-wenshang-accepted-evidence-template-pack-gate.md"), "outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md"],
  ["First pilot resource request", gateStatus("zhongcheng-wenshang-first-pilot-resource-request-gate.md"), "outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md"],
  ["Owner evidence workbench", gateStatus("zhongcheng-wenshang-owner-evidence-workbench-gate.md"), "outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md"],
  ["Owner evidence task board", gateStatus("zhongcheng-wenshang-owner-evidence-task-board-gate.md"), "outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md"],
  ["Owner evidence packet map", gateStatus("zhongcheng-wenshang-owner-evidence-packet-map-gate.md"), "outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md"],
  ["Evidence intake checklist", gateStatus("zhongcheng-wenshang-evidence-intake-checklist-gate.md"), "outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md"],
  ["Trial config template", gateStatus("zhongcheng-wenshang-trial-config-template-gate.md"), "outputs/zhongcheng-wenshang-trial-config-template-gate.md"],
  ["Miniapp trial environment", gateStatus("zhongcheng-wenshang-trial-environment-gate.md"), "outputs/zhongcheng-wenshang-trial-environment-gate.md"],
  ["WeChat evidence", gateStatus("zhongcheng-wenshang-wechat-evidence-gate.md"), "outputs/zhongcheng-wenshang-wechat-evidence-gate.md"],
  ["WeChat platform evidence", gateStatus("zhongcheng-wenshang-wechat-platform-evidence-gate.md"), "outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md"],
  ["Data protection evidence", gateStatus("zhongcheng-wenshang-data-protection-evidence-gate.md"), "outputs/zhongcheng-wenshang-data-protection-evidence-gate.md"],
  ["Business decision", gateStatus("zhongcheng-wenshang-business-decision-gate.md"), "outputs/zhongcheng-wenshang-business-decision-gate.md"],
  ["Technical deployment evidence", gateStatus("zhongcheng-wenshang-technical-deployment-evidence-gate.md"), "outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md"],
  ["Operations first event", gateStatus("zhongcheng-wenshang-operations-first-event-gate.md"), "outputs/zhongcheng-wenshang-operations-first-event-gate.md"],
  ["Legal/privacy sign-off", gateStatus("zhongcheng-wenshang-legal-privacy-signoff-gate.md"), "outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md"],
  ["Source control readiness", gateStatus("zhongcheng-wenshang-source-control-readiness-gate.md"), "outputs/zhongcheng-wenshang-source-control-readiness-gate.md"],
  ["Handoff artifact manifest", gateStatus("zhongcheng-wenshang-handoff-artifact-manifest-gate.md"), "outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md"],
  ["Technical go-live handoff", gateStatus("zhongcheng-wenshang-technical-go-live-handoff-gate.md"), "outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md"],
  ["Release review packet", gateStatus("zhongcheng-wenshang-release-review-packet-gate.md"), "outputs/zhongcheng-wenshang-release-review-packet-gate.md"],
  ["Release provenance", gateStatus("zhongcheng-wenshang-release-provenance-report.md"), "outputs/zhongcheng-wenshang-release-provenance-report.md"],
  ["Final trial readiness", gateStatus("zhongcheng-wenshang-trial-readiness-gate.md"), "outputs/zhongcheng-wenshang-trial-readiness-gate.md"],
];

const intake = intakeStatus();
const finalStatus = gateStatus("zhongcheng-wenshang-trial-readiness-gate.md");
const commandFailures = steps.filter((step) => step.status !== 0);
const ready = finalStatus === "READY_FOR_CONTROLLED_WECHAT_TRIAL" && commandFailures.length === 0;
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Unified Trial Gate Report",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${ready ? "READY_FOR_CONTROLLED_WECHAT_TRIAL" : "NOT_READY_FOR_REAL_PILOT"}`,
  "",
  "This report runs the current API, miniapp, evidence, dashboard, and readiness gates from one command. It does not replace real WeChat DevTools, phone, deployed-service, database, secret, or legal evidence.",
  "",
  "## Command Results",
  "",
  "| Step | Exit Code | Command |",
  "|---|---:|---|",
  ...steps.map((step) => `| ${step.label} | ${step.status} | \`${step.command}\` |`),
  "",
  "## Gate Conclusions",
  "",
  "| Gate | Status | Evidence |",
  "|---|---|---|",
  ...gateRows.map(([gate, status, evidence]) => `| ${gate} | ${status} | ${evidence} |`),
  "",
  "## Evidence Intake",
  "",
  `- Intake conclusion: ${intake.conclusion}`,
  `- Completed: ${intake.completed}/${intake.total}`,
  `- Missing: ${intake.missing}`,
  "",
  "## Current Blocking Meaning",
  "",
  "- Do not invite real restaurant or hotel owners into an external pilot while the final trial readiness gate is not ready.",
  "- Do not treat local API, mock fallback, dev login, or Node flow checks as real WeChat pilot evidence.",
  "- Technical evidence is still required before business or operations can safely run a controlled pilot.",
  "",
  "## Next Required Evidence",
  "",
  "- Real enterprise WeChat Mini Program AppID.",
  "- Approved business decision evidence for first city, no-payment boundary, organizer boundary, and pilot success criteria.",
  "- Production HTTPS API URL configured in the miniapp.",
  "- Candidate trial env file preflighted without committing raw secrets.",
  "- Deployed API with production settings and PostgreSQL.",
  "- WeChat login credentials and server-side code2Session evidence.",
  "- Filled WeChat DevTools or phone evidence package.",
  "- WeChat screenshot manifest template must be used before filling the DevTools or phone evidence file.",
  "- Filled WeChat platform setup evidence for AppID ownership, legal domains, privacy guide, user agreement, privacy policy, tester/developer roles, upload version, and payment boundary.",
  "- WeChat platform submission runbook must be rehearsed before the WeChat platform evidence file is filled.",
  "- Filled data-protection evidence for backup, restore drill, RTO/RPO, monitoring, audit retention, PII access expiry/revocation, data deletion/correction, and incident response.",
  "- Approved first-city event plan, redacted seed-owner evidence, invitation scripts, check-in SOP, and follow-up SOP.",
  "- Operations evidence sequence used to collect the seven Operations tasks in dependency order before first-event evidence is filled.",
  "- Legal/privacy sign-off for data collection, member wording, organizer wording, and points wording.",
  "- Legal/privacy wording pack must be reviewed before the legal/privacy sign-off file is filled.",
  "- Legal/privacy sequence used to collect the eight Legal And Compliance tasks in dependency order before legal/privacy sign-off evidence is filled.",
  "- Passing legal/privacy sign-off gate before collecting real owner personal data.",
  "- Git repository, clean release commit, and shareable remote origin for technical handoff.",
  "- Remote repository handoff runbook must be followed before filling remote repository evidence.",
  "- Handoff artifact manifest with checksums regenerated after final changes.",
  "- Technical go-live handoff pack with environment matrix, command order, rollback, and evidence rules.",
  "- API trial compose example reviewed by the technical owner before deployment, without treating it as deployed backend evidence.",
  "- Backup restore evidence pack template used for restore drill evidence before data protection evidence review, without treating it as real restore proof.",
  "- Migration rollback runbook reviewed before database migration, without treating it as real restore proof.",
  "- Business decision sequence used to collect the five Business Owner tasks in dependency order before business decision evidence is filled.",
  "- Technical evidence sequence used to collect the 29 Technical owner tasks in dependency order before technical evidence is filled.",
  "- First pilot resource request packet used as the owner-facing checklist for external resources before evidence files are filled.",
  "- Owner evidence workbench used as the review meeting board for assigning business, technical, WeChat, data-protection, operations, legal, and metrics packets.",
  "- Owner evidence task board used to track all 49 external evidence items by task ID, owner, blocking gates, and rerun command.",
  "- Owner evidence packet map used to route all 49 evidence tasks to packet-level evidence files, verifier commands, reviewers, target gates, and redaction rules.",
  "- Evidence intake checklist gate used to keep the 49-item external evidence source table structurally complete before owner evidence is reviewed.",
  "- Pilot metrics runbook used before filling the metrics evidence file so PMF, conversion, organizer, attribution, and follow-up signals are not confused with mock or staff-only evidence.",
  "",
  "## Raw Output Summary",
  "",
  ...steps.flatMap((step) => [
    `### ${step.label}`,
    "",
    `Exit code: ${step.status}`,
    "",
    "```text",
    step.stdout || "(no stdout)",
    step.stderr ? `\nSTDERR:\n${step.stderr}` : "",
    step.error ? `\nSPAWN ERROR:\n${step.error}` : "",
    "```",
    "",
  ]),
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Unified trial gate status: ${ready ? "READY_FOR_CONTROLLED_WECHAT_TRIAL" : "NOT_READY_FOR_REAL_PILOT"}`);
console.log(`Report: ${reportPath}`);

if (enforce && !ready) {
  process.exitCode = 1;
}
