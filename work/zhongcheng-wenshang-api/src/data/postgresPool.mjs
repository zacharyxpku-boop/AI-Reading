export async function createPostgresPool(config) {
  if (!config.databaseUrl) {
    throw new Error("DATABASE_URL is required to create a PostgreSQL pool.");
  }

  let pg;
  try {
    pg = await import("pg");
  } catch (error) {
    throw new Error(`Package "pg" is required for DATA_STORE=postgres. Install dependencies before enabling PostgreSQL. ${error.message}`);
  }

  const { Pool } = pg.default ?? pg;
  return new Pool({
    connectionString: config.databaseUrl,
    max: config.postgresMaxConnections,
    ssl: config.postgresSsl ? { rejectUnauthorized: true } : undefined,
  });
}
