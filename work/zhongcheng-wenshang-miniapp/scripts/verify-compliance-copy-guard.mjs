import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-compliance-copy-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  const filePath = path.join(miniappRoot, relativePath);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, status, evidence) {
  return { id, label, status, evidence };
}

function includesAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

const files = {
  courses: read("pages/courses/index.wxml"),
  mine: read("pages/mine/index.wxml"),
  organizer: read("pages/organizer/index.wxml"),
  events: read("pages/events/index.wxml"),
  learning: read("pages/learning/index.wxml"),
  admin: read("pages/admin/index.wxml"),
};

const joinedUserCopy = Object.values(files).join("\n");
const dangerousPositiveClaims = [
  "guaranteed income",
  "guaranteed regional income",
  "permanent regional income",
  "team commission",
  "automatic rebate",
  "automatic settlement",
  "cash-equivalent points",
  "cash equivalent points",
  "multi-level distribution",
  "pull-head income",
  "WeChat Pay enabled",
  "payment is live",
  "production-ready",
  "pilot-ready",
  "regional rights are guaranteed",
];

function lineIsAllowed(line) {
  return /\bnot\b|\bNo\b|\bwithout legal\b|\brequire compliance review\b|\bstill require compliance review\b|\blater\b|\bfalse\b/i.test(line);
}

const violations = [];
for (const [name, text] of Object.entries(files)) {
  for (const [lineIndex, line] of text.split(/\r?\n/).entries()) {
    for (const phrase of dangerousPositiveClaims) {
      if (line.toLowerCase().includes(phrase.toLowerCase()) && !lineIsAllowed(line)) {
        violations.push(`${name}:${lineIndex + 1}: ${phrase}`);
      }
    }
  }
}

const protectiveCopyChecks = [
  check(
    "mine-points-boundary",
    "Mine page states contribution is not cash, commission, or guaranteed regional income",
    includesAll(files.mine, ["Contribution is not cash income", "Points are not cash", "commission", "guaranteed regional income", "Cash equivalent"])
      ? "PASS"
      : "FAIL",
    "Member contribution page must preserve points/cash/commission boundary language.",
  ),
  check(
    "organizer-boundary",
    "Organizer page states city scope is service and check-in support, not income or settlement",
    includesAll(files.organizer, ["organizer city scope", "event service", "check-in support", "not regional income", "commission settlement"])
      ? "PASS"
      : "FAIL",
    "Organizer page must avoid implying regional income, commission, or automatic settlement.",
  ),
  check(
    "course-payment-boundary",
    "Course page states interest comes before payment and compliance review is required",
    includesAll(files.courses, ["Interest first, payment later", "recorded manually", "payments", "regional rights", "compliance review"])
      ? "PASS"
      : "FAIL",
    "Course page must avoid implying live payment, refund, or regional-rights workflow.",
  ),
  check(
    "event-follow-up-boundary",
    "Event page frames registration as event registration and follow-up only",
    includesAll(files.events, ["event registration and follow-up only", "privacyConsent"])
      ? "PASS"
      : "FAIL",
    "Event page must keep personal-data collection scoped to registration and follow-up.",
  ),
  check(
    "admin-pii-boundary",
    "Admin page states PII export requires approved active grant and real evidence",
    includesAll(files.admin, ["approved active grant", "bounded dataset", "expiry", "revocation", "legal/privacy sign-off"])
      ? "PASS"
      : "FAIL",
    "Admin PII panel must preserve grant, expiry, revocation, and sign-off boundary language.",
  ),
  check(
    "dangerous-positive-claims",
    "User-facing miniapp copy has no unqualified income, commission, payment, or readiness claims",
    violations.length === 0 ? "PASS" : "FAIL",
    violations.length === 0 ? "No unqualified dangerous claims found." : violations.join("; "),
  ),
];

const failures = protectiveCopyChecks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "COMPLIANCE_COPY_GUARD_READY" : "COMPLIANCE_COPY_GUARD_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Compliance Copy Guard",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate checks user-facing miniapp copy for key compliance boundaries. It does not replace legal review, privacy sign-off, WeChat platform review, or payment compliance review.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...protectiveCopyChecks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- PASS means current miniapp copy keeps the first-release compliance guardrails visible.",
  "- PASS does not approve real data collection, payments, membership fees, refunds, regional benefits, organizer settlement, or controlled-trial launch.",
  "- The legal/privacy sign-off gate remains the authority for real pilot approval.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Compliance copy guard status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
