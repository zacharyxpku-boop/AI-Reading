import { spawn, spawnSync } from "node:child_process";
import process from "node:process";

const LOCAL_DATABASE_URL =
  process.env.DATABASE_URL ?? "postgres://zhongcheng:zhongcheng_dev_password@127.0.0.1:15432/zhongcheng_wenshang";
const CHECK_TIMEOUT_MS = 60_000;

function commandExists(command, args = ["--version"]) {
  const result = spawnSync(command, args, { stdio: "ignore" });
  return result.status === 0;
}

function run(command, args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      env: { ...process.env, ...env },
      stdio: "inherit",
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} failed with exit code ${code}`));
    });
  });
}

async function waitForPostgres(databaseUrl) {
  const { Pool } = await import("pg");
  const startedAt = Date.now();
  let lastError;

  while (Date.now() - startedAt < CHECK_TIMEOUT_MS) {
    const pool = new Pool({ connectionString: databaseUrl, max: 1 });
    try {
      await pool.query("SELECT 1");
      await pool.end();
      return;
    } catch (error) {
      lastError = error;
      await pool.end().catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  throw new Error(`PostgreSQL did not become ready in ${CHECK_TIMEOUT_MS / 1000}s: ${lastError?.message ?? "unknown error"}`);
}

async function main() {
  if (!commandExists("docker")) {
    console.error("Docker is not installed or not available on PATH.");
    console.error("Install Docker Desktop, then rerun: npm.cmd run verify:postgres:local");
    process.exitCode = 2;
    return;
  }

  if (!commandExists("docker", ["compose", "version"])) {
    console.error("Docker Compose v2 is not available. Install/enable Docker Compose, then rerun this script.");
    process.exitCode = 2;
    return;
  }

  await run("docker", ["compose", "up", "-d", "zhongcheng-postgres"]);
  await waitForPostgres(LOCAL_DATABASE_URL);

  const env = {
    DATA_STORE: "postgres",
    DATABASE_URL: LOCAL_DATABASE_URL,
    POSTGRES_SSL: "false",
  };

  await run(process.execPath, ["scripts/db-migrate.mjs"], env);
  await run(process.execPath, ["scripts/db-seed.mjs"], env);
  await run(process.execPath, ["--test", "tests/postgresIntegration.test.mjs"], env);

  console.log("Local PostgreSQL MVP flow verified.");
}

await main();
