import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const taskBoardJsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json");
const sequencePath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-sequence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-sequence-gate.md");
const enforce = process.argv.includes("--enforce");

const phaseRules = [
  {
    phase: "Phase 1 - Data Scope",
    items: ["Personal-data scope", "Privacy policy", "User agreement"],
    ownerNote: "Approve what personal data may be collected, why it is collected, how users are informed, and where legal text is hosted.",
  },
  {
    phase: "Phase 2 - Commercial And Benefit Wording",
    items: ["Member benefit wording", "Points/contribution wording", "Course consultation wording"],
    ownerNote: "Review member, points, contribution, and course-consultation wording before any external invitation or sales follow-up script is used.",
  },
  {
    phase: "Phase 3 - Organizer And PII Process",
    items: ["Organizer agreement", "PII access process"],
    ownerNote: "Approve organizer boundaries and PII access handling before real owner contacts, applications, or regional organizer review are collected.",
  },
];

const mustContain = [
  "NOT_READY_FOR_REAL_PILOT",
  "LEGAL_PRIVACY_SEQUENCE_READY",
  "LEGAL_PRIVACY_SIGNOFF_NOT_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "Do not treat this sequence as legal approval",
  "does not prove legal/privacy sign-off evidence",
];

function readJson(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required file: ${filePath}`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function escapeCell(value) {
  return String(value).replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const taskBoard = readJson(taskBoardJsonPath);
const legalTasks = taskBoard.tasks.filter((task) => task.owner === "Legal And Compliance");
const taskByItem = new Map(legalTasks.map((task) => [task.item, task]));

const sequenceRows = [];
for (const phase of phaseRules) {
  for (const item of phase.items) {
    const task = taskByItem.get(item);
    if (!task) continue;
    sequenceRows.push({
      phase: phase.phase,
      phaseNote: phase.ownerNote,
      taskId: task.id,
      item,
      evidenceNeeded: task.acceptableEvidence,
      gateToRun: task.gateToRun,
      blockingGates: task.blockingGates.join(", "),
      checklistStatus: task.checklistStatus,
    });
  }
}

const legalItemsCovered = new Set(sequenceRows.map((row) => row.item));
const missingLegalItems = legalTasks.filter((task) => !legalItemsCovered.has(task.item));

const lines = [
  "# Zhongcheng Wenshang Legal Privacy Sequence",
  "",
  "Status: LEGAL_PRIVACY_SEQUENCE_READY",
  "",
  "This sequence converts the Legal And Compliance evidence tasks into a gate-aware review order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.",
  "",
  "Current label remains `NOT_READY_FOR_REAL_PILOT`.",
  "",
  "## Boundary",
  "",
  "- This sequence does not prove legal/privacy sign-off evidence.",
  "- This sequence does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- Current legal/privacy sign-off status remains `LEGAL_PRIVACY_SIGNOFF_NOT_READY` until filled accountable legal evidence passes its gate.",
  "- This sequence does not mean `WECHAT_PLATFORM_EVIDENCE_READY`, `LEGAL_PRIVACY_SIGNOFF_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- Do not treat this sequence as legal approval, privacy approval, payment approval, organizer-benefit approval, WeChat release approval, or permission to collect real owner PII.",
  "- Do not paste raw phone numbers, openid, unionid, session_key, AppSecret, access tokens, owner contact lists, payment credentials, or private legal drafts.",
  "",
  "## Summary",
  "",
  `- Legal And Compliance tasks in owner board: ${legalTasks.length}`,
  `- Legal And Compliance tasks sequenced: ${legalItemsCovered.size}`,
  `- Missing Legal And Compliance tasks from sequence: ${missingLegalItems.length}`,
  "",
  "## Phase Guidance",
  "",
  ...phaseRules.flatMap((phase) => [`### ${phase.phase}`, "", phase.ownerNote, ""]),
  "## Sequenced Legal Privacy Tasks",
  "",
  "| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |",
  "|---|---|---|---|---|---|---|",
  ...sequenceRows.map((row) =>
    `| ${escapeCell(row.phase)} | ${escapeCell(row.taskId)} | ${escapeCell(row.item)} | ${escapeCell(row.checklistStatus)} | ${escapeCell(row.evidenceNeeded)} | ${escapeCell(row.gateToRun)} | ${escapeCell(row.blockingGates)} |`,
  ),
  "",
  "## Minimum Review Order",
  "",
  "1. Confirm personal-data scope for learning, activity signup, attribution, course lead, organizer application, and PII access flows.",
  "2. Approve privacy policy and user agreement text and URLs for WeChat platform configuration.",
  "3. Review member benefit, points/contribution, and course-consultation wording against first-release compliance boundaries.",
  "4. Approve organizer agreement wording with no multi-level distribution, no team commission, no automatic settlement, and no permanent regional income.",
  "5. Approve PII access, expiry, revocation, deletion/correction, and escalation process.",
  "6. Fill `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` with redacted accountable approval notes.",
  "7. Run `node .\\scripts\\verify-legal-privacy-signoff.mjs`.",
  "8. Run `node .\\scripts\\run-trial-gates.mjs`.",
  "",
  "## Stop Rules",
  "",
  "- Stop if privacy policy or user agreement URLs are missing.",
  "- Stop if member benefits, points, organizer wording, course consultation, or regional rights imply cash, commission, guaranteed income, or payment readiness.",
  "- Stop if PII access approval does not separate requester, reviewer, and exporter responsibilities.",
  "- Stop if real owner PII would be collected before legal/privacy and data-protection gates pass.",
  "- Stop if WeChat platform privacy guide fields are not aligned to the approved data scope.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(sequencePath, `${lines.join("\n")}\n`, "utf8");

const sequence = fs.readFileSync(sequencePath, "utf8");
const missingMarkers = mustContain.filter((marker) => !sequence.includes(marker));
const checks = [
  check("task-board-json", "Owner evidence task board JSON is readable", taskBoard.status === "OWNER_EVIDENCE_TASK_BOARD_READY", `Task board status: ${taskBoard.status}.`),
  check("legal-count", "All eight Legal And Compliance tasks are loaded", legalTasks.length === 8, `Legal And Compliance tasks loaded: ${legalTasks.length}.`),
  check("sequence-coverage", "All Legal And Compliance tasks are included in the sequence", missingLegalItems.length === 0, missingLegalItems.length === 0 ? "All Legal And Compliance tasks are sequenced." : `Missing: ${missingLegalItems.map((task) => task.item).join(", ")}.`),
  check("phase-count", "Sequence contains three legal/privacy phases", phaseRules.every((phase) => sequence.includes(`### ${phase.phase}`)), "Phase sections are present."),
  check("markers", "Sequence includes required readiness and boundary markers", missingMarkers.length === 0, missingMarkers.length === 0 ? "Required markers are present." : `Missing markers: ${missingMarkers.join(", ")}.`),
  check("review-order", "Sequence includes minimum review order", sequence.includes("Confirm personal-data scope") && sequence.includes("verify-legal-privacy-signoff.mjs"), "Minimum review order is present."),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "LEGAL_PRIVACY_SEQUENCE_READY" : "LEGAL_PRIVACY_SEQUENCE_INCOMPLETE";
const generatedAt = new Date().toISOString();

const reportLines = [
  "# Zhongcheng Wenshang Legal Privacy Sequence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the Legal And Compliance evidence tasks are sequenced into a review-aware collection order. It does not prove the evidence has been supplied, accepted, or approved by legal/privacy owners.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${escapeCell(entry.evidence)} |`),
  "",
  "## Boundary",
  "",
  "- `LEGAL_PRIVACY_SEQUENCE_READY` means the legal/privacy evidence collection order is structurally ready.",
  "- It does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- It does not approve privacy policy, user agreement, organizer agreement, PII access, external pilot invitations, WeChat release, payment, or production readiness.",
  "",
];

fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Legal/privacy sequence status: ${status}`);
console.log(`Sequence: ${sequencePath}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
