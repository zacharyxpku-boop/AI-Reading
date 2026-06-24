import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const workspaceRoot = path.resolve(root, "..", "..");
const outputsDir = path.join(workspaceRoot, "outputs");
const reportPath = path.join(outputsDir, "zhongcheng-wenshang-wechat-login-chain-gate.md");
const enforce = process.argv.includes("--enforce");

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function hasAll(text, markers) {
  return markers.every((marker) => text.includes(marker));
}

function check(id, label, pass, evidence) {
  return {
    id,
    label,
    status: pass ? "PASS" : "FAIL",
    evidence,
  };
}

const wechatClient = read("src/services/wechatCode2Session.mjs");
const tokenService = read("src/services/tokenService.mjs");
const mvpService = read("src/services/mvpService.mjs");
const authTests = read("tests/auth.test.mjs");
const trialSmoke = read("scripts/verify-trial-smoke.mjs");

const checks = [
  check(
    "code2session-client",
    "Backend WeChat code2Session client is structurally present",
    hasAll(wechatClient, ["jscode2session", "appid", "secret", "js_code", "authorization_code", "openid", "session_key", "unionid"]),
    "src/services/wechatCode2Session.mjs must exchange wx.login code on the backend and treat openid/session_key as server-side data.",
  ),
  check(
    "jwt-service",
    "Backend token service is structurally present",
    hasAll(tokenService, ["HS256", "JWT_SECRET", "timingSafeEqual", "exp"]),
    "src/services/tokenService.mjs must sign and verify backend tokens with expiry and constant-time signature comparison.",
  ),
  check(
    "wechat-login-service",
    "MVP service issues backend token from code2Session",
    hasAll(mvpService, ["wechatLogin", "code2SessionClient.exchange", "tokenService.issue", 'authProvider: "wechat"']),
    "src/services/mvpService.mjs must create/find the user from code2Session and issue a backend token.",
  ),
  check(
    "public-user-sanitizer",
    "Auth response uses public user whitelist",
    hasAll(mvpService, ["function publicUser", "user: publicUser(user)", "Do not expose WeChat session key"]),
    "Auth responses must expose only public user fields, not repository rows or WeChat identifiers.",
  ),
  check(
    "leak-regression-tests",
    "Regression tests block leaking WeChat secrets or identifiers",
    hasAll(authTests, [
      "server-only-session-key",
      "sessionKey",
      "session_key",
      "openid-from-test",
      "unionid-from-test",
      "Object.hasOwn(login.payload.data.user",
      "authProvider",
    ]),
    "tests/auth.test.mjs must prove sessionKey/session_key/openid/unionid are absent from the public login response.",
  ),
  check(
    "remote-smoke-boundary",
    "Remote smoke gate knows WeChat login is a separate deployed-service proof",
    hasAll(trialSmoke, ["TRIAL_API_SMOKE_NOT_READY", "/auth/wechat-login", "session_key"]),
    "scripts/verify-trial-smoke.mjs must keep deployed WeChat login evidence separate from local structural readiness.",
  ),
];

const failures = checks.filter((entry) => entry.status === "FAIL");
const status = failures.length === 0 ? "WECHAT_LOGIN_CHAIN_READY" : "WECHAT_LOGIN_CHAIN_NOT_READY";
const generatedAt = new Date().toISOString();

const lines = [
  "# Zhongcheng Wenshang WeChat Login Chain Gate",
  "",
  `Generated at: ${generatedAt}`,
  "",
  `Conclusion: ${status}`,
  "",
  "This gate proves only local structural readiness for the backend WeChat login chain. It does not prove a real enterprise AppID, deployed HTTPS backend, WeChat platform configuration, production secrets, or a phone-based login trial.",
  "",
  "## Checks",
  "",
  "| ID | Check | Status | Evidence |",
  "|---|---|---|---|",
  ...checks.map((entry) => `| ${entry.id} | ${entry.label} | ${entry.status} | ${entry.evidence.replaceAll("|", "\\|")} |`),
  "",
  "## Boundary",
  "",
  "- This is not WeChat platform evidence.",
  "- This is not proof that the miniapp can log in on a real phone.",
  "- The client must never receive session_key, openid, unionid, raw repository user rows, or production secrets.",
  "- Real pilot readiness still requires the remote API smoke gate, WeChat DevTools/phone evidence, WeChat platform evidence, data protection evidence, and legal/privacy sign-off.",
  "",
];

fs.mkdirSync(outputsDir, { recursive: true });
fs.writeFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");

console.log(`WeChat login chain status: ${status}`);
console.log(`Report: ${reportPath}`);

if (enforce && failures.length > 0) {
  process.exitCode = 1;
}
