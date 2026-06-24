import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-business-decision-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-business-decision-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-business-decision-gate.md");
const enforce = process.argv.includes("--enforce");

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function markdownCells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

function decisionRowApproved(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, approvedValue, evidenceReference, owner, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      approvedValue &&
      evidenceReference &&
      owner &&
      /^Approved$/i.test(status),
  );
}

function confirmationRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, status, evidenceReference] = cells;
  return Boolean(cells.length >= 3 && /^Confirmed$/i.test(status) && evidenceReference);
}

function authorityRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|draft|sample|verbal|informal|pending|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, decisionOwner, authorityBasis, evidenceReference, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      decisionOwner &&
      /founder|business owner|authorized approver|board|legal representative|general manager/i.test(authorityBasis || "") &&
      /signed|approved|authority|resolution|decision|meeting|evidence/i.test(evidenceReference || "") &&
      /^Ready$/i.test(status),
  );
}

function meetingRecordReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|draft|sample|verbal|informal|pending|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, attendees, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      /minutes|meeting|memo|decision|record|evidence|signed/i.test(evidenceReference || "") &&
      attendees &&
      date &&
      /^Ready$/i.test(status),
  );
}

function hasMetadataValue(text, label) {
  return new RegExp(`^- ${label}:\\s*\\S+`, "im").test(text);
}

function hasPositiveNumber(text, label) {
  const match = text.match(new RegExp(`^- ${label}:\\s*(\\d+)`, "im"));
  return Boolean(match && Number(match[1]) > 0);
}

const template = readFile(templatePath);
const evidence = readFile(evidencePath);

const requiredTemplateSections = [
  "Submission Metadata",
  "Approval Source Evidence",
  "Decision Authority Evidence",
  "Decision Meeting Record",
  "Required Business Decisions",
  "First City Scope",
  "Pilot Success Criteria",
  "Success Criteria Freeze",
  "Required Confirmations",
  "Boundary Statements",
  "Forbidden Content",
];

const requiredDecisions = [
  "First trial city and scope",
  "Enterprise WeChat Mini Program AppID ownership",
  "First release excludes WeChat Pay / paid membership / online course payment",
  "Organizer role is service/review only, not income-agent role",
  "Pilot success criteria",
];

const requiredConfirmations = [
  "No automatic rebate in first release",
  "No team commission",
  "No multi-level distribution",
  "No permanent regional income promise",
  "No cash-equivalent points",
  "No online payment collection before legal approval",
];

const requiredApprovalSourceItems = [
  "Business owner approval record",
  "First city scope approval",
  "No-payment boundary approval",
  "Organizer boundary approval",
  "Pilot success criteria approval",
];

const requiredAuthorityItems = [
  "Pilot scope decision authority",
  "Payment exclusion decision authority",
  "Organizer boundary decision authority",
  "Success criteria decision authority",
];

const requiredMeetingRecordItems = [
  "Decision meeting minutes",
  "Attendee sign-off record",
  "Risk acceptance memo",
  "Decision change log",
];

const requiredBoundaryStatements = [
  "PMF not claimed by business decision alone",
  "No paid membership approval",
  "No course payment approval",
  "No organizer income or regional rights approval",
  "Legal/privacy sign-off still required",
];

function sourceRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|draft|sample|verbal|informal|pending/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, approver, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      evidenceReference &&
      /approved|final|signed|meeting|decision|review|evidence/i.test(evidenceReference) &&
      approver &&
      date &&
      /^Ready$/i.test(status),
  );
}

function boundaryStatementReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, statement, owner, status] = cells;
  return Boolean(cells.length >= 4 && /not approved|not claimed|required|excluded/i.test(statement || "") && owner && /^Confirmed$/i.test(status));
}

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, requiredDecisions) &&
  includesAll(template, requiredConfirmations) &&
  includesAll(template, requiredApprovalSourceItems) &&
  includesAll(template, requiredAuthorityItems) &&
  includesAll(template, requiredMeetingRecordItems) &&
  includesAll(template, requiredBoundaryStatements) &&
  includesAll(template, ["City", "Owner segment", "Excluded scope", "Target freeze date", "Authority Basis", "Attendees"]);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Review meeting", "Related review packet"].every((label) => hasMetadataValue(evidence, label));
const approvalSourcesReady = evidenceExists && requiredApprovalSourceItems.every((item) => sourceRowReady(evidence, item));
const authorityEvidenceReady = evidenceExists && requiredAuthorityItems.every((item) => authorityRowReady(evidence, item));
const meetingRecordReadyResult = evidenceExists && requiredMeetingRecordItems.every((item) => meetingRecordReady(evidence, item));
const decisionsApproved = evidenceExists && requiredDecisions.every((item) => decisionRowApproved(evidence, item));
const firstCityScopeReady =
  evidenceExists &&
  ["City", "Owner segment", "Event type", "Included scope", "Excluded scope", "Scope owner"].every((label) => hasMetadataValue(evidence, label));
const confirmationsReady = evidenceExists && requiredConfirmations.every((item) => confirmationRowReady(evidence, item));
const successCriteriaReady =
  evidenceExists &&
  ["Trial city", "Trial period", "Required follow-up SLA", "PMF review date"].every((label) => hasMetadataValue(evidence, label)) &&
  ["Target owner cohort size", "Target event count", "Target registration count", "Target attendance count", "Target course-lead count"].every((label) => hasPositiveNumber(evidence, label));
const successCriteriaFreezeReady =
  evidenceExists &&
  ["Approval date", "Target freeze date", "Metrics owner", "Business reviewer"].every((label) => hasMetadataValue(evidence, label));
const boundaryStatementsReady = evidenceExists && requiredBoundaryStatements.every((item) => boundaryStatementReady(evidence, item));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent =
  evidenceExists &&
  !/AppSecret|payment account credentials|raw phone|guaranteed income|guaranteed conversion|investment return|team commission|pull-head income|multi-level distribution|permanent regional income|cash-equivalent points|WeChat Pay approved|paid membership approved|course payment approved|production-ready|pilot-ready|sample|draft|verbal approval|informal approval|pending legal/i.test(evidence);

const checks = [
  check(
    "template-ready",
    "Business decision evidence template exists and covers required sections",
    templateReady,
    templateReady ? "Template contains required decision, success criteria, confirmation, and forbidden-content sections." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled business decision evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-business-decision-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-business-decision-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitted by, role, date, review meeting, and related review packet are present." : "Submission metadata is missing.",
  ),
  check(
    "approval-source-evidence-ready",
    "Business approvals are traceable to final decision artifacts",
    approvalSourcesReady,
    approvalSourcesReady ? "Approval source rows include evidence reference, approver, date, and exact Ready status." : "One or more approval source rows is missing final evidence, approver, date, or Ready status.",
  ),
  check(
    "decision-authority-evidence-ready",
    "Business decision authority is explicit and traceable",
    authorityEvidenceReady,
    authorityEvidenceReady ? "Decision authority rows include decision owner, authority basis, evidence reference, and exact Ready status." : "One or more authority rows is missing decision owner, authority basis, evidence reference, or exact Ready status.",
  ),
  check(
    "decision-meeting-record-ready",
    "Decision meeting record is traceable and signed off",
    meetingRecordReadyResult,
    meetingRecordReadyResult ? "Meeting record rows include evidence reference, attendees, date, and exact Ready status." : "One or more meeting record rows is missing evidence reference, attendees, date, or exact Ready status.",
  ),
  check(
    "decisions-approved",
    "Required business decisions are approved with owners and evidence",
    decisionsApproved,
    decisionsApproved ? "All required business decision rows include approved value, evidence reference, owner, and exact Approved status." : "One or more required business decision rows is missing approved value, evidence reference, owner, or exact Approved status.",
  ),
  check(
    "first-city-scope-ready",
    "First city pilot scope is explicitly bounded",
    firstCityScopeReady,
    firstCityScopeReady ? "City, owner segment, event type, included scope, excluded scope, and scope owner are present." : "First city scope metadata is missing.",
  ),
  check(
    "success-criteria-ready",
    "Pilot success criteria are specific and measurable",
    successCriteriaReady,
    successCriteriaReady ? "Trial city, period, cohort, event, registration, attendance, course-lead, SLA, and PMF review criteria are present." : "One or more pilot success criteria is missing or not numeric where required.",
  ),
  check(
    "success-criteria-freeze-ready",
    "Pilot success criteria were approved and frozen before measurement",
    successCriteriaFreezeReady,
    successCriteriaFreezeReady ? "Approval date, target freeze date, metrics owner, and business reviewer are present." : "Success criteria freeze evidence is missing.",
  ),
  check(
    "confirmations-ready",
    "Required risk confirmations are confirmed with evidence references",
    confirmationsReady,
    confirmationsReady ? "All required confirmations have exact Confirmed status and evidence references." : "One or more required confirmations is missing exact Confirmed status or evidence reference.",
  ),
  check(
    "boundary-statements-ready",
    "Boundary statements reject overclaiming business approval",
    boundaryStatementsReady,
    boundaryStatementsReady ? "PMF, payment, organizer income/regional rights, and legal/privacy boundaries are confirmed." : "One or more boundary statement rows is missing, overbroad, or not Confirmed.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "no-forbidden-content",
    "Filled evidence does not include forbidden business content",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden content markers found." : "Forbidden or unsafe content appears, or evidence is absent.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "BUSINESS_DECISION_READY" : "BUSINESS_DECISION_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Business Decision Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether accountable business decisions exist for a controlled trial review. It does not prove technical deployment, WeChat evidence, operations readiness, or legal/privacy approval.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-business-decision-evidence.md` from the template.",
  "- Complete approval source rows with final decision evidence, approver, date, and exact `Ready` status.",
  "- Complete decision authority rows with owner, authority basis, evidence reference, and exact `Ready` status.",
  "- Complete meeting record rows with meeting/minutes evidence, attendees, date, and exact `Ready` status.",
  "- Mark all required business decisions as exact `Approved` with approved value, evidence reference, and owner.",
  "- Bound the first-city pilot by city, owner segment, event type, included scope, excluded scope, and owner.",
  "- Provide measurable pilot success criteria.",
  "- Freeze success criteria before measurement starts.",
  "- Mark all required risk confirmations as exact `Confirmed` with evidence references.",
  "- Keep AppSecret, payment credentials, raw phone lists, sample/draft/verbal approval, payment approval, income promises, team commission, pull-head income, and production/pilot-ready claims out of the evidence.",
  "- Rerun this gate and then rerun `node .\\scripts\\trial-readiness-audit.mjs`.",
  "",
  "## Boundary",
  "",
  "Do not claim first-city controlled-trial readiness while this gate is `BUSINESS_DECISION_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Business decision status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
