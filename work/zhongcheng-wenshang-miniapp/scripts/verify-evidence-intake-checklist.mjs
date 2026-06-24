import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const checklistPath = path.join(outputsDir, "zhongcheng-wenshang-evidence-intake-checklist.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-evidence-intake-checklist-gate.md");

const ownerSections = [
  { owner: "Business Owner", heading: "## Business Owner Intake", tableColumns: 4, expectedRows: 5 },
  { owner: "Technical", heading: "## Technical Intake", tableColumns: 5, expectedRows: 29 },
  { owner: "Operations", heading: "## Operations Intake", tableColumns: 4, expectedRows: 7 },
  { owner: "Legal And Compliance", heading: "## Legal And Compliance Intake", tableColumns: 4, expectedRows: 8 },
];

const requiredItems = [
  "First trial city",
  "WeChat Mini Program AppID ownership",
  "No-payment first release decision",
  "Organizer boundary",
  "Pilot success criteria",
  "Production HTTPS API URL",
  "Approved CORS origin",
  "PostgreSQL database",
  "Production runtime config",
  "WeChat login credentials",
  "JWT secret",
  "Miniapp production config",
  "Mini Program category",
  "WeChat legal domain",
  "ICP/domain/HTTPS evidence",
  "WeChat privacy guide",
  "Developer/tester roles",
  "Upload version",
  "WeChat Pay boundary",
  "Dev login disabled",
  "Repository mode",
  "Backup policy",
  "Backup retention",
  "Restore drill",
  "RTO/RPO",
  "Monitoring owner",
  "API health/error monitoring",
  "Audit log retention",
  "PII export tracking",
  "PII expiry/revocation",
  "Data deletion/correction process",
  "Incident escalation",
  "Redaction review",
  "WeChat evidence package",
  "First event topic",
  "Venue and host",
  "Seed owner list",
  "Invitation script",
  "Check-in SOP",
  "Follow-up SOP",
  "Organizer candidate criteria",
  "Privacy policy",
  "User agreement",
  "Personal-data scope",
  "Member benefit wording",
  "Organizer agreement",
  "Points/contribution wording",
  "Course consultation wording",
  "PII access process",
];

const requiredGateLabels = [
  "BUSINESS_DECISION_READY",
  "TRIAL_BACKEND_READY",
  "TRIAL_API_SMOKE_READY",
  "TRIAL_ENVIRONMENT_READY",
  "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
  "DATA_PROTECTION_EVIDENCE_READY",
  "WECHAT_EVIDENCE_READY",
  "WECHAT_PLATFORM_EVIDENCE_READY",
  "OPERATIONS_FIRST_EVENT_READY",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
];

const requiredEvidenceTargets = [
  "outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md",
  "outputs/zhongcheng-wenshang-business-decision-evidence-template.md",
  "outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md",
  "outputs/zhongcheng-wenshang-data-protection-evidence-template.md",
  "outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md",
  "outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md",
  "outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md",
  "outputs/zhongcheng-wenshang-wechat-trial-evidence.md",
  "outputs/zhongcheng-wenshang-trial-readiness-gate.md",
  "outputs/zhongcheng-wenshang-release-review-packet-index.md",
];

const requiredBoundaryMarkers = [
  "This is not proof that the product is pilot-ready.",
  "Current label: `NOT_READY_FOR_REAL_PILOT`.",
  "A local mock, localhost URL, tourist AppID, skipped test, or empty template is not acceptable evidence.",
  "Any paid membership, course payment, refund, organizer benefit, or regional right must wait for legal sign-off.",
  "Do not paste secrets, raw phone numbers, openid, unionid, session_key, JWT, database URL with password, or personal data into this file.",
];

const forbiddenPositiveClaims = [
  "Status: pilot-ready",
  "Status: production-ready",
  "Current label: `READY_FOR_CONTROLLED_WECHAT_TRIAL`",
  "All evidence collected",
  "Evidence complete",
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

function parseRows(section, owner, tableColumns) {
  return section
    .split(/\r?\n/)
    .filter((line) => line.startsWith("|") && !line.includes("---"))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()))
    .filter((cells) => cells.length === tableColumns && cells[0] !== "Item")
    .map((cells) => ({
      owner,
      item: cells[0],
      acceptableEvidence: cells[2],
      gateToRun: tableColumns === 5 ? cells[3].replaceAll("`", "") : "",
      status: cells.at(-1),
    }));
}

function passFail(condition) {
  return condition ? "PASS" : "FAIL";
}

const checklist = readFile(checklistPath);
const parsedByOwner = ownerSections.map((entry) => {
  const rows = parseRows(sectionText(checklist, entry.heading), entry.owner, entry.tableColumns);
  return { ...entry, rows };
});
const rows = parsedByOwner.flatMap((entry) => entry.rows);
const rowItems = new Set(rows.map((row) => row.item));
const missingItems = requiredItems.filter((item) => !rowItems.has(item));
const unexpectedItems = rows.map((row) => row.item).filter((item) => !requiredItems.includes(item));
const invalidStatuses = rows.filter((row) => !["Missing", "Submitted", "Accepted"].includes(row.status));
const technicalRowsWithoutGate = rows.filter((row) => row.owner === "Technical" && !row.gateToRun);
const missingGateLabels = requiredGateLabels.filter((label) => !checklist.includes(label));
const missingTargets = requiredEvidenceTargets.filter((target) => !checklist.includes(target));
const missingBoundaries = requiredBoundaryMarkers.filter((marker) => !checklist.includes(marker));
const forbiddenClaims = forbiddenPositiveClaims.filter((claim) => checklist.includes(claim));

const checks = [
  [
    "checklist-exists",
    "Evidence intake checklist exists",
    fs.existsSync(checklistPath),
    "outputs/zhongcheng-wenshang-evidence-intake-checklist.md exists.",
  ],
  [
    "owner-sections-ready",
    "Checklist has required owner sections and exact row counts",
    parsedByOwner.every((entry) => entry.rows.length === entry.expectedRows),
    parsedByOwner.map((entry) => `${entry.owner}: ${entry.rows.length}/${entry.expectedRows}`).join("; "),
  ],
  [
    "required-items-ready",
    "Checklist covers all required intake items",
    rows.length === 49 && missingItems.length === 0 && unexpectedItems.length === 0,
    missingItems.length === 0 && unexpectedItems.length === 0
      ? "All 49 required intake items are present."
      : `Missing: ${missingItems.join(", ") || "none"}; unexpected: ${unexpectedItems.join(", ") || "none"}.`,
  ],
  [
    "status-vocabulary-ready",
    "Checklist uses controlled intake statuses",
    invalidStatuses.length === 0,
    invalidStatuses.length === 0
      ? "Allowed statuses: Missing, Submitted, Accepted."
      : invalidStatuses.map((row) => `${row.owner} / ${row.item}: ${row.status}`).join("; "),
  ],
  [
    "technical-rerun-map-ready",
    "Technical intake rows map to rerun commands",
    technicalRowsWithoutGate.length === 0,
    technicalRowsWithoutGate.length === 0
      ? "Every technical intake row has a mapped gate command."
      : technicalRowsWithoutGate.map((row) => row.item).join(", "),
  ],
  [
    "hard-gate-labels-ready",
    "Checklist references required hard gate labels",
    missingGateLabels.length === 0,
    missingGateLabels.length === 0 ? "All required gate labels are present." : `Missing: ${missingGateLabels.join(", ")}.`,
  ],
  [
    "target-files-ready",
    "Checklist maps intake to target evidence files",
    missingTargets.length === 0,
    missingTargets.length === 0 ? "All required evidence targets are present." : `Missing: ${missingTargets.join(", ")}.`,
  ],
  [
    "boundary-markers-ready",
    "Checklist preserves readiness and redaction boundaries",
    missingBoundaries.length === 0 && forbiddenClaims.length === 0,
    missingBoundaries.length === 0 && forbiddenClaims.length === 0
      ? "Checklist keeps external-evidence, redaction, payment, and NOT_READY boundaries."
      : `Missing boundaries: ${missingBoundaries.join(", ") || "none"}; forbidden claims: ${forbiddenClaims.join(", ") || "none"}.`,
  ],
];

const ready = checks.every((check) => check[2]);
const generatedAt = new Date().toISOString();
const lines = [
  "# Zhongcheng Wenshang Evidence Intake Checklist Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${ready ? "EVIDENCE_INTAKE_CHECKLIST_READY" : "EVIDENCE_INTAKE_CHECKLIST_INCOMPLETE"}`,
  "",
  "This gate verifies that the source checklist for external owner, technical, operations, and legal evidence is structurally complete. It does not prove that any listed evidence has been submitted, accepted, deployed, or legally signed off.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map(([id, label, passed, evidence]) => `| ${id} | ${label} | ${passFail(passed)} | ${evidence} |`),
  "",
  "## Owner Row Counts",
  "",
  "| Owner | Rows | Expected |",
  "|---|---:|---:|",
  ...parsedByOwner.map((entry) => `| ${entry.owner} | ${entry.rows.length} | ${entry.expectedRows} |`),
  "",
  "## Boundary",
  "",
  "- `EVIDENCE_INTAKE_CHECKLIST_READY` means the intake checklist can be used as the evidence collection source of truth.",
  "- It does not mean any evidence item is complete.",
  "- It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "- The current product label remains `NOT_READY_FOR_REAL_PILOT` until the final readiness gate changes based on real external evidence.",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Evidence intake checklist status: ${ready ? "EVIDENCE_INTAKE_CHECKLIST_READY" : "EVIDENCE_INTAKE_CHECKLIST_INCOMPLETE"}`);
console.log(`Report: ${reportPath}`);

if (!ready) {
  process.exitCode = 1;
}
