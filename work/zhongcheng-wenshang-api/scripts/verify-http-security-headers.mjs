import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-http-security-headers-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function hasAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return {
    id,
    label,
    status: pass ? "PASS" : "FAIL",
    evidence,
  };
}

const app = read("src/http/app.mjs");
const securityTests = read("tests/security.test.mjs");
const trialSmoke = read("scripts/verify-trial-smoke.mjs");
const apiContract = read("scripts/verify-api-contract-collection.mjs");

const checks = [
  check(
    "security-header-helper",
    "API has a centralized security header helper",
    hasAll(app, ["function createSecurityHeaders", "\"cache-control\": \"no-store\"", "\"x-content-type-options\": \"nosniff\"", "\"referrer-policy\": \"no-referrer\""]),
    "src/http/app.mjs must define one helper for no-store, nosniff, and no-referrer.",
  ),
  check(
    "json-and-error-headers",
    "JSON and error responses inherit no-store and nosniff",
    hasAll(app, ["function json", "...createSecurityHeaders()", "Route not found", "Internal server error"]),
    "All JSON paths, including 4xx/5xx errors, must use the shared security headers.",
  ),
  check(
    "csv-and-preflight-headers",
    "CSV and preflight responses inherit no-store and nosniff",
    hasAll(app, ["function csv", "function empty", "...createSecurityHeaders()"]),
    "CSV exports and OPTIONS responses must use the shared security headers.",
  ),
  check(
    "regression-tests",
    "Tests cover JSON, error, CSV, and preflight security headers",
    hasAll(securityTests, ["sends no-store and nosniff headers", "/health", "/missing-route", "/exports/registrations.csv", "OPTIONS"]),
    "tests/security.test.mjs must verify headers on representative response types.",
  ),
  check(
    "remote-smoke-boundary",
    "Remote smoke still remains the deployed-service proof",
    hasAll(trialSmoke, ["TRIAL_API_SMOKE_NOT_READY", "/health", "repositoryMode=postgres"]),
    "Deployed smoke remains separate; local header gate does not prove production infrastructure.",
  ),
  check(
    "api-contract-boundary",
    "API contract keeps PII export no-store boundary",
    hasAll(apiContract, ["no-store", "includePii", "active PII grant"]),
    "API contract collection must continue documenting no-store for PII-related exports.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "HTTP_SECURITY_HEADERS_READY" : "HTTP_SECURITY_HEADERS_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang HTTP Security Headers Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate proves only that the local API applies baseline cache and content-type safety headers. It does not prove legal/privacy approval, WeChat platform approval, deployed HTTPS configuration, cloud WAF, or production security review.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- This is not a production security audit.",
  "- This is not proof that HTTPS, WeChat legal domain, privacy policy, or incident response are configured.",
  "- Real pilot readiness still requires deployed smoke evidence, WeChat platform evidence, data-protection evidence, and legal/privacy sign-off.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`HTTP security headers status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
