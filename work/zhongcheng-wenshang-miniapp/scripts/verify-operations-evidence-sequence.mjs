import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const taskBoardJsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json");
const sequencePath = path.join(outputsDir, "zhongcheng-wenshang-operations-evidence-sequence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-operations-evidence-sequence-gate.md");
const enforce = process.argv.includes("--enforce");

const phaseRules = [
  {
    phase: "Phase 1 - Event Definition",
    items: ["First event topic", "Venue and host"],
    ownerNote: "Confirm the first event's owner pain point, city, venue, host, date, capacity, and operating boundary before outreach copy or owner lists are used.",
  },
  {
    phase: "Phase 2 - Outreach Preparation",
    items: ["Seed owner list", "Invitation script"],
    ownerNote: "Prepare redacted restaurant/hotel owner segmentation and invitation copy only after business/legal boundaries are reviewed.",
  },
  {
    phase: "Phase 3 - Onsite And Follow-up SOP",
    items: ["Check-in SOP", "Follow-up SOP"],
    ownerNote: "Define check-in responsibility, exception handling, and 24-hour course-lead follow-up ownership before the first controlled event rehearsal.",
  },
  {
    phase: "Phase 4 - Organizer Candidate Boundary",
    items: ["Organizer candidate criteria"],
    ownerNote: "Define service-based organizer candidate criteria aligned with the no-commission, no-regional-income compliance boundary.",
  },
];

const mustContain = [
  "NOT_READY_FOR_REAL_PILOT",
  "OPERATIONS_EVIDENCE_SEQUENCE_READY",
  "OPERATIONS_FIRST_EVENT_NOT_READY",
  "WECHAT_EVIDENCE_READY",
  "OPERATIONS_FIRST_EVENT_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "Do not treat this sequence as operations approval",
  "does not prove first-event operations evidence",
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
const operationsTasks = taskBoard.tasks.filter((task) => task.owner === "Operations");
const taskByItem = new Map(operationsTasks.map((task) => [task.item, task]));

const sequenceRows = [];
for (const phase of phaseRules) {
  for (const item of phase.items) {
    const task = taskByItem.get(item);
    if (!task) continue;
    sequenceRows.push({
      phase: phase.phase,
      taskId: task.id,
      item,
      evidenceNeeded: task.acceptableEvidence,
      gateToRun: task.gateToRun,
      blockingGates: task.blockingGates.join(", "),
      checklistStatus: task.checklistStatus,
    });
  }
}

const operationsItemsCovered = new Set(sequenceRows.map((row) => row.item));
const missingOperationsItems = operationsTasks.filter((task) => !operationsItemsCovered.has(task.item));

const lines = [
  "# Zhongcheng Wenshang Operations Evidence Sequence",
  "",
  "Status: OPERATIONS_EVIDENCE_SEQUENCE_READY",
  "",
  "This sequence converts the Operations evidence tasks into a gate-aware first-event collection order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.",
  "",
  "Current label remains `NOT_READY_FOR_REAL_PILOT`.",
  "",
  "## Boundary",
  "",
  "- This sequence does not prove first-event operations evidence.",
  "- This sequence does not mean `OPERATIONS_FIRST_EVENT_READY`.",
  "- Current first-event operations status remains `OPERATIONS_FIRST_EVENT_NOT_READY` until filled accountable operations evidence passes its gate.",
  "- This sequence does not mean `WECHAT_EVIDENCE_READY`, `OPERATIONS_FIRST_EVENT_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- Do not treat this sequence as operations approval, venue approval, invitation approval, organizer approval, WeChat release approval, or permission to invite real restaurant/hotel owners.",
  "- Do not paste raw phone lists, private owner names, openid, unionid, session_key, access tokens, AppSecret, payment credentials, or unredacted venue contracts.",
  "",
  "## Summary",
  "",
  `- Operations tasks in owner board: ${operationsTasks.length}`,
  `- Operations tasks sequenced: ${operationsItemsCovered.size}`,
  `- Missing Operations tasks from sequence: ${missingOperationsItems.length}`,
  "",
  "## Phase Guidance",
  "",
  ...phaseRules.flatMap((phase) => [`### ${phase.phase}`, "", phase.ownerNote, ""]),
  "## Sequenced Operations Tasks",
  "",
  "| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |",
  "|---|---|---|---|---|---|---|",
  ...sequenceRows.map((row) =>
    `| ${escapeCell(row.phase)} | ${escapeCell(row.taskId)} | ${escapeCell(row.item)} | ${escapeCell(row.checklistStatus)} | ${escapeCell(row.evidenceNeeded)} | ${escapeCell(row.gateToRun)} | ${escapeCell(row.blockingGates)} |`,
  ),
  "",
  "## Minimum Operations Order",
  "",
  "1. Confirm first event topic, owner pain point, city, venue, host, date, capacity, and event boundary.",
  "2. Confirm seed owner segmentation with redacted counts only, not raw phone lists.",
  "3. Review invitation script against approved business and legal/privacy boundaries.",
  "4. Define check-in owner, method, exception handling, and fallback recording process.",
  "5. Define 24-hour course-lead follow-up owner, SLA, status options, and escalation process.",
  "6. Define organizer candidate criteria as service contribution criteria only, with no commission, no team income, no automatic settlement, and no permanent regional rights.",
  "7. Fill `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` with redacted accountable operations evidence.",
  "8. Run `node .\\scripts\\verify-operations-first-event.mjs`.",
  "9. Run `node .\\scripts\\run-trial-gates.mjs`.",
  "",
  "## Stop Rules",
  "",
  "- Stop if the first event city, venue, host, date, or capacity is not confirmed.",
  "- Stop if invitation copy implies payment readiness, guaranteed returns, commission, regional income, or automatic organizer qualification.",
  "- Stop if raw owner contact lists would be pasted into the repo or evidence packet.",
  "- Stop if legal/privacy sign-off and WeChat evidence gates have not passed before real external owner invitations.",
  "- Stop if check-in and follow-up ownership are unclear.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(sequencePath, `${lines.join("\n")}\n`, "utf8");

const sequence = fs.readFileSync(sequencePath, "utf8");
const missingMarkers = mustContain.filter((marker) => !sequence.includes(marker));
const checks = [
  check("task-board-json", "Owner evidence task board JSON is readable", taskBoard.status === "OWNER_EVIDENCE_TASK_BOARD_READY", `Task board status: ${taskBoard.status}.`),
  check("operations-count", "All seven Operations tasks are loaded", operationsTasks.length === 7, `Operations tasks loaded: ${operationsTasks.length}.`),
  check("sequence-coverage", "All Operations tasks are included in the sequence", missingOperationsItems.length === 0, missingOperationsItems.length === 0 ? "All Operations tasks are sequenced." : `Missing: ${missingOperationsItems.map((task) => task.item).join(", ")}.`),
  check("phase-count", "Sequence contains four operations phases", phaseRules.every((phase) => sequence.includes(`### ${phase.phase}`)), "Phase sections are present."),
  check("markers", "Sequence includes required readiness and boundary markers", missingMarkers.length === 0, missingMarkers.length === 0 ? "Required markers are present." : `Missing markers: ${missingMarkers.join(", ")}.`),
  check("operations-order", "Sequence includes minimum operations order", sequence.includes("Confirm first event topic") && sequence.includes("verify-operations-first-event.mjs"), "Minimum operations order is present."),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OPERATIONS_EVIDENCE_SEQUENCE_READY" : "OPERATIONS_EVIDENCE_SEQUENCE_INCOMPLETE";
const generatedAt = new Date().toISOString();

const reportLines = [
  "# Zhongcheng Wenshang Operations Evidence Sequence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the Operations evidence tasks are sequenced into a first-event collection order. It does not prove the evidence has been supplied, accepted, or approved by operations owners.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${escapeCell(entry.evidence)} |`),
  "",
  "## Boundary",
  "",
  "- `OPERATIONS_EVIDENCE_SEQUENCE_READY` means the operations evidence collection order is structurally ready.",
  "- It does not mean `OPERATIONS_FIRST_EVENT_READY`.",
  "- It does not approve a venue, host, invitation script, owner list, check-in process, follow-up process, organizer candidates, external pilot invitations, WeChat release, payment, or production readiness.",
  "",
];

fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Operations evidence sequence status: ${status}`);
console.log(`Sequence: ${sequencePath}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
