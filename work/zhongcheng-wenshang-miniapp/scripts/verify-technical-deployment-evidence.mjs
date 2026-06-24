import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-technical-deployment-evidence-template.md");
const evidencePath = path.join(outputsDir, "zhongcheng-wenshang-technical-deployment-evidence.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-technical-deployment-evidence-gate.md");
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

function environmentRowReady(text, item) {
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
  if (!line || /TODO|Missing|sample only|template only|draft|pending|not yet deployed|not yet tested|TBC/i.test(line)) return false;
  const cells = markdownCells(line);
  const [, evidenceReference, reviewer, date, status] = cells;
  return Boolean(
    cells.length >= 5 &&
      /url|api|smoke|ready|database|postgres|secret|config|observability|monitor|rollback|deploy|artifact|evidence|report|review/i.test(evidenceReference ?? "") &&
      reviewer &&
      /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") &&
      /^Ready$/i.test(status ?? ""),
  );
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
  "Environment Evidence",
  "Production API Evidence",
  "Database Evidence",
  "Secret Configuration Evidence",
  "Observability and Rollback Evidence",
  "Required Commands",
  "Required Gate Results",
  "Secret And PII Redaction Checklist",
  "Forbidden Content",
];

const environmentItems = [
  "Production HTTPS API URL",
  "Approved CORS origin",
  "`NODE_ENV=production`",
  "`DATA_STORE=postgres`",
  "Non-local PostgreSQL database",
  "`DEV_LOGIN_ENABLED=false`",
  "WeChat credentials configured in secret store",
  "Strong JWT secret configured in secret store",
  "Miniapp production API URL configured",
  "Real enterprise AppID configured in miniapp project",
];

const productionApiEvidenceItems = [
  "Production HTTPS API URL ownership",
  "Remote /health response evidence",
  "Remote /ready response evidence",
  "Approved CORS origin evidence",
  "Miniapp API base URL points to production HTTPS API",
];

const databaseEvidenceItems = [
  "PostgreSQL deployment target approved",
  "Non-local database connection verified",
  "Migration status captured",
  "Backup restore evidence pack linked",
  "Memory repository disabled",
];

const secretConfigEvidenceItems = [
  "WeChat credential secret-store reference",
  "JWT secret-store reference",
  "Database credential secret-store reference",
  "Development login disabled in production config",
  "Secret rotation owner recorded",
];

const observabilityRollbackEvidenceItems = [
  "API health monitoring configured",
  "Error alert channel configured",
  "Structured log retention configured",
  "Rollback runbook linked",
  "Deployment owner on-call path recorded",
];

const requiredCommands = [
  "npm.cmd run verify",
  "npm.cmd run verify:trial-backend",
  "npm.cmd run verify:trial-smoke",
  "node .\\scripts\\verify-miniapp.mjs",
  "node .\\scripts\\verify-trial-environment.mjs",
];

const requiredGates = [
  ["Backend environment gate", "TRIAL_BACKEND_READY"],
  ["Remote API smoke gate", "TRIAL_API_SMOKE_READY"],
  ["Miniapp environment gate", "TRIAL_ENVIRONMENT_READY"],
];

const redactionItems = [
  "Database password",
  "WeChat AppSecret",
  "JWT secret",
  "Access tokens",
  "session_key",
  "Raw phone numbers",
  "openid / unionid",
];

const forbiddenPatterns = [
  /postgres(?:ql)?:\/\/[^:\s]+:[^@\s]+@/i,
  /WECHAT_APP_SECRET\s*=\s*\S+/i,
  /JWT_SECRET\s*=\s*\S+/i,
  /access[_-]?token\s*[:=]\s*[A-Za-z0-9._-]{12,}/i,
  /session_key\s*[:=]\s*[A-Za-z0-9+/=_-]{8,}/i,
  /(?:openid|unionid)\s*[:=]\s*[A-Za-z0-9_-]{8,}/i,
  /\b1[3-9]\d{9}\b/,
  /localhost|127\.0\.0\.1/i,
  /DATA_STORE\s*=\s*memory|memory mode/i,
  /sample only|template only|draft|pending deployment|not yet deployed|not yet tested|to be confirmed|TBC/i,
  /screenshot only|manual note only|local compose only|docker compose only|mock deploy|fake endpoint/i,
];

const templateReady =
  Boolean(template) &&
  includesAll(template, requiredTemplateSections) &&
  includesAll(template, environmentItems) &&
  includesAll(template, productionApiEvidenceItems) &&
  includesAll(template, databaseEvidenceItems) &&
  includesAll(template, secretConfigEvidenceItems) &&
  includesAll(template, observabilityRollbackEvidenceItems) &&
  includesAll(template, requiredCommands) &&
  requiredGates.every(([, expected]) => template.includes(expected)) &&
  includesAll(template, redactionItems) &&
  includesAll(template, ["sample-only", "local compose only", "docker compose only", "mock deploy", "fake endpoint"]);
const evidenceExists = Boolean(evidence);
const metadataReady =
  evidenceExists &&
  ["Submitted by", "Role", "Date", "Deployment environment", "Related deployment handoff"].every((label) =>
    hasMetadataValue(evidence, label),
  );
const environmentReady = evidenceExists && environmentItems.every((item) => environmentRowReady(evidence, item));
const productionApiEvidenceReady = evidenceExists && productionApiEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const databaseEvidenceReady = evidenceExists && databaseEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const secretConfigEvidenceReady = evidenceExists && secretConfigEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const observabilityRollbackEvidenceReady =
  evidenceExists && observabilityRollbackEvidenceItems.every((item) => evidenceRowReady(evidence, item));
const commandsPresent = evidenceExists && requiredCommands.every((command) => evidence.includes(command));
const gateResultsReady = evidenceExists && requiredGates.every(([gate, expected]) => gateActualResult(evidence, gate, expected));
const redactionReady = evidenceExists && redactionItems.every((item) => rowStatus(evidence, item, "Redacted"));
const noPlaceholders = evidenceExists && !/TODO|Missing/i.test(evidence);
const noForbiddenContent = evidenceExists && !forbiddenPatterns.some((pattern) => pattern.test(evidence));

const checks = [
  check(
    "template-ready",
    "Technical deployment evidence template exists and covers required sections",
    templateReady,
    templateReady ? "Template contains metadata, environment, command, gate-result, redaction, and forbidden-content sections." : "Template is missing or incomplete.",
  ),
  check(
    "filled-evidence-exists",
    "Filled technical deployment evidence exists",
    evidenceExists,
    evidenceExists ? "outputs/zhongcheng-wenshang-technical-deployment-evidence.md exists." : "Missing outputs/zhongcheng-wenshang-technical-deployment-evidence.md.",
  ),
  check(
    "metadata-ready",
    "Submission metadata is complete",
    metadataReady,
    metadataReady ? "Submitted by, role, date, deployment environment, and related deployment handoff are present." : "Submission metadata is missing.",
  ),
  check(
    "environment-ready",
    "Production environment evidence rows are ready with references",
    environmentReady,
    environmentReady ? "All environment rows are marked Ready and include redacted value/reference plus evidence file." : "One or more environment evidence rows is missing Ready status, redacted value/reference, or evidence file.",
  ),
  check(
    "production-api-evidence-ready",
    "Production API evidence is traceable and reviewed",
    productionApiEvidenceReady,
    productionApiEvidenceReady ? "Production API rows include evidence references, reviewers, dates, and Ready status." : "One or more production API rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "database-evidence-ready",
    "Database evidence is traceable and reviewed",
    databaseEvidenceReady,
    databaseEvidenceReady ? "Database rows include evidence references, reviewers, dates, and Ready status." : "One or more database rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "secret-config-evidence-ready",
    "Secret configuration evidence is traceable and reviewed",
    secretConfigEvidenceReady,
    secretConfigEvidenceReady ? "Secret configuration rows include evidence references, reviewers, dates, and Ready status." : "One or more secret configuration rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "observability-rollback-evidence-ready",
    "Observability and rollback evidence is traceable and reviewed",
    observabilityRollbackEvidenceReady,
    observabilityRollbackEvidenceReady ? "Observability/rollback rows include evidence references, reviewers, dates, and Ready status." : "One or more observability/rollback rows is missing traceable evidence, reviewer, date, or Ready status.",
  ),
  check(
    "commands-present",
    "Required command outputs are present",
    commandsPresent,
    commandsPresent ? "All required command labels are present in the evidence." : "One or more required command output blocks is missing.",
  ),
  check(
    "gate-results-ready",
    "Required technical gates passed",
    gateResultsReady,
    gateResultsReady ? "Backend, remote smoke, and miniapp environment gate rows contain the required ready labels." : "One or more required gate result rows is missing or not ready.",
  ),
  check(
    "redaction-ready",
    "Secrets and PII are redacted",
    redactionReady,
    redactionReady ? "All required redaction rows are marked Redacted." : "One or more redaction rows is not marked Redacted.",
  ),
  check(
    "no-placeholders",
    "Filled evidence has no TODO or Missing placeholders",
    noPlaceholders,
    noPlaceholders ? "No TODO or Missing placeholders found." : "Evidence is absent or still contains TODO/Missing placeholders.",
  ),
  check(
    "no-forbidden-content",
    "Filled evidence does not include secrets, local-only proof, or raw PII",
    noForbiddenContent,
    noForbiddenContent ? "No forbidden technical evidence patterns found." : "Forbidden content appears, or evidence is absent.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "TECHNICAL_DEPLOYMENT_EVIDENCE_READY" : "TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Technical Deployment Evidence Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies whether redacted deployment evidence exists for a real controlled-trial technical review. It does not deploy services, inspect secret stores, or prove legal/privacy approval.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Evidence",
  "",
  "- Fill `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` from the template.",
  "- Mark all environment rows as `Ready`.",
  "- Provide traceable production API evidence for HTTPS URL ownership, remote `/health`, remote `/ready`, approved CORS origin, miniapp API base URL, reviewer, and date.",
  "- Provide traceable database evidence for approved PostgreSQL target, non-local connection, migration status, backup restore pack, memory repository disabled, reviewer, and date.",
  "- Provide traceable secret configuration evidence for WeChat credentials, JWT secret, database credentials, development login disabled, rotation owner, reviewer, and date.",
  "- Provide traceable observability/rollback evidence for health monitoring, error alert channel, log retention, rollback runbook, on-call path, reviewer, and date.",
  "- Include redacted outputs for the required backend, smoke, miniapp, and environment verification commands.",
  "- Record required gate results as `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, and `TRIAL_ENVIRONMENT_READY`.",
  "- Mark all secret and PII redaction rows as `Redacted`.",
  "- Keep raw database URLs, WeChat AppSecret, JWT secret, access tokens, session_key, raw phone numbers, openid/unionid, localhost, memory-mode, sample-only, template-only, local-compose-only, docker-compose-only, mock-deploy, and fake-endpoint evidence out of the file.",
  "- Rerun this gate and then rerun `node .\\scripts\\trial-readiness-audit.mjs`.",
  "",
  "## Boundary",
  "",
  "Do not claim technical deployment readiness while this gate is `TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Technical deployment evidence status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
