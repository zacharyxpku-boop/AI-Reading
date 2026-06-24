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

function evidenceRowReady(text, item) {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`| ${item} |`));
  if (!line || /TODO|Missing|sample only|template only|draft|pending|not yet verified|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, reviewer, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      /screenshot|record|approval|ticket|console|domain|certificate|upload|audit|review|artifact|evidence/i.test(evidenceReference ?? "") &&
      reviewer &&
      /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") &&
      /^Ready$/i.test(status ?? ""),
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
  "AppID Ownership Evidence",
  "Domain and HTTPS Evidence",
  "Privacy and Legal Platform Evidence",
  "Upload and Tester Evidence",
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

const appIdEvidenceItems = [
  "Enterprise account ownership screenshot or approval record",
  "Real AppID redacted reference",
  "Service category approval record",
  "Developer role assignment record",
];

const domainEvidenceItems = [
  "Request domain console record",
  "Production HTTPS API URL approval record",
  "ICP or domain ownership record",
  "TLS certificate validity record",
  "Upload download socket domain review record",
];

const privacyEvidenceItems = [
  "Privacy protection guide console record",
  "User agreement URL review record",
  "Privacy policy URL review record",
  "Personal data collection field mapping review",
];

const uploadTesterEvidenceItems = [
  "WeChat DevTools upload record",
  "Upload version matches trial config",
  "Tester role list redacted record",
  "Phone test evidence packet reference",
  "Payment disabled or separate approval record",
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
  /sample only|template only|draft|pending verification|not yet verified|to be confirmed|TBC/i,
  /screenshot only|verbal approval|manual note only|fake appid|unapproved domain|test appid/i,
];

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, platformItems) &&
  includesAll(template, appIdEvidenceItems) &&
  includesAll(template, domainEvidenceItems) &&
  includesAll(template, privacyEvidenceItems) &&
  includesAll(template, uploadTesterEvidenceItems) &&
  includesAll(template, requiredCommands) &&
  requiredGates.every(([, expected]) => template.includes(expected)) &&
  includesAll(template, redactionItems) &&
  includesAll(template, ["sample-only", "screenshot-only", "verbal approval", "fake AppID", "unapproved domain"]);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "WeChat Mini Program account", "Related AppID", "Related upload version"].every((label) =>
    hasMetadataValue(evidence, label),
  );
const platformEvidenceReady = evidenceExists && platformItems.every((item) => platformRowReady(evidence, item));
const appIdEvidenceReady = evidenceExists && appIdEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const domainEvidenceReady = evidenceExists && domainEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const privacyEvidenceReady = evidenceExists && privacyEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const uploadTesterEvidenceReady = evidenceExists && uploadTesterEvidenceItems.every((item) => evidenceRowReady(evidence, item));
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
    "appid-ownership-evidence-ready",
    "Enterprise AppID ownership evidence is traceable and reviewed",
    appIdEvidenceReady,
    appIdEvidenceReady ? "AppID ownership rows include evidence references, reviewers, dates, and Ready status." : "One or more AppID ownership rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "domain-https-evidence-ready",
    "Domain and HTTPS evidence is traceable and reviewed",
    domainEvidenceReady,
    domainEvidenceReady ? "Domain and HTTPS rows include evidence references, reviewers, dates, and Ready status." : "One or more domain/HTTPS rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "privacy-legal-platform-evidence-ready",
    "Privacy and legal platform evidence is traceable and reviewed",
    privacyEvidenceReady,
    privacyEvidenceReady ? "Privacy/legal platform rows include evidence references, reviewers, dates, and Ready status." : "One or more privacy/legal platform rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "upload-tester-evidence-ready",
    "Upload and tester evidence is traceable and reviewed",
    uploadTesterEvidenceReady,
    uploadTesterEvidenceReady ? "Upload/tester rows include evidence references, reviewers, dates, and Ready status." : "One or more upload/tester rows is missing traceable evidence, reviewer, date, or Ready status.",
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
  "- Provide traceable AppID ownership evidence with enterprise ownership, redacted real AppID reference, service category approval, developer role assignment, reviewer, and date.",
  "- Provide traceable domain/HTTPS evidence with request domain console record, production API URL approval, ICP/domain ownership, TLS certificate validity, upload/download/socket review, reviewer, and date.",
  "- Provide traceable privacy/legal platform evidence with privacy guide console record, agreement URL review, privacy policy URL review, personal-data field mapping review, reviewer, and date.",
  "- Provide traceable upload/tester evidence with DevTools upload record, version alignment, tester role list, phone evidence packet, payment-disabled or separate-approval record, reviewer, and date.",
  "- Include redacted command outputs for the required environment, WeChat evidence, legal/privacy, business, and platform gates.",
  "- Record `BUSINESS_DECISION_READY`, `TRIAL_ENVIRONMENT_READY`, `WECHAT_EVIDENCE_READY`, and `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- Redact AppSecret, tokens, session_key, openid/unionid, private account data, merchant/payment credentials, and tester personal data.",
  "- Keep tourist AppID, test AppID, localhost, unapproved domains, raw screenshots with unrelated account data, sample-only, template-only, draft, screenshot-only, verbal-approval, manual-note-only, fake-AppID, and pending-verification evidence out of the file.",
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
