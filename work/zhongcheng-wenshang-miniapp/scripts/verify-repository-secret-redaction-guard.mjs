import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-repository-secret-redaction-gate.md");
const enforce = process.argv.includes("--enforce");

const ignoredDirs = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  "coverage",
  ".next",
  "vendor",
  ".venv",
  "venv",
  "__pycache__",
]);

const ignoredFileNames = new Set([
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
]);

const allowedEnvFileSuffixes = [
  ".example",
  ".sample",
  ".template",
];

const actualEvidenceFiles = [
  "outputs/zhongcheng-wenshang-business-decision-evidence.md",
  "outputs/zhongcheng-wenshang-technical-deployment-evidence.md",
  "outputs/zhongcheng-wenshang-remote-repository-evidence.md",
  "outputs/zhongcheng-wenshang-wechat-trial-evidence.md",
  "outputs/zhongcheng-wenshang-wechat-platform-evidence.md",
  "outputs/zhongcheng-wenshang-data-protection-evidence.md",
  "outputs/zhongcheng-wenshang-operations-first-event-evidence.md",
  "outputs/zhongcheng-wenshang-legal-privacy-signoff.md",
];

const globalSecretPatterns = [
  ["private-key", /-----BEGIN (?:OPENSSH|RSA|EC|DSA) PRIVATE KEY-----/],
  ["github-token", /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/],
  ["github-pat", /\bgithub_pat_[A-Za-z0-9_]{20,}\b/],
  ["cloud-secret", /\b(?:AWS_SECRET_ACCESS_KEY|ALIYUN_ACCESS_KEY_SECRET|TENCENT_SECRET_KEY)\s*[:=]\s*(?!<|$)[A-Za-z0-9/+._=-]{16,}/i],
];

const assignmentSecretPatterns = [
  ["wechat-app-secret-assignment", /\bWECHAT_APP_SECRET\s*=\s*(?!<|$)[^\s#]+/],
  ["jwt-secret-assignment", /\bJWT_SECRET\s*=\s*(?!<|$)[^\s#]+/],
  ["database-url-with-password", /\bDATABASE_URL\s*=\s*postgres(?:ql)?:\/\/[^:<\s]+:[^@<\s]+@/i],
];

const evidenceForbiddenPatterns = [
  ["raw-phone", /\b1[3-9]\d{9}\b/],
  ["raw-openid", /\b(?:openid|unionid)\s*[:=]\s*[A-Za-z0-9_-]{8,}/i],
  ["raw-session-key", /\bsession_key\s*[:=]\s*[A-Za-z0-9+/=_-]{8,}/i],
  ["access-token", /\baccess[_-]?token\s*[:=]\s*[A-Za-z0-9._-]{12,}/i],
  ["database-url", /postgres(?:ql)?:\/\/[^:\s]+:[^@\s]+@/i],
  ["jwt-secret", /\bJWT_SECRET\s*=\s*(?!<|$)[^\s#]+/],
  ["wechat-secret", /\bWECHAT_APP_SECRET\s*=\s*(?!<|$)[^\s#]+/],
  ["private-email", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i],
  ["localhost-as-evidence", /localhost|127\.0\.0\.1|DATA_STORE\s*=\s*memory|memory mode/i],
];

function shouldSkipDir(dirName) {
  return ignoredDirs.has(dirName);
}

function isTextCandidate(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return [
    ".js",
    ".mjs",
    ".json",
    ".md",
    ".txt",
    ".yml",
    ".yaml",
    ".ps1",
    ".sql",
    ".env",
    ".example",
    ".template",
    ".sample",
  ].includes(ext) || path.basename(filePath).startsWith(".env");
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!shouldSkipDir(entry.name)) walk(path.join(dir, entry.name), files);
      continue;
    }
    if (ignoredFileNames.has(entry.name)) continue;
    const filePath = path.join(dir, entry.name);
    if (isTextCandidate(filePath)) files.push(filePath);
  }
  return files;
}

function relative(filePath) {
  return path.relative(workspaceRoot, filePath).replaceAll("\\", "/");
}

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function isAllowedEnvFile(fileName) {
  return allowedEnvFileSuffixes.some((suffix) => fileName.endsWith(suffix));
}

function findUnexpectedEnvFiles(files) {
  return files
    .map(relative)
    .filter((file) => {
      const base = path.basename(file);
      return base.startsWith(".env") && !isAllowedEnvFile(base);
    });
}

function findGlobalSecretHits(files) {
  const hits = [];
  for (const filePath of files) {
    const rel = relative(filePath);
    const content = read(filePath);
    for (const [id, pattern] of globalSecretPatterns) {
      if (pattern.test(content)) hits.push({ file: rel, id });
    }
    if (isInstructionOrTemplateFile(rel)) continue;
    for (const [id, pattern] of assignmentSecretPatterns) {
      if (pattern.test(content)) hits.push({ file: rel, id });
    }
  }
  return hits;
}

function isInstructionOrTemplateFile(rel) {
  const base = path.basename(rel);
  return (
    rel.startsWith("outputs/") ||
    rel.includes("/docs/") ||
    rel.includes("/scripts/") ||
    rel.endsWith(".md") ||
    isAllowedEnvFile(base)
  );
}

function findEvidenceHits() {
  const hits = [];
  for (const file of actualEvidenceFiles) {
    const filePath = path.join(workspaceRoot, file);
    if (!fs.existsSync(filePath)) continue;
    const content = read(filePath);
    if (/NON_EVIDENCE_SAMPLE/i.test(content)) continue;
    for (const [id, pattern] of evidenceForbiddenPatterns) {
      if (pattern.test(content)) hits.push({ file, id });
    }
  }
  return hits;
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const files = walk(workspaceRoot);
const unexpectedEnvFiles = findUnexpectedEnvFiles(files);
const globalSecretHits = findGlobalSecretHits(files);
const evidenceHits = findEvidenceHits();
const actualEvidenceStatus = actualEvidenceFiles.map((file) => ({
  file,
  exists: fs.existsSync(path.join(workspaceRoot, file)),
}));

const checks = [
  check(
    "no-local-env-files",
    "Repository does not contain non-example .env files",
    unexpectedEnvFiles.length === 0,
    unexpectedEnvFiles.length === 0
      ? "No non-example .env files found."
      : `Unexpected environment files: ${unexpectedEnvFiles.join(", ")}`,
  ),
  check(
    "no-global-secret-patterns",
    "Repository does not contain private keys, platform tokens, or raw secret assignments",
    globalSecretHits.length === 0,
    globalSecretHits.length === 0
      ? "No global secret patterns found outside ignored folders and lockfiles."
      : globalSecretHits.map((hit) => `${hit.file}:${hit.id}`).join(", "),
  ),
  check(
    "filled-evidence-redacted",
    "Filled evidence files do not contain raw PII, tokens, local-only proof, or secret URLs",
    evidenceHits.length === 0,
    evidenceHits.length === 0
      ? "No forbidden patterns found in filled evidence files that currently exist."
      : evidenceHits.map((hit) => `${hit.file}:${hit.id}`).join(", "),
  ),
  check(
    "actual-evidence-files-explicit",
    "Guard knows the real evidence files that must stay redacted",
    actualEvidenceFiles.length >= 8,
    `${actualEvidenceFiles.length} filled evidence targets are monitored.`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "REPOSITORY_SECRET_REDACTION_GUARD_READY" : "REPOSITORY_SECRET_REDACTION_GUARD_FAILED";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Repository Secret Redaction Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate scans the repository for accidental local environment files, private keys, platform tokens, raw secret assignments, and unredacted filled evidence. It does not prove that real external evidence exists.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Monitored Filled Evidence Files",
  "",
  "| File | Exists |",
  "|---|---|",
  ...actualEvidenceStatus.map((entry) => `| ${entry.file} | ${entry.exists ? "YES" : "NO"} |`),
  "",
  "## Guard Scope",
  "",
  "- Allows `.env.*.example`, `.sample`, and `.template` placeholder files.",
  "- Allows test fixtures and development seeds while keeping actual filled evidence files redacted.",
  "- Ignores `.git`, `node_modules`, build outputs, coverage, virtualenv folders, and package lock files.",
  "- Blocks private keys, GitHub tokens, raw WeChat AppSecret/JWT/database URL assignments, and cloud secret markers.",
  "- Blocks raw phone, openid, unionid, session_key, access tokens, database URLs, private emails, localhost, and memory-mode proof inside filled evidence files.",
  "",
  "## Boundary",
  "",
  "`REPOSITORY_SECRET_REDACTION_GUARD_READY` means the current repository artifact is safer to hand off. It does not mean production, pilot, WeChat, backend, legal, or data-protection readiness.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Repository secret redaction status: ${status}`);
console.log(`Scanned text files: ${files.length}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
