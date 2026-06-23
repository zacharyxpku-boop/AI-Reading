import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-external-blocker-dependency-map-gate.md");
const enforce = process.argv.includes("--enforce");

const blockers = [
  {
    blocker: "Business decision",
    owner: "Business Owner",
    currentGate: "zhongcheng-wenshang-business-decision-gate.md",
    readyLabel: "BUSINESS_DECISION_READY",
    evidenceFile: "zhongcheng-wenshang-business-decision-evidence.md",
    templateFile: "zhongcheng-wenshang-business-decision-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-business-decision-evidence.mjs",
    acceptance: "First trial city, no-payment boundary, organizer boundary, and measurable pilot success criteria are approved.",
    blocks: "Any real owner-facing pilot invitation, paid membership positioning, or organizer benefit promise.",
  },
  {
    blocker: "Trial backend",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-trial-backend-gate.md",
    readyLabel: "TRIAL_BACKEND_READY",
    evidenceFile: "zhongcheng-wenshang-technical-deployment-evidence.md",
    templateFile: "zhongcheng-wenshang-technical-deployment-evidence-template.md",
    rerun: "API: npm.cmd run verify:trial-backend",
    acceptance: "Production runtime uses PostgreSQL, WeChat login credentials, explicit CORS, JWT secret, and dev login disabled.",
    blocks: "Any claim that the API can safely hold real restaurant or hotel owner data.",
  },
  {
    blocker: "Remote API smoke",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-trial-api-smoke-gate.md",
    readyLabel: "TRIAL_API_SMOKE_READY",
    evidenceFile: "zhongcheng-wenshang-technical-deployment-evidence.md",
    templateFile: "zhongcheng-wenshang-technical-deployment-evidence-template.md",
    rerun: "API: npm.cmd run verify:trial-smoke",
    acceptance: "HTTPS API health, PostgreSQL mode, CORS, dev-login boundary, WeChat-login boundary, and public leak checks pass against the deployed endpoint.",
    blocks: "Any external miniapp trial connected to a backend.",
  },
  {
    blocker: "Miniapp trial environment",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-trial-environment-gate.md",
    readyLabel: "TRIAL_ENVIRONMENT_READY",
    evidenceFile: "zhongcheng-wenshang-technical-deployment-evidence.md",
    templateFile: "zhongcheng-wenshang-technical-deployment-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-trial-environment.mjs",
    acceptance: "Real AppID, production HTTPS API URL, and selected miniapp environment are configured without localhost or touristappid.",
    blocks: "Any WeChat Mini Program upload or preview positioned as a real pilot package.",
  },
  {
    blocker: "WeChat DevTools or phone evidence",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-wechat-evidence-gate.md",
    readyLabel: "WECHAT_EVIDENCE_READY",
    evidenceFile: "zhongcheng-wenshang-wechat-trial-evidence.md",
    templateFile: "zhongcheng-wenshang-wechat-trial-evidence-template-v2.md",
    rerun: "Miniapp: node .\\scripts\\verify-wechat-evidence.mjs",
    acceptance: "Filled evidence proves DevTools or phone path with redacted screenshots, gate results, and explicit not-ready boundary if any hard gate still fails.",
    blocks: "Any claim that the WeChat miniapp has been verified on real platform tooling.",
  },
  {
    blocker: "WeChat platform setup",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-wechat-platform-evidence-gate.md",
    readyLabel: "WECHAT_PLATFORM_EVIDENCE_READY",
    evidenceFile: "zhongcheng-wenshang-wechat-platform-evidence.md",
    templateFile: "zhongcheng-wenshang-wechat-platform-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-wechat-platform-evidence.mjs",
    acceptance: "AppID ownership, category, legal domains, privacy guide, legal text URLs, tester/developer roles, upload version, and payment boundary are proved.",
    blocks: "Any real WeChat platform readiness claim.",
  },
  {
    blocker: "Data protection",
    owner: "Technical + Legal And Compliance",
    currentGate: "zhongcheng-wenshang-data-protection-evidence-gate.md",
    readyLabel: "DATA_PROTECTION_EVIDENCE_READY",
    evidenceFile: "zhongcheng-wenshang-data-protection-evidence.md",
    templateFile: "zhongcheng-wenshang-data-protection-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-data-protection-evidence.mjs",
    acceptance: "Backup, restore drill, RTO/RPO, monitoring, audit retention, PII export tracking, revocation, deletion/correction, and incident process are approved.",
    blocks: "Any collection of real owner phone numbers, openids, unionids, or full PII exports.",
  },
  {
    blocker: "First event operations",
    owner: "Operations",
    currentGate: "zhongcheng-wenshang-operations-first-event-gate.md",
    readyLabel: "OPERATIONS_FIRST_EVENT_READY",
    evidenceFile: "zhongcheng-wenshang-operations-first-event-evidence.md",
    templateFile: "zhongcheng-wenshang-operations-first-event-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-operations-first-event.mjs",
    acceptance: "First event topic, venue, host, seed owner summary, invitation script, check-in SOP, follow-up SOP, and organizer criteria are approved.",
    blocks: "Any real single-city event invitation or on-site check-in operation.",
  },
  {
    blocker: "Legal and privacy sign-off",
    owner: "Legal And Compliance",
    currentGate: "zhongcheng-wenshang-legal-privacy-signoff-gate.md",
    readyLabel: "LEGAL_PRIVACY_SIGNOFF_READY",
    evidenceFile: "zhongcheng-wenshang-legal-privacy-signoff.md",
    templateFile: "zhongcheng-wenshang-legal-privacy-signoff-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-legal-privacy-signoff.mjs",
    acceptance: "Privacy policy, user agreement, organizer agreement, PII process, member benefit wording, points wording, and forbidden distribution language are approved.",
    blocks: "Any real personal-data collection, paid course/member claim, regional benefit claim, or organizer benefit claim.",
  },
  {
    blocker: "Source control readiness",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-source-control-readiness-gate.md",
    readyLabel: "SOURCE_CONTROL_READY",
    evidenceFile: "zhongcheng-wenshang-remote-repository-evidence.md",
    templateFile: "zhongcheng-wenshang-remote-repository-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-source-control-readiness.mjs",
    acceptance: "Clean release commit and shareable remote origin exist for technical team handoff.",
    blocks: "Any claim that the repository is externally handoff-ready.",
  },
  {
    blocker: "Remote repository evidence",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-remote-repository-evidence-gate.md",
    readyLabel: "REMOTE_REPOSITORY_EVIDENCE_READY",
    evidenceFile: "zhongcheng-wenshang-remote-repository-evidence.md",
    templateFile: "zhongcheng-wenshang-remote-repository-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-remote-repository-evidence.mjs",
    acceptance: "Approved remote URL, access evidence, remote commit, branch rule, CI run URL, release artifacts, and redaction rules are documented.",
    blocks: "Any external technical handoff package that depends on remote provenance.",
  },
  {
    blocker: "Technical deployment evidence",
    owner: "Technical",
    currentGate: "zhongcheng-wenshang-technical-deployment-evidence-gate.md",
    readyLabel: "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
    evidenceFile: "zhongcheng-wenshang-technical-deployment-evidence.md",
    templateFile: "zhongcheng-wenshang-technical-deployment-evidence-template.md",
    rerun: "Miniapp: node .\\scripts\\verify-technical-deployment-evidence.mjs",
    acceptance: "Backend, API smoke, miniapp environment, deployment commands, gate rows, and redacted proof are accepted.",
    blocks: "Any statement that the deployed technical environment is ready for controlled trial traffic.",
  },
];

function outputPath(fileName) {
  return path.join(outputsDir, fileName);
}

function readOutput(fileName) {
  const filePath = outputPath(fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function gateStatus(fileName) {
  return readOutput(fileName).match(/^Conclusion:\s*([A-Z0-9_]+)/m)?.[1] ?? "MISSING_GATE_REPORT";
}

function present(fileName) {
  return fs.existsSync(outputPath(fileName));
}

function checkBlocker(blocker) {
  const missing = [];
  if (!blocker.owner) missing.push("owner");
  if (!blocker.currentGate || !present(blocker.currentGate)) missing.push("current gate report");
  if (!blocker.readyLabel) missing.push("ready label");
  if (!blocker.evidenceFile) missing.push("evidence file target");
  if (!blocker.templateFile || !present(blocker.templateFile)) missing.push("evidence template");
  if (!blocker.rerun) missing.push("rerun command");
  if (!blocker.acceptance) missing.push("acceptance criteria");
  if (!blocker.blocks) missing.push("blocked claim boundary");
  const status = gateStatus(blocker.currentGate);
  return {
    ...blocker,
    status,
    ready: status === blocker.readyLabel,
    evidenceExists: present(blocker.evidenceFile),
    templateExists: present(blocker.templateFile),
    mappingComplete: missing.length === 0,
    missing,
  };
}

const records = blockers.map(checkBlocker);
const incomplete = records.filter((record) => !record.mappingComplete);
const readyCount = records.filter((record) => record.ready).length;
const evidenceCount = records.filter((record) => record.evidenceExists).length;
const conclusion = incomplete.length === 0 ? "BLOCKER_DEPENDENCY_MAP_READY" : "BLOCKER_DEPENDENCY_MAP_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang External Blocker Dependency Map Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${conclusion}`,
  "",
  "This report verifies that each external blocker has an owner, evidence target, template, current gate, ready label, acceptance criteria, rerun command, and blocked-claim boundary. It does not prove that the blocker itself is cleared.",
  "",
  "## Summary",
  "",
  `- Blockers mapped: ${records.length}`,
  `- Mapping incomplete: ${incomplete.length}`,
  `- Gates currently ready: ${readyCount}/${records.length}`,
  `- Filled evidence files currently present: ${evidenceCount}/${records.length}`,
  "- Overall product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "",
  "## Dependency Map",
  "",
  "| Blocker | Owner | Current Status | Ready Label | Evidence Target | Template | Rerun Command | Acceptance Criteria | Blocks | Mapping |",
  "|---|---|---|---|---|---|---|---|---|---|",
  ...records.map((record) =>
    [
      record.blocker,
      record.owner,
      record.status,
      record.readyLabel,
      `outputs/${record.evidenceFile}${record.evidenceExists ? " (present)" : " (missing)"}`,
      `outputs/${record.templateFile}${record.templateExists ? " (present)" : " (missing)"}`,
      record.rerun.replaceAll("|", "\\|"),
      record.acceptance.replaceAll("|", "\\|"),
      record.blocks.replaceAll("|", "\\|"),
      record.mappingComplete ? "PASS" : `FAIL: ${record.missing.join(", ")}`,
    ].join(" | ").replace(/^/, "| ").replace(/$/, " |"),
  ),
  "",
  "## Next Owner Order",
  "",
  "- Technical first: backend, API smoke, miniapp environment, source control, remote repository, WeChat platform, and data protection evidence carry the largest number of downstream blockers.",
  "- Business owner next: approve first-city scope, no-payment boundary, organizer boundary, and success criteria before public invitations.",
  "- Legal/privacy must sign off before any real personal-data collection, paid benefit wording, organizer benefit wording, or PII export.",
  "- Operations should prepare the first-event evidence only after business boundary and legal wording are accepted.",
  "",
  "## Non-Negotiable Boundary",
  "",
  "A mapped blocker is not a cleared blocker. Do not treat this gate as real WeChat, backend, legal, source-control, data-protection, or operations evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`External blocker dependency map: ${conclusion}`);
console.log(`Mapped blockers: ${records.length}`);
console.log(`Ready blockers: ${readyCount}/${records.length}`);
console.log(`Report: ${reportPath}`);

if (enforce && incomplete.length > 0) {
  process.exitCode = 1;
}
