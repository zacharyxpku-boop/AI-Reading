import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-operations-first-event-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-operations-first-event-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-operations-first-event-gate.md");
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

function eventPlanRowApproved(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, approvedValue, evidenceReference, status] = cells;
  return Boolean(cells.length >= 4 && approvedValue && evidenceReference && /^Approved$/i.test(status));
}

function sopRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, status] = cells;
  return Boolean(cells.length >= 3 && evidenceReference && /^Ready$/i.test(status));
}

function boundaryRowConfirmed(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, status, evidenceReference] = cells;
  return Boolean(cells.length >= 3 && /^Confirmed$/i.test(status) && evidenceReference);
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
  "Event Plan",
  "Seed Owner List Evidence",
  "Scripts And SOPs",
  "Compliance Boundary",
  "Forbidden Content",
  "Gate Relevance",
];

const eventPlanItems = [
  "Event topic",
  "Owner pain point",
  "Venue",
  "Host",
  "Date and time",
  "Capacity",
  "Target owner segment",
  "Invitation channel",
];

const sopItems = [
  "Invitation script",
  "Registration confirmation script",
  "Check-in SOP",
  "Course-lead follow-up SOP",
  "Organizer candidate criteria",
  "24-hour follow-up owner assignment",
];

const complianceBoundaries = [
  "No income promise in invitation script",
  "No automatic rebate wording",
  "No team commission wording",
  "No permanent regional income wording",
  "No raw phone list in evidence package",
];

const forbiddenPatterns = [
  /\b1[3-9]\d{9}\b/,
  /raw phone|phone list attached|unredacted phone|unredacted/i,
  /guaranteed income|income promise|permanent regional income|regional income|保底|收益承诺|永久区域收益/,
  /automatic rebate|auto rebate|cash rebate|自动返利|返钱|佣金返现/,
  /team commission|multi-level distribution|downline|团队佣金|多级分销|拉人头/,
  /investment return|guaranteed conversion|保本回报|投资回报|保证成交/,
  /WeChat Pay screenshot|payment screenshot|paid membership purchase|微信支付截图|付费会员购买/,
  /cash-equivalent points|points equal cash|积分等同现金|积分可提现/,
];

const templateReady = Boolean(template) && includesAll(template, requiredTemplateSections) && includesAll(template, eventPlanItems) && includesAll(template, sopItems) && includesAll(template, complianceBoundaries);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Trial city", "Event owner"].every((label) => hasMetadataValue(evidence, label));
const eventPlanReady = evidenceExists && eventPlanItems.every((item) => eventPlanRowApproved(evidence, item));
const seedListReady =
  evidenceExists &&
  hasPositiveNumber(evidence, "Total target owners") &&
  hasPositiveNumber(evidence, "Restaurant owners count") &&
  hasPositiveNumber(evidence, "Hotel owners count") &&
  includesAll(evidence, ["City / district coverage:", "Source of list:", "Consent or outreach basis:", "Redacted evidence reference:"]) &&
  !/raw phone|phone list attached|unredacted/i.test(evidence);
const sopReady = evidenceExists && sopItems.every((item) => sopRowReady(evidence, item));
const boundariesConfirmed = evidenceExists && complianceBoundaries.every((item) => boundaryRowConfirmed(evidence, item));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent = evidenceExists && !forbiddenPatterns.some((pattern) => pattern.test(evidence));

const checks = [
  check(
    "template-ready",
    "Operations first-event evidence template exists and covers required sections",
    templateReady,
    templateReady ? "Template contains required event, seed list, SOP, and compliance sections." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled operations first-event evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-operations-first-event-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-operations-first-event-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitted by, role, date, trial city, and event owner are present." : "Submission metadata is missing.",
  ),
  check(
    "event-plan-approved",
    "Event plan items are approved with evidence references",
    eventPlanReady,
    eventPlanReady ? "All event plan rows include approved value, evidence reference, and exact Approved status." : "One or more event plan rows is missing approved value, evidence reference, or exact Approved status.",
  ),
  check(
    "seed-list-redacted",
    "Seed owner list evidence is counted, segmented, and redacted",
    seedListReady,
    seedListReady ? "Seed list counts and redacted evidence references are present." : "Seed owner list counts or redaction evidence are missing, or raw phone wording appears.",
  ),
  check(
    "sops-ready",
    "Scripts and SOPs are ready with evidence references",
    sopReady,
    sopReady ? "All required scripts and SOP rows include evidence reference and exact Ready status." : "One or more script/SOP rows is missing evidence reference or exact Ready status.",
  ),
  check(
    "boundaries-confirmed",
    "Compliance boundaries are confirmed with evidence references",
    boundariesConfirmed,
    boundariesConfirmed ? "All compliance boundaries include exact Confirmed status and evidence reference." : "One or more compliance boundary rows is missing exact Confirmed status or evidence reference.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "no-forbidden-content",
    "Filled evidence does not include raw PII, income promises, rebate, commission, payment, or cash-equivalent claims",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden operations evidence patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OPERATIONS_FIRST_EVENT_READY" : "OPERATIONS_FIRST_EVENT_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Operations First Event Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether operations has enough first-city, first-event evidence for a controlled trial review. It does not prove WeChat, backend, legal/privacy, or source-control readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` from the template.",
  "- Mark event plan rows as exact `Approved` with approved values and evidence references.",
  "- Provide seed owner counts and segmentation without raw phone lists.",
  "- Mark scripts and SOP rows as exact `Ready` with evidence references.",
  "- Mark compliance boundary rows as exact `Confirmed` with evidence references.",
  "- Keep raw phone numbers, unredacted owner lists, income promises, automatic rebate, team commission, permanent regional income, payment screenshots, paid membership purchase, and cash-equivalent points out of the file.",
  "- Rerun this gate and then rerun `node .\\scripts\\trial-readiness-audit.mjs`.",
  "",
  "## Boundary",
  "",
  "Do not invite real restaurant or hotel owners into a controlled trial while this gate is `OPERATIONS_FIRST_EVENT_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Operations first-event status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
