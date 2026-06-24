import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const enforce = process.argv.includes("--enforce");

const evidenceFile = path.join(outputsDir, "zhongcheng-wenshang-wechat-trial-evidence.md");
const templateFile = path.join(outputsDir, "zhongcheng-wenshang-wechat-trial-evidence-template-v2.md");
const screenshotManifestGateFile = path.join(outputsDir, "zhongcheng-wenshang-wechat-screenshot-manifest-gate.md");
const reportFile = path.join(outputsDir, "zhongcheng-wenshang-wechat-evidence-gate.md");

function readIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, status, evidence, requiredForTrial = true) {
  return { id, label, status, evidence, requiredForTrial };
}

function countMatches(text, pattern) {
  return [...text.matchAll(pattern)].length;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const evidence = readIfExists(evidenceFile);
const template = readIfExists(templateFile);
const screenshotManifestGate = readIfExists(screenshotManifestGateFile);
const hasEvidence = Boolean(evidence);
const isTemplateOnly = evidence.includes("TEMPLATE_NOT_FILLED") || evidence.includes("TODO");
const requiredStatement = "This is not production-ready unless all hard stop conditions are cleared.";
const requiredFlowIds = Array.from({ length: 18 }, (_, index) => `F${String(index + 1).padStart(2, "0")}`);
const requiredHardStopLabels = [
  "Real AppID is used when claiming WeChat login success",
  "`/auth/wechat-login` does not return 501 for real login test",
  "Backend `/health` shows non-memory repository for real user data",
  "Data source does not show MOCK during API verification",
  "Member token cannot perform operator actions",
  "No phone/openid/unionid appears in public screenshots, logs, or docs",
  "Environment gate was run",
  "Backend gate was run",
];
const requiredTemplateMarkers = [
  "F17",
  "PII access request is recorded but does not grant full export",
  "F18",
  "Data deletion/correction/withdrawal request is recorded and manually reviewed",
];
const screenshotRefs = countMatches(evidence, /screenshot\s*:\s*\S+/gi);
const passRows = countMatches(evidence, /\|\s*F\d+\s*\|[^|\n]+\|\s*PASS\s*\|/gi);
const missingPassFlowIds = requiredFlowIds.filter((flowId) => {
  const pattern = new RegExp(`\\|\\s*${flowId}\\s*\\|[^|\\n]+\\|\\s*PASS\\s*\\|`, "i");
  return !pattern.test(evidence);
});
const missingHardStopLabels = requiredHardStopLabels.filter((label) => {
  const pattern = new RegExp(`\\|\\s*${escapeRegExp(label)}\\s*\\|\\s*PASS\\s*\\|`, "i");
  return !pattern.test(evidence);
});
const hasReadyConclusion = evidence.includes("READY_FOR_CONTROLLED_WECHAT_TRIAL");
const hasNotReadyConclusion = evidence.includes("NOT_READY_FOR_REAL_PILOT") || evidence.includes("INTERNAL_TECHNICAL_PREVIEW_ONLY");
const hasGateResults =
  evidence.includes("TRIAL_BACKEND_READY") ||
  evidence.includes("TRIAL_BACKEND_NOT_READY") ||
  evidence.includes("TRIAL_ENVIRONMENT_READY") ||
  evidence.includes("TRIAL_ENVIRONMENT_NOT_READY");
const hasRepositoryMode = /Repository mode:\s*(postgres|memory)/i.test(evidence) || /Backend repository mode:\s*(postgres|memory)/i.test(evidence);
const screenshotManifestReady = screenshotManifestGate.includes("WECHAT_SCREENSHOT_MANIFEST_READY");
const hasBannedPiiLeak =
  /1[3-9]\d{9}/.test(evidence) ||
  /openid\s*[:=]\s*[A-Za-z0-9_-]{8,}/i.test(evidence) ||
  /unionid\s*[:=]\s*[A-Za-z0-9_-]{8,}/i.test(evidence);

const checks = [
  check(
    "evidence-file",
    "Filled evidence file exists",
    hasEvidence ? "PASS" : "FAIL",
    hasEvidence ? "outputs/zhongcheng-wenshang-wechat-trial-evidence.md exists." : "Filled evidence file is missing.",
  ),
  check(
    "template-v2",
    "Stable evidence template exists and covers privacy governance flows",
    template && requiredTemplateMarkers.every((marker) => template.includes(marker)) ? "PASS" : "FAIL",
    template
      ? "outputs/zhongcheng-wenshang-wechat-trial-evidence-template-v2.md exists and includes PII access plus data rights request evidence rows."
      : "Stable evidence template is missing.",
    false,
  ),
  check(
    "not-template",
    "Evidence is not an unfilled template",
    hasEvidence && !isTemplateOnly ? "PASS" : "FAIL",
    hasEvidence ? (isTemplateOnly ? "Evidence still contains TODO or TEMPLATE_NOT_FILLED." : "Evidence appears filled.") : "No evidence file to inspect.",
  ),
  check(
    "screenshot-count",
    "At least 10 non-empty screenshot references",
    screenshotRefs >= 10 ? "PASS" : "FAIL",
    `Found ${screenshotRefs} non-empty screenshot references.`,
  ),
  check(
    "screenshot-manifest",
    "Screenshot manifest structural gate is ready",
    screenshotManifestReady ? "PASS" : "FAIL",
    screenshotManifestReady
      ? "outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md says WECHAT_SCREENSHOT_MANIFEST_READY."
      : "Missing or not-ready screenshot manifest structural gate.",
    false,
  ),
  check(
    "flow-pass-count",
    "Required flow rows are marked PASS without gaps",
    missingPassFlowIds.length === 0 ? "PASS" : "FAIL",
    missingPassFlowIds.length === 0
      ? `All ${requiredFlowIds.length} required flow IDs are marked PASS.`
      : `Found ${passRows} required flow PASS rows; missing PASS for: ${missingPassFlowIds.join(", ")}.`,
  ),
  check(
    "hard-stop-confirmation",
    "Hard stop confirmations are marked PASS without gaps",
    missingHardStopLabels.length === 0 ? "PASS" : "FAIL",
    missingHardStopLabels.length === 0
      ? `All ${requiredHardStopLabels.length} hard stop confirmations are marked PASS.`
      : `Missing hard stop PASS for: ${missingHardStopLabels.join("; ")}.`,
  ),
  check(
    "gate-results",
    "Environment/backend gate results are recorded",
    hasGateResults ? "PASS" : "FAIL",
    hasGateResults ? "Evidence includes trial environment/backend gate status." : "Missing trial environment/backend gate status.",
  ),
  check(
    "repository-mode",
    "Repository mode is recorded",
    hasRepositoryMode ? "PASS" : "FAIL",
    hasRepositoryMode ? "Evidence records repository mode." : "Missing repository mode evidence.",
  ),
  check(
    "required-statement",
    "Required non-production statement exists",
    evidence.includes(requiredStatement) ? "PASS" : "FAIL",
    evidence.includes(requiredStatement) ? "Required statement found." : "Missing required non-production statement.",
    false,
  ),
  check(
    "no-pii-leak",
    "No obvious phone/openid/unionid leak",
    hasBannedPiiLeak ? "FAIL" : "PASS",
    hasBannedPiiLeak ? "Evidence appears to contain raw phone/openid/unionid." : "No obvious phone/openid/unionid pattern found.",
  ),
  check(
    "conclusion-present",
    "Final conclusion is present",
    hasReadyConclusion || hasNotReadyConclusion ? "PASS" : "FAIL",
    hasReadyConclusion || hasNotReadyConclusion ? "Final conclusion found." : "Missing final evidence conclusion.",
  ),
];

const hardFailures = checks.filter((entry) => entry.requiredForTrial && entry.status === "FAIL");
const status = hardFailures.length === 0 ? "WECHAT_EVIDENCE_READY" : "WECHAT_EVIDENCE_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang WeChat Evidence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks the written WeChat DevTools/phone evidence package. It cannot open WeChat DevTools, inspect real devices, or verify screenshot pixels.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required To Clear This Gate",
  "",
  "- Fill `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` from a real DevTools or phone run.",
  "- Include at least 10 non-empty screenshot references.",
  "- Mark every hard stop confirmation PASS.",
  `- Mark every required flow ${requiredFlowIds[0]}-${requiredFlowIds.at(-1)} PASS or explicitly keep the final conclusion as not ready.`,
  "- Record trial environment/backend gate results and repository mode.",
  "- Redact phone numbers, openid, unionid, secrets, and access tokens.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportFile, `${lines.join("\n")}\n`, "utf8");

console.log(`WeChat evidence status: ${status}`);
console.log(`Report: ${reportFile}`);

if (enforce && hardFailures.length > 0) {
  console.error(`Hard failures: ${hardFailures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
