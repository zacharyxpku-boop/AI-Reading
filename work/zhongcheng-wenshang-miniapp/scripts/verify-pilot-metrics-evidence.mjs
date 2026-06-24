import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-pilot-metrics-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-pilot-metrics-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-pilot-metrics-evidence-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredTemplateSections = [
  "Submission Metadata",
  "Pre-Measurement Approval",
  "Metric Definitions",
  "Source Export References",
  "Required Gate Results",
  "Required Command Outputs",
  "Forbidden Evidence",
  "PMF Review Boundary",
  "Decision Boundary",
];

const requiredMetrics = [
  "Qualified owner registrations",
  "Attendance rate",
  "Course lead rate",
  "24-hour follow-up completion",
  "Manual conversion count",
  "Attribution coverage",
  "Organizer candidate count",
  "PMF learning signal",
];

const requiredGates = [
  ["Business decision gate", "BUSINESS_DECISION_READY"],
  ["Technical deployment evidence gate", "TECHNICAL_DEPLOYMENT_EVIDENCE_READY"],
  ["Operations first-event gate", "OPERATIONS_FIRST_EVENT_READY"],
  ["Legal/privacy sign-off gate", "LEGAL_PRIVACY_SIGNOFF_READY"],
  ["Data protection evidence gate", "DATA_PROTECTION_EVIDENCE_READY"],
];

const requiredCommandOutputs = [
  ["node .\\scripts\\verify-business-decision-evidence.mjs", "BUSINESS_DECISION_READY"],
  ["node .\\scripts\\verify-operations-first-event.mjs", "OPERATIONS_FIRST_EVENT_READY"],
  ["node .\\scripts\\verify-legal-privacy-signoff.mjs", "LEGAL_PRIVACY_SIGNOFF_READY"],
  ["node .\\scripts\\verify-data-protection-evidence.mjs", "DATA_PROTECTION_EVIDENCE_READY"],
  ["node .\\scripts\\verify-pilot-metrics-evidence.mjs", "PILOT_METRICS_EVIDENCE_READY"],
];

const forbiddenPatterns = [
  /localhost|127\.0\.0\.1|local mock|mock data|staff-only rehearsal/i,
  /\b1[3-9]\d{9}\b/,
  /\b(?:openid|unionid)\s*[:=]\s*[A-Za-z0-9_-]{8,}/i,
  /\bsession_key\s*[:=]\s*[A-Za-z0-9+/=_-]{8,}/i,
  /team commission|automatic rebate|regional income|guaranteed conversion|investment return/i,
  /WeChat Pay screenshot|payment screenshot|paid membership purchase/i,
  /sample only|template only|draft|pending metrics|not reviewed|not exported|to be confirmed|TBC/i,
  /screenshot only|manual note only|rehearsal only|mock registration|fake attendance|fake conversion|fake attribution/i,
];

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function hasMetadataValue(text, label) {
  return new RegExp(`^- ${label}:\\s*\\S+`, "im").test(text);
}

function markdownCells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

function metricRowReady(text, metric) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${metric} |`));
  if (!line) return false;
  if (/TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, definition, sourceOfTruth, denominator, target, currentBaseline, exclusionRule, status] = cells;
  return Boolean(
    cells.length === 8 &&
      definition &&
      sourceOfTruth &&
      denominator &&
      target &&
      currentBaseline &&
      exclusionRule &&
      /^Ready$/i.test(status),
  );
}

function gateActualResult(text, gate, expected) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${gate} |`));
  if (!line || /TODO|Missing|UNKNOWN/i.test(line)) return false;
  const cells = markdownCells(line);
  const actualResult = cells[2] ?? "";
  return actualResult === `\`${expected}\`` || actualResult === expected;
}

function positiveNumberTarget(text, metric) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${metric} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const target = Number(String(cells[4] || "").replace(/%$/, ""));
  return Number.isFinite(target) && target > 0;
}

function sourceExportRowReady(text, metric) {
  const line = text
    .split(/\r?\n/)
    .filter((entry) => entry.startsWith(`| ${metric} |`))
    .find((entry) => markdownCells(entry).length === 6);
  if (!line || /TODO|Missing|screenshot only|manual edit/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, exportReference, productionSource, reviewer, redactionStatus, status] = cells;
  return Boolean(
    cells.length === 6 &&
      exportReference &&
      /export|query|report|snapshot|evidence|artifact/i.test(exportReference) &&
      /production|deployed API|PostgreSQL|approved export|approved operations system/i.test(productionSource || "") &&
      reviewer &&
      /^Redacted$/i.test(redactionStatus || "") &&
      /^Ready$/i.test(status || ""),
  );
}

function commandOutputReady(text, command, expectedStatus) {
  const escapedCommand = command.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const blockPattern = new RegExp(`\`\`\`text\\s*${escapedCommand}([\\s\\S]*?)\`\`\``, "i");
  const match = text.match(blockPattern);
  if (!match) return false;
  const body = match[1] || "";
  return Boolean(
    !/TODO|Missing|UNKNOWN|sample only|template only|draft|pending|TBC/i.test(body) &&
      body.includes(expectedStatus) &&
      /Report:\s*outputs\/zhongcheng-wenshang-|Report:\s*[A-Za-z]:\\/i.test(body) &&
      /Generated at:|status:/i.test(body),
  );
}

function pmfBoundaryReady(text) {
  return (
    evidenceExists &&
    [
      ["PMF conclusion", "Not claimed by metrics evidence alone"],
      ["Payment validation", "Not claimed"],
      ["Organizer qualification", "Not claimed"],
      ["Production readiness", "Not claimed"],
    ].every(([label, expected]) => {
      const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${label} |`));
      if (!line || /TODO|Missing/i.test(line)) return false;
      const cells = markdownCells(line);
      return (cells[1] || "") === expected && /^Ready$/i.test(cells[2] || "");
    })
  );
}

const template = readFile(templatePath);
const evidence = readFile(evidencePath);

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, requiredMetrics) &&
  requiredGates.every(([, expected]) => template.includes(expected)) &&
  requiredCommandOutputs.every(([command, expected]) => template.includes(command) && template.includes(expected)) &&
  includesAll(template, [
    "Target freeze date",
    "Production Source",
    "Redaction Status",
    "Generated at:",
    "Report:",
    "PMF conclusion",
    "Local mock data",
    "Raw phone numbers",
    "team commission",
    "Decision Boundary",
  ]);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  [
    "Submitted by",
    "Role",
    "Date",
    "Trial city",
    "Measurement window",
    "Business owner reviewer",
    "Operations reviewer",
    "Technical reviewer",
    "Legal/privacy reviewer",
  ].every((label) => hasMetadataValue(evidence, label));
const preMeasurementApprovalReady =
  evidenceExists &&
  [
    "Approval date",
    "Target freeze date",
    "Metrics owner",
    "Data export reviewer",
    "PMF review owner",
  ].every((label) => hasMetadataValue(evidence, label));
const metricsReady = evidenceExists && requiredMetrics.every((metric) => metricRowReady(evidence, metric));
const targetsReady = evidenceExists && requiredMetrics.every((metric) => positiveNumberTarget(evidence, metric));
const sourceExportsReady = evidenceExists && requiredMetrics.every((metric) => sourceExportRowReady(evidence, metric));
const gateResultsReady = evidenceExists && requiredGates.every(([gate, expected]) => gateActualResult(evidence, gate, expected));
const commandOutputsReady = evidenceExists && requiredCommandOutputs.every(([command, expected]) => commandOutputReady(evidence, command, expected));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent = evidenceExists && !forbiddenPatterns.some((pattern) => pattern.test(evidence));
const noPmfOverclaim = pmfBoundaryReady(evidence);

const checks = [
  check(
    "template-ready",
    "Pilot metrics evidence template exists and covers required metric controls",
    templateReady,
    templateReady ? "Template covers metadata, metric definitions, required gates, commands, forbidden evidence, and decision boundary." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled pilot metrics evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-pilot-metrics-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-pilot-metrics-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata and reviewers are complete",
    metadataReady,
    metadataReady ? "Submitter, city, window, and reviewer fields are present." : "Submission metadata is missing.",
  ),
  check(
    "pre-measurement-approval-ready",
    "Metric targets were approved and frozen before measurement started",
    preMeasurementApprovalReady,
    preMeasurementApprovalReady ? "Approval date, target freeze date, metrics owner, export reviewer, and PMF review owner are present." : "Pre-measurement approval fields are missing.",
  ),
  check(
    "metrics-ready",
    "All pilot metrics define source, denominator, target, baseline, exclusions, and exact Ready status",
    metricsReady,
    metricsReady ? "All required metric rows include definition, source of truth, denominator, target, baseline, exclusion rule, and exact Ready status." : "One or more metric rows is missing required fields or exact Ready status.",
  ),
  check(
    "targets-ready",
    "All pilot metric targets are numeric and positive",
    targetsReady,
    targetsReady ? "All metric targets are numeric and positive." : "One or more metric targets is missing, non-numeric, or zero.",
  ),
  check(
    "source-exports-ready",
    "All metrics have redacted production export or approved source references",
    sourceExportsReady,
    sourceExportsReady ? "Every metric has an export reference, production source, reviewer, redaction status, and exact Ready status." : "One or more source export rows is missing, local-only, screenshot-only, manually edited, unredacted, or not Ready.",
  ),
  check(
    "gate-results-ready",
    "Required business, technical, operations, legal, and data-protection gates passed",
    gateResultsReady,
    gateResultsReady ? "Required gate rows contain the required ready labels." : "One or more required gate rows is missing or not ready.",
  ),
  check(
    "command-outputs-ready",
    "Required verification command outputs include expected status and report paths",
    commandOutputsReady,
    commandOutputsReady ? "All required command output blocks include expected status, report path, and generated/status metadata." : "One or more command output blocks is missing expected status, report path, generated/status metadata, or still contains placeholder wording.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "no-forbidden-content",
    "Filled evidence does not use mock, staff-only, raw PII, payment, or prohibited benefit claims",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden pilot metric evidence patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
  check(
    "no-pmf-overclaim",
    "Filled evidence explicitly refuses PMF, payment, organizer, and production-readiness overclaims",
    noPmfOverclaim,
    noPmfOverclaim ? "PMF, payment validation, organizer qualification, and production readiness are explicitly not claimed by the metrics packet alone." : "PMF boundary rows are missing, incomplete, or overclaim readiness.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "PILOT_METRICS_EVIDENCE_READY" : "PILOT_METRICS_EVIDENCE_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Pilot Metrics Evidence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether a real first-city pilot measurement plan and metric evidence have been accepted. It does not calculate metrics from production systems or approve a pilot by itself.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` from the template.",
  "- Define the first-city measurement window, reviewer owners, pre-measurement approval, metric denominators, targets, baselines, and exclusion rules.",
  "- Add one redacted production export or approved operations-source reference per metric; screenshot-only, local-only, or manually edited numbers cannot pass.",
  "- Mark every metric row as exact `Ready` only with definition, source of truth, denominator, target, baseline, exclusion rule, and accepted business, operations, technical, legal, and data-protection evidence.",
  "- Record `BUSINESS_DECISION_READY`, `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`, `OPERATIONS_FIRST_EVENT_READY`, `LEGAL_PRIVACY_SIGNOFF_READY`, and `DATA_PROTECTION_EVIDENCE_READY`.",
  "- Paste command output summaries that include the expected status, report path, and generated/status metadata; command labels alone do not pass.",
  "- Keep PMF conclusion, payment validation, organizer qualification, and production readiness as not claimed by the metrics packet alone.",
  "- Keep local mock data, staff-only rehearsal, sample-only/template-only/draft/pending metrics, screenshot-only/manual-note-only/rehearsal-only proof, fake registrations, fake attendance, fake conversions, fake attribution, raw PII, payment screenshots, and prohibited benefit wording out of the file.",
  "",
  "## Boundary",
  "",
  "Do not claim PMF, pilot success, paid-course validation, organizer qualification, or production readiness while this gate is `PILOT_METRICS_EVIDENCE_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Pilot metrics evidence status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
