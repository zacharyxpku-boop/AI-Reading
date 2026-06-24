import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-source-control-readiness-gate.md");
const enforce = process.argv.includes("--enforce");

function runGit(args) {
  const result = spawnSync("git", args, {
    cwd: workspaceRoot,
    encoding: "utf8",
    shell: false,
  });

  return {
    status: result.status ?? 1,
    stdout: (result.stdout || "").trim(),
    stderr: (result.stderr || "").trim(),
    error: result.error?.message || "",
  };
}

function check(id, label, pass, evidence) {
  return { id, label, status: pass ? "PASS" : "FAIL", evidence };
}

function hasText(value) {
  return Boolean(value && value.trim());
}

function dirtyPath(line) {
  const match = line.match(/^[ MADRCU?!]{1,2}\s+(.+)$/);
  return (match?.[1] ?? line.slice(3)).trim().replaceAll("\\", "/");
}

function isGeneratedOutputPath(filePath) {
  return filePath.startsWith("outputs/");
}

const gitRoot = runGit(["rev-parse", "--show-toplevel"]);
const head = runGit(["rev-parse", "HEAD"]);
const branch = runGit(["rev-parse", "--abbrev-ref", "HEAD"]);
const status = runGit(["status", "--short"]);
const remote = runGit(["remote", "get-url", "origin"]);
const trackedMiniapp = runGit(["ls-files", "--error-unmatch", "work/zhongcheng-wenshang-miniapp/app.json"]);
const trackedApi = runGit(["ls-files", "--error-unmatch", "work/zhongcheng-wenshang-api/package.json"]);

const hasGitRoot = gitRoot.status === 0 && hasText(gitRoot.stdout);
const hasCommit = head.status === 0 && /^[0-9a-f]{7,40}$/i.test(head.stdout);
const hasBranch = branch.status === 0 && hasText(branch.stdout) && branch.stdout !== "HEAD";
const dirtyPaths = status.status === 0 && status.stdout ? status.stdout.split(/\r?\n/).filter(Boolean).map(dirtyPath) : [];
const sourceDirtyPaths = dirtyPaths.filter((filePath) => !isGeneratedOutputPath(filePath));
const generatedOutputDirtyPaths = dirtyPaths.filter(isGeneratedOutputPath);
const cleanHandoffSourceTree = status.status === 0 && sourceDirtyPaths.length === 0;
const hasOrigin = remote.status === 0 && hasText(remote.stdout);
const originLooksRemote = /^https?:\/\//.test(remote.stdout) || /^git@/.test(remote.stdout) || /^ssh:\/\//.test(remote.stdout);
const miniappTracked = trackedMiniapp.status === 0;
const apiTracked = trackedApi.status === 0;

const checks = [
  check("git-root", "Git repository root exists", hasGitRoot, hasGitRoot ? `Git root: ${gitRoot.stdout}` : "Workspace is not inside a git repository."),
  check("commit", "Release commit exists", hasCommit, hasCommit ? `HEAD: ${head.stdout}` : "No git commit can be resolved from this workspace."),
  check("branch", "Named branch exists", hasBranch, hasBranch ? `Branch: ${branch.stdout}` : "No named branch can be resolved, or repository is detached."),
  check(
    "clean-working-tree",
    "Handoff source tree is clean outside regenerated gate outputs",
    cleanHandoffSourceTree,
    cleanHandoffSourceTree
      ? `No uncommitted source changes outside outputs/. Regenerated output reports: ${generatedOutputDirtyPaths.length}.`
      : `Uncommitted or untracked non-output changes exist, or git status failed: ${sourceDirtyPaths.join(", ") || status.stderr || status.error}`,
  ),
  check(
    "generated-outputs-committed",
    "Regenerated gate outputs are tracked as handoff follow-up",
    status.status === 0,
    generatedOutputDirtyPaths.length === 0
      ? "No regenerated output reports are dirty."
      : `Regenerated output reports are currently dirty after verification and must be committed before sharing a handoff packet: ${generatedOutputDirtyPaths.join(", ") || status.stderr || status.error}`,
  ),
  check("origin-remote", "Origin remote exists", hasOrigin, hasOrigin ? `origin: ${remote.stdout}` : "No remote origin URL is configured."),
  check(
    "origin-remote-url",
    "Origin remote is a shareable URL",
    hasOrigin && originLooksRemote,
    hasOrigin && originLooksRemote ? "origin remote uses http(s), git@, or ssh URL." : "origin remote is missing or does not look like a shareable remote URL.",
  ),
  check("miniapp-tracked", "Miniapp handoff files are tracked", miniappTracked, miniappTracked ? "Miniapp app.json is tracked by git." : "Miniapp app.json is not tracked by git."),
  check("api-tracked", "API handoff files are tracked", apiTracked, apiTracked ? "API package.json is tracked by git." : "API package.json is not tracked by git."),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const hardFailures = checks.filter((entry) => entry.status === "FAIL" && entry.id !== "generated-outputs-committed");
const ready = hardFailures.length === 0;
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang Source Control Readiness Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${ready ? "SOURCE_CONTROL_READY" : "SOURCE_CONTROL_NOT_READY"}`,
  "",
  "This gate protects technical handoff provenance. A local generated folder is not enough for a real pilot handoff unless the miniapp and API are committed, clean, and available from a shareable remote repository.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Required Before Technical Team Handoff",
  "",
  "- Create or use the real project repository approved by the business owner.",
  "- Commit the API scaffold, miniapp scaffold, scripts, docs, and gate outputs that are intended for handoff.",
  "- Configure a shareable remote origin that the technical team can access.",
  "- Keep source files clean at the handoff commit.",
  "- Commit regenerated gate outputs before final handoff; dirty reports are handoff follow-up evidence, not source-tree failure evidence.",
  "- This gate uses `git status --short` and treats non-output source changes as handoff blockers while reporting regenerated output changes separately.",
  "- Rerun `node .\\scripts\\verify-source-control-readiness.mjs --enforce` and `node .\\scripts\\release-provenance-report.mjs`.",
  "",
  "## Boundary",
  "",
  "Do not claim release provenance is complete while this gate is `SOURCE_CONTROL_NOT_READY`.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Source control readiness status: ${ready ? "SOURCE_CONTROL_READY" : "SOURCE_CONTROL_NOT_READY"}`);
console.log(`Report: ${reportPath}`);

if (enforce && !ready) {
  process.exitCode = 1;
}
