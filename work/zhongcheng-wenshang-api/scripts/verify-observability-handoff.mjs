import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-api-observability-handoff-gate.md");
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
const dockerfile = read("Dockerfile");
const deploymentDoc = read("docs/trial-deployment-handoff.md");

const checks = [
  check(
    "request-id-header",
    "Every response carries x-request-id",
    hasAll(app, ["crypto.randomUUID", "x-request-id", "requestId", "send(response)"]),
    "src/http/app.mjs must accept or generate requestId and attach x-request-id to responses.",
  ),
  check(
    "structured-access-log",
    "Structured access log contains safe operational fields",
    hasAll(app, ["event: \"api.access\"", "durationMs", "repositoryMode", "statusCode", "path: pathnameForLog"]),
    "Access logs must include requestId, method, path without query string, statusCode, durationMs, and repositoryMode.",
  ),
  check(
    "structured-error-log",
    "Server errors emit structured error logs without request body",
    hasAll(app, ["event: \"api.error\"", "errorType", "statusCode >= 500", "Internal server error"]),
    "Server error logs must avoid request body, raw query, tokens, and PII while preserving requestId for troubleshooting.",
  ),
  check(
    "request-id-tests",
    "Regression tests cover request ID and log redaction boundary",
    hasAll(securityTests, [
      "adds request IDs and structured access logs",
      "req-test-001",
      "x-request-id",
      "api.access",
      "durationMs",
      "13800000009",
    ]),
    "tests/security.test.mjs must prove requestId propagation and that query PII is not logged.",
  ),
  check(
    "container-health-boundary",
    "Container still exposes only healthcheck, not monitoring proof",
    hasAll(dockerfile, ["HEALTHCHECK", "/health"]),
    "Docker healthcheck remains a liveness signal only; it is not cloud monitoring evidence.",
  ),
  check(
    "deployment-runbook-boundary",
    "Deployment handoff still requires real monitoring evidence",
    hasAll(deploymentDoc, ["Log retention and incident contact", "API health/error monitoring", "backup policy"]),
    "docs/trial-deployment-handoff.md must keep monitoring, retention, backup, and incident evidence as external deployment requirements.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "API_OBSERVABILITY_HANDOFF_READY" : "API_OBSERVABILITY_HANDOFF_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang API Observability Handoff Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate proves only that the local API has a basic requestId and structured-log handoff surface for technical troubleshooting. It does not prove cloud monitoring, alert routing, log retention, incident response, or production deployment.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- This is not `DATA_PROTECTION_EVIDENCE_READY`.",
  "- This is not proof that alerts, dashboards, cloud logs, retention, backup, restore, or incident contacts are configured.",
  "- Real pilot readiness still requires filled data-protection evidence and technical deployment evidence.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`API observability handoff status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
