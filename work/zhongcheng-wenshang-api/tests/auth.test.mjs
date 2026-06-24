import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createServer } from "../src/http/app.mjs";
import { createTokenService } from "../src/services/tokenService.mjs";

async function json(baseUrl, pathName, { method = "GET", token, body } = {}) {
  const response = await fetch(`${baseUrl}${pathName}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { response, payload: await response.json() };
}

async function withServer(options, run) {
  const server = createServer({ accessLogger: () => {}, errorLogger: () => {}, ...options });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    return await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

describe("authentication", () => {
  it("refuses WeChat login when real auth is not configured", async () => {
    await withServer({}, async (baseUrl) => {
      const result = await json(baseUrl, "/auth/wechat-login", {
        method: "POST",
        body: { code: "mock-code" },
      });
      assert.equal(result.response.status, 501);
      assert.match(result.payload.error, /WeChat login is not configured/);
    });
  });

  it("issues and verifies backend tokens", () => {
    const tokenService = createTokenService({ secret: "test-secret" });
    const token = tokenService.issue({ userId: "user-1", role: "member" }, 60);
    const payload = tokenService.verify(token);
    assert.equal(payload.userId, "user-1");
    assert.equal(payload.role, "member");
  });

  it("runs WeChat login with injected code2Session client and token service", async () => {
    const tokenService = createTokenService({ secret: "test-secret" });
    const code2SessionClient = {
      async exchange(code) {
        assert.equal(code, "wx-code");
        return {
          openid: "openid-from-test",
          unionid: "unionid-from-test",
          sessionKey: "server-only-session-key",
        };
      },
    };

    await withServer({ tokenService, code2SessionClient }, async (baseUrl) => {
      const login = await json(baseUrl, "/auth/wechat-login", {
        method: "POST",
        body: { code: "wx-code" },
      });
      assert.equal(login.response.status, 200);
      assert.equal(login.payload.data.user.role, "guest");
      assert.equal(Boolean(login.payload.data.token), true);
      assert.equal(Object.hasOwn(login.payload.data.user, "openid"), false);
      assert.equal(Object.hasOwn(login.payload.data.user, "unionid"), false);
      assert.equal(Object.hasOwn(login.payload.data.user, "sessionKey"), false);

      const serializedLogin = JSON.stringify(login.payload);
      assert.equal(serializedLogin.includes("server-only-session-key"), false);
      assert.equal(serializedLogin.includes("sessionKey"), false);
      assert.equal(serializedLogin.includes("session_key"), false);
      assert.equal(serializedLogin.includes("openid-from-test"), false);
      assert.equal(serializedLogin.includes("unionid-from-test"), false);

      const tokenPayload = tokenService.verify(login.payload.data.token);
      assert.equal(tokenPayload.authProvider, "wechat");
      assert.equal(tokenPayload.role, "guest");
    });
  });
});
