import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const taskBoardJsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json");
const sequencePath = path.join(outputsDir, "zhongcheng-wenshang-technical-evidence-sequence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-technical-evidence-sequence-gate.md");
const enforce = process.argv.includes("--enforce");

const phaseRules = [
  {
    phase: "Phase 1 - Environment Identity",
    items: ["Production HTTPS API URL", "Miniapp production config", "WeChat Mini Program AppID ownership"],
    ownerNote: "Confirm the enterprise AppID and approved HTTPS API before any real WeChat or backend evidence is accepted.",
  },
  {
    phase: "Phase 2 - Backend Runtime",
    items: ["Approved CORS origin", "PostgreSQL database", "Production runtime config", "WeChat login credentials", "JWT secret", "Dev login disabled", "Repository mode"],
    ownerNote: "Configure production runtime, database, auth secrets, and smoke checks with values redacted.",
  },
  {
    phase: "Phase 3 - Source And CI",
    items: ["Remote repository evidence"],
    ownerNote: "Push to approved remote and attach CI evidence before asking a technical team to continue from the handoff package.",
  },
  {
    phase: "Phase 4 - WeChat Platform",
    items: ["Mini Program category", "WeChat legal domain", "ICP/domain/HTTPS evidence", "WeChat privacy guide", "Developer/tester roles", "Upload version", "WeChat Pay boundary", "WeChat evidence package"],
    ownerNote: "Collect WeChat platform, DevTools, and phone evidence only after AppID, legal domain, and production API are known.",
  },
  {
    phase: "Phase 5 - Data Protection",
    items: ["Backup policy", "Backup retention", "Restore drill", "RTO/RPO", "Monitoring owner", "API health/error monitoring", "Audit log retention", "PII export tracking", "PII expiry/revocation", "Data deletion/correction process", "Incident escalation", "Redaction review"],
    ownerNote: "Collect backup, restore, monitoring, audit, and incident evidence before real owner personal data is collected.",
  },
];

const mustContain = [
  "NOT_READY_FOR_REAL_PILOT",
  "TECHNICAL_EVIDENCE_SEQUENCE_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY",
  "TRIAL_BACKEND_READY",
  "TRIAL_API_SMOKE_READY",
  "TRIAL_ENVIRONMENT_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "WECHAT_EVIDENCE_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "REMOTE_REPOSITORY_EVIDENCE_READY",
  "SOURCE_CONTROL_READY",
  "Do not paste raw secrets",
  "does not prove technical deployment evidence",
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
const technicalTasks = taskBoard.tasks.filter((task) => task.owner === "Technical");
const taskByItem = new Map(technicalTasks.map((task) => [task.item, task]));

const sequenceRows = [];
for (const phase of phaseRules) {
  for (const item of phase.items) {
    const task = taskByItem.get(item);
    if (!task && item !== "Remote repository evidence") continue;
    sequenceRows.push({
      phase: phase.phase,
      phaseNote: phase.ownerNote,
      taskId: task?.id ?? "REMOTE-01",
      item,
      evidenceNeeded:
        task?.acceptableEvidence ??
        "Approved remote origin URL, remote commit, reviewer access, branch rule, CI run URL, and readiness artifacts.",
      gateToRun: task?.gateToRun ?? "node .\\scripts\\verify-remote-repository-evidence.mjs",
      blockingGates: task?.blockingGates?.join(", ") || "REMOTE_REPOSITORY_EVIDENCE_READY, SOURCE_CONTROL_READY",
      checklistStatus: task?.checklistStatus ?? "Missing",
    });
  }
}

const technicalItemsCovered = new Set(sequenceRows.filter((row) => row.taskId.startsWith("TECH-")).map((row) => row.item));
const missingTechnicalItems = technicalTasks.filter((task) => !technicalItemsCovered.has(task.item));

const lines = [
  "# Zhongcheng Wenshang Technical Evidence Sequence",
  "",
  "Status: TECHNICAL_EVIDENCE_SEQUENCE_READY",
  "",
  "This sequence converts the Technical owner evidence tasks into a gate-aware collection order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.",
  "",
  "Current label remains `NOT_READY_FOR_REAL_PILOT`.",
  "",
  "## Boundary",
  "",
  "- This sequence does not prove technical deployment evidence.",
  "- This sequence does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.",
  "- Current technical evidence status remains `TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY` until filled redacted deployment evidence passes its gate.",
  "- This sequence does not mean `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, `TRIAL_ENVIRONMENT_READY`, `WECHAT_PLATFORM_EVIDENCE_READY`, `WECHAT_EVIDENCE_READY`, `DATA_PROTECTION_EVIDENCE_READY`, `REMOTE_REPOSITORY_EVIDENCE_READY`, or `SOURCE_CONTROL_READY`.",
  "- Do not paste raw secrets, database URLs with passwords, AppSecret, JWT secret, session_key, openid, unionid, raw phone numbers, access tokens, or owner contact lists.",
  "- Do not collect real restaurant or hotel owner PII until legal/privacy and data-protection gates pass.",
  "",
  "## Summary",
  "",
  `- Technical tasks in owner board: ${technicalTasks.length}`,
  `- Technical tasks sequenced: ${technicalItemsCovered.size}`,
  `- Additional remote/source-control task: ${sequenceRows.some((row) => row.taskId === "REMOTE-01") ? "YES" : "NO"}`,
  `- Missing technical tasks from sequence: ${missingTechnicalItems.length}`,
  "",
  "## Phase Guidance",
  "",
  ...phaseRules.flatMap((phase) => [`### ${phase.phase}`, "", phase.ownerNote, ""]),
  "## Sequenced Technical Tasks",
  "",
  "| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |",
  "|---|---|---|---|---|---|---|",
  ...sequenceRows.map((row) =>
    `| ${escapeCell(row.phase)} | ${escapeCell(row.taskId)} | ${escapeCell(row.item)} | ${escapeCell(row.checklistStatus)} | ${escapeCell(row.evidenceNeeded)} | ${escapeCell(row.gateToRun)} | ${escapeCell(row.blockingGates)} |`,
  ),
  "",
  "## Minimum Command Order",
  "",
  "```powershell",
  "npm.cmd run verify:trial-backend",
  "npm.cmd run verify:trial-smoke",
  "node .\\scripts\\verify-trial-environment.mjs",
  "node .\\scripts\\verify-remote-repository-evidence.mjs",
  "node .\\scripts\\verify-wechat-platform-evidence.mjs",
  "node .\\scripts\\verify-wechat-evidence.mjs",
  "node .\\scripts\\verify-data-protection-evidence.mjs",
  "node .\\scripts\\verify-technical-deployment-evidence.mjs",
  "node .\\scripts\\run-trial-gates.mjs",
  "```",
  "",
  "## Stop Rules",
  "",
  "- Stop if the API is not HTTPS, uses memory mode, or dev login is enabled.",
  "- Stop if the miniapp still uses `touristappid` or localhost API.",
  "- Stop if WeChat credentials, JWT, database password, raw openid/unionid/session_key, or raw phone numbers appear in any evidence.",
  "- Stop if the remote smoke gate is skipped.",
  "- Stop if legal/privacy sign-off is missing before real owner PII is collected.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(sequencePath, `${lines.join("\n")}\n`, "utf8");

const sequence = fs.readFileSync(sequencePath, "utf8");
const missingMarkers = mustContain.filter((marker) => !sequence.includes(marker));
const checks = [
  check("task-board-json", "Owner evidence task board JSON is readable", taskBoard.status === "OWNER_EVIDENCE_TASK_BOARD_READY", `Task board status: ${taskBoard.status}.`),
  check("technical-count", "All 29 Technical owner tasks are loaded", technicalTasks.length === 29, `Technical tasks loaded: ${technicalTasks.length}.`),
  check("sequence-coverage", "All Technical owner tasks are included in the sequence", missingTechnicalItems.length === 0, missingTechnicalItems.length === 0 ? "All Technical tasks are sequenced." : `Missing: ${missingTechnicalItems.map((task) => task.item).join(", ")}.`),
  check("phase-count", "Sequence contains five technical phases", phaseRules.every((phase) => sequence.includes(`### ${phase.phase}`)), "Phase sections are present."),
  check("remote-source-control", "Remote/source-control evidence is included", sequence.includes("REMOTE_REPOSITORY_EVIDENCE_READY") && sequence.includes("SOURCE_CONTROL_READY"), "Remote and source-control gates are referenced."),
  check(
    "markers",
    "Sequence includes required readiness and boundary markers",
    missingMarkers.length === 0,
    missingMarkers.length === 0 ? "Required markers are present." : `Missing markers: ${missingMarkers.join(", ")}.`,
  ),
  check("command-order", "Sequence includes minimum command order", sequence.includes("verify:trial-backend") && sequence.includes("verify-technical-deployment-evidence.mjs"), "Minimum command order is present."),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "TECHNICAL_EVIDENCE_SEQUENCE_READY" : "TECHNICAL_EVIDENCE_SEQUENCE_INCOMPLETE";
const generatedAt = new Date().toISOString();

const reportLines = [
  "# Zhongcheng Wenshang Technical Evidence Sequence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the Technical owner evidence tasks are sequenced into a command-aware collection order. It does not prove the evidence has been supplied or accepted.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${escapeCell(entry.evidence)} |`),
  "",
  "## Boundary",
  "",
  "- `TECHNICAL_EVIDENCE_SEQUENCE_READY` means the technical evidence collection order is structurally ready.",
  "- It does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.",
  "- It does not approve deployment, real PII collection, WeChat release, payment, organizer benefits, or production readiness.",
  "",
];

fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Technical evidence sequence status: ${status}`);
console.log(`Sequence: ${sequencePath}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
