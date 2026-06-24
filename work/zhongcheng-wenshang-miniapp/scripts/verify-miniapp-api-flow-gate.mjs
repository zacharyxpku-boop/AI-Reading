import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-miniapp-api-flow-gate.md");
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
const runTrialGates = read("scripts/run-trial-gates.mjs");
const rootVerify = fs.readFileSync(path.join(workspaceRoot, "scripts", "verify.ps1"), "utf8");
const result = spawnSync(process.execPath, ["scripts/api-flow-check.mjs"], {
  cwd: miniappRoot,
  encoding: "utf8",
  shell: false,
});
const output = `${result.stdout || ""}\n${result.stderr || ""}`.trim();

const requiredFlowMarkers = [
  "createLearningItem",
  "completeLearning",
  "createShareLink",
  "captureAttribution",
  "createActivity",
  "registerActivity",
  "checkInActivity",
  "listOrganizerRegistrations",
  "assistCheckInActivity",
  "submitCourseLead",
  "updateCourseLeadStatus",
  "recordConversion",
  "submitOrganizerApplication",
  "reviewOrganizerApplication",
  "loadMemberContribution",
  "loadAttributionSummary",
  "loadPmfMetrics",
  "listAuditLogs",
  "createPiiAccessRequest",
  "reviewPiiAccessRequest",
  "createDataRightsRequest",
  "reviewDataRightsRequest",
];

const checks = [
  check(
    "flow-markers",
    "Miniapp API flow covers the MVP closed loop",
    includesAll(apiFlow, requiredFlowMarkers) ? "PASS" : "FAIL",
    "The script covers learning, sharing, attribution, registration, check-in, organizer scope, course lead, manual conversion, organizer review, contribution, PMF, audit, PII access, and data-rights flows.",
  ),
  check(
    "flow-executes",
    "Miniapp API flow executes successfully",
    result.status === 0 ? "PASS" : "FAIL",
    result.status === 0 ? "api-flow-check exited 0." : `api-flow-check exited ${result.status ?? 1}.`,
  ),
  check(
    "success-marker",
    "Flow output contains success marker",
    output.includes("Miniapp data source API flow check passed.") ? "PASS" : "FAIL",
    output.includes("Miniapp data source API flow check passed.") ? "Success marker found." : "Success marker missing.",
  ),
  check(
    "root-entrypoint",
    "Root verification runs this gate",
    rootVerify.includes("verify-miniapp-api-flow-gate.mjs") ? "PASS" : "FAIL",
    rootVerify.includes("verify-miniapp-api-flow-gate.mjs")
      ? "scripts/verify.ps1 invokes verify-miniapp-api-flow-gate.mjs."
      : "scripts/verify.ps1 does not invoke this gate.",
  ),
  check(
    "unified-entrypoint",
    "Unified trial gate runs this gate",
    runTrialGates.includes("verify-miniapp-api-flow-gate.mjs") ? "PASS" : "FAIL",
    runTrialGates.includes("verify-miniapp-api-flow-gate.mjs")
      ? "run-trial-gates.mjs invokes verify-miniapp-api-flow-gate.mjs."
      : "run-trial-gates.mjs does not invoke this gate.",
  ),
  check(
    "local-boundary",
    "Gate keeps local-only boundary explicit",
    includesAll(apiFlow, ["127.0.0.1", "createServer", "allowDevLogin"]) ? "PASS" : "FAIL",
    "This gate is local API contract evidence only; it is not WeChat DevTools, real-device, deployed API, PostgreSQL, legal/privacy, or real owner pilot evidence.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "MINIAPP_API_FLOW_READY" : "MINIAPP_API_FLOW_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Miniapp API Flow Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate runs the miniapp data-source API flow against an in-process local API server. It proves that the current miniapp service layer can exercise the local MVP business loop through API contracts. It does not prove WeChat login, real devices, deployed infrastructure, PostgreSQL, legal/privacy approval, or real owner pilot readiness.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Covered Local Flow",
  "",
  "- Operator creates learning content and activity.",
  "- Member completes learning, creates share link, and carries attribution into registration and course lead.",
  "- Operator sees registrations, checks in owners, follows course lead, and records manual conversion.",
  "- Organizer sees only city-scoped masked registrations and can assist check-in inside scope.",
  "- Member contribution, attribution summary, PMF metrics, audit logs, PII access, and data-rights governance update from API state.",
  "",
  "## Boundary",
  "",
  "- This is local contract and service-layer evidence only.",
  "- It must not be used as proof of WeChat DevTools, phone, deployed backend, PostgreSQL, WeChat login, or real event evidence.",
  "- Final product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate passes with real external evidence.",
  "",
  "## Raw Output",
  "",
  "```text",
  output || "(no output)",
  "```",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Miniapp API flow status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
