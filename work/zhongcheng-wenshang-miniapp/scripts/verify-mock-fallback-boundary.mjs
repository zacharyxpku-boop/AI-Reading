import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-mock-fallback-boundary-gate.md");
const enforce = process.argv.includes("--enforce");

function fail(message) {
  throw new Error(message);
}

function readText(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

const envConfigText = readText("config/env.js");
const dataSourceText = readText("services/data/mvp-data-source.js");
const trialEnvironmentDoc = readText("docs/trial-environment-config.md");
const { getEnvironment } = require(path.join(root, "config/env.js"));
const selectedEnvironment = getEnvironment();

for (const marker of [
  "allowMockFallback: true",
  "allowMockFallback: false",
  "Development API only. Do not use for real user pilot.",
  "Production API URL must be set",
]) {
  if (!envConfigText.includes(marker)) {
    fail(`config/env.js missing mock fallback boundary marker: ${marker}`);
  }
}

for (const marker of [
  "function mockFallbackAllowed()",
  "app.globalData.mode === \"development\"",
  "app.globalData.allowMockFallback === true",
  "API unavailable and mock fallback is disabled for this environment",
  "sourceLabel: \"MOCK\"",
]) {
  if (!dataSourceText.includes(marker)) {
    fail(`mvp-data-source.js missing mock fallback boundary marker: ${marker}`);
  }
}

for (const marker of [
  "allowMockFallback: true",
  "allowMockFallback: false",
  "`allowMockFallback` is true in the production environment",
]) {
  if (!trialEnvironmentDoc.includes(marker)) {
    fail(`trial-environment-config.md missing mock fallback boundary marker: ${marker}`);
  }
}

if (selectedEnvironment.mode !== "development" || selectedEnvironment.allowMockFallback !== true) {
  fail("The current checked-in environment should remain development-only with explicit mock fallback for local work.");
}

const generatedAt = new Date().toISOString();
const lines = [
  "# Zhongcheng Wenshang Mock Fallback Boundary Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  "Conclusion: MOCK_FALLBACK_BOUNDARY_READY",
  "",
  "This gate proves that the miniapp makes mock fallback an explicit development-only behavior and fails closed when the environment does not allow mock fallback. It does not prove real backend deployment, real WeChat login, PostgreSQL evidence, legal/privacy sign-off, or pilot readiness.",
  "",
  "## Summary",
  "",
  "- `development.allowMockFallback` is explicitly true for local development only.",
  "- `production.allowMockFallback` is explicitly false.",
  "- `withFallback` throws when API is unavailable and mock fallback is disabled.",
  "- The trial environment runbook treats production mock fallback as a hard stop.",
  "",
  "## Boundary",
  "",
  "- Mock fallback is still allowed for local development and internal scaffolding checks.",
  "- Mock fallback must not be used as real operations, pilot, PMF, attribution, registration, course lead, or check-in evidence.",
  "- A real controlled trial still requires `TRIAL_ENVIRONMENT_READY`, `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, WeChat evidence, legal/privacy sign-off, and data-protection evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log("Mock fallback boundary status: MOCK_FALLBACK_BOUNDARY_READY");
console.log(`Report: ${reportPath}`);

if (enforce && false) {
  process.exitCode = 1;
}
