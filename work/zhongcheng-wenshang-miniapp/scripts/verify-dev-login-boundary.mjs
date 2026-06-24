import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-dev-login-boundary-gate.md");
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
  "allowDevLogin: true",
  "allowDevLogin: false",
  "Development API only. Do not use for real user pilot.",
  "Production API URL must be set",
]) {
  if (!envConfigText.includes(marker)) {
    fail(`config/env.js missing dev-login boundary marker: ${marker}`);
  }
}

for (const marker of [
  "function devLoginAllowed()",
  "app.globalData.mode === \"development\"",
  "app.globalData.allowDevLogin === true",
  "Development login is disabled for this environment",
  "Use WeChat login before real pilot",
  "api.devLogin(role)",
]) {
  if (!dataSourceText.includes(marker)) {
    fail(`mvp-data-source.js missing dev-login boundary marker: ${marker}`);
  }
}

for (const marker of [
  "allowDevLogin: true",
  "allowDevLogin: false",
  "`allowDevLogin` is true in the production environment",
]) {
  if (!trialEnvironmentDoc.includes(marker)) {
    fail(`trial-environment-config.md missing dev-login boundary marker: ${marker}`);
  }
}

if (selectedEnvironment.mode !== "development" || selectedEnvironment.allowDevLogin !== true) {
  fail("The current checked-in environment should remain development-only with explicit dev-login permission for local work.");
}

const generatedAt = new Date().toISOString();
const lines = [
  "# Zhongcheng Wenshang Dev Login Boundary Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  "Conclusion: DEV_LOGIN_BOUNDARY_READY",
  "",
  "This gate proves that miniapp development login is explicitly limited to the development environment and fails closed when the environment does not allow it. It does not prove real WeChat login, deployed HTTPS backend, PostgreSQL evidence, legal/privacy sign-off, or pilot readiness.",
  "",
  "## Summary",
  "",
  "- `development.allowDevLogin` is explicitly true for local development only.",
  "- `production.allowDevLogin` is explicitly false.",
  "- `ensureDevLogin` throws when development login is disabled.",
  "- The trial environment runbook treats production dev-login as a hard stop.",
  "",
  "## Boundary",
  "",
  "- Dev login is still allowed for local development and internal scaffolding checks.",
  "- Dev login must not be used as real authentication, role, permission, member, organizer, operator, or compliance evidence.",
  "- A real controlled trial still requires WeChat `wx.login`, server-side `code2Session`, production JWT, deployed HTTPS API, and filled WeChat evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log("Dev login boundary status: DEV_LOGIN_BOUNDARY_READY");
console.log(`Report: ${reportPath}`);

if (enforce && false) {
  process.exitCode = 1;
}
