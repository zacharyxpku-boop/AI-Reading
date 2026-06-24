import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-signoff-template.md");
const signoffPath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-signoff.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-signoff-gate.md");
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

const template = readFile(templatePath);
const signoff = readFile(signoffPath);

const requiredSections = [
  "Submission Metadata",
  "Required Sign-offs",
  "Approval Source Evidence",
  "Reviewer Authority Evidence",
  "Review Record Evidence",
  "Personal Data Scope",
  "Explicit Rejections",
  "Forbidden Content",
  "Approval Boundary",
  "Gate Relevance",
];

const requiredApprovedItems = [
  "Privacy policy",
  "User agreement",
  "Personal-data collection scope",
  "Member benefit wording",
  "Organizer agreement",
  "Points/contribution wording",
  "Course consultation wording",
  "PII access request/review/expiry/revocation process",
];

const requiredRejectedMechanisms = [
  "Multi-level distribution",
  "Team commission",
  "Pull-head income",
  "Permanent regional income",
  "Guaranteed return",
  "Cash-equivalent points",
  "Automatic settlement",
];

const requiredPersonalDataFields = [
  "Name",
  "Phone",
  "Business name",
  "City",
  "WeChat openid/unionid",
  "Activity registration",
  "Course lead",
  "Organizer application",
];

const requiredApprovalSourceItems = [
  "Privacy policy final URL or document",
  "User agreement final URL or document",
  "Legal reviewer identity",
  "Business owner acceptance",
  "Data protection owner acceptance",
];

const requiredReviewerAuthorityItems = [
  "Legal/privacy reviewer authority",
  "Business owner acceptance authority",
  "Data protection owner authority",
];

const requiredReviewRecordItems = [
  "Legal/privacy review meeting minutes",
  "Approved document version record",
  "Risk exception register review",
  "Sign-off change log",
];

const requiredMetadataFields = [
  "Submitted by",
  "Role",
  "Date",
  "Legal/privacy owner",
  "Review meeting",
];

const forbiddenPatterns = [
  /\bsample\b|\bexample\b|\bdraft\b|\bplaceholder\b|\btemplate only\b/i,
  /\binformal approval\b|\bverbal approval\b|\bpending legal\b|\bto be confirmed\b|\bTBC\b/i,
  /\bapprove later\b|\blegal later\b|\bcan launch first\b|\btemporary approval\b/i,
  /WeChat Pay enabled|paid membership approved|course payment approved|refund flow approved/i,
  /automatic rebate|team commission|multi-level distribution|downline|regional income/i,
  /guaranteed return|guaranteed conversion|investment return|cash-equivalent points/i,
  /\b1[3-9]\d{9}\b/,
  /\b(?:openid|unionid)\s*[:=]\s*[A-Za-z0-9_-]{8,}/i,
  /\bsession_key\s*[:=]\s*[A-Za-z0-9+/=_-]{8,}/i,
];

function markdownCells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

function hasMetadataValue(text, label) {
  return new RegExp(`^- ${label}:\\s*\\S+`, "im").test(text);
}

function itemApproved(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, decision, evidenceReference, status] = cells;
  return Boolean(
    cells.length >= 4 &&
      /^Approved$/i.test(decision) &&
      evidenceReference &&
      /approved|final|signed|reviewed|accepted|policy|agreement|evidence/i.test(evidenceReference) &&
      /^Ready$/i.test(status),
  );
}

function personalDataFieldReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, purpose, retention, accessRole, status] = cells;
  return Boolean(cells.length >= 5 && purpose && retention && accessRole && /^Ready$/i.test(status));
}

function mechanismRejected(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, decision, notes] = cells;
  return Boolean(cells.length >= 3 && /^Rejected$/i.test(decision) && notes);
}

function approvalSourceReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, reviewer, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      evidenceReference &&
      /approved|final|signed|reviewed|accepted|meeting|document|URL|evidence/i.test(evidenceReference) &&
      reviewer &&
      date &&
      /^Ready$/i.test(status),
  );
}

function reviewerAuthorityReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|sample|example|draft|placeholder|template only|informal|verbal|pending|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, reviewer, authorityBasis, evidenceReference, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      reviewer &&
      /legal owner|privacy owner|business owner|data protection owner|authorized reviewer|legal representative|general manager/i.test(authorityBasis || "") &&
      /signed|approved|authority|appointment|review|decision|evidence|meeting/i.test(evidenceReference || "") &&
      /^Ready$/i.test(status),
  );
}

function reviewRecordReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|sample|example|draft|placeholder|template only|informal|verbal|pending|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, reviewer, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      /minutes|meeting|version|register|change log|memo|signed|review|evidence/i.test(evidenceReference || "") &&
      reviewer &&
      date &&
      /^Ready$/i.test(status),
  );
}

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredSections) &&
  includesAll(template, requiredApprovedItems) &&
  includesAll(template, requiredRejectedMechanisms) &&
  includesAll(template, requiredPersonalDataFields) &&
  includesAll(template, requiredApprovalSourceItems) &&
  includesAll(template, requiredReviewerAuthorityItems) &&
  includesAll(template, requiredReviewRecordItems) &&
  includesAll(template, [
    "Do not include",
    "informal approval",
    "pending legal",
    "Authority Basis",
    "Approved document version record",
    "sample",
    "WeChat Pay",
    "automatic rebate",
    "Raw phone numbers",
  ]);
const signoffExists = Boolean(signoff);
const signoffHasNoTodos = signoffExists && !/TODO|Missing/i.test(signoff);
const metadataReady = signoffExists && requiredMetadataFields.every((label) => hasMetadataValue(signoff, label));
const approvalSourcesReady = signoffExists && requiredApprovalSourceItems.every((item) => approvalSourceReady(signoff, item));
const reviewerAuthorityEvidenceReady = signoffExists && requiredReviewerAuthorityItems.every((item) => reviewerAuthorityReady(signoff, item));
const reviewRecordEvidenceReady = signoffExists && requiredReviewRecordItems.every((item) => reviewRecordReady(signoff, item));
const allApproved = signoffExists && requiredApprovedItems.every((item) => itemApproved(signoff, item));
const personalDataScopeReady = signoffExists && requiredPersonalDataFields.every((item) => personalDataFieldReady(signoff, item));
const allRejected = signoffExists && requiredRejectedMechanisms.every((item) => mechanismRejected(signoff, item));
const hasApprover = signoffExists && /Legal\/privacy owner:\s*\S+/i.test(signoff) && /Date:\s*\S+/i.test(signoff);
const noForbiddenContent = signoffExists && !forbiddenPatterns.some((pattern) => pattern.test(signoff));
const preservesBoundaries = signoffExists && includesAll(signoff, [
  "Not approved for:",
  "WeChat Pay collection unless separately approved",
  "Paid membership unless separately approved",
  "Automatic rebate or settlement",
  "Permanent regional rights or income promises",
]);

const checks = [
  check(
    "template-ready",
    "Legal/privacy sign-off template exists and covers required sections",
    templateReady,
    templateReady ? "Template contains required sections, approval items, and rejection mechanisms." : "Template is missing or incomplete.",
  ),
  check(
    "filled-signoff-exists",
    "Filled legal/privacy sign-off exists",
    signoffExists,
    signoffExists ? "outputs/zhongcheng-wenshang-legal-privacy-signoff.md exists." : "Missing outputs/zhongcheng-wenshang-legal-privacy-signoff.md.",
  ),
  check(
    "no-placeholder-values",
    "Filled sign-off has no TODO or Missing placeholders",
    signoffHasNoTodos,
    signoffHasNoTodos ? "No TODO or Missing placeholders found." : "Filled sign-off is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitter, role, date, legal/privacy owner, and review meeting are present." : "One or more metadata fields is missing.",
  ),
  check(
    "approval-source-evidence-ready",
    "Final legal/privacy approval sources are traceable",
    approvalSourcesReady,
    approvalSourcesReady ? "Approval source rows include evidence reference, reviewer, date, and exact Ready status." : "One or more approval source rows is missing final evidence, reviewer, date, or Ready status.",
  ),
  check(
    "reviewer-authority-evidence-ready",
    "Legal/privacy reviewers and owners have traceable authority",
    reviewerAuthorityEvidenceReady,
    reviewerAuthorityEvidenceReady ? "Reviewer authority rows include reviewer, authority basis, evidence reference, and exact Ready status." : "One or more reviewer authority rows is missing reviewer, authority basis, evidence reference, or exact Ready status.",
  ),
  check(
    "review-record-evidence-ready",
    "Legal/privacy review records are traceable",
    reviewRecordEvidenceReady,
    reviewRecordEvidenceReady ? "Review record rows include evidence reference, reviewer, date, and exact Ready status." : "One or more review record rows is missing evidence reference, reviewer, date, or exact Ready status.",
  ),
  check(
    "required-approvals",
    "All required sign-off items are approved with evidence references",
    allApproved,
    allApproved ? "All required sign-off rows have Decision=Approved, a non-empty evidence reference, and Status=Ready." : "One or more required sign-off rows is missing Approved decision, evidence reference, or Ready status.",
  ),
  check(
    "personal-data-scope-ready",
    "Personal data scope rows are complete and ready",
    personalDataScopeReady,
    personalDataScopeReady ? "All personal data rows include purpose, retention, access role, and Ready status." : "One or more personal data rows is missing purpose, retention, access role, or Ready status.",
  ),
  check(
    "risky-mechanisms-rejected",
    "All risky mechanisms are explicitly rejected",
    allRejected,
    allRejected ? "All risky mechanisms have Decision=Rejected with notes." : "One or more risky mechanisms is missing Rejected decision or notes.",
  ),
  check(
    "no-forbidden-content",
    "Filled sign-off does not contain informal approval, sample evidence, raw PII, payment approval, or prohibited benefit claims",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden legal/privacy sign-off patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
  check(
    "accountable-owner",
    "Accountable legal/privacy owner and date are present",
    hasApprover,
    hasApprover ? "Legal/privacy owner and date are present." : "Legal/privacy owner or date is missing.",
  ),
  check(
    "approval-boundary",
    "Approval boundary preserves payment and regional-benefit restrictions",
    preservesBoundaries,
    preservesBoundaries ? "Boundary language is present." : "Required payment, settlement, and regional-benefit boundary language is missing.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "LEGAL_PRIVACY_SIGNOFF_READY" : "LEGAL_PRIVACY_SIGNOFF_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Legal And Privacy Sign-off Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether the legal/privacy sign-off evidence is complete enough for a controlled trial review. It is not legal advice and does not replace an accountable legal/privacy owner.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` from the template.",
  "- Complete metadata and approval-source rows with final document references, reviewer, date, and exact `Ready` status.",
  "- Complete reviewer authority rows with reviewer, authority basis, evidence reference, and exact `Ready` status.",
  "- Complete review record rows with minutes/version/register/change-log evidence, reviewer, date, and exact `Ready` status.",
  "- Mark all required sign-off items as `Approved` with evidence references and exact `Ready` status.",
  "- Complete every personal-data scope row with purpose, retention, access role, and exact `Ready` status.",
  "- Mark all risky mechanisms as `Rejected` with notes.",
  "- Keep sample, draft, verbal, informal, pending, raw PII, payment approval, and prohibited benefit wording out of the sign-off file.",
  "- Keep payment, paid membership, automatic settlement, and permanent regional rights outside approval unless separately reviewed.",
  "- Rerun this gate and then rerun `node .\\scripts\\trial-readiness-audit.mjs`.",
  "",
  "## Boundary",
  "",
  "Do not collect real owner personal data or claim controlled-trial readiness while this gate is `LEGAL_PRIVACY_SIGNOFF_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Legal/privacy sign-off status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
