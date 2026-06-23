import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const sopPath = path.join(outputsDir, "zhongcheng-wenshang-first-event-sop-pack.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-first-event-sop-pack-gate.md");
const enforce = process.argv.includes("--enforce");

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

const sop = readFile(sopPath);
const requiredMarkers = [
  "Required Pre-Event Gates",
  "Invitation Script",
  "Forbidden invitation claims",
  "Registration Confirmation SOP",
  "Check-In SOP",
  "Course Lead Follow-Up SOP",
  "Organizer Candidate Criteria",
  "24-Hour Follow-Up SLA",
  "Event-Day Run-Of-Show",
  "Evidence Package After Event",
  "Hard Stop Conditions",
  "not filled first-event evidence",
  "does not replace `OPERATIONS_FIRST_EVENT_READY`",
  "multi-level distribution",
  "team commission",
  "permanent regional income",
  "cash-equivalent points",
  "privacy consent",
  "approved PII grant",
];

const checks = requiredMarkers.map((marker) => ({
  marker,
  status: sop.includes(marker) ? "PASS" : "FAIL",
}));

const forbiddenPositiveClaims = [
  /\bguaranteed income\b/i,
  /\bautomatic rebate is allowed\b/i,
  /\bteam commission is allowed\b/i,
  /\bpermanent regional rights\b/i,
  /\bcash-equivalent points are allowed\b/i,
  /\bproduction-ready\b/i,
  /\bpilot-ready\b/i,
];

const forbiddenHits = forbiddenPositiveClaims
  .map((pattern) => pattern.source)
  .filter((source, index) => forbiddenPositiveClaims[index].test(sop));

const failures = checks.filter((check) => check.status === "FAIL");
const status = sop && failures.length === 0 && forbiddenHits.length === 0
  ? "FIRST_EVENT_SOP_PACK_READY"
  : "FIRST_EVENT_SOP_PACK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang First Event SOP Pack Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the first-event SOP pack exists and contains the expected operating controls. It does not prove a real event happened.",
  "",
  "## Checks",
  "",
  "| Marker | Status |",
  "|---|---|",
  ...checks.map((check) => `| ${check.marker.replaceAll("|", "\\|")} | ${check.status} |`),
  "",
  "## Forbidden Positive Claims",
  "",
  forbiddenHits.length === 0
    ? "- No forbidden positive readiness, commission, rebate, regional-rights, or cash-equivalent claims found."
    : `- Forbidden claim patterns found: ${forbiddenHits.join(", ")}`,
  "",
  "## Boundary",
  "",
  "- `FIRST_EVENT_SOP_PACK_READY` means the operations SOP is ready for internal training and rehearsal.",
  "- It does not mean `OPERATIONS_FIRST_EVENT_READY`.",
  "- It does not mean the project is ready for real restaurant or hotel owner invitations.",
  "- Filled event evidence, legal/privacy sign-off, data-protection evidence, WeChat platform evidence, and final readiness are still separate hard gates.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`First event SOP pack status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && status !== "FIRST_EVENT_SOP_PACK_READY") {
  process.exitCode = 1;
}
