import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";
import { createServer } from "../src/http/app.mjs";
import { createRateLimiter } from "../src/http/security.mjs";

async function withServer(options, callback) {
  const server = createServer(options);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    return await callback(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

describe("HTTP security boundary", () => {
  it("keeps wildcard CORS only as the development default", async () => {
    await withServer({}, async (baseUrl) => {
      const response = await fetch(`${baseUrl}/health`, { headers: { origin: "http://localhost:5173" } });
      assert.equal(response.headers.get("access-control-allow-origin"), "*");
    });
  });

  it("supports explicit CORS origin for trial or production deployments", async () => {
    await withServer({ corsOrigin: "https://miniapp.example.com" }, async (baseUrl) => {
      const response = await fetch(`${baseUrl}/health`, { headers: { origin: "https://other.example.com" } });
      assert.equal(response.headers.get("access-control-allow-origin"), "https://miniapp.example.com");
    });
  });

  it("rejects wildcard or missing CORS origin in production config", () => {
    assert.throws(() => readRuntimeConfig({ NODE_ENV: "production" }), /CORS_ORIGIN must be explicit/);
    assert.throws(() => readRuntimeConfig({ NODE_ENV: "production", CORS_ORIGIN: "*" }), /CORS_ORIGIN must be explicit/);
  });

  it("requires JWT secret when production WeChat login is configured", () => {
    assert.throws(
      () => readRuntimeConfig({ NODE_ENV: "production", CORS_ORIGIN: "https://api.example.com", WECHAT_APP_ID: "app" }),
      /JWT_SECRET is required/,
    );
  });

  it("disables development login by default in production config", async () => {
    const config = readRuntimeConfig({
      NODE_ENV: "production",
      CORS_ORIGIN: "https://miniapp.example.com",
      DATA_STORE: "memory",
    });

    assert.equal(config.devLoginEnabled, false);

    await withServer({ devLoginEnabled: config.devLoginEnabled }, async (baseUrl) => {
      const response = await fetch(`${baseUrl}/auth/dev-login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role: "member" }),
      });

      assert.equal(response.status, 404);
    });
  });

  it("rate limits auth endpoints more strictly than regular API endpoints", async () => {
    const rateLimiter = createRateLimiter({ windowMs: 60_000, max: 2, now: () => 1_000 });
    await withServer({ rateLimiter, rateLimitMax: 10, authRateLimitMax: 1 }, async (baseUrl) => {
      const first = await fetch(`${baseUrl}/auth/dev-login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role: "member" }),
      });
      const second = await fetch(`${baseUrl}/auth/dev-login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role: "member" }),
      });

      assert.equal(first.status, 200);
      assert.equal(second.status, 429);
      assert.equal(second.headers.get("retry-after"), "1");
    });
  });
});
