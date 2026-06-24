import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";
import { createServer } from "../src/http/app.mjs";
import { createRateLimiter } from "../src/http/security.mjs";

async function withServer(options, callback) {
  const server = createServer({ accessLogger: () => {}, errorLogger: () => {}, ...options });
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

  it("adds request IDs and structured access logs without query strings or request body", async () => {
    const logs = [];
    await withServer({ accessLogger: (entry) => logs.push(entry), errorLogger: (entry) => logs.push(entry) }, async (baseUrl) => {
      const response = await fetch(`${baseUrl}/health?phone=13800000009`, {
        headers: { "x-request-id": "req-test-001" },
      });
      const payload = await response.json();

      assert.equal(response.status, 200);
      assert.equal(response.headers.get("x-request-id"), "req-test-001");
      assert.equal(payload.ok, true);
    });

    assert.equal(logs.length, 1);
    assert.deepEqual(
      {
        event: logs[0].event,
        requestId: logs[0].requestId,
        method: logs[0].method,
        path: logs[0].path,
        statusCode: logs[0].statusCode,
        repositoryMode: logs[0].repositoryMode,
      },
      {
        event: "api.access",
        requestId: "req-test-001",
        method: "GET",
        path: "/health",
        statusCode: 200,
        repositoryMode: "memory",
      },
    );
    assert.equal(Number.isInteger(logs[0].durationMs), true);
    assert.equal(JSON.stringify(logs).includes("13800000009"), false);
  });

  it("sends no-store and nosniff headers on JSON, errors, CSV, and preflight responses", async () => {
    await withServer({}, async (baseUrl) => {
      const jsonResponse = await fetch(`${baseUrl}/health`);
      assert.equal(jsonResponse.headers.get("cache-control"), "no-store");
      assert.equal(jsonResponse.headers.get("x-content-type-options"), "nosniff");
      assert.equal(jsonResponse.headers.get("referrer-policy"), "no-referrer");

      const errorResponse = await fetch(`${baseUrl}/missing-route`);
      assert.equal(errorResponse.status, 404);
      assert.equal(errorResponse.headers.get("cache-control"), "no-store");
      assert.equal(errorResponse.headers.get("x-content-type-options"), "nosniff");

      const csvResponse = await fetch(`${baseUrl}/exports/registrations.csv`);
      assert.equal(csvResponse.status, 401);
      assert.equal(csvResponse.headers.get("cache-control"), "no-store");
      assert.equal(csvResponse.headers.get("x-content-type-options"), "nosniff");

      const optionsResponse = await fetch(`${baseUrl}/health`, { method: "OPTIONS" });
      assert.equal(optionsResponse.status, 204);
      assert.equal(optionsResponse.headers.get("cache-control"), "no-store");
      assert.equal(optionsResponse.headers.get("x-content-type-options"), "nosniff");
    });
  });
});
