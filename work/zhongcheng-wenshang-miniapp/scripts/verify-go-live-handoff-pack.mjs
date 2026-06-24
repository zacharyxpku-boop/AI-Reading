import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const packPath = path.join(outputsDir, "zhongcheng-wenshang-technical-go-live-handoff-pack.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-technical-go-live-handoff-gate.md");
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

const pack = readFile(packPath);
const requiredMarkers = [
  "Backend Environment Matrix",
  "Miniapp Environment Matrix",
  "Required Command Order",
  "Required Evidence Files",
  "CI Artifact Scope",
  "Hard Stop Conditions",
  "Rollback Standard",
  "Final Decision Rule",
  "SOURCE_CONTROL_READY",
  "CI_WORKFLOW_READY",
  "HANDOFF_MANIFEST_READY",
  "DATABASE_HANDOFF_READY",
  "MIGRATION_ROLLBACK_RUNBOOK_READY",
  "TRIAL_BACKEND_READY",
  "TRIAL_API_SMOKE_READY",
  "TRIAL_ENVIRONMENT_READY",
  "WECHAT_EVIDENCE_READY",
  "READY_FOR_CONTROLLED_WECHAT_TRIAL",
  "NOT_READY_FOR_REAL_PILOT",
  "Legal/privacy sign-off",
  "DEV_LOGIN_ENABLED",
  "DATA_STORE",
  "DATABASE_URL",
  "WECHAT_APP_ID",
  "JWT_SECRET",
];

const requiredCommands = [
  "verify-source-control-readiness.mjs --enforce",
  "verify-ci-readiness.mjs --enforce",
  "handoff-artifact-manifest.mjs --enforce",
  "npm.cmd run verify",
  "npm.cmd run verify:container-handoff",
  "npm.cmd run verify:database-handoff",
  "npm.cmd run verify:migration-rollback-runbook",
  "npm.cmd run verify:trial-backend",
  "npm.cmd run verify:trial-smoke",
  "verify-miniapp.mjs",
  "verify-trial-environment.mjs --enforce",
  "verify-wechat-evidence.mjs --enforce",
  "run-trial-gates.mjs --enforce",
  "trial-readiness-audit.mjs --enforce",
];

const checks = [
  check(
    "pack-exists",
    "Technical go-live handoff pack exists",
    Boolean(pack),
    pack ? "outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md exists." : "Missing technical go-live handoff pack.",
  ),
  check(
    "required-sections",
    "Pack contains required handoff sections and gate statuses",
    includesAll(pack, requiredMarkers),
    includesAll(pack, requiredMarkers) ? "All required sections and status markers are present." : "One or more required sections or status markers are missing.",
  ),
  check(
    "command-order",
    "Pack contains required command order",
    includesAll(pack, requiredCommands),
    includesAll(pack, requiredCommands) ? "All required commands are present." : "One or more required commands are missing.",
  ),
  check(
    "boundary-language",
    "Pack preserves not-pilot-ready boundary",
    pack.includes("does not approve a real owner-facing pilot") && pack.includes("Localhost, tourist AppID, development login, memory store"),
    "The pack must not imply local or mock evidence is sufficient for a real pilot.",
  ),
  check(
    "secret-boundary",
    "Pack prohibits secret and PII exposure",
    includesAll(pack, ["session key", "database URL", "secret", "phone", "openid", "unionid", "Broad `outputs/*.md` globs"]),
    "The pack must explicitly block PII and secret leakage in evidence.",
  ),
  check(
    "migration-rollback-boundary",
    "Pack includes migration rollback runbook gate and boundary",
    includesAll(pack, ["zhongcheng-wenshang-migration-rollback-runbook-gate.md", "migration-rollback-runbook.md"]),
    "The pack must require migration rollback preparation before database migration handoff.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "GO_LIVE_HANDOFF_PACK_READY" : "GO_LIVE_HANDOFF_PACK_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Technical Go-Live Handoff Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that a technical go-live handoff pack exists and covers owners, environment matrix, command order, evidence files, hard stops, rollback, and not-pilot-ready boundaries. It does not verify real infrastructure or legal approval.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- PASS means the technical team has an organized go-live handoff guide.",
  "- PASS does not mean source control, real AppID, HTTPS API, PostgreSQL, WeChat evidence, or legal/privacy approval exists.",
  "- The final project label remains controlled by `outputs/zhongcheng-wenshang-trial-readiness-gate.md`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Technical go-live handoff status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
