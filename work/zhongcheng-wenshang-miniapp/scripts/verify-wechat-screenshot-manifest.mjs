import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const templatePath = path.join(outputsDir, "zhongcheng-wenshang-wechat-screenshot-manifest-template.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-wechat-screenshot-manifest-gate.md");
const enforce = process.argv.includes("--enforce");

function read(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const template = read(templatePath);
const wechatEvidenceTemplate = read(path.join(outputsDir, "zhongcheng-wenshang-wechat-trial-evidence-template-v2.md"));
const runbook = read(path.join(miniappRoot, "docs", "wechat-devtools-trial-runbook.md"));
const evidenceVerifier = read(path.join(miniappRoot, "scripts", "verify-wechat-evidence.mjs"));

const requiredSections = [
  "## Submission Metadata",
  "## Screenshot Storage Rules",
  "## Flow Screenshot Map",
  "## Required Screenshot Count",
  "## Hard Stop Review",
  "## Required Gate Results",
  "## Boundary",
];

const requiredFlowIds = Array.from({ length: 18 }, (_, index) => `| F${String(index + 1).padStart(2, "0")} |`);
const requiredMarkers = [
  "WECHAT_SCREENSHOT_MANIFEST_READY",
  "TRIAL_ENVIRONMENT_READY",
  "TRIAL_BACKEND_READY",
  "TRIAL_API_SMOKE_READY",
  "WECHAT_EVIDENCE_READY",
  "touristappid",
  "No phone/openid/unionid appears in screenshots, logs, docs, or chat",
  "at least 10 non-empty screenshot references",
  "does not mean screenshots have been captured",
];

const checks = [
  check(
    "template-exists",
    "WeChat screenshot manifest template exists",
    Boolean(template),
    template ? "outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md exists." : "Missing screenshot manifest template.",
  ),
  check(
    "sections-ready",
    "Template contains required screenshot evidence sections",
    includesAll(template, requiredSections),
    "Template must cover metadata, storage rules, flow map, screenshot count, hard stops, gate results, and boundary.",
  ),
  check(
    "flows-ready",
    "Template maps all required WeChat evidence flows",
    includesAll(template, requiredFlowIds),
    "Template must include F01-F18 so screenshots map to the same flow IDs as the WeChat evidence gate.",
  ),
  check(
    "markers-ready",
    "Template contains required gate labels and redaction boundaries",
    includesAll(template, requiredMarkers),
    "Template must name required gates, tourist AppID boundary, screenshot count, redaction, and non-evidence boundary.",
  ),
  check(
    "evidence-template-link",
    "WeChat trial evidence template links to screenshot manifest",
    includesAll(wechatEvidenceTemplate, ["zhongcheng-wenshang-wechat-screenshot-manifest-template.md", "WECHAT_SCREENSHOT_MANIFEST_READY"]),
    "WeChat trial evidence template must route screenshot inventory through the manifest.",
  ),
  check(
    "runbook-link",
    "WeChat DevTools runbook links to screenshot manifest",
    includesAll(runbook, ["zhongcheng-wenshang-wechat-screenshot-manifest-template.md", "verify-wechat-screenshot-manifest.mjs"]),
    "WeChat DevTools runbook must tell testers to fill and verify the screenshot manifest.",
  ),
  check(
    "wechat-evidence-gate-link",
    "WeChat evidence gate knows screenshot manifest gate is a structural precondition",
    includesAll(evidenceVerifier, ["WECHAT_SCREENSHOT_MANIFEST_READY", "zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"]),
    "WeChat evidence verifier must require or reference the screenshot manifest structural gate.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "WECHAT_SCREENSHOT_MANIFEST_READY" : "WECHAT_SCREENSHOT_MANIFEST_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang WeChat Screenshot Manifest Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the repository contains a structured screenshot manifest template for WeChat DevTools and phone evidence. It does not open WeChat DevTools, inspect devices, validate pixels, prove real AppID ownership, or approve real pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- PASS means screenshot evidence collection has a structured template and verifier.",
  "- PASS does not mean screenshots have been captured, redacted, reviewed, or accepted.",
  "- Real WeChat evidence still requires a filled evidence file, at least 10 screenshot references, F01-F18 flow PASS rows, hard stop PASS rows, and no PII/secrets.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`WeChat screenshot manifest status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
