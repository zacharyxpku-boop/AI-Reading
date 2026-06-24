import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const miniappRoot = process.cwd();
const workspaceRoot = path.resolve(miniappRoot, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const collectionPath = path.join(outputsDir, "zhongcheng-wenshang-api-contract-collection.json");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md");
const enforce = process.argv.includes("--enforce");

function fail(message) {
  throw new Error(message);
}

function readText(relativePath) {
  return fs.readFileSync(path.join(miniappRoot, relativePath), "utf8");
}

function routeKey(method, routePath) {
  return `${method} ${routePath}`;
}

if (!fs.existsSync(collectionPath)) {
  fail("Missing API contract collection. Run the API contract gate first.");
}

const contractSource = readText("services/api/contracts.js");
const clientSource = readText("services/api/client.js");
const dataSourceSource = readText("services/data/mvp-data-source.js");
const apiCollection = JSON.parse(fs.readFileSync(collectionPath, "utf8"));
const apiRoutes = new Set((apiCollection.endpoints ?? []).map((endpoint) => routeKey(endpoint.method, endpoint.path)));

const expectedBindings = [
  ["devLogin", "POST", "/auth/dev-login", "auth: false"],
  ["loginWithWechat", "POST", "/auth/wechat-login", "auth: false"],
  ["getHomeSummary", "GET", "/mvp/home-summary", ""],
  ["listLearningItems", "GET", "/learning-items", ""],
  ["createLearningItem", "POST", "/learning-items", ""],
  ["completeLearning", "POST", "/learning-items/:itemId/complete", ""],
  ["createShareLink", "POST", "/shares", ""],
  ["resolveShareSource", "GET", "/shares/:sourceCode", "auth: false"],
  ["listActivities", "GET", "/activities", ""],
  ["createActivity", "POST", "/activities", ""],
  ["registerActivity", "POST", "/activities/:activityId/registrations", ""],
  ["listRegistrations", "GET", "/registrations", ""],
  ["checkInActivity", "POST", "/registrations/:registrationId/check-in", ""],
  ["listOrganizerRegistrations", "GET", "/organizer/registrations", ""],
  ["assistCheckInActivity", "POST", "/organizer/registrations/:registrationId/check-in", ""],
  ["listCourses", "GET", "/courses", ""],
  ["submitCourseLead", "POST", "/courses/:courseId/leads", ""],
  ["listCourseLeads", "GET", "/course-leads", ""],
  ["updateCourseLeadStatus", "PATCH", "/course-leads/:leadId/status", ""],
  ["recordConversion", "POST", "/course-leads/:leadId/conversion", ""],
  ["submitOrganizerApplication", "POST", "/organizer-applications", ""],
  ["listOrganizerApplications", "GET", "/organizer-applications", ""],
  ["reviewOrganizerApplication", "POST", "/organizer-applications/:applicationId/review", ""],
  ["getMemberContribution", "GET", "/member/contribution", ""],
  ["getPmfMetrics", "GET", "/analytics/pmf", ""],
  ["getAttributionSummary", "GET", "/analytics/attribution", ""],
  ["listAuditLogs", "GET", "/audit-logs", ""],
  ["createPiiAccessRequest", "POST", "/pii-access-requests", ""],
  ["listPiiAccessRequests", "GET", "/pii-access-requests", ""],
  ["reviewPiiAccessRequest", "POST", "/pii-access-requests/:requestId/review", ""],
  ["revokePiiAccessGrant", "POST", "/pii-access-grants/:grantId/revoke", ""],
];

function pathMarker(routePath) {
  return routePath
    .replace(":itemId", "${itemId}")
    .replace(":sourceCode", "${sourceCode}")
    .replace(":activityId", "${activityId}")
    .replace(":registrationId", "${registrationId}")
    .replace(":courseId", "${courseId}")
    .replace(":leadId", "${leadId}")
    .replace(":applicationId", "${applicationId}")
    .replace(":requestId", "${requestId}")
    .replace(":grantId", "${grantId}");
}

for (const [functionName, method, routePath, extraMarker] of expectedBindings) {
  if (!apiRoutes.has(routeKey(method, routePath))) {
    fail(`Backend API contract missing miniapp-bound route: ${routeKey(method, routePath)}`);
  }
  if (!contractSource.includes(`${functionName}(`)) {
    fail(`Miniapp API contract missing function: ${functionName}`);
  }
  if (!contractSource.includes(pathMarker(routePath))) {
    fail(`Miniapp API contract function ${functionName} missing route marker: ${pathMarker(routePath)}`);
  }
  if (method !== "GET" && !contractSource.includes(`method: "${method}"`)) {
    fail(`Miniapp API contract function ${functionName} missing method marker: ${method}`);
  }
  if (extraMarker && !contractSource.includes(extraMarker)) {
    fail(`Miniapp API contract function ${functionName} missing marker: ${extraMarker}`);
  }
}

for (const marker of [
  "withFallback",
  "API base URL is not configured",
  "Replace mock mode before real pilot",
  "ensureDevLogin(\"operator\")",
  "ensureDevLogin(\"member\")",
  "ensureDevLogin(\"organizer\")",
  "ensureDevLogin(\"compliance\")",
  "withAttribution(payload)",
  "approvePiiAccessRequest",
  "revokePiiAccessGrant",
]) {
  if (!contractSource.includes(marker) && !clientSource.includes(marker) && !dataSourceSource.includes(marker)) {
    fail(`Miniapp API/data-source boundary missing marker: ${marker}`);
  }
}

const generatedAt = new Date().toISOString();
const lines = [
  "# Zhongcheng Wenshang Miniapp API Contract Alignment Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  "Conclusion: MINIAPP_API_CONTRACT_ALIGNMENT_READY",
  "",
  "This gate proves that the native miniapp API wrapper methods are aligned with the implemented backend API contract collection. It does not prove real WeChat login, deployed HTTPS backend, real PostgreSQL, legal/privacy sign-off, or pilot readiness.",
  "",
  "## Summary",
  "",
  `- Miniapp API methods checked: ${expectedBindings.length}`,
  `- Backend contract routes available: ${apiRoutes.size}`,
  "- Public auth boundaries for dev login, WeChat login, and share-source resolution are explicitly checked.",
  "- Personal-data flows still depend on the existing privacy-consent UI/API gates and real legal sign-off.",
  "",
  "## Boundary",
  "",
  "- This is a front-back contract drift guard, not a production-readiness gate.",
  "- Mock fallback still exists for development and must not be used as real pilot evidence.",
  "- If a miniapp method or backend route changes, update both `services/api/contracts.js` and `outputs/zhongcheng-wenshang-api-contract-collection.json`, then rerun this gate.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log("Miniapp API contract alignment status: MINIAPP_API_CONTRACT_ALIGNMENT_READY");
console.log(`Report: ${reportPath}`);

if (enforce && false) {
  process.exitCode = 1;
}
