import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";
import { createRepositoryRuntime } from "../src/data/repositoryFactory.mjs";
import { createServer } from "../src/http/app.mjs";

describe("runtime configuration", () => {
  it("defaults to memory repository mode", () => {
    const config = readRuntimeConfig({});
    assert.equal(config.dataStore, "memory");
    assert.equal(config.port, 8787);
    assert.equal(config.host, "127.0.0.1");
  });

  it("rejects unknown DATA_STORE", () => {
    assert.throws(() => readRuntimeConfig({ DATA_STORE: "sqlite" }), /DATA_STORE must be either memory or postgres/);
  });

  it("requires DATABASE_URL for postgres mode", () => {
    assert.throws(() => readRuntimeConfig({ DATA_STORE: "postgres" }), /DATABASE_URL is required/);
  });

  it("creates memory runtime with explicit warning", async () => {
    const runtime = await createRepositoryRuntime(readRuntimeConfig({ DATA_STORE: "memory" }));
    assert.equal(runtime.mode, "memory");
    assert.match(runtime.warning, /Development-only/);
    await runtime.close();
  });

  it("exposes repository mode in health check", async () => {
    const server = createServer({ repositoryMode: "memory", accessLogger: () => {}, errorLogger: () => {} });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    const response = await fetch(`http://127.0.0.1:${port}/health`);
    const payload = await response.json();
    await new Promise((resolve) => server.close(resolve));

    assert.equal(payload.repositoryMode, "memory");
  });

  it("exposes a stricter readiness endpoint for controlled trial deployments", async () => {
    const server = createServer({
      repositoryMode: "postgres",
      nodeEnv: "production",
      corsOrigin: "https://trial.example.com",
      devLoginEnabled: false,
      tokenService: { verify() {}, issue() {} },
      code2SessionClient: { exchange() {} },
      accessLogger: () => {},
      errorLogger: () => {},
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    const response = await fetch(`http://127.0.0.1:${port}/ready`, {
      headers: { origin: "https://trial.example.com" },
    });
    const payload = await response.json();
    await new Promise((resolve) => server.close(resolve));

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), "https://trial.example.com");
    assert.equal(payload.ok, true);
    assert.equal(payload.readiness.productionRuntime, true);
    assert.equal(payload.readiness.postgresRepository, true);
    assert.equal(payload.readiness.devLoginDisabled, true);
    assert.equal(payload.readiness.wechatLoginConfigured, true);
    assert.equal(payload.readiness.tokenSigningConfigured, true);
  });
});
