import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-wechat-platform-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-wechat-platform-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-wechat-platform-evidence-gate.md");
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

function hasMetadataValue(text, label) {
  return new RegExp(`^- ${label}:\\s*\\S+`, "im").test(text);
}

function markdownCells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

function rowStatus(text, item, expected) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  return Boolean(line && new RegExp(`\\|\\s*${expected}\\s*\\|`, "i").test(line) && !/TODO|Missing/i.test(line));
}

function platformRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, redactedValueOrReference, evidenceFile, status] = cells;
  return Boolean(
    cells.length >= 4 &&
      redactedValueOrReference &&
      evidenceFile &&
      /^Ready$/i.test(status),
  );
}

function rowStatusAny(text, item, expectedValues) {
  return expectedValues.some((expected) => rowStatus(text, item, expected));
}

function gateActualResult(text, gate, expected) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${gate} |`));
  if (!line || /TODO|Missing|UNKNOWN/i.test(line)) return false;
  const cells = markdownCells(line);
  const actualResult = cells[2] ?? "";
  return actualResult === `\`${expected}\`` || actualResult === expected;
}

const template = readFile(templatePath);
const evidence = readFile(evidencePath);

const requiredTemplateSections = [
  "Submission Metadata",
  "Platform Evidence",
  "Required Commands",
  "Required Gate Results",
  "Redaction Checklist",
  "Forbidden Content",
];

const platformItems = [
  "Enterprise Mini Program AppID ownership approved",
  "Mini Program category/service category confirmed",
  "Mini Program name/logo/basic info submitted or approved",
  "Request legal domain configured for production HTTPS API",
  "Upload/download/socket domains reviewed as not needed or configured",
  "ICP/domain ownership/HTTPS certificate evidence",
  "Privacy protection guide configured in WeChat platform",
  "User agreement URL approved",
  "Privacy policy URL approved",
  "Developer and tester roles configured",
  "WeChat DevTools upload version recorded",
  "WeChat Pay disabled for first release or separately approved",
];

const requiredCommands = [
  "node .\\scripts\\verify-trial-environment.mjs",
  "node .\\scripts\\verify-wechat-evidence.mjs",
  "node .\\scripts\\verify-legal-privacy-signoff.mjs",
  "node .\\scripts\\verify-business-decision-evidence.mjs",
  "node .\\scripts\\verify-wechat-platform-evidence.mjs",
];

const requiredGates = [
  ["Business decision gate", "BUSINESS_DECISION_READY"],
  ["Miniapp environment gate", "TRIAL_ENVIRONMENT_READY"],
  ["WeChat DevTools/phone evidence gate", "WECHAT_EVIDENCE_READY"],
  ["Legal/privacy sign-off gate", "LEGAL_PRIVACY_SIGNOFF_READY"],
];

const redactionItems = [
  "WeChat AppSecret",
  "Access token",
  "session_key",
  "OpenID / UnionID",
  "Private account phone/email",
  "Merchant ID or payment credentials",
  "Raw tester personal data",
];

const forbiddenPatterns = [
  /WECHAT_APP_SECRET\s*=\s*\S+/i,
  /appsecret\s*[:=]\s*[A-Za-z0-9._-]{12,}/i,
  /access[_-]?token\s*[:=]\s*[A-Za-z0-9._-]{12,}/i,
  /session_key\s*[:=]\s*[A-Za-z0-9+/=_-]{8,}/i,
  /(?:openid|unionid)\s*[:=]\s*[A-Za-z0-9_-]{8,}/i,
  /\b1[3-9]\d{9}\b/,
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  /mch[_-]?id\s*[:=]\s*\d{6,}/i,
  /api[_-]?v3[_-]?key\s*[:=]\s*\S+/i,
  /-----BEGIN (?:PRIVATE KEY|RSA PRIVATE KEY|EC PRIVATE KEY)-----/,
  /touristappid|localhost|127\.0\.0\.1/i,
];

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, platformItems) &&
  includesAll(template, requiredCommands) &&
  requiredGates.every(([, expected]) => template.includes(expected)) &&
  includesAll(template, redactionItems);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "WeChat Mini Program account", "Related AppID", "Related upload version"].every((label) =>
    hasMetadataValue(evidence, label),
  );
const platformEvidenceReady = evidenceExists && platformItems.every((item) => platformRowReady(evidence, item));
const commandsPresent = evidenceExists && requiredCommands.every((command) => evidence.includes(command));
const gateResultsReady = evidenceExists && requiredGates.every(([gate, expected]) => gateActualResult(evidence, gate, expected));
const redactionReady = evidenceExists && redactionItems.every((item) => rowStatusAny(evidence, item, ["Redacted", "Not Applicable"]));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent = evidenceExists && !forbiddenPatterns.some((pattern) => pattern.test(evidence));

const checks = [
  check(
    "template-ready",
    "WeChat platform evidence template exists and covers required sections",
    templateReady,
    templateReady ? "Template covers metadata, platform setup, commands, gates, redaction, and forbidden content." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled WeChat platform evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-wechat-platform-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-wechat-platform-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitter, role, date, Mini Program account, AppID, and upload version are present." : "Submission metadata is missing.",
  ),
  check(
    "platform-evidence-ready",
    "WeChat platform setup rows are ready with references",
    platformEvidenceReady,
    platformEvidenceReady ? "All platform rows are marked Ready and include redacted value/reference plus evidence file." : "One or more platform evidence rows is missing Ready status, redacted value/reference, or evidence file.",
  ),
  check(
    "commands-present",
    "Required command outputs are present",
    commandsPresent,
    commandsPresent ? "All required command labels are present." : "One or more required command output blocks is missing.",
  ),
  check(
    "gate-results-ready",
    "Required business, environment, WeChat, and legal gates passed",
    gateResultsReady,
    gateResultsReady ? "Required gate rows contain the required ready labels." : "One or more required gate result rows is missing or not ready.",
  ),
  check(
    "redaction-ready",
    "Secrets, private account data, and tester data are redacted",
    redactionReady,
    redactionReady ? "All required redaction rows are marked Redacted or Not Applicable." : "One or more redaction rows is incomplete.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "no-forbidden-content",
    "Filled evidence does not include secrets, raw PII, payment credentials, tourist AppID, or localhost proof",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden WeChat platform evidence patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "WECHAT_PLATFORM_EVIDENCE_READY" : "WECHAT_PLATFORM_EVIDENCE_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang WeChat Platform Evidence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether redacted WeChat platform setup evidence has been submitted. It does not log into the WeChat platform, create domains, upload a version, approve legal text, enable payments, or prove pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` from the template.",
  "- Mark all platform setup rows as `Ready`.",
  "- Include redacted command outputs for the required environment, WeChat evidence, legal/privacy, business, and platform gates.",
  "- Record `BUSINESS_DECISION_READY`, `TRIAL_ENVIRONMENT_READY`, `WECHAT_EVIDENCE_READY`, and `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- Redact AppSecret, tokens, session_key, openid/unionid, private account data, merchant/payment credentials, and tester personal data.",
  "- Keep tourist AppID, localhost, unapproved domains, and raw screenshots with unrelated account data out of the file.",
  "- Rerun this gate and then rerun `scripts\\verify.ps1`.",
  "",
  "## Boundary",
  "",
  "Do not claim real WeChat platform readiness while this gate is `WECHAT_PLATFORM_EVIDENCE_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`WeChat platform evidence status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
