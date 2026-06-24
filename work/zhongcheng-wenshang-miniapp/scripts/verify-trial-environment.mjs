import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = process.cwd();
const outputsDir = path.resolve(root, "..", "..", "outputs");
const enforce = process.argv.includes("--enforce");

function readText(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function check(id, label, status, evidence, requiredForTrial = true) {
  return { id, label, status, evidence, requiredForTrial };
}

const projectConfig = readJson("project.config.json");
const envConfigText = readText("config/env.js");
const { getEnvironment } = require(path.join(root, "config/env.js"));
const selectedEnvironment = getEnvironment();

const appId = projectConfig.appid || "";
const appIdLower = appId.toLowerCase();
const hasRealAppId = Boolean(appId && !["touristappid", "testappid", "wx0000000000000000"].includes(appIdLower));
const productionApiMatch = envConfigText.match(/production:\s*\{[\s\S]*?apiBaseUrl:\s*"([^"]*)"/);
const productionApiBaseUrl = productionApiMatch?.[1] || "";
const hasHttpsProductionApi = productionApiBaseUrl.startsWith("https://");
const productionApiIsPlaceholder =
  !productionApiBaseUrl ||
  productionApiBaseUrl.includes("localhost") ||
  productionApiBaseUrl.includes("127.0.0.1") ||
  productionApiBaseUrl.includes("example.com");
const selectedModeIsProduction = selectedEnvironment?.mode === "production";
const productionMockFallbackMatch = envConfigText.match(/production:\s*\{[\s\S]*?allowMockFallback:\s*(true|false)/);
const productionMockFallbackDisabled = productionMockFallbackMatch?.[1] === "false";
const productionDevLoginMatch = envConfigText.match(/production:\s*\{[\s\S]*?allowDevLogin:\s*(true|false)/);
const productionDevLoginDisabled = productionDevLoginMatch?.[1] === "false";
const selectedApiIsProductionHttps = String(selectedEnvironment?.apiBaseUrl || "").startsWith("https://");
const selectedApiIsLocalhost =
  String(selectedEnvironment?.apiBaseUrl || "").includes("localhost") ||
  String(selectedEnvironment?.apiBaseUrl || "").includes("127.0.0.1");
const envExportsDevelopmentWarning = envConfigText.includes("Development API only. Do not use for real user pilot.");
const envExportsProductionWarning = envConfigText.includes("Production API URL must be set");

const checks = [
  check(
    "real-appid",
    "Real enterprise WeChat AppID",
    hasRealAppId ? "PASS" : "FAIL",
    hasRealAppId ? `project.config.json appid=${appId}` : `project.config.json appid=${appId || "(empty)"} is not a real enterprise AppID.`,
  ),
  check(
    "production-api-https",
    "Configured production HTTPS API",
    hasHttpsProductionApi && !productionApiIsPlaceholder ? "PASS" : "FAIL",
    hasHttpsProductionApi && !productionApiIsPlaceholder
      ? `production.apiBaseUrl=${productionApiBaseUrl}`
      : `production.apiBaseUrl=${productionApiBaseUrl || "(empty)"} is not a usable HTTPS backend.`,
  ),
  check(
    "selected-production-mode",
    "Selected runtime mode is production",
    selectedModeIsProduction ? "PASS" : "FAIL",
    selectedModeIsProduction
      ? "getEnvironment() returns production mode."
      : `getEnvironment() returns mode=${selectedEnvironment?.mode || "(missing)"}.`,
  ),
  check(
    "production-mock-fallback-disabled",
    "Production mock fallback is disabled",
    productionMockFallbackDisabled ? "PASS" : "FAIL",
    productionMockFallbackDisabled
      ? "production.allowMockFallback=false."
      : "production.allowMockFallback is not explicitly false.",
    false,
  ),
  check(
    "production-dev-login-disabled",
    "Production development login is disabled",
    productionDevLoginDisabled ? "PASS" : "FAIL",
    productionDevLoginDisabled
      ? "production.allowDevLogin=false."
      : "production.allowDevLogin is not explicitly false.",
    false,
  ),
  check(
    "selected-production-api",
    "Selected runtime API is production HTTPS",
    selectedApiIsProductionHttps && !selectedApiIsLocalhost ? "PASS" : "FAIL",
    selectedApiIsProductionHttps && !selectedApiIsLocalhost
      ? `selected apiBaseUrl=${selectedEnvironment.apiBaseUrl}`
      : `selected apiBaseUrl=${selectedEnvironment?.apiBaseUrl || "(empty)"} is not production HTTPS.`,
  ),
  check(
    "environment-warnings",
    "Development and production warnings exist",
    envExportsDevelopmentWarning && envExportsProductionWarning ? "PASS" : "FAIL",
    envExportsDevelopmentWarning && envExportsProductionWarning
      ? "config/env.js explicitly warns about development API and production readiness."
      : "config/env.js is missing one or more safety warnings.",
    false,
  ),
];

const hardFailures = checks.filter((entry) => entry.requiredForTrial && entry.status === "FAIL");
const status = hardFailures.length === 0 ? "TRIAL_ENVIRONMENT_READY" : "TRIAL_ENVIRONMENT_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Miniapp Trial Environment Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks whether the miniapp is configured for a real controlled WeChat trial. It does not prove legal, privacy, payment, or production database readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Current Meaning",
  "",
  "- FAIL means the app must stay in local development or internal preview only.",
  "- PASS would only mean the miniapp environment points at a real AppID and HTTPS backend; it would still need login, database, evidence, and compliance gates.",
  "",
  "## Required To Clear This Gate",
  "",
  "- Replace `touristappid` with the company's real WeChat Mini Program AppID.",
  "- Configure `production.apiBaseUrl` with the approved HTTPS backend domain.",
  "- Make `getEnvironment()` select the production environment only for the controlled trial build.",
  "- Keep `production.allowMockFallback=false`; mock fallback is development-only and cannot be used for trial evidence.",
  "- Keep `production.allowDevLogin=false`; development login is not real WeChat authentication evidence.",
  "- Keep localhost and development warnings out of any real owner-facing pilot build.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-trial-environment-gate.md");
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Trial environment status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && hardFailures.length > 0) {
  console.error(`Hard failures: ${hardFailures.map((entry) => entry.id).join(", ")}`);
  process.exitCode = 1;
}
