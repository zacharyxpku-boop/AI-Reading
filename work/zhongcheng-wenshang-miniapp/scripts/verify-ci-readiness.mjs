import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const workflowPath = path.join(workspaceRoot, ".github", "workflows", "trial-readiness.yml");
const rootVerifyPath = path.join(workspaceRoot, "scripts", "verify.ps1");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-ci-readiness-gate.md");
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

const workflow = readFile(workflowPath);
const rootVerify = readFile(rootVerifyPath);

const workflowExists = Boolean(workflow);
const rootVerifyExists = Boolean(rootVerify);
const triggersReady = workflowExists && includesAll(workflow, ["pull_request:", "push:", "main"]);
const nodeReady = workflowExists && includesAll(workflow, ["actions/setup-node@v4", 'node-version: "24"', "npm ci"]);
const rootVerifyReady =
  workflowExists &&
  includesAll(workflow, [
    "Run root verification entrypoint",
    "scripts\\verify.ps1",
    "Upload readiness reports",
    "zhongcheng-wenshang-readiness-reports",
  ]);
const artifactReady =
  workflowExists &&
  includesAll(workflow, [
    "outputs/zhongcheng-wenshang-current-status-dashboard.md",
    "outputs/zhongcheng-wenshang-unified-trial-gate-report.md",
    "outputs/zhongcheng-wenshang-trial-readiness-gate.md",
    "outputs/zhongcheng-wenshang-source-control-readiness-gate.md",
    "outputs/zhongcheng-wenshang-release-provenance-report.md",
  ]);
const rootVerifyCoversGates =
  rootVerifyExists &&
  includesAll(rootVerify, [
    "npm.cmd run verify",
    "verify-miniapp.mjs",
    "verify-source-control-readiness.mjs",
    "release-provenance-report.mjs",
    "run-trial-gates.mjs",
    "project-status-dashboard.mjs",
  ]);
const noSecrets = workflowExists && !/secret|WECHAT_APP_SECRET|JWT_SECRET|DATABASE_URL|TOKEN/i.test(workflow);

const checks = [
  check(
    "workflow-exists",
    "GitHub Actions trial-readiness workflow exists",
    workflowExists,
    workflowExists ? ".github/workflows/trial-readiness.yml exists." : "Missing .github/workflows/trial-readiness.yml.",
  ),
  check(
    "root-verify-exists",
    "Root verification entrypoint exists",
    rootVerifyExists,
    rootVerifyExists ? "scripts/verify.ps1 exists." : "Missing scripts/verify.ps1.",
  ),
  check(
    "triggers-ready",
    "Workflow runs on pull request and main push",
    triggersReady,
    triggersReady ? "Workflow includes pull_request and push to main triggers." : "Workflow triggers are missing or incomplete.",
  ),
  check(
    "node-ready",
    "Workflow installs Node dependencies with npm ci",
    nodeReady,
    nodeReady ? "Workflow sets up Node.js 24 and runs npm ci." : "Workflow Node setup or npm ci steps are incomplete.",
  ),
  check(
    "root-verify-ready",
    "Workflow runs the root verification entrypoint and uploads reports",
    rootVerifyReady,
    rootVerifyReady ? "Workflow runs scripts\\verify.ps1 and uploads readiness reports." : "Workflow does not run root verification or upload reports.",
  ),
  check(
    "artifact-ready",
    "Workflow preserves key readiness reports",
    artifactReady,
    artifactReady ? "Workflow uploads key readiness reports as artifacts." : "One or more key readiness report artifacts is missing.",
  ),
  check(
    "root-verify-covers-gates",
    "Root verification entrypoint covers API, miniapp, source, provenance, unified gate, and dashboard",
    rootVerifyCoversGates,
    rootVerifyCoversGates ? "scripts/verify.ps1 contains the required gate commands." : "scripts/verify.ps1 does not cover the required gates.",
  ),
  check(
    "no-secrets",
    "Workflow does not hard-code secrets",
    noSecrets,
    noSecrets ? "No obvious secret markers found in workflow." : "Workflow contains potential secret markers.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "CI_WORKFLOW_READY" : "CI_WORKFLOW_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang CI Readiness Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that a CI workflow template exists and points at the repository verification entrypoint. It does not prove a remote repository exists, GitHub Actions has run, deployment has happened, or the product is pilot-ready.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Before CI Can Be Treated As Real Evidence",
  "",
  "- Add an approved remote `origin` repository.",
  "- Push `main` and open a pull request or push to main.",
  "- Confirm GitHub Actions or the selected CI provider ran this workflow successfully.",
  "- Attach the run URL and artifacts to the technical deployment evidence file.",
  "- Keep the final product label controlled by `outputs/zhongcheng-wenshang-trial-readiness-gate.md`.",
  "",
  "## Boundary",
  "",
  "Do not claim real CI evidence while this gate is `CI_WORKFLOW_NOT_READY`, or before a remote CI run URL exists.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`CI readiness status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
