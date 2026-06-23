import path from "node:path";
import process from "node:process";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";
import { applySeeds } from "../src/data/migrationRunner.mjs";
import { createPostgresPool } from "../src/data/postgresPool.mjs";

const root = process.cwd();
const seedsDir = path.join(root, "db", "seeds");

async function main() {
  const config = readRuntimeConfig({ ...process.env, DATA_STORE: "postgres" });
  const pool = await createPostgresPool(config);

  try {
    const result = await applySeeds(pool, seedsDir);
    for (const file of result.seeded) console.log(`seeded ${file}`);
  } finally {
    await pool.end();
  }
}

await main();
