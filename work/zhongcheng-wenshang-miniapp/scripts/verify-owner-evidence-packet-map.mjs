import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const taskBoardJsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json");
const mapPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-packet-map.md");
const mapJsonPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-packet-map.json");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-packet-map-gate.md");
const enforce = process.argv.includes("--enforce");

const packetDefinitions = {
  business: {
    packet: "Business decision packet",
    evidenceFile: "outputs/zhongcheng-wenshang-business-decision-evidence.md",
    verifier: "node .\\scripts\\verify-business-decision-evidence.mjs",
    targetGate: "BUSINESS_DECISION_READY",
    reviewer: "Business Owner",
    redaction: "Use accountable decision notes; do not paste payment credentials, private contracts, or raw owner contact lists.",
  },
  legal: {
    packet: "Legal/privacy sign-off packet",
    evidenceFile: "outputs/zhongcheng-wenshang-legal-privacy-signoff.md",
    verifier: "node .\\scripts\\verify-legal-privacy-signoff.mjs",
    targetGate: "LEGAL_PRIVACY_SIGNOFF_READY",
    reviewer: "Legal And Compliance",
    redaction: "Use approved public/legal text references or redacted approvals; do not paste private legal drafts, raw phone numbers, openid, unionid, or session_key.",
  },
  operations: {
    packet: "Operations first-event packet",
    evidenceFile: "outputs/zhongcheng-wenshang-operations-first-event-evidence.md",
    verifier: "node .\\scripts\\verify-operations-first-event.mjs",
    targetGate: "OPERATIONS_FIRST_EVENT_READY",
    reviewer: "Operations Owner",
    redaction: "Use event briefs, redacted counts, and SOP references; do not paste raw phone lists, private owner names, or unredacted venue contracts.",
  },
  technicalDeployment: {
    packet: "Technical deployment packet",
    evidenceFile: "outputs/zhongcheng-wenshang-technical-deployment-evidence.md",
    verifier: "node .\\scripts\\verify-technical-deployment-evidence.mjs",
    targetGate: "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
    reviewer: "Technical Owner",
    redaction: "Use redacted URLs/config summaries and command outputs; do not paste AppSecret, JWT secrets, database passwords, access tokens, or session_key.",
  },
  wechatPlatform: {
    packet: "WeChat platform packet",
    evidenceFile: "outputs/zhongcheng-wenshang-wechat-platform-evidence.md",
    verifier: "node .\\scripts\\verify-wechat-platform-evidence.mjs",
    targetGate: "WECHAT_PLATFORM_EVIDENCE_READY",
    reviewer: "WeChat Platform Owner",
    redaction: "Use redacted platform screenshots and approval notes; do not paste AppSecret, access tokens, openid, unionid, or payment credentials.",
  },
  dataProtection: {
    packet: "Data protection packet",
    evidenceFile: "outputs/zhongcheng-wenshang-data-protection-evidence.md",
    verifier: "node .\\scripts\\verify-data-protection-evidence.mjs",
    targetGate: "DATA_PROTECTION_EVIDENCE_READY",
    reviewer: "Data Protection Owner",
    redaction: "Use policy IDs, redacted drill notes, and review dates; do not paste raw owner PII, backup secrets, database passwords, or incident private data.",
  },
  wechatEvidence: {
    packet: "WeChat trial evidence packet",
    evidenceFile: "outputs/zhongcheng-wenshang-wechat-trial-evidence.md",
    verifier: "node .\\scripts\\verify-wechat-evidence.mjs",
    targetGate: "WECHAT_EVIDENCE_READY",
    reviewer: "WeChat Platform Owner + Technical Owner",
    redaction: "Use screenshots with secrets and PII masked; do not paste raw phone numbers, openid, unionid, access tokens, session_key, or AppSecret.",
  },
  smokeEvidence: {
    packet: "Remote smoke evidence packet",
    evidenceFile: "outputs/zhongcheng-wenshang-technical-deployment-evidence.md",
    verifier: "node .\\scripts\\verify-technical-deployment-evidence.mjs",
    targetGate: "TRIAL_API_SMOKE_READY",
    reviewer: "Technical Owner",
    redaction: "Use remote command outputs with secrets masked; do not paste raw environment variables, bearer tokens, AppSecret, or database credentials.",
  },
};

const orderedRequiredColumns = [
  "taskId",
  "owner",
  "item",
  "packet",
  "evidenceFile",
  "verifier",
  "targetGate",
  "reviewer",
  "redaction",
  "effectiveBlockingGates",
];

const mustContain = [
  "OWNER_EVIDENCE_PACKET_MAP_READY",
  "NOT_READY_FOR_REAL_PILOT",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "BUSINESS_DECISION_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "WECHAT_EVIDENCE_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "OPERATIONS_FIRST_EVENT_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "TRIAL_API_SMOKE_READY",
  "does not prove any evidence has been supplied",
  "does not authorize a real external pilot",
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

function pickPacket(task) {
  if (task.owner === "Business Owner") return packetDefinitions.business;
  if (task.owner === "Legal And Compliance") return packetDefinitions.legal;
  if (task.owner === "Operations") return packetDefinitions.operations;

  const gates = task.blockingGates || [];
  const item = task.item || "";
  if (gates.includes("DATA_PROTECTION_EVIDENCE_READY")) return packetDefinitions.dataProtection;
  if (gates.includes("WECHAT_PLATFORM_EVIDENCE_READY")) return packetDefinitions.wechatPlatform;
  if (gates.includes("WECHAT_EVIDENCE_READY") || item === "WeChat evidence package") return packetDefinitions.wechatEvidence;
  if (gates.includes("TRIAL_API_SMOKE_READY") && !gates.includes("TECHNICAL_DEPLOYMENT_EVIDENCE_READY")) return packetDefinitions.smokeEvidence;
  return packetDefinitions.technicalDeployment;
}

const taskBoard = readJson(taskBoardJsonPath);
const tasks = taskBoard.tasks || [];
const packetRows = tasks.map((task) => {
  const packet = pickPacket(task);
  return {
    taskId: task.id,
    owner: task.owner,
    item: task.item,
    packet: packet.packet,
    evidenceFile: packet.evidenceFile,
    verifier: packet.verifier,
    targetGate: packet.targetGate,
    reviewer: packet.reviewer,
    redaction: packet.redaction,
    blockingGates: task.blockingGates,
    effectiveBlockingGates: (task.blockingGates || []).length > 0 ? task.blockingGates : [packet.targetGate],
    acceptableEvidence: task.acceptableEvidence,
    requiredInput: task.requiredInput,
    checklistStatus: task.checklistStatus,
  };
});

const missingColumns = packetRows.flatMap((row) =>
  orderedRequiredColumns.filter((column) => {
    const value = row[column];
    return Array.isArray(value) ? value.length === 0 : !value;
  }).map((column) => `${row.taskId}:${column}`),
);
const taskIds = new Set(packetRows.map((row) => row.taskId));
const duplicateTaskIds = packetRows.map((row) => row.taskId).filter((id, index, ids) => ids.indexOf(id) !== index);
const targetGates = new Set(packetRows.map((row) => row.targetGate));
const evidenceFiles = new Set(packetRows.map((row) => row.evidenceFile));
const verifierCommands = new Set(packetRows.map((row) => row.verifier));

const lines = [
  "# Zhongcheng Wenshang Owner Evidence Packet Map",
  "",
  "Status: OWNER_EVIDENCE_PACKET_MAP_READY",
  "",
  "This map converts the 49 owner evidence tasks into packet-level evidence files, verifier commands, target gates, reviewers, and redaction rules. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.",
  "",
  "Current label remains `NOT_READY_FOR_REAL_PILOT`.",
  "",
  "## Boundary",
  "",
  "- This map does not prove any evidence has been supplied.",
  "- This map does not mean any listed target gate is ready.",
  "- This map does not authorize a real external pilot, WeChat release, payment, organizer income claims, real owner PII collection, or production readiness.",
  "- Final readiness still requires `READY_FOR_CONTROLLED_WECHAT_TRIAL` plus real external evidence in the mapped evidence files.",
  "",
  "## Summary",
  "",
  `- Owner evidence tasks mapped: ${packetRows.length}`,
  `- Unique task IDs: ${taskIds.size}`,
  `- Evidence files referenced: ${evidenceFiles.size}`,
  `- Verifier commands referenced: ${verifierCommands.size}`,
  `- Target gates referenced: ${targetGates.size}`,
  "",
  "## Packet Coverage",
  "",
  "| Packet | Task Count | Target Gate | Evidence File | Verifier | Reviewer |",
  "|---|---:|---|---|---|---|",
  ...Object.values(packetDefinitions).map((packet) => {
    const count = packetRows.filter((row) => row.packet === packet.packet).length;
    return `| ${escapeCell(packet.packet)} | ${count} | ${escapeCell(packet.targetGate)} | ${escapeCell(packet.evidenceFile)} | ${escapeCell(packet.verifier)} | ${escapeCell(packet.reviewer)} |`;
  }),
  "",
  "## Task Packet Map",
  "",
  "| Task ID | Owner | Item | Packet | Evidence File | Verifier | Target Gate | Reviewer | Blocking Gates | Redaction Rule |",
  "|---|---|---|---|---|---|---|---|---|---|",
  ...packetRows.map((row) =>
    `| ${escapeCell(row.taskId)} | ${escapeCell(row.owner)} | ${escapeCell(row.item)} | ${escapeCell(row.packet)} | ${escapeCell(row.evidenceFile)} | ${escapeCell(row.verifier)} | ${escapeCell(row.targetGate)} | ${escapeCell(row.reviewer)} | ${escapeCell(row.effectiveBlockingGates.join(", "))} | ${escapeCell(row.redaction)} |`,
  ),
  "",
  "## Required Command Order After Evidence Is Filled",
  "",
  "```powershell",
  "node .\\scripts\\verify-business-decision-evidence.mjs",
  "node .\\scripts\\verify-legal-privacy-signoff.mjs",
  "node .\\scripts\\verify-wechat-platform-evidence.mjs",
  "node .\\scripts\\verify-technical-deployment-evidence.mjs",
  "node .\\scripts\\verify-data-protection-evidence.mjs",
  "node .\\scripts\\verify-wechat-evidence.mjs",
  "node .\\scripts\\verify-operations-first-event.mjs",
  "node .\\scripts\\verify-pilot-metrics-evidence.mjs",
  "node .\\scripts\\evidence-intake-status.mjs",
  "node .\\scripts\\run-trial-gates.mjs",
  "```",
  "",
  "## Stop Rules",
  "",
  "- Stop if any raw AppSecret, access token, JWT secret, database password, session_key, openid, unionid, raw phone number, payment credential, or owner contact list would be pasted into an evidence file.",
  "- Stop if source-control and remote-repository evidence are still missing when claiming technical handoff readiness.",
  "- Stop if a mapped evidence file is still a template or contains TODO/Missing rows.",
  "- Stop if `outputs/zhongcheng-wenshang-trial-readiness-gate.md` still says `NOT_READY_FOR_REAL_PILOT`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(mapPath, `${lines.join("\n")}\n`, "utf8");
fs.writeFileSync(
  mapJsonPath,
  `${JSON.stringify({
    status: "OWNER_EVIDENCE_PACKET_MAP_READY",
    source: "outputs/zhongcheng-wenshang-owner-evidence-task-board.json",
    taskCount: packetRows.length,
    uniqueTaskCount: taskIds.size,
    targetGates: [...targetGates].sort(),
    evidenceFiles: [...evidenceFiles].sort(),
    verifierCommands: [...verifierCommands].sort(),
    rows: packetRows,
  }, null, 2)}\n`,
  "utf8",
);

const mapText = fs.readFileSync(mapPath, "utf8");
const missingMarkers = mustContain.filter((marker) => !mapText.includes(marker));
const checks = [
  check("task-board-json", "Owner evidence task board JSON is readable", taskBoard.status === "OWNER_EVIDENCE_TASK_BOARD_READY", `Task board status: ${taskBoard.status}.`),
  check("task-count", "All 49 owner evidence tasks are mapped", packetRows.length === 49, `Mapped tasks: ${packetRows.length}.`),
  check("unique-task-ids", "Mapped task IDs are unique", taskIds.size === packetRows.length && duplicateTaskIds.length === 0, duplicateTaskIds.length === 0 ? "No duplicate task IDs." : `Duplicates: ${duplicateTaskIds.join(", ")}.`),
  check("required-columns", "Every mapped task has packet, evidence file, verifier, target gate, reviewer, redaction, and blocking gate data", missingColumns.length === 0, missingColumns.length === 0 ? "Required columns are populated." : `Missing columns: ${missingColumns.join(", ")}.`),
  check("target-gates", "Map references all required evidence target gates", ["BUSINESS_DECISION_READY", "TECHNICAL_DEPLOYMENT_EVIDENCE_READY", "WECHAT_PLATFORM_EVIDENCE_READY", "WECHAT_EVIDENCE_READY", "DATA_PROTECTION_EVIDENCE_READY", "OPERATIONS_FIRST_EVENT_READY", "LEGAL_PRIVACY_SIGNOFF_READY", "TRIAL_API_SMOKE_READY"].every((gate) => targetGates.has(gate)), `Target gates: ${[...targetGates].sort().join(", ")}.`),
  check("markers", "Map includes readiness and boundary markers", missingMarkers.length === 0, missingMarkers.length === 0 ? "Required markers are present." : `Missing markers: ${missingMarkers.join(", ")}.`),
  check("json-output", "Machine-readable map exists", fs.existsSync(mapJsonPath), "JSON packet map generated."),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OWNER_EVIDENCE_PACKET_MAP_READY" : "OWNER_EVIDENCE_PACKET_MAP_INCOMPLETE";
const generatedAt = new Date().toISOString();

const reportLines = [
  "# Zhongcheng Wenshang Owner Evidence Packet Map Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the 49 owner evidence tasks are mapped to packet-level evidence files, verifier commands, target gates, reviewers, and redaction rules. It does not prove evidence has been supplied or accepted.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${escapeCell(entry.evidence)} |`),
  "",
  "## Boundary",
  "",
  "- `OWNER_EVIDENCE_PACKET_MAP_READY` means the evidence packet routing map is structurally ready.",
  "- It does not mean any mapped evidence file is filled.",
  "- It does not mean any target gate is ready.",
  "- It does not authorize external pilot, WeChat release, payment, real owner PII collection, organizer income claims, or production readiness.",
  "",
];

fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

console.log(`Owner evidence packet map status: ${status}`);
console.log(`Map: ${mapPath}`);
console.log(`JSON: ${mapJsonPath}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
