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
  "Event Plan",
  "Seed Owner List Evidence",
  "Scripts And SOPs",
  "Compliance Boundary",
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

const templateReady = Boolean(template) && includesAll(template, requiredTemplateSections) && includesAll(template, eventPlanItems) && includesAll(template, sopItems) && includesAll(template, complianceBoundaries);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Trial city", "Event owner"].every((label) => hasMetadataValue(evidence, label));
const eventPlanReady = evidenceExists && eventPlanItems.every((item) => rowStatus(evidence, item, "Approved"));
const seedListReady =
  evidenceExists &&
  hasPositiveNumber(evidence, "Total target owners") &&
  hasPositiveNumber(evidence, "Restaurant owners count") &&
  hasPositiveNumber(evidence, "Hotel owners count") &&
  includesAll(evidence, ["City / district coverage:", "Source of list:", "Consent or outreach basis:", "Redacted evidence reference:"]) &&
  !/raw phone|phone list attached|unredacted/i.test(evidence);
const sopReady = evidenceExists && sopItems.every((item) => rowStatus(evidence, item, "Ready"));
const boundariesConfirmed = evidenceExists && complianceBoundaries.every((item) => rowStatus(evidence, item, "Confirmed"));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);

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
    "Event plan items are approved",
    eventPlanReady,
    eventPlanReady ? "All event plan rows are marked Approved." : "One or more event plan rows is not marked Approved.",
  ),
  check(
    "seed-list-redacted",
    "Seed owner list evidence is counted, segmented, and redacted",
    seedListReady,
    seedListReady ? "Seed list counts and redacted evidence references are present." : "Seed owner list counts or redaction evidence are missing, or raw phone wording appears.",
  ),
  check(
    "sops-ready",
    "Scripts and SOPs are ready",
    sopReady,
    sopReady ? "All required scripts and SOP rows are marked Ready." : "One or more script/SOP rows is not marked Ready.",
  ),
  check(
    "boundaries-confirmed",
    "Compliance boundaries are confirmed",
    boundariesConfirmed,
    boundariesConfirmed ? "All compliance boundaries are marked Confirmed." : "One or more compliance boundary rows is not marked Confirmed.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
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
  "- Mark event plan rows as `Approved` with evidence references.",
  "- Provide seed owner counts and segmentation without raw phone lists.",
  "- Mark scripts and SOP rows as `Ready`.",
  "- Mark compliance boundary rows as `Confirmed`.",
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
