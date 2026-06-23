import path from "node:path";
import process from "node:process";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";
import { applyMigrations } from "../src/data/migrationRunner.mjs";
import { createPostgresPool } from "../src/data/postgresPool.mjs";

const root = process.cwd();
const migrationsDir = path.join(root, "db", "migrations");

async function main() {
  const config = readRuntimeConfig({ ...process.env, DATA_STORE: "postgres" });
  const pool = await createPostgresPool(config);

  try {
    const result = await applyMigrations(pool, migrationsDir);
    for (const file of result.applied) console.log(`applied ${file}`);
    for (const file of result.skipped) console.log(`skip ${file}`);
  } finally {
    await pool.end();
  }
}

await main();
