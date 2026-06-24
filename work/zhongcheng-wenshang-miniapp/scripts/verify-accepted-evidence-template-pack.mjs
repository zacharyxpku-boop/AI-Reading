import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-accepted-evidence-template-pack-gate.md");
const enforce = process.argv.includes("--enforce");

function readOutput(fileName) {
  const filePath = path.join(outputsDir, fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function hasAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, passed, evidence) {
  return {
    id,
    label,
    status: passed ? "PASS" : "FAIL",
    evidence,
  };
}

const acceptedPack = readOutput("zhongcheng-wenshang-accepted-evidence-template-pack.md");
const fakeSamplePack = readOutput("zhongcheng-wenshang-fake-evidence-sample-pack.md");

const checks = [
  check(
    "accepted-pack-exists",
    "Accepted evidence template pack exists",
    Boolean(acceptedPack),
    acceptedPack
      ? "outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md exists."
      : "Missing outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md.",
  ),
  check(
    "fake-sample-pack-boundary",
    "Fake sample pack is explicitly non-evidence",
    hasAll(fakeSamplePack, ["NON_EVIDENCE_SAMPLE", "must not be attached as proof", "not accepted evidence"]),
    "The fake sample pack must be impossible to confuse with accepted evidence.",
  ),
  check(
    "status-boundary",
    "Readiness status boundary is explicit",
    hasAll(acceptedPack, ["NOT_READY_FOR_REAL_PILOT", "READY_FOR_CONTROLLED_WECHAT_TRIAL"]),
    "Template instructions must preserve the current not-ready label and the only allowed controlled-trial label.",
  ),
  check(
    "acceptance-matrix",
    "Highest-impact acceptance matrix exists",
    hasAll(acceptedPack, [
      "Highest Impact Evidence Acceptance Matrix",
      "WeChat Mini Program AppID ownership",
      "Privacy policy",
      "User agreement",
      "Miniapp production config",
      "Production HTTPS API URL",
    ]),
    "The pack must prioritize the evidence that blocks the most downstream gates.",
  ),
  check(
    "rejected-evidence-examples",
    "Rejected evidence examples are concrete",
    hasAll(acceptedPack, ["touristappid", "raw AppSecret", "localhost", "memory repository mode", "skipped smoke test"]),
    "The pack must name the common proof substitutes that cannot clear pilot gates.",
  ),
  check(
    "owner-submission-packet",
    "Owner submission packet fields exist",
    hasAll(acceptedPack, [
      "Owner Submission Packet",
      "Evidence owner",
      "Decision or artifact version",
      "Redacted proof",
      "Linked gate",
      "Boundary statement",
    ]),
    "Accepted evidence must have accountable ownership, versioning, redaction, gate mapping, and boundary text.",
  ),
  check(
    "redaction-rules",
    "Secret and PII redaction rules exist",
    hasAll(acceptedPack, [
      "Do not paste secrets",
      "Do not paste raw phone lists",
      "openid",
      "unionid",
      "session_key",
      "access tokens",
      "JWT",
      "Do not use screenshots that expose secrets or PII",
    ]),
    "The template pack must block secrets, token leakage, and raw owner PII from evidence files.",
  ),
  check(
    "invalid-proof-rules",
    "Invalid proof substitutes are rejected",
    hasAll(acceptedPack, ["Do not use localhost", "memory-mode", "tourist AppID", "skipped tests", "unfilled templates"]),
    "The pack must reject local-only, mock-only, skipped-test, and blank-template submissions.",
  ),
  check(
    "follow-up-commands",
    "Follow-up verification commands are mapped",
    hasAll(acceptedPack, [
      "node .\\scripts\\evidence-intake-status.mjs",
      "node .\\scripts\\trial-readiness-audit.mjs",
      "node .\\scripts\\verify-business-decision-evidence.mjs",
      "node .\\scripts\\verify-trial-environment.mjs",
      "node .\\scripts\\verify-wechat-platform-evidence.mjs",
      "npm.cmd run verify:trial-smoke",
      "node .\\scripts\\verify-technical-deployment-evidence.mjs",
    ]),
    "Owners need exact commands to rerun after submitting accepted evidence.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status =
  failures.length === 0
    ? "ACCEPTED_EVIDENCE_TEMPLATE_PACK_READY"
    : "ACCEPTED_EVIDENCE_TEMPLATE_PACK_INCOMPLETE";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Accepted Evidence Template Pack Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate proves only that the accepted-evidence instructions are structured, specific, and bounded. It is not accepted evidence, does not approve any owner submission, and does not make the mini program pilot-ready.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- This gate does not validate a real WeChat AppID.",
  "- This gate does not validate a deployed HTTPS backend, PostgreSQL, WeChat login, legal sign-off, platform setup, or first-city operations evidence.",
  "- Fake sample files remain `NON_EVIDENCE_SAMPLE` and must not be attached as proof.",
  "- The correct project label remains `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.",
  "",
  "## Next Use",
  "",
  "- Owners should fill the relevant evidence templates with redacted proof and accountability fields.",
  "- After any accepted evidence is submitted, rerun `node .\\scripts\\evidence-intake-status.mjs` and the mapped hard gate.",
  "- Rerun `node .\\scripts\\trial-readiness-audit.mjs` after mapped hard gates change.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Accepted evidence template pack status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
