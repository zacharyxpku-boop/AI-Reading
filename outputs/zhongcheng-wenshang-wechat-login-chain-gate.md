# Zhongcheng Wenshang WeChat Login Chain Gate

Generated at: 2026-06-24T08:39:31.374Z

Conclusion: WECHAT_LOGIN_CHAIN_READY

This gate proves only local structural readiness for the backend WeChat login chain. It does not prove a real enterprise AppID, deployed HTTPS backend, WeChat platform configuration, production secrets, or a phone-based login trial.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| code2session-client | Backend WeChat code2Session client is structurally present | PASS | src/services/wechatCode2Session.mjs must exchange wx.login code on the backend and treat openid/session_key as server-side data. |
| jwt-service | Backend token service is structurally present | PASS | src/services/tokenService.mjs must sign and verify backend tokens with expiry and constant-time signature comparison. |
| wechat-login-service | MVP service issues backend token from code2Session | PASS | src/services/mvpService.mjs must create/find the user from code2Session and issue a backend token. |
| public-user-sanitizer | Auth response uses public user whitelist | PASS | Auth responses must expose only public user fields, not repository rows or WeChat identifiers. |
| leak-regression-tests | Regression tests block leaking WeChat secrets or identifiers | PASS | tests/auth.test.mjs must prove sessionKey/session_key/openid/unionid are absent from the public login response. |
| remote-smoke-boundary | Remote smoke gate knows WeChat login is a separate deployed-service proof | PASS | scripts/verify-trial-smoke.mjs must keep deployed WeChat login evidence separate from local structural readiness. |

## Boundary

- This is not WeChat platform evidence.
- This is not proof that the miniapp can log in on a real phone.
- The client must never receive session_key, openid, unionid, raw repository user rows, or production secrets.
- Real pilot readiness still requires the remote API smoke gate, WeChat DevTools/phone evidence, WeChat platform evidence, data protection evidence, and legal/privacy sign-off.

