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

function rowStatus(text, item, expected) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  return Boolean(line && new RegExp(`\\|\\s*${expected}\\s*\\|`, "i").test(line) && !/TODO|Missing/i.test(line));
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
  "Required Business Decisions",
  "Pilot Success Criteria",
  "Required Confirmations",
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

const templateReady = Boolean(template) && includesAll(template, requiredTemplateSections) && includesAll(template, requiredDecisions) && includesAll(template, requiredConfirmations);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Review meeting", "Related review packet"].every((label) => hasMetadataValue(evidence, label));
const decisionsApproved = evidenceExists && requiredDecisions.every((item) => rowStatus(evidence, item, "Approved"));
const confirmationsReady = evidenceExists && requiredConfirmations.every((item) => rowStatus(evidence, item, "Confirmed"));
const successCriteriaReady =
  evidenceExists &&
  ["Trial city", "Trial period", "Required follow-up SLA", "PMF review date"].every((label) => hasMetadataValue(evidence, label)) &&
  ["Target owner cohort size", "Target event count", "Target registration count", "Target attendance count", "Target course-lead count"].every((label) => hasPositiveNumber(evidence, label));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent =
  evidenceExists &&
  !/AppSecret|payment account credentials|raw phone|guaranteed income|team commission|pull-head income|production-ready/i.test(evidence);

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
    "decisions-approved",
    "Required business decisions are approved",
    decisionsApproved,
    decisionsApproved ? "All required business decision rows are marked Approved." : "One or more required business decision rows is not marked Approved.",
  ),
  check(
    "success-criteria-ready",
    "Pilot success criteria are specific and measurable",
    successCriteriaReady,
    successCriteriaReady ? "Trial city, period, cohort, event, registration, attendance, course-lead, SLA, and PMF review criteria are present." : "One or more pilot success criteria is missing or not numeric where required.",
  ),
  check(
    "confirmations-ready",
    "Required risk confirmations are confirmed",
    confirmationsReady,
    confirmationsReady ? "All required confirmations are marked Confirmed." : "One or more required confirmations is not marked Confirmed.",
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
  "- Mark all required business decisions as `Approved`.",
  "- Provide measurable pilot success criteria.",
  "- Mark all required risk confirmations as `Confirmed`.",
  "- Keep AppSecret, payment credentials, raw phone lists, income promises, team commission, pull-head income, and production-ready claims out of the evidence.",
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
