import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const root = process.cwd();

function readJson(relativePath) {
  const absolutePath = path.join(root, relativePath);
  try {
    return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch (error) {
    throw new Error(`${relativePath} is not valid JSON: ${error.message}`);
  }
}

function assertFile(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Missing required file: ${relativePath}`);
  }
}

function assertContains(relativePath, text) {
  const absolutePath = path.join(root, relativePath);
  const content = fs.readFileSync(absolutePath, "utf8");
  if (!content.includes(text)) {
    throw new Error(`${relativePath} does not contain required marker: ${text}`);
  }
}

function assertJavaScriptSyntax(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (relativePath.endsWith(".mjs")) {
    execFileSync(process.execPath, ["--check", absolutePath], { stdio: "pipe" });
    return;
  }

  const content = fs.readFileSync(absolutePath, "utf8");
  try {
    new vm.Script(content, { filename: relativePath });
  } catch (error) {
    throw new Error(`${relativePath} has invalid JavaScript syntax: ${error.message}`);
  }
}

const appJson = readJson("app.json");
readJson("project.config.json");
readJson("sitemap.json");

for (const page of appJson.pages) {
  for (const ext of ["js", "json", "wxml", "wxss"]) {
    assertFile(`${page}.${ext}`);
  }
  readJson(`${page}.json`);
  assertJavaScriptSyntax(`${page}.js`);
}

for (const tab of appJson.tabBar.list) {
  if (!appJson.pages.includes(tab.pagePath)) {
    throw new Error(`tabBar page is not listed in pages: ${tab.pagePath}`);
  }
}

assertFile("services/api/client.js");
assertFile("services/api/contracts.js");
assertFile("services/data/mvp-data-source.js");
assertFile("services/mock/mvp-data.js");
assertFile("config/env.js");
assertFile("scripts/api-flow-check.mjs");
assertFile("scripts/verify-operations-rehearsal.mjs");
assertFile("scripts/verify-compliance-copy-guard.mjs");
assertFile("scripts/verify-external-blocker-dependency-map.mjs");
assertFile("scripts/verify-first-event-sop-pack.mjs");
assertFile("scripts/trial-readiness-audit.mjs");
assertFile("scripts/evidence-intake-status.mjs");
assertFile("scripts/handoff-artifact-manifest.mjs");
assertFile("scripts/project-status-dashboard.mjs");
assertFile("scripts/release-provenance-report.mjs");
assertFile("scripts/run-trial-gates.mjs");
assertFile("scripts/verify-go-live-handoff-pack.mjs");
assertFile("scripts/verify-business-decision-evidence.mjs");
assertFile("scripts/verify-technical-deployment-evidence.mjs");
assertFile("scripts/verify-ci-readiness.mjs");
assertFile("scripts/verify-legal-privacy-signoff.mjs");
assertFile("scripts/verify-operations-first-event.mjs");
assertFile("scripts/verify-source-control-readiness.mjs");
assertFile("scripts/verify-remote-repository-evidence.mjs");
assertFile("scripts/verify-wechat-platform-evidence.mjs");
assertFile("scripts/verify-data-protection-evidence.mjs");
assertFile("scripts/verify-trial-config-template.mjs");
assertFile("scripts/verify-trial-environment.mjs");
assertFile("scripts/verify-wechat-evidence.mjs");
assertFile("docs/trial-environment-config.md");
assertFile("docs/wechat-devtools-trial-runbook.md");
assertJavaScriptSyntax("app.js");
assertJavaScriptSyntax("services/api/client.js");
assertJavaScriptSyntax("services/api/contracts.js");
assertJavaScriptSyntax("services/data/mvp-data-source.js");
assertJavaScriptSyntax("services/mock/mvp-data.js");
assertJavaScriptSyntax("config/env.js");
assertJavaScriptSyntax("scripts/api-flow-check.mjs");
assertJavaScriptSyntax("scripts/verify-operations-rehearsal.mjs");
assertJavaScriptSyntax("scripts/verify-compliance-copy-guard.mjs");
assertJavaScriptSyntax("scripts/verify-external-blocker-dependency-map.mjs");
assertJavaScriptSyntax("scripts/verify-first-event-sop-pack.mjs");
assertJavaScriptSyntax("scripts/trial-readiness-audit.mjs");
assertJavaScriptSyntax("scripts/evidence-intake-status.mjs");
assertJavaScriptSyntax("scripts/handoff-artifact-manifest.mjs");
assertJavaScriptSyntax("scripts/project-status-dashboard.mjs");
assertJavaScriptSyntax("scripts/release-provenance-report.mjs");
assertJavaScriptSyntax("scripts/run-trial-gates.mjs");
assertJavaScriptSyntax("scripts/verify-go-live-handoff-pack.mjs");
assertJavaScriptSyntax("scripts/verify-business-decision-evidence.mjs");
assertJavaScriptSyntax("scripts/verify-technical-deployment-evidence.mjs");
assertJavaScriptSyntax("scripts/verify-ci-readiness.mjs");
assertJavaScriptSyntax("scripts/verify-legal-privacy-signoff.mjs");
assertJavaScriptSyntax("scripts/verify-operations-first-event.mjs");
assertJavaScriptSyntax("scripts/verify-source-control-readiness.mjs");
assertJavaScriptSyntax("scripts/verify-remote-repository-evidence.mjs");
assertJavaScriptSyntax("scripts/verify-wechat-platform-evidence.mjs");
assertJavaScriptSyntax("scripts/verify-data-protection-evidence.mjs");
assertJavaScriptSyntax("scripts/verify-trial-config-template.mjs");
assertJavaScriptSyntax("scripts/verify-trial-environment.mjs");
assertJavaScriptSyntax("scripts/verify-wechat-evidence.mjs");
assertContains("services/api/client.js", "API base URL is not configured");
assertContains("services/api/contracts.js", "devLogin");
assertContains("services/api/contracts.js", "createLearningItem");
assertContains("services/api/contracts.js", "createActivity");
assertContains("services/api/contracts.js", "resolveShareSource");
assertContains("services/api/contracts.js", "listRegistrations");
assertContains("services/api/contracts.js", "listOrganizerRegistrations");
assertContains("services/api/contracts.js", "assistCheckInActivity");
assertContains("services/api/contracts.js", "listCourseLeads");
assertContains("services/api/contracts.js", "updateCourseLeadStatus");
assertContains("services/api/contracts.js", "listOrganizerApplications");
assertContains("services/api/contracts.js", "reviewOrganizerApplication");
assertContains("services/api/contracts.js", "getMemberContribution");
assertContains("services/api/contracts.js", "getAttributionSummary");
assertContains("services/api/contracts.js", "listAuditLogs");
assertContains("services/api/contracts.js", "createPiiAccessRequest");
assertContains("services/api/contracts.js", "listPiiAccessRequests");
assertContains("services/api/contracts.js", "reviewPiiAccessRequest");
assertContains("services/api/contracts.js", "revokePiiAccessGrant");
assertContains("services/api/contracts.js", "/pii-access-grants");
assertContains("services/data/mvp-data-source.js", "withFallback");
assertContains("services/data/mvp-data-source.js", "ensureDevLogin");
assertContains("services/data/mvp-data-source.js", "authRole === role");
assertContains("services/data/mvp-data-source.js", "wx.login");
assertContains("services/data/mvp-data-source.js", "loginWithWechat");
assertContains("services/data/mvp-data-source.js", "createLearningItem");
assertContains("services/data/mvp-data-source.js", "createActivity");
assertContains("services/data/mvp-data-source.js", "captureAttribution");
assertContains("services/data/mvp-data-source.js", "withAttribution");
assertContains("services/data/mvp-data-source.js", "listRegistrations");
assertContains("services/data/mvp-data-source.js", "listOrganizerRegistrations");
assertContains("services/data/mvp-data-source.js", "assistCheckInActivity");
assertContains("services/data/mvp-data-source.js", "listCourseLeads");
assertContains("services/data/mvp-data-source.js", "updateCourseLeadStatus");
assertContains("services/data/mvp-data-source.js", "listOrganizerApplications");
assertContains("services/data/mvp-data-source.js", "reviewOrganizerApplication");
assertContains("services/data/mvp-data-source.js", "loadMemberContribution");
assertContains("services/data/mvp-data-source.js", "loadAttributionSummary");
assertContains("services/data/mvp-data-source.js", "listAuditLogs");
assertContains("services/data/mvp-data-source.js", "createPiiAccessRequest");
assertContains("services/data/mvp-data-source.js", "listPiiAccessRequests");
assertContains("services/data/mvp-data-source.js", "reviewPiiAccessRequest");
assertContains("services/data/mvp-data-source.js", "approvePiiAccessRequest");
assertContains("services/data/mvp-data-source.js", "revokePiiAccessGrant");
assertContains("services/data/mvp-data-source.js", "ensureDevLogin(\"compliance\")");
assertContains("services/data/mvp-data-source.js", "API ");
assertContains("pages/home/index.wxml", "sourceLabel");
assertContains("pages/learning/index.js", "dataSource");
assertContains("pages/learning/index.js", "captureAttribution");
assertContains("pages/events/index.js", "dataSource");
assertContains("pages/events/index.js", "captureAttribution");
assertContains("pages/events/index.js", "loadRegistrations");
assertContains("pages/events/index.js", "checkInRegistration");
assertContains("pages/events/index.js", "setPrivacyConsent");
assertContains("pages/events/index.wxml", "registrations");
assertContains("pages/events/index.wxml", "checkInRegistration");
assertContains("pages/events/index.wxml", "event registration and follow-up only");
assertContains("pages/courses/index.js", "dataSource");
assertContains("pages/courses/index.js", "captureAttribution");
assertContains("pages/courses/index.js", "loadCourseLeads");
assertContains("pages/courses/index.js", "markLeadContacted");
assertContains("pages/courses/index.js", "recordConversion");
assertContains("pages/courses/index.js", "setLeadPrivacyConsent");
assertContains("pages/courses/index.wxml", "courseLeads");
assertContains("pages/courses/index.wxml", "markLeadContacted");
assertContains("pages/courses/index.wxml", "recordConversion");
assertContains("pages/courses/index.wxml", "course consultation follow-up only");
assertContains("pages/mine/index.js", "loadMemberContribution");
assertContains("pages/mine/index.js", "openOrganizerDesk");
assertContains("pages/mine/index.js", "setOrganizerPrivacyConsent");
assertContains("pages/mine/index.wxml", "contributionPoints");
assertContains("pages/mine/index.wxml", "cashEquivalent");
assertContains("pages/mine/index.wxml", "Open city organizer desk");
assertContains("pages/mine/index.wxml", "organizer qualification review and local event service only");
assertContains("pages/organizer/index.js", "dataSource");
assertContains("pages/organizer/index.js", "loadOrganizerRegistrations");
assertContains("pages/organizer/index.js", "assistCheckInRegistration");
assertContains("pages/organizer/index.js", "assistCheckInActivity");
assertContains("pages/organizer/index.wxml", "City registrations");
assertContains("pages/organizer/index.wxml", "Assist check-in");
assertContains("pages/organizer/index.wxml", "not regional income or commission settlement");
assertContains("pages/admin/index.js", "createLearningItem");
assertContains("pages/admin/index.js", "createActivity");
assertContains("pages/admin/index.js", "refreshOrganizerApplications");
assertContains("pages/admin/index.js", "reviewOrganizerApplication");
assertContains("pages/admin/index.js", "refreshAttributionSummary");
assertContains("pages/admin/index.js", "refreshAuditLogs");
assertContains("pages/admin/index.js", "setPiiRequestField");
assertContains("pages/admin/index.js", "setPiiReviewField");
assertContains("pages/admin/index.js", "createPiiAccessRequest");
assertContains("pages/admin/index.js", "refreshPiiAccessRequests");
assertContains("pages/admin/index.js", "approvePiiAccessRequest");
assertContains("pages/admin/index.js", "rejectPiiAccessRequest");
assertContains("pages/admin/index.js", "revokePiiAccessGrant");
assertContains("pages/admin/index.js", "expiresAt");
assertContains("pages/admin/index.wxml", "learningForm.title");
assertContains("pages/admin/index.wxml", "activityForm.title");
assertContains("pages/admin/index.wxml", "attributionSummary");
assertContains("pages/admin/index.wxml", "contributionPoints");
assertContains("pages/admin/index.wxml", "auditLogs");
assertContains("pages/admin/index.wxml", "PII access requests");
assertContains("pages/admin/index.wxml", "piiRequestForm.dataset");
assertContains("pages/admin/index.wxml", "piiReviewForm.expiresAt");
assertContains("pages/admin/index.wxml", "piiAccessRequests");
assertContains("pages/admin/index.wxml", "Record PII request");
assertContains("pages/admin/index.wxml", "Approve active grant");
assertContains("pages/admin/index.wxml", "Reject request");
assertContains("pages/admin/index.wxml", "Revoke active grant");
assertContains("pages/admin/index.wxml", "approved active grant");
assertContains("pages/admin/index.wxml", "organizerApplications");
assertContains("pages/admin/index.wxml", "approveOrganizer");
assertContains("pages/pmf/index.js", "loadPmfMetrics");
assertContains("README.md", "not a production-ready app");
assertContains("README.md", "api-flow-check.mjs");
assertContains("README.md", "trial-readiness-audit.mjs");
assertContains("scripts/evidence-intake-status.mjs", "zhongcheng-wenshang-evidence-intake-status-report.md");
assertContains("scripts/evidence-intake-status.mjs", "INTAKE_EVIDENCE_MISSING");
assertContains("scripts/evidence-intake-status.mjs", "Hard Gate Blockers");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-current-status-dashboard.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-unified-trial-gate-report.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-api-container-handoff-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-database-handoff-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-trial-config-template-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-release-provenance-report.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-source-control-readiness-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-remote-repository-evidence-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-ci-readiness-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-handoff-artifact-manifest-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-technical-go-live-handoff-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-technical-deployment-evidence-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-business-decision-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-legal-privacy-signoff-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-operations-first-event-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-operations-rehearsal-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-compliance-copy-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-external-blocker-dependency-map-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "zhongcheng-wenshang-first-event-sop-pack-gate.md");
assertContains("scripts/project-status-dashboard.mjs", "Current Status Dashboard");
assertContains("scripts/project-status-dashboard.mjs", "Non-Negotiable Boundary");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-unified-trial-gate-report.md");
assertContains("scripts/run-trial-gates.mjs", "Unified Trial Gate Report");
assertContains("scripts/run-trial-gates.mjs", "verify:container-handoff");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-api-container-handoff-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify:database-handoff");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-database-handoff-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify:trial-backend");
assertContains("scripts/run-trial-gates.mjs", "verify:trial-smoke");
assertContains("scripts/run-trial-gates.mjs", "verify-trial-config-template.mjs");
assertContains("scripts/run-trial-gates.mjs", "release-provenance-report.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-release-provenance-report.md");
assertContains("scripts/run-trial-gates.mjs", "verify-source-control-readiness.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-source-control-readiness-gate.md");
assertContains("scripts/run-trial-gates.mjs", "handoff-artifact-manifest.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-handoff-artifact-manifest-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-go-live-handoff-pack.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-technical-go-live-handoff-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-business-decision-evidence.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-business-decision-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-technical-deployment-evidence.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-technical-deployment-evidence-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-legal-privacy-signoff.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-legal-privacy-signoff-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-operations-first-event.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-operations-first-event-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-operations-rehearsal.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-operations-rehearsal-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-compliance-copy-guard.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-compliance-copy-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-external-blocker-dependency-map.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-external-blocker-dependency-map-gate.md");
assertContains("scripts/run-trial-gates.mjs", "verify-first-event-sop-pack.mjs");
assertContains("scripts/run-trial-gates.mjs", "zhongcheng-wenshang-first-event-sop-pack-gate.md");
assertContains("scripts/handoff-artifact-manifest.mjs", "HANDOFF_MANIFEST_READY");
assertContains("scripts/handoff-artifact-manifest.mjs", "sha256");
assertContains("scripts/handoff-artifact-manifest.mjs", "zhongcheng-wenshang-handoff-artifact-manifest.json");
assertContains("scripts/handoff-artifact-manifest.mjs", "verify-database-handoff.mjs");
assertContains("scripts/handoff-artifact-manifest.mjs", "zhongcheng-wenshang-database-handoff-gate.md");
assertContains("scripts/handoff-artifact-manifest.mjs", "verify-operations-rehearsal.mjs");
assertContains("scripts/handoff-artifact-manifest.mjs", "zhongcheng-wenshang-operations-rehearsal-gate.md");
assertContains("scripts/handoff-artifact-manifest.mjs", "verify-compliance-copy-guard.mjs");
assertContains("scripts/handoff-artifact-manifest.mjs", "zhongcheng-wenshang-compliance-copy-gate.md");
assertContains("scripts/verify-go-live-handoff-pack.mjs", "GO_LIVE_HANDOFF_PACK_READY");
assertContains("scripts/verify-go-live-handoff-pack.mjs", "Backend Environment Matrix");
assertContains("scripts/verify-go-live-handoff-pack.mjs", "Rollback Standard");
assertContains("scripts/verify-go-live-handoff-pack.mjs", "DATABASE_HANDOFF_READY");
assertContains("scripts/verify-go-live-handoff-pack.mjs", "verify:database-handoff");
assertContains("scripts/verify-business-decision-evidence.mjs", "BUSINESS_DECISION_READY");
assertContains("scripts/verify-business-decision-evidence.mjs", "BUSINESS_DECISION_NOT_READY");
assertContains("scripts/verify-business-decision-evidence.mjs", "First trial city and scope");
assertContains("scripts/verify-technical-deployment-evidence.mjs", "TECHNICAL_DEPLOYMENT_EVIDENCE_READY");
assertContains("scripts/verify-technical-deployment-evidence.mjs", "TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY");
assertContains("scripts/verify-technical-deployment-evidence.mjs", "Production HTTPS API URL");
assertContains("scripts/verify-technical-deployment-evidence.mjs", "TRIAL_API_SMOKE_READY");
assertContains("scripts/verify-legal-privacy-signoff.mjs", "LEGAL_PRIVACY_SIGNOFF_READY");
assertContains("scripts/verify-legal-privacy-signoff.mjs", "LEGAL_PRIVACY_SIGNOFF_NOT_READY");
assertContains("scripts/verify-legal-privacy-signoff.mjs", "Multi-level distribution");
assertContains("scripts/verify-operations-first-event.mjs", "OPERATIONS_FIRST_EVENT_READY");
assertContains("scripts/verify-operations-first-event.mjs", "OPERATIONS_FIRST_EVENT_NOT_READY");
assertContains("scripts/verify-operations-first-event.mjs", "No income promise in invitation script");
assertContains("scripts/verify-operations-rehearsal.mjs", "OPERATIONS_REHEARSAL_READY");
assertContains("scripts/verify-operations-rehearsal.mjs", "api-flow-check.mjs");
assertContains("scripts/verify-operations-rehearsal.mjs", "local miniapp data-source API rehearsal");
assertContains("scripts/verify-compliance-copy-guard.mjs", "COMPLIANCE_COPY_GUARD_READY");
assertContains("scripts/verify-compliance-copy-guard.mjs", "team commission");
assertContains("scripts/verify-compliance-copy-guard.mjs", "legal/privacy sign-off");
assertContains("scripts/verify-external-blocker-dependency-map.mjs", "BLOCKER_DEPENDENCY_MAP_READY");
assertContains("scripts/verify-external-blocker-dependency-map.mjs", "A mapped blocker is not a cleared blocker");
assertContains("scripts/verify-first-event-sop-pack.mjs", "FIRST_EVENT_SOP_PACK_READY");
assertContains("scripts/verify-first-event-sop-pack.mjs", "does not mean `OPERATIONS_FIRST_EVENT_READY`");
assertContains("scripts/verify-source-control-readiness.mjs", "SOURCE_CONTROL_READY");
assertContains("scripts/verify-source-control-readiness.mjs", "SOURCE_CONTROL_NOT_READY");
assertContains("scripts/verify-source-control-readiness.mjs", "git status --short");
assertContains("scripts/verify-source-control-readiness.mjs", "remote origin");
assertContains("scripts/verify-remote-repository-evidence.mjs", "REMOTE_REPOSITORY_EVIDENCE_READY");
assertContains("scripts/verify-remote-repository-evidence.mjs", "REMOTE_REPOSITORY_EVIDENCE_NOT_READY");
assertContains("scripts/verify-remote-repository-evidence.mjs", "Approved remote origin URL");
assertContains("scripts/verify-remote-repository-evidence.mjs", "Successful CI run URL");
assertContains("scripts/verify-wechat-platform-evidence.mjs", "WECHAT_PLATFORM_EVIDENCE_READY");
assertContains("scripts/verify-wechat-platform-evidence.mjs", "WECHAT_PLATFORM_EVIDENCE_NOT_READY");
assertContains("scripts/verify-wechat-platform-evidence.mjs", "Request legal domain configured for production HTTPS API");
assertContains("scripts/verify-wechat-platform-evidence.mjs", "Privacy protection guide configured in WeChat platform");
assertContains("scripts/verify-data-protection-evidence.mjs", "DATA_PROTECTION_EVIDENCE_READY");
assertContains("scripts/verify-data-protection-evidence.mjs", "DATA_PROTECTION_EVIDENCE_NOT_READY");
assertContains("scripts/verify-data-protection-evidence.mjs", "Restore drill completed on non-production database");
assertContains("scripts/verify-data-protection-evidence.mjs", "PII access expiry and role revocation process approved");
assertContains("scripts/verify-ci-readiness.mjs", "CI_WORKFLOW_READY");
assertContains("scripts/verify-ci-readiness.mjs", "CI_WORKFLOW_NOT_READY");
assertContains("scripts/verify-ci-readiness.mjs", "trial-readiness.yml");
assertContains("scripts/verify-ci-readiness.mjs", "scripts\\\\verify.ps1");
assertContains("scripts/release-provenance-report.mjs", "RELEASE_PROVENANCE_RECORDED");
assertContains("scripts/release-provenance-report.mjs", "RELEASE_PROVENANCE_INCOMPLETE");
assertContains("scripts/release-provenance-report.mjs", "Git root");
assertContains("scripts/release-provenance-report.mjs", "NOT_READY_FOR_REAL_PILOT");
assertContains("scripts/verify-trial-config-template.mjs", "TRIAL_CONFIG_TEMPLATE_READY");
assertContains("scripts/verify-trial-config-template.mjs", ".env.trial.example");
assertContains("scripts/verify-trial-config-template.mjs", "docs/trial-environment-config.md");
assertContains("scripts/trial-readiness-audit.mjs", "unified-trial-gate-report");
assertContains("scripts/trial-readiness-audit.mjs", "zhongcheng-wenshang-unified-trial-gate-report.md");
assertContains("scripts/trial-readiness-audit.mjs", "api-container-handoff");
assertContains("scripts/trial-readiness-audit.mjs", "zhongcheng-wenshang-api-container-handoff-gate.md");
assertContains("scripts/trial-readiness-audit.mjs", "trial-config-template");
assertContains("scripts/trial-readiness-audit.mjs", "zhongcheng-wenshang-trial-config-template-gate.md");
assertContains("scripts/trial-readiness-audit.mjs", "technical-deployment-evidence-gate");
assertContains("scripts/trial-readiness-audit.mjs", "zhongcheng-wenshang-technical-deployment-evidence-gate.md");
assertContains("../zhongcheng-wenshang-api/.env.trial.example", "NODE_ENV=production");
assertContains("../zhongcheng-wenshang-api/.env.trial.example", "DEV_LOGIN_ENABLED=false");
assertContains("../zhongcheng-wenshang-api/.env.trial.example", "TRIAL_API_BASE_URL=https://<deployed-api-origin>");
assertContains("docs/trial-environment-config.md", "production.apiBaseUrl");
assertContains("docs/trial-environment-config.md", "READY_FOR_CONTROLLED_WECHAT_TRIAL");
assertContains("README.md", "verify-trial-environment.mjs");
assertContains("README.md", "verify-wechat-evidence.mjs");
assertContains("README.md", "run-trial-gates.mjs");
assertContains("README.md", "zhongcheng-wenshang-unified-trial-gate-report.md");
assertContains("README.md", "wechat-devtools-trial-runbook.md");
assertContains("docs/wechat-devtools-trial-runbook.md", "Hard Stop Conditions");
assertContains("docs/wechat-devtools-trial-runbook.md", "Phone Preview");
assertContains("docs/wechat-devtools-trial-runbook.md", "outputs/zhongcheng-wenshang-wechat-trial-evidence.md");
assertContains("docs/wechat-devtools-trial-runbook.md", "trial-deployment-handoff.md");
assertContains("docs/wechat-devtools-trial-runbook.md", "verify-trial-environment.mjs");
assertContains("docs/wechat-devtools-trial-runbook.md", "verify-wechat-evidence.mjs");
assertContains("docs/wechat-devtools-trial-runbook.md", "verify:trial-smoke");
assertContains("docs/wechat-devtools-trial-runbook.md", "zhongcheng-wenshang-wechat-trial-evidence-template-v2.md");
assertContains("docs/wechat-devtools-trial-runbook.md", "TRIAL_BACKEND_READY");
assertContains("docs/wechat-devtools-trial-runbook.md", "TRIAL_ENVIRONMENT_READY");
assertContains("docs/wechat-devtools-trial-runbook.md", "TRIAL_API_SMOKE_READY");
assertContains("docs/wechat-devtools-trial-runbook.md", "WECHAT_EVIDENCE_READY");

console.log(`Miniapp scaffold verification passed: ${appJson.pages.length} pages checked.`);
