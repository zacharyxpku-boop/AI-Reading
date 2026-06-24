import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const checklistPath = path.join(outputsDir, "zhongcheng-wenshang-evidence-intake-checklist.md");
const boardPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.md");
const jsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board-gate.md");
const enforce = process.argv.includes("--enforce");

const ownerSections = [
  { owner: "Business Owner", prefix: "BUS", heading: "## Business Owner Intake", tableColumns: 4 },
  { owner: "Technical", prefix: "TECH", heading: "## Technical Intake", tableColumns: 5 },
  { owner: "Operations", prefix: "OPS", heading: "## Operations Intake", tableColumns: 4 },
  { owner: "Legal And Compliance", prefix: "LEGAL", heading: "## Legal And Compliance Intake", tableColumns: 4 },
];

const gateMap = [
  ["BUSINESS_DECISION_READY", ["First trial city", "WeChat Mini Program AppID ownership", "No-payment first release decision", "Organizer boundary", "Pilot success criteria"]],
  ["TRIAL_BACKEND_READY", ["PostgreSQL database", "Production runtime config", "WeChat login credentials", "JWT secret"]],
  ["TRIAL_API_SMOKE_READY", ["Production HTTPS API URL", "Approved CORS origin", "Dev login disabled", "Repository mode"]],
  ["TRIAL_ENVIRONMENT_READY", ["WeChat Mini Program AppID ownership", "Miniapp production config", "Production HTTPS API URL"]],
  ["TECHNICAL_DEPLOYMENT_EVIDENCE_READY", ["Production HTTPS API URL", "Approved CORS origin", "PostgreSQL database", "Production runtime config", "WeChat login credentials", "JWT secret", "Miniapp production config", "WeChat Mini Program AppID ownership"]],
  ["DATA_PROTECTION_EVIDENCE_READY", ["Backup policy", "Backup retention", "Restore drill", "RTO/RPO", "Monitoring owner", "API health/error monitoring", "Audit log retention", "PII export tracking", "PII expiry/revocation", "Data deletion/correction process", "Incident escalation", "Redaction review"]],
  ["WECHAT_EVIDENCE_READY", ["WeChat evidence package", "Miniapp production config", "First event topic", "Venue and host", "Check-in SOP", "Follow-up SOP"]],
  ["WECHAT_PLATFORM_EVIDENCE_READY", ["WeChat Mini Program AppID ownership", "Mini Program category", "WeChat legal domain", "ICP/domain/HTTPS evidence", "WeChat privacy guide", "User agreement", "Privacy policy", "Developer/tester roles", "Upload version", "WeChat Pay boundary"]],
  ["OPERATIONS_FIRST_EVENT_READY", ["First event topic", "Venue and host", "Seed owner list", "Invitation script", "Check-in SOP", "Follow-up SOP", "Organizer candidate criteria"]],
  ["LEGAL_PRIVACY_SIGNOFF_READY", ["Privacy policy", "User agreement", "Organizer agreement", "PII access process", "Member benefit wording", "Points/contribution wording"]],
  ["READY_FOR_CONTROLLED_WECHAT_TRIAL", ["First trial city", "Pilot success criteria", "Privacy policy", "User agreement", "Organizer agreement", "PII access process"]],
];

function readFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required file: ${filePath}`);
  }
  return fs.readFileSync(filePath, "utf8");
}

function sectionText(content, heading) {
  const start = content.indexOf(heading);
  if (start === -1) return "";
  const rest = content.slice(start + heading.length);
  const next = rest.search(/\n## /);
  return next === -1 ? rest : rest.slice(0, next);
}

function parseRows(section, owner, prefix, tableColumns) {
  let sequence = 0;
  return section
    .split(/\r?\n/)
    .filter((line) => line.startsWith("|") && !line.includes("---"))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()))
    .filter((cells) => cells.length === tableColumns && cells[0] !== "Item")
    .map((cells) => {
      sequence += 1;
      return {
        id: `${prefix}-${String(sequence).padStart(2, "0")}`,
        owner,
        item: cells[0],
        requiredInput: cells[1],
        acceptableEvidence: cells[2],
        gateToRun: tableColumns === 5 ? cells[3].replaceAll("`", "") : "Review packet / owner sign-off",
        checklistStatus: cells.at(-1),
      };
    });
}

function gatesForItem(item) {
  return gateMap.filter(([, items]) => items.includes(item)).map(([gate]) => gate);
}

function escapeCell(value) {
  return String(value).replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const checklist = readFile(checklistPath);
const tasks = ownerSections.flatMap((entry) =>
  parseRows(sectionText(checklist, entry.heading), entry.owner, entry.prefix, entry.tableColumns),
);

for (const task of tasks) {
  task.blockingGates = gatesForItem(task.item);
  task.priorityScore = task.blockingGates.length;
  task.nextAction = task.checklistStatus === "Missing" ? "Collect redacted evidence and rerun mapped gate" : "Review accepted evidence";
}

const sortedTasks = [...tasks].sort(
  (a, b) => b.priorityScore - a.priorityScore || a.owner.localeCompare(b.owner) || a.id.localeCompare(b.id),
);

const ownerSummary = ownerSections.map(({ owner }) => {
  const ownerTasks = tasks.filter((task) => task.owner === owner);
  const missing = ownerTasks.filter((task) => task.checklistStatus === "Missing").length;
  return { owner, total: ownerTasks.length, missing, completed: ownerTasks.length - missing };
});

const boardLines = [
  "# Zhongcheng Wenshang Owner Evidence Task Board",
  "",
  "Status: OWNER_EVIDENCE_TASK_BOARD_READY",
  "",
  "This task board is generated from `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`. It assigns IDs and priorities to missing evidence items, but it is not evidence and does not approve any real pilot.",
  "",
  "Current project label remains `NOT_READY_FOR_REAL_PILOT`.",
  "",
  "## Boundary",
  "",
  "- This task board does not mean any evidence file has been filled.",
  "- This task board does not mean any legal, WeChat, deployment, operations, data-protection, source-control, or pilot-readiness gate is ready.",
  "- Do not paste raw phone numbers, openid, unionid, session_key, AppSecret, access tokens, JWT secrets, database URLs with passwords, payment credentials, or owner contact lists into this board.",
  "- Do not invite real users, collect real restaurant or hotel owner PII, publish a WeChat version, enable payment, or promise organizer income because this board exists.",
  "",
  "## Summary",
  "",
  `- Total tasks: ${tasks.length}`,
  `- Missing tasks: ${tasks.filter((task) => task.checklistStatus === "Missing").length}`,
  `- Completed tasks: ${tasks.filter((task) => task.checklistStatus !== "Missing").length}`,
  "- Required final label before real pilot: `READY_FOR_CONTROLLED_WECHAT_TRIAL`",
  "",
  "| Owner | Total | Missing | Completed |",
  "|---|---:|---:|---:|",
  ...ownerSummary.map((entry) => `| ${entry.owner} | ${entry.total} | ${entry.missing} | ${entry.completed} |`),
  "",
  "## Highest Impact Tasks",
  "",
  "| Rank | Task ID | Owner | Item | Blocks | Evidence Needed | Rerun / Review |",
  "|---:|---|---|---|---|---|---|",
  ...sortedTasks.slice(0, 12).map((task, index) =>
    `| ${index + 1} | ${task.id} | ${escapeCell(task.owner)} | ${escapeCell(task.item)} | ${escapeCell(task.blockingGates.join(", ") || "Owner packet prerequisite")} | ${escapeCell(task.acceptableEvidence)} | ${escapeCell(task.gateToRun)} |`,
  ),
  "",
  "## Full Task Board",
  "",
  "| Task ID | Owner | Item | Checklist Status | Priority Score | Next Action | Evidence Needed | Rerun / Review | Blocking Gates |",
  "|---|---|---|---|---:|---|---|---|---|",
  ...sortedTasks.map((task) =>
    `| ${task.id} | ${escapeCell(task.owner)} | ${escapeCell(task.item)} | ${escapeCell(task.checklistStatus)} | ${task.priorityScore} | ${escapeCell(task.nextAction)} | ${escapeCell(task.acceptableEvidence)} | ${escapeCell(task.gateToRun)} | ${escapeCell(task.blockingGates.join(", ") || "Owner packet prerequisite")} |`,
  ),
  "",
  "## Rerun Order",
  "",
  "1. Fill only the mapped evidence files with redacted proof.",
  "2. Rerun the mapped owner gate for each packet.",
  "3. Rerun `node .\\scripts\\evidence-intake-status.mjs`.",
  "4. Rerun `node .\\scripts\\run-trial-gates.mjs`.",
  "5. Do not relabel the product until `outputs/zhongcheng-wenshang-trial-readiness-gate.md` says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "",
];

const boardJson = {
  status: "OWNER_EVIDENCE_TASK_BOARD_READY",
  currentLabel: "NOT_READY_FOR_REAL_PILOT",
  generatedFrom: "outputs/zhongcheng-wenshang-evidence-intake-checklist.md",
  totalTasks: tasks.length,
  missingTasks: tasks.filter((task) => task.checklistStatus === "Missing").length,
  ownerSummary,
  tasks: sortedTasks,
};

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(boardPath, `${boardLines.join("\n")}\n`, "utf8");
fs.writeFileSync(jsonPath, `${JSON.stringify(boardJson, null, 2)}\n`, "utf8");

const ids = new Set(tasks.map((task) => task.id));
const requiredOwners = ownerSections.map((entry) => entry.owner);
const board = fs.readFileSync(boardPath, "utf8");
const forbiddenPatterns = [
  /OWNER_EVIDENCE_TASK_BOARD_READY means evidence is accepted/i,
  /this task board makes the project pilot-ready/i,
  /this task board makes the project production-ready/i,
  /invite real users because this board exists/i,
  /enable payment because this board exists/i,
  /you may promise organizer income because this board exists/i,
];
const forbiddenHits = forbiddenPatterns.filter((pattern) => pattern.test(board));

const checks = [
  check("task-count", "Task board contains all 49 evidence intake items", tasks.length === 49, `Parsed tasks: ${tasks.length}.`),
  check("unique-ids", "Task IDs are unique", ids.size === tasks.length, `Unique IDs: ${ids.size}.`),
  check(
    "owners-covered",
    "Task board covers all required owners",
    requiredOwners.every((owner) => ownerSummary.some((entry) => entry.owner === owner && entry.total > 0)),
    `Owners: ${ownerSummary.map((entry) => `${entry.owner}=${entry.total}`).join(", ")}.`,
  ),
  check("json-written", "Machine-readable task board JSON exists", fs.existsSync(jsonPath), "outputs/zhongcheng-wenshang-owner-evidence-task-board.json."),
  check("highest-impact", "Task board ranks highest-impact tasks", board.includes("## Highest Impact Tasks") && board.includes("Priority Score"), "Highest-impact task section is present."),
  check("boundary-present", "Task board states non-evidence and no-pilot boundary", board.includes("not evidence") && board.includes("NOT_READY_FOR_REAL_PILOT"), "Boundary and current label are present."),
  check("no-forbidden-claims", "Task board has no forbidden positive readiness claims", forbiddenHits.length === 0, forbiddenHits.length === 0 ? "No forbidden claims found." : `Forbidden claims: ${forbiddenHits.map((pattern) => pattern.source).join(", ")}`),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OWNER_EVIDENCE_TASK_BOARD_READY" : "OWNER_EVIDENCE_TASK_BOARD_INCOMPLETE";
const generatedAt = new Date().toISOString();

const reportLines = [
  "# Zhongcheng Wenshang Owner Evidence Task Board Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that a 49-item owner evidence task board and machine-readable JSON exist. It does not prove evidence has been supplied, reviewed, or accepted.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${escapeCell(entry.evidence)} |`),
  "",
  "## Boundary",
  "",
  "- `OWNER_EVIDENCE_TASK_BOARD_READY` means the evidence collection tasks are structurally trackable.",
  "- It does not mean any hard readiness gate is ready.",
  "- It does not authorize real owner PII collection, external pilot, WeChat release, payment, organizer income claims, or production readiness.",
  "",
];

fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Owner evidence task board status: ${status}`);
console.log(`Board: ${boardPath}`);
console.log(`JSON: ${jsonPath}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
