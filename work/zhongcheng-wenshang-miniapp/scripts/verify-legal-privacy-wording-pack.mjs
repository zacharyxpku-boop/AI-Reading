import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const packPath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-wording-pack.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-wording-pack-gate.md");
const enforce = process.argv.includes("--enforce");

const requiredSections = [
  "Purpose",
  "Source Principles For Review",
  "Privacy Policy Minimum Wording",
  "User Agreement Minimum Wording",
  "Member Benefit Wording",
  "Points And Contribution Wording",
  "Organizer Agreement Wording",
  "Course Consultation Wording",
  "Event Registration Wording",
  "PII Access Process Wording",
  "WeChat Platform Privacy Guide Mapping",
  "Review Questions For Legal/Privacy Owner",
  "Final Boundary",
];

const requiredMarkers = [
  "not legal advice",
  "LEGAL_PRIVACY_SIGNOFF_READY",
  "Personal Information Protection Law",
  "https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm",
  "minimum necessary",
  "privacy-consent",
  "correction, deletion, withdrawal",
  "Full-phone export is off by default",
  "Self-review is not allowed",
  "time-limited and scoped",
  "audit logged",
  "not balance, cash, commission, rebate, or settlement proof",
  "not enabled in first release",
  "automatic rebate",
  "automatic settlement",
  "permanent regional rights",
  "team commission",
  "WeChat privacy guide",
  "NOT_READY_FOR_REAL_PILOT",
];

const forbiddenUnqualifiedClaims = [
  /\bincome is guaranteed\b/i,
  /\bpermanent regional rights are approved\b/i,
  /\bpoints are approved as money\b/i,
  /\bWeChat Pay is enabled\b/i,
  /\bpayment is approved\b/i,
  /\bLEGAL_PRIVACY_SIGNOFF_READY means this wording pack is enough\b/i,
  /\bpilot-ready\b/i,
  /\bproduction-ready\b/i,
  /\bcollect real owner personal data now\b/i,
];

function readFile(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

const pack = readFile(packPath);
const sectionChecks = requiredSections.map((marker) => ({
  marker,
  pass: pack.includes(`## ${marker}`),
}));
const markerChecks = requiredMarkers.map((marker) => ({
  marker,
  pass: pack.includes(marker),
}));
const forbiddenHits = forbiddenUnqualifiedClaims
  .map((pattern, index) => ({ source: pattern.source, hit: forbiddenUnqualifiedClaims[index].test(pack) }))
  .filter((entry) => entry.hit)
  .map((entry) => entry.source);

const checks = [
  check(
    "wording-pack-exists",
    "Legal/privacy wording pack exists",
    Boolean(pack),
    pack ? "outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md exists." : "Wording pack is missing.",
  ),
  check(
    "sections-ready",
    "Wording pack contains required review sections",
    sectionChecks.every((entry) => entry.pass),
    sectionChecks.every((entry) => entry.pass)
      ? "All required sections are present."
      : `Missing sections: ${sectionChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "markers-ready",
    "Wording pack covers privacy, agreement, member, points, organizer, course, event, PII, WeChat privacy guide, and boundary markers",
    markerChecks.every((entry) => entry.pass),
    markerChecks.every((entry) => entry.pass)
      ? "All required markers are present."
      : `Missing markers: ${markerChecks.filter((entry) => !entry.pass).map((entry) => entry.marker).join(", ")}`,
  ),
  check(
    "no-unqualified-risk-claims",
    "Wording pack does not make unqualified legal, payment, income, pilot, or production claims",
    forbiddenHits.length === 0,
    forbiddenHits.length === 0 ? "No forbidden unqualified claims found." : `Forbidden claims found: ${forbiddenHits.join(", ")}`,
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "LEGAL_PRIVACY_WORDING_PACK_READY" : "LEGAL_PRIVACY_WORDING_PACK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Legal And Privacy Wording Pack Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate verifies that the legal/privacy wording pack exists and covers first-release privacy, user agreement, member benefit, points, organizer, course consultation, event registration, PII access, WeChat privacy guide, and boundary language. It is not legal sign-off.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- `LEGAL_PRIVACY_WORDING_PACK_READY` means review-preparation wording exists.",
  "- It does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.",
  "- It does not authorize real owner personal-data collection, WeChat platform submission, payment, paid membership, organizer benefits, or controlled pilot.",
  "- The legal/privacy sign-off gate remains the authority for real pilot approval.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Legal/privacy wording pack status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
