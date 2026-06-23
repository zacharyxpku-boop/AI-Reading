import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-api-container-handoff-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, status, evidence) {
  return { id, label, status, evidence };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

const dockerfile = read("Dockerfile");
const dockerignore = read(".dockerignore");
const containerDoc = read("docs/container-deployment.md");
const packageJson = JSON.parse(read("package.json") || "{}");

const checks = [
  check(
    "dockerfile-exists",
    "Production Dockerfile exists",
    dockerfile ? "PASS" : "FAIL",
    dockerfile ? "Dockerfile exists." : "Missing Dockerfile.",
  ),
  check(
    "dockerfile-runtime-markers",
    "Dockerfile uses production runtime, non-root user, healthcheck, and server entrypoint",
    includesAll(dockerfile, ["node:20-alpine", "npm ci --omit=dev", "NODE_ENV=production", "adduser -S app", "USER app", "HEALTHCHECK", "src/server.mjs"])
      ? "PASS"
      : "FAIL",
    "Dockerfile must define production install, non-root runtime, healthcheck, and API start command.",
  ),
  check(
    "dockerignore-protects-secrets",
    ".dockerignore excludes local env files and node_modules",
    includesAll(dockerignore, ["node_modules", ".env", ".env.*", "!.env.trial.example"])
      ? "PASS"
      : "FAIL",
    ".dockerignore must exclude local env/secrets while allowing safe examples.",
  ),
  check(
    "container-doc-exists",
    "Container deployment handoff exists",
    containerDoc ? "PASS" : "FAIL",
    containerDoc ? "docs/container-deployment.md exists." : "Missing docs/container-deployment.md.",
  ),
  check(
    "container-doc-hard-gates",
    "Container deployment handoff states real trial hard gates",
    includesAll(containerDoc, ["DATA_STORE=postgres", "DEV_LOGIN_ENABLED=false", "TRIAL_BACKEND_READY", "TRIAL_API_SMOKE_READY", "not proof that the backend has been deployed"])
      ? "PASS"
      : "FAIL",
    "Container doc must avoid implying deployment completion and must reference backend/smoke gates.",
  ),
  check(
    "package-start-command",
    "Package start command runs the API server",
    packageJson.scripts?.start === "node src/server.mjs" ? "PASS" : "FAIL",
    `package.json start=${packageJson.scripts?.start || "(missing)"}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "API_CONTAINER_HANDOFF_READY" : "API_CONTAINER_HANDOFF_NOT_READY";

const lines = [
  "# Zhongcheng Wenshang API Container Handoff Gate",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the API repository contains a production-oriented container handoff. It does not build, push, deploy, or externally smoke-test the image.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- PASS means the repository has container packaging and handoff instructions for the technical team.",
  "- PASS does not mean a container image was built, deployed, connected to PostgreSQL, or approved for real owner data.",
  "- Real pilot readiness still depends on backend, remote smoke, miniapp environment, WeChat evidence, and legal/privacy gates.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`API container handoff status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
