import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const checklistPath = path.join(outputsDir, "zhongcheng-wenshang-evidence-intake-checklist.md");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-evidence-intake-status-report.md");

const ownerSections = [
  { owner: "Business Owner", heading: "## Business Owner Intake", tableColumns: 4 },
  { owner: "Technical", heading: "## Technical Intake", tableColumns: 5 },
  { owner: "Operations", heading: "## Operations Intake", tableColumns: 4 },
  { owner: "Legal And Compliance", heading: "## Legal And Compliance Intake", tableColumns: 4 },
];

const hardGateMap = [
  {
    gate: "BUSINESS_DECISION_READY",
    rerun: "Miniapp: node .\\scripts\\verify-business-decision-evidence.mjs",
    blockers: [
      "First trial city",
      "WeChat Mini Program AppID ownership",
      "No-payment first release decision",
      "Organizer boundary",
      "Pilot success criteria",
    ],
  },
  {
    gate: "TRIAL_BACKEND_READY",
    rerun: "API: npm.cmd run verify:trial-backend",
    blockers: [
      "PostgreSQL database",
      "Production runtime config",
      "WeChat login credentials",
      "JWT secret",
    ],
  },
  {
    gate: "TRIAL_API_SMOKE_READY",
    rerun: "API: npm.cmd run verify:trial-smoke",
    blockers: [
      "Production HTTPS API URL",
      "Approved CORS origin",
      "Dev login disabled",
      "Repository mode",
    ],
  },
  {
    gate: "TRIAL_ENVIRONMENT_READY",
    rerun: "Miniapp: node .\\scripts\\verify-trial-environment.mjs",
    blockers: [
      "WeChat Mini Program AppID ownership",
      "Miniapp production config",
      "Production HTTPS API URL",
    ],
  },
  {
    gate: "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
    rerun: "Miniapp: node .\\scripts\\verify-technical-deployment-evidence.mjs",
    blockers: [
      "Production HTTPS API URL",
      "Approved CORS origin",
      "PostgreSQL database",
      "Production runtime config",
      "WeChat login credentials",
      "JWT secret",
      "Miniapp production config",
      "WeChat Mini Program AppID ownership",
      "TRIAL_BACKEND_READY",
      "TRIAL_API_SMOKE_READY",
      "TRIAL_ENVIRONMENT_READY",
    ],
  },
  {
    gate: "DATA_PROTECTION_EVIDENCE_READY",
    rerun: "Miniapp: node .\\scripts\\verify-data-protection-evidence.mjs",
    blockers: [
      "Backup policy",
      "Backup retention",
      "Restore drill",
      "RTO/RPO",
      "Monitoring owner",
      "API health/error monitoring",
      "Audit log retention",
      "PII export tracking",
      "PII expiry/revocation",
      "Data deletion/correction process",
      "Incident escalation",
      "Redaction review",
      "TRIAL_BACKEND_READY",
      "TRIAL_API_SMOKE_READY",
      "TECHNICAL_DEPLOYMENT_EVIDENCE_READY",
      "LEGAL_PRIVACY_SIGNOFF_READY",
    ],
  },
  {
    gate: "WECHAT_EVIDENCE_READY",
    rerun: "Miniapp: node .\\scripts\\verify-wechat-evidence.mjs",
    blockers: [
      "WeChat evidence package",
      "Miniapp production config",
      "First event topic",
      "Venue and host",
      "Check-in SOP",
      "Follow-up SOP",
    ],
  },
  {
    gate: "WECHAT_PLATFORM_EVIDENCE_READY",
    rerun: "Miniapp: node .\\scripts\\verify-wechat-platform-evidence.mjs",
    blockers: [
      "WeChat Mini Program AppID ownership",
      "Mini Program category",
      "WeChat legal domain",
      "ICP/domain/HTTPS evidence",
      "WeChat privacy guide",
      "User agreement",
      "Privacy policy",
      "Developer/tester roles",
      "Upload version",
      "WeChat Pay boundary",
      "BUSINESS_DECISION_READY",
      "TRIAL_ENVIRONMENT_READY",
      "WECHAT_EVIDENCE_READY",
      "LEGAL_PRIVACY_SIGNOFF_READY",
    ],
  },
  {
    gate: "OPERATIONS_FIRST_EVENT_READY",
    rerun: "Miniapp: node .\\scripts\\verify-operations-first-event.mjs",
    blockers: [
      "First event topic",
      "Venue and host",
      "Seed owner list",
      "Invitation script",
      "Check-in SOP",
      "Follow-up SOP",
      "Organizer candidate criteria",
    ],
  },
  {
    gate: "LEGAL_PRIVACY_SIGNOFF_READY",
    rerun: "Miniapp: node .\\scripts\\verify-legal-privacy-signoff.mjs",
    blockers: [
      "Privacy policy",
      "User agreement",
      "Organizer agreement",
      "PII access process",
      "Member benefit wording",
      "Points/contribution wording",
    ],
  },
  {
    gate: "READY_FOR_CONTROLLED_WECHAT_TRIAL",
    rerun: "Miniapp: node .\\scripts\\trial-readiness-audit.mjs",
    blockers: [
      "First trial city",
      "Pilot success criteria",
      "Privacy policy",
      "User agreement",
      "Organizer agreement",
      "PII access process",
      "TRIAL_BACKEND_READY",
      "TRIAL_API_SMOKE_READY",
      "TRIAL_ENVIRONMENT_READY",
      "WECHAT_EVIDENCE_READY",
      "WECHAT_PLATFORM_EVIDENCE_READY",
      "DATA_PROTECTION_EVIDENCE_READY",
    ],
  },
];

function requireFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required file: ${filePath}`);
  }
  return fs.readFileSync(filePath, "utf8");
}

function sectionText(content, heading) {
  const start = content.indexOf(heading);
  if (start === -1) return "";
  const rest = content.slice(start + heading.length);
  const next = rest.search(/\n## /);
  return next === -1 ? rest : rest.slice(0, next);
}

function parseRows(section, owner, tableColumns) {
  return section
    .split(/\r?\n/)
    .filter((line) => line.startsWith("|") && !line.includes("---"))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()))
    .filter((cells) => cells.length === tableColumns && cells[0] !== "Item")
    .map((cells) => ({
      owner,
      item: cells[0],
      requiredInput: cells[1],
      evidence: cells[2],
      gateToRun: tableColumns === 5 ? cells[3].replaceAll("`", "") : "",
      status: cells.at(-1),
    }));
}

function isMissing(status) {
  return /^missing$/i.test(status);
}

function statusForItem(rows, item) {
  return rows.find((row) => row.item === item)?.status ?? "Missing";
}

const checklist = requireFile(checklistPath);
const rows = ownerSections.flatMap((entry) =>
  parseRows(sectionText(checklist, entry.heading), entry.owner, entry.tableColumns),
);

if (rows.length === 0) {
  throw new Error("No intake rows were parsed from the evidence checklist.");
}

const missingRows = rows.filter((row) => isMissing(row.status));
const ownerSummaries = ownerSections.map(({ owner }) => {
  const ownerRows = rows.filter((row) => row.owner === owner);
  const ownerMissing = ownerRows.filter((row) => isMissing(row.status));
  return {
    owner,
    total: ownerRows.length,
    missing: ownerMissing.length,
    complete: ownerRows.length - ownerMissing.length,
  };
});

const topOwner = [...ownerSummaries].sort((a, b) => b.missing - a.missing)[0];
const gateStatuses = hardGateMap.map((gate) => {
  const missingBlockers = gate.blockers.filter((item) => {
    if (item.startsWith("TRIAL_") || item.startsWith("WECHAT_")) return true;
    return isMissing(statusForItem(rows, item));
  });
  return { ...gate, missingBlockers };
});

const itemGateImpact = new Map();
for (const gate of hardGateMap) {
  for (const blocker of gate.blockers) {
    if (blocker.startsWith("TRIAL_") || blocker.startsWith("WECHAT_")) continue;
    if (!itemGateImpact.has(blocker)) itemGateImpact.set(blocker, []);
    itemGateImpact.get(blocker).push(gate.gate);
  }
}

const missingRowsWithImpact = missingRows
  .map((row) => ({
    ...row,
    blockedGates: itemGateImpact.get(row.item) ?? [],
  }))
  .sort((a, b) => b.blockedGates.length - a.blockedGates.length || a.owner.localeCompare(b.owner) || a.item.localeCompare(b.item));

const ownerActionPacks = ownerSections.map(({ owner }) => ({
  owner,
  items: missingRowsWithImpact.filter((row) => row.owner === owner),
}));

const allEvidenceSubmitted = missingRows.length === 0;
const conclusion = allEvidenceSubmitted ? "INTAKE_ITEMS_SUBMITTED_RECHECK_GATES" : "INTAKE_EVIDENCE_MISSING";

const lines = [
  "# Zhongcheng Wenshang Evidence Intake Status Report",
  "",
  `Generated at: ${new Date().toISOString()}`,
  "",
  `Conclusion: ${conclusion}`,
  "",
  "This report is generated from `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`. It does not inspect screenshots, secrets, WeChat DevTools, a real backend, or legal signatures.",
  "",
  "## Summary",
  "",
  `- Total intake items: ${rows.length}`,
  `- Missing intake items: ${missingRows.length}`,
  `- Completed intake items: ${rows.length - missingRows.length}`,
  `- Owner with most missing items: ${topOwner.owner} (${topOwner.missing})`,
  "- Current readiness label remains `NOT_READY_FOR_REAL_PILOT` until all hard gates pass.",
  "",
  "## Owner Status",
  "",
  "| Owner | Total | Missing | Completed |",
  "|---|---:|---:|---:|",
  ...ownerSummaries.map((entry) => `| ${entry.owner} | ${entry.total} | ${entry.missing} | ${entry.complete} |`),
  "",
  "## Missing Items",
  "",
  "| Owner | Item | Evidence Needed | Gate To Rerun | Blocking Gates |",
  "|---|---|---|---|---|",
  ...missingRowsWithImpact.map((row) => `| ${row.owner} | ${row.item} | ${row.evidence.replaceAll("|", "\\|")} | ${row.gateToRun || "Review packet / owner sign-off"} | ${row.blockedGates.join(", ") || "Owner packet prerequisite"} |`),
  "",
  "## Highest Impact Missing Evidence",
  "",
  "These are the first intake items to collect because they unblock the most downstream hard gates. A row here is still not accepted evidence until the mapped gate passes.",
  "",
  "| Rank | Owner | Item | Blocks | Evidence Needed | Rerun |",
  "|---:|---|---|---|---|---|",
  ...missingRowsWithImpact
    .slice(0, 12)
    .map((row, index) => `| ${index + 1} | ${row.owner} | ${row.item} | ${row.blockedGates.join(", ") || "Owner packet prerequisite"} | ${row.evidence.replaceAll("|", "\\|")} | ${row.gateToRun || "Review packet / owner sign-off"} |`),
  "",
  "## Owner Action Packs",
  "",
  ...ownerActionPacks.flatMap((pack) => [
    `### ${pack.owner}`,
    "",
    `Missing: ${pack.items.length}`,
    "",
    "| Priority | Item | Evidence Needed | Rerun / Review | Blocks |",
    "|---:|---|---|---|---|",
    ...pack.items.map((row, index) => `| ${index + 1} | ${row.item} | ${row.evidence.replaceAll("|", "\\|")} | ${row.gateToRun || "Review packet / owner sign-off"} | ${row.blockedGates.join(", ") || "Owner packet prerequisite"} |`),
    "",
  ]),
  "",
  "## Hard Gate Blockers",
  "",
  "| Gate | Missing Blockers | Rerun After Evidence |",
  "|---|---|---|",
  ...gateStatuses.map((gate) => `| ${gate.gate} | ${gate.missingBlockers.join(", ")} | ${gate.rerun} |`),
  "",
  "## Next Control Move",
  "",
  allEvidenceSubmitted
    ? "- Intake rows are no longer marked Missing. Rerun the required gates and replace checklist statuses only with accepted evidence."
    : "- Collect the missing evidence from the owner with the most blockers first, then rerun the mapped gates.",
  "",
  "## Non-Negotiable Boundary",
  "",
  "Do not change the project label to `READY_FOR_CONTROLLED_WECHAT_TRIAL` until the final readiness gate says so.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`Evidence intake status: ${conclusion}`);
console.log(`Missing items: ${missingRows.length}`);
console.log(`Report: ${reportPath}`);
