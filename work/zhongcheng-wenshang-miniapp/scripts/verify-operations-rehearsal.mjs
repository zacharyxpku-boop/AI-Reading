import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-operations-rehearsal-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(miniappRoot, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, status, evidence) {
  return { id, label, status, evidence };
}

const apiFlow = read("scripts/api-flow-check.mjs");
const dataSource = read("services/data/mvp-data-source.js");
const result = spawnSync(process.execPath, ["scripts/api-flow-check.mjs"], {
  cwd: miniappRoot,
  encoding: "utf8",
  shell: false,
});

const flowMarkersReady = includesAll(apiFlow, [
  "createLearningItem",
  "completeLearning",
  "createShareLink",
  "captureAttribution",
  "createActivity",
  "registerActivity",
  "checkInActivity",
  "submitCourseLead",
  "updateCourseLeadStatus",
  "recordConversion",
  "submitOrganizerApplication",
  "reviewOrganizerApplication",
  "loadMemberContribution",
  "loadAttributionSummary",
  "loadPmfMetrics",
  "piiAccess.request",
]);

const output = `${result.stdout || ""}\n${result.stderr || ""}`;
const checks = [
  check(
    "api-flow-script",
    "Local API operations flow script exists and covers the MVP loop",
    flowMarkersReady ? "PASS" : "FAIL",
    flowMarkersReady
      ? "api-flow-check covers learning, share attribution, activity registration, check-in, course lead, conversion, organizer review, contribution, PMF, audit, and PII request boundaries."
      : "api-flow-check is missing one or more required operational flow markers.",
  ),
  check(
    "api-flow-execution",
    "Local API operations rehearsal executes successfully",
    result.status === 0 ? "PASS" : "FAIL",
    result.status === 0
      ? "api-flow-check exited 0."
      : `api-flow-check exited ${result.status ?? 1}.`,
  ),
  check(
    "success-marker",
    "Rehearsal output contains success marker",
    output.includes("Miniapp data source API flow check passed.") ? "PASS" : "FAIL",
    output.includes("Miniapp data source API flow check passed.")
      ? "Success marker found."
      : "Success marker missing from api-flow-check output.",
  ),
  check(
    "local-boundary",
    "Gate preserves local-only boundary",
    includesAll(apiFlow, ["127.0.0.1", "createServer"]) && includesAll(dataSource, ["devLogin", "ensureDevLogin"])
      ? "PASS"
      : "FAIL",
    "This rehearsal must remain clearly local and must not be treated as WeChat DevTools, phone, deployed API, or real owner evidence.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "OPERATIONS_REHEARSAL_READY" : "OPERATIONS_REHEARSAL_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Operations Rehearsal Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate runs the local miniapp data-source API rehearsal against an in-process API server. It proves the local MVP operations loop can execute through API contracts. It does not prove WeChat DevTools, real phone, deployed backend, PostgreSQL, legal/privacy, or first-event readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Rehearsed Flow",
  "",
  "- Operator publishes learning content.",
  "- Member completes learning and creates a share link.",
  "- New user enters through attribution and registers for an activity.",
  "- Operator checks in the registration.",
  "- Organizer sees only city-scoped masked registrations and assists check-in.",
  "- Member submits a course lead.",
  "- Operator marks follow-up and records a manual conversion.",
  "- Member submits organizer application and operator reviews it.",
  "- Contribution, attribution, PMF, audit logs, and PII request governance update from API state.",
  "",
  "## Boundary",
  "",
  "- This is local rehearsal evidence only.",
  "- Do not use this gate as real owner activity evidence.",
  "- Do not relabel the project as pilot-ready unless the final trial readiness gate passes with real external evidence.",
  "",
  "## Raw Output",
  "",
  "```text",
  output.trim() || "(no output)",
  "```",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Operations rehearsal status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
