import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const apiRoot = path.join(workspaceRoot, "work", "zhongcheng-wenshang-api");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-release-provenance-report.md");
const enforce = process.argv.includes("--enforce");

function readOutput(fileName) {
  const filePath = path.join(outputsDir, fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function gateStatus(fileName, fallback = "UNKNOWN") {
  return readOutput(fileName).match(/^Conclusion:\s*([A-Z0-9_]+)/m)?.[1] ?? fallback;
}

function fileStat(label, filePath) {
  const exists = fs.existsSync(filePath);
  const stat = exists ? fs.statSync(filePath) : null;
  return {
    label,
    filePath,
    exists,
    bytes: stat?.size ?? 0,
    modifiedAt: stat?.mtime?.toISOString() ?? "(missing)",
  };
}

function gitValue(args) {
  try {
    return execFileSync("git", args, {
      cwd: workspaceRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch {
    return "";
  }
}

const gitRoot = gitValue(["rev-parse", "--show-toplevel"]);
const gitCommit = gitRoot ? gitValue(["rev-parse", "HEAD"]) : "";
const gitBranch = gitRoot ? gitValue(["rev-parse", "--abbrev-ref", "HEAD"]) : "";
const gitDirty = gitRoot ? gitValue(["status", "--short"]) : "";
const hasGitProvenance = Boolean(gitRoot && gitCommit);

function dirtyPath(line) {
  const match = line.match(/^[ MADRCU?!]{1,2}\s+(.+)$/);
  return (match?.[1] ?? line.slice(3)).trim().replaceAll("\\", "/");
}

function isGeneratedOutputPath(filePath) {
  return filePath.startsWith("outputs/");
}

const dirtyPaths = gitDirty ? gitDirty.split(/\r?\n/).filter(Boolean).map(dirtyPath) : [];
const sourceDirtyPaths = dirtyPaths.filter((filePath) => !isGeneratedOutputPath(filePath));
const generatedOutputDirtyPaths = dirtyPaths.filter(isGeneratedOutputPath);
const cleanSourceTree = hasGitProvenance && sourceDirtyPaths.length === 0;

const gateRows = [
  ["Final readiness", gateStatus("zhongcheng-wenshang-trial-readiness-gate.md"), "outputs/zhongcheng-wenshang-trial-readiness-gate.md"],
  ["Unified trial gate", gateStatus("zhongcheng-wenshang-unified-trial-gate-report.md"), "outputs/zhongcheng-wenshang-unified-trial-gate-report.md"],
  ["API container handoff", gateStatus("zhongcheng-wenshang-api-container-handoff-gate.md"), "outputs/zhongcheng-wenshang-api-container-handoff-gate.md"],
  ["Trial config template", gateStatus("zhongcheng-wenshang-trial-config-template-gate.md"), "outputs/zhongcheng-wenshang-trial-config-template-gate.md"],
  ["Trial env file preflight", gateStatus("zhongcheng-wenshang-trial-env-file-gate.md"), "outputs/zhongcheng-wenshang-trial-env-file-gate.md"],
  ["Backup restore evidence pack", gateStatus("zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"), "outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md"],
  ["Migration rollback runbook", gateStatus("zhongcheng-wenshang-migration-rollback-runbook-gate.md"), "outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md"],
  ["Release review packet", gateStatus("zhongcheng-wenshang-release-review-packet-gate.md"), "outputs/zhongcheng-wenshang-release-review-packet-gate.md"],
  ["API backend environment", gateStatus("zhongcheng-wenshang-trial-backend-gate.md"), "outputs/zhongcheng-wenshang-trial-backend-gate.md"],
  ["Remote API smoke", gateStatus("zhongcheng-wenshang-trial-api-smoke-gate.md"), "outputs/zhongcheng-wenshang-trial-api-smoke-gate.md"],
  ["Miniapp API flow", gateStatus("zhongcheng-wenshang-miniapp-api-flow-gate.md"), "outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md"],
  ["Miniapp trial environment", gateStatus("zhongcheng-wenshang-trial-environment-gate.md"), "outputs/zhongcheng-wenshang-trial-environment-gate.md"],
  ["WeChat evidence", gateStatus("zhongcheng-wenshang-wechat-evidence-gate.md"), "outputs/zhongcheng-wenshang-wechat-evidence-gate.md"],
  ["WeChat screenshot manifest", gateStatus("zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"), "outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md"],
  ["Operations evidence sequence", gateStatus("zhongcheng-wenshang-operations-evidence-sequence-gate.md"), "outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md"],
  ["Legal/privacy sequence", gateStatus("zhongcheng-wenshang-legal-privacy-sequence-gate.md"), "outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md"],
  ["Owner evidence task board", gateStatus("zhongcheng-wenshang-owner-evidence-task-board-gate.md"), "outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md"],
  ["Owner evidence packet map", gateStatus("zhongcheng-wenshang-owner-evidence-packet-map-gate.md"), "outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md"],
  ["Business decision sequence", gateStatus("zhongcheng-wenshang-business-decision-sequence-gate.md"), "outputs/zhongcheng-wenshang-business-decision-sequence-gate.md"],
  ["Technical evidence sequence", gateStatus("zhongcheng-wenshang-technical-evidence-sequence-gate.md"), "outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md"],
  ["Evidence intake checklist", gateStatus("zhongcheng-wenshang-evidence-intake-checklist-gate.md"), "outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md"],
  ["Evidence intake", gateStatus("zhongcheng-wenshang-evidence-intake-status-report.md", "INTAKE_STATUS_UNKNOWN"), "outputs/zhongcheng-wenshang-evidence-intake-status-report.md"],
];

const trackedFiles = [
  fileStat("API package manifest", path.join(apiRoot, "package.json")),
  fileStat("API lockfile", path.join(apiRoot, "package-lock.json")),
  fileStat("API Dockerfile", path.join(apiRoot, "Dockerfile")),
  fileStat("API trial env example", path.join(apiRoot, ".env.trial.example")),
  fileStat("API trial env preflight verifier", path.join(apiRoot, "scripts", "verify-trial-env-file.mjs")),
  fileStat("API backup restore evidence pack verifier", path.join(apiRoot, "scripts", "verify-backup-restore-evidence-pack.mjs")),
  fileStat("API migration rollback runbook", path.join(apiRoot, "docs", "migration-rollback-runbook.md")),
  fileStat("API migration rollback verifier", path.join(apiRoot, "scripts", "verify-migration-rollback-runbook.mjs")),
  fileStat("API trial deployment handoff", path.join(apiRoot, "docs", "trial-deployment-handoff.md")),
  fileStat("API container deployment handoff", path.join(apiRoot, "docs", "container-deployment.md")),
  fileStat("Miniapp project config", path.join(root, "project.config.json")),
  fileStat("Miniapp env config", path.join(root, "config", "env.js")),
  fileStat("Miniapp API flow gate verifier", path.join(root, "scripts", "verify-miniapp-api-flow-gate.mjs")),
  fileStat("Miniapp API flow gate report", path.join(outputsDir, "zhongcheng-wenshang-miniapp-api-flow-gate.md")),
  fileStat("Miniapp trial config doc", path.join(root, "docs", "trial-environment-config.md")),
  fileStat("Miniapp WeChat runbook", path.join(root, "docs", "wechat-devtools-trial-runbook.md")),
  fileStat("Miniapp WeChat screenshot manifest verifier", path.join(root, "scripts", "verify-wechat-screenshot-manifest.mjs")),
  fileStat("Operations evidence sequence verifier", path.join(root, "scripts", "verify-operations-evidence-sequence.mjs")),
  fileStat("Operations evidence sequence", path.join(outputsDir, "zhongcheng-wenshang-operations-evidence-sequence.md")),
  fileStat("Legal/privacy sequence verifier", path.join(root, "scripts", "verify-legal-privacy-sequence.mjs")),
  fileStat("Legal/privacy sequence", path.join(outputsDir, "zhongcheng-wenshang-legal-privacy-sequence.md")),
  fileStat("Owner evidence task board verifier", path.join(root, "scripts", "verify-owner-evidence-task-board.mjs")),
  fileStat("Owner evidence task board", path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.md")),
  fileStat("Owner evidence task board JSON", path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-task-board.json")),
  fileStat("Owner evidence packet map verifier", path.join(root, "scripts", "verify-owner-evidence-packet-map.mjs")),
  fileStat("Owner evidence packet map", path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-packet-map.md")),
  fileStat("Owner evidence packet map JSON", path.join(outputsDir, "zhongcheng-wenshang-owner-evidence-packet-map.json")),
  fileStat("Business decision sequence verifier", path.join(root, "scripts", "verify-business-decision-sequence.mjs")),
  fileStat("Business decision sequence", path.join(outputsDir, "zhongcheng-wenshang-business-decision-sequence.md")),
  fileStat("Technical evidence sequence verifier", path.join(root, "scripts", "verify-technical-evidence-sequence.mjs")),
  fileStat("Technical evidence sequence", path.join(outputsDir, "zhongcheng-wenshang-technical-evidence-sequence.md")),
  fileStat("Evidence intake checklist verifier", path.join(root, "scripts", "verify-evidence-intake-checklist.mjs")),
  fileStat("Release review packet verifier", path.join(root, "scripts", "verify-release-review-packet.mjs")),
  fileStat("Release review packet", path.join(outputsDir, "zhongcheng-wenshang-release-review-packet-index.md")),
];

const missingTrackedFiles = trackedFiles.filter((entry) => !entry.exists);
const status =
  hasGitProvenance && cleanSourceTree && missingTrackedFiles.length === 0
    ? "RELEASE_PROVENANCE_RECORDED"
    : "RELEASE_PROVENANCE_INCOMPLETE";

const provenanceChecks = [
  ["git-root", "Git repository root is available", hasGitProvenance && Boolean(gitRoot), gitRoot || "Missing git root."],
  ["git-commit", "Commit hash is available", hasGitProvenance && Boolean(gitCommit), gitCommit || "Missing git commit."],
  [
    "clean-source-tree",
    "Source tree is clean outside regenerated output reports",
    cleanSourceTree,
    cleanSourceTree
      ? `No non-output source changes. Regenerated output reports currently dirty: ${generatedOutputDirtyPaths.length}.`
      : `Non-output source changes exist: ${sourceDirtyPaths.join(", ") || "Git provenance is missing."}`,
  ],
  [
    "generated-output-state",
    "Regenerated output reports are tracked by source-control readiness",
    true,
    generatedOutputDirtyPaths.length === 0
      ? "No regenerated output reports are dirty at provenance generation time."
      : `Regenerated reports were dirty at provenance generation time and should be committed before sharing a handoff packet: ${generatedOutputDirtyPaths.join(", ")}`,
  ],
  [
    "tracked-handoff-files",
    "Tracked handoff files exist",
    missingTrackedFiles.length === 0,
    missingTrackedFiles.length === 0
      ? "All tracked handoff files exist."
      : `Missing: ${missingTrackedFiles.map((entry) => path.relative(workspaceRoot, entry.filePath).replaceAll("\\", "/")).join(", ")}`,
  ],
];

const lines = [
  "# Zhongcheng Wenshang Release Provenance Report",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This report records which local source and handoff artifacts were present when the readiness reports were generated. It does not prove deployment, WeChat approval, real backend availability, database state, or legal sign-off.",
  "",
  "## Git Provenance",
  "",
  `- Git root: ${gitRoot || "(missing - current workspace is not a git repository)"}`,
  `- Branch: ${gitBranch || "(missing)"}`,
  `- Commit: ${gitCommit || "(missing)"}`,
  `- Dirty status: ${gitDirty ? "DIRTY" : hasGitProvenance ? "CLEAN" : "(unknown)"}`,
  `- Dirty non-output source paths: ${sourceDirtyPaths.length}`,
  `- Dirty generated output reports: ${generatedOutputDirtyPaths.length}`,
  "",
  "## Provenance Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...provenanceChecks.map(([id, label, pass, evidence]) => `| ${id} | ${label} | ${pass ? "PASS" : "FAIL"} | ${String(evidence).replaceAll("|", "\\|")} |`),
  "",
  "## Gate Snapshot",
  "",
  "| Gate | Status | Evidence |",
  "|---|---|---|",
  ...gateRows.map(([gate, statusText, evidence]) => `| ${gate} | ${statusText} | ${evidence} |`),
  "",
  "## Tracked Handoff Files",
  "",
  "| Artifact | Exists | Bytes | Modified At | Path |",
  "|---|---|---:|---|---|",
  ...trackedFiles.map((entry) => `| ${entry.label} | ${entry.exists ? "YES" : "NO"} | ${entry.bytes} | ${entry.modifiedAt} | ${path.relative(workspaceRoot, entry.filePath).replaceAll("\\", "/")} |`),
  "",
  "## Release Claim Boundary",
  "",
  "- `RELEASE_PROVENANCE_RECORDED` means this report found git version evidence and the named handoff files.",
  "- `RELEASE_PROVENANCE_RECORDED` requires the source tree to be clean outside regenerated `outputs/` reports at the moment this report is generated.",
  "- Dirty generated output reports are tracked as handoff follow-up through `outputs/zhongcheng-wenshang-source-control-readiness-gate.md` until they are committed.",
  "- `RELEASE_PROVENANCE_RECORDED` still does not mean pilot-ready or production-ready.",
  "- If git root, commit, clean source tree, or tracked handoff files are missing, this workspace cannot produce formal version provenance yet.",
  "- The final product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL` with real external evidence.",
  "",
  "## Next Required Provenance Evidence",
  "",
  "- Put the API and miniapp work into a real repository or approved source-control project.",
  "- Record branch, commit hash, build artifact digest, image digest, deployment URL, migration version, and WeChat upload version.",
  "- Re-run `node .\\scripts\\release-provenance-report.mjs` after source control and deployment evidence exist.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Release provenance status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && status !== "RELEASE_PROVENANCE_RECORDED") {
  process.exitCode = 1;
}
