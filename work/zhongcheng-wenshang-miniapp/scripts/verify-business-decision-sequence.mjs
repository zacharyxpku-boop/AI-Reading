import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const taskBoardJsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json");
const sequencePath = path.join(outputsDir, "zhongcheng-wenshang-business-decision-sequence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-business-decision-sequence-gate.md");
const enforce = process.argv.includes("--enforce");

const phaseRules = [
  {
    phase: "Phase 1 - Pilot Scope",
    items: ["First trial city", "Pilot success criteria"],
    ownerNote: "Decide where the first real controlled pilot can happen and how success or stop conditions will be judged.",
  },
  {
    phase: "Phase 2 - Platform Ownership",
    items: ["WeChat Mini Program AppID ownership"],
    ownerNote: "Confirm the accountable enterprise AppID owner before technical teams configure WeChat, domains, upload, or real-device evidence.",
  },
  {
    phase: "Phase 3 - Commercial Boundary",
    items: ["No-payment first release decision", "Organizer boundary"],
    ownerNote: "Lock the first-release no-payment and organizer-benefit boundaries before legal wording, event invitation, or operator scripts are approved.",
  },
];

const mustContain = [
  "NOT_READY_FOR_REAL_PILOT",
  "BUSINESS_DECISION_SEQUENCE_READY",
  "BUSINESS_DECISION_NOT_READY",
  "TRIAL_ENVIRONMENT_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "Do not treat this sequence as owner approval",
  "does not prove business decision evidence",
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
const businessTasks = taskBoard.tasks.filter((task) => task.owner === "Business Owner");
const taskByItem = new Map(businessTasks.map((task) => [task.item, task]));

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

const businessItemsCovered = new Set(sequenceRows.map((row) => row.item));
const missingBusinessItems = businessTasks.filter((task) => !businessItemsCovered.has(task.item));

const lines = [
  "# Zhongcheng Wenshang Business Decision Sequence",
  "",
  "Status: BUSINESS_DECISION_SEQUENCE_READY",
  "",
  "This sequence converts the Business Owner evidence tasks into a gate-aware decision order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.",
  "",
  "Current label remains `NOT_READY_FOR_REAL_PILOT`.",
  "",
  "## Boundary",
  "",
  "- This sequence does not prove business decision evidence.",
  "- This sequence does not mean `BUSINESS_DECISION_READY`.",
  "- Current business decision status remains `BUSINESS_DECISION_NOT_READY` until filled accountable owner evidence passes its gate.",
  "- This sequence does not mean `TRIAL_ENVIRONMENT_READY`, `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`, `WECHAT_PLATFORM_EVIDENCE_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- Do not treat this sequence as owner approval, legal approval, payment approval, organizer-benefit approval, or permission to invite real external owner users.",
  "- Do not paste raw AppSecret, raw phone numbers, openid, unionid, owner contact lists, payment screenshots, or private legal drafts.",
  "",
  "## Summary",
  "",
  `- Business Owner tasks in owner board: ${businessTasks.length}`,
  `- Business Owner tasks sequenced: ${businessItemsCovered.size}`,
  `- Missing Business Owner tasks from sequence: ${missingBusinessItems.length}`,
  "",
  "## Phase Guidance",
  "",
  ...phaseRules.flatMap((phase) => [`### ${phase.phase}`, "", phase.ownerNote, ""]),
  "## Sequenced Business Decision Tasks",
  "",
  "| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |",
  "|---|---|---|---|---|---|---|",
  ...sequenceRows.map((row) =>
    `| ${escapeCell(row.phase)} | ${escapeCell(row.taskId)} | ${escapeCell(row.item)} | ${escapeCell(row.checklistStatus)} | ${escapeCell(row.evidenceNeeded)} | ${escapeCell(row.gateToRun)} | ${escapeCell(row.blockingGates)} |`,
  ),
  "",
  "## Minimum Decision Order",
  "",
  "1. Confirm first trial city and first event boundary.",
  "2. Confirm pilot success criteria and stop conditions.",
  "3. Confirm enterprise WeChat Mini Program AppID ownership.",
  "4. Confirm no-payment first-release decision.",
  "5. Confirm organizer boundary with no multi-level distribution, no team commission, no automatic settlement, and no permanent regional income.",
  "6. Fill `outputs/zhongcheng-wenshang-business-decision-evidence.md` with redacted accountable decision notes.",
  "7. Run `node .\\scripts\\verify-business-decision-evidence.mjs`.",
  "8. Run `node .\\scripts\\run-trial-gates.mjs`.",
  "",
  "## Stop Rules",
  "",
  "- Stop if the first city is not named.",
  "- Stop if AppID ownership is unclear or still uses a tourist/development AppID.",
  "- Stop if payment, membership fee, regional income, or organizer benefit promises are being treated as approved.",
  "- Stop if success criteria do not define both pass and stop conditions for the first controlled pilot.",
  "- Stop if legal/privacy wording has not been reviewed before external invitation copy is used.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(sequencePath, `${lines.join("\n")}\n`, "utf8");

const sequence = fs.readFileSync(sequencePath, "utf8");
const missingMarkers = mustContain.filter((marker) => !sequence.includes(marker));
const checks = [
  check("task-board-json", "Owner evidence task board JSON is readable", taskBoard.status === "OWNER_EVIDENCE_TASK_BOARD_READY", `Task board status: ${taskBoard.status}.`),
  check("business-count", "All five Business Owner tasks are loaded", businessTasks.length === 5, `Business Owner tasks loaded: ${businessTasks.length}.`),
  check("sequence-coverage", "All Business Owner tasks are included in the sequence", missingBusinessItems.length === 0, missingBusinessItems.length === 0 ? "All Business Owner tasks are sequenced." : `Missing: ${missingBusinessItems.map((task) => task.item).join(", ")}.`),
  check("phase-count", "Sequence contains three business decision phases", phaseRules.every((phase) => sequence.includes(`### ${phase.phase}`)), "Phase sections are present."),
  check("markers", "Sequence includes required readiness and boundary markers", missingMarkers.length === 0, missingMarkers.length === 0 ? "Required markers are present." : `Missing markers: ${missingMarkers.join(", ")}.`),
  check("decision-order", "Sequence includes minimum decision order", sequence.includes("Confirm first trial city") && sequence.includes("verify-business-decision-evidence.mjs"), "Minimum decision order is present."),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "BUSINESS_DECISION_SEQUENCE_READY" : "BUSINESS_DECISION_SEQUENCE_INCOMPLETE";
const generatedAt = new Date().toISOString();

const reportLines = [
  "# Zhongcheng Wenshang Business Decision Sequence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the Business Owner evidence tasks are sequenced into a decision-aware collection order. It does not prove the evidence has been supplied, accepted, or approved by the owner.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${escapeCell(entry.evidence)} |`),
  "",
  "## Boundary",
  "",
  "- `BUSINESS_DECISION_SEQUENCE_READY` means the business decision collection order is structurally ready.",
  "- It does not mean `BUSINESS_DECISION_READY`.",
  "- It does not approve AppID ownership, payment, organizer benefits, external pilot invitations, WeChat release, or production readiness.",
  "",
];

fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Business decision sequence status: ${status}`);
console.log(`Sequence: ${sequencePath}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
