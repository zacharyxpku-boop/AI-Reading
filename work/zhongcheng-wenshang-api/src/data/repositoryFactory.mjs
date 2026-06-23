import { createDatabase } from "./inMemoryDatabase.mjs";
import { createPostgresPool } from "./postgresPool.mjs";
import { createPostgresRepositories } from "./postgresRepositories.mjs";
import { createRepositories } from "./repositories.mjs";

export async function createRepositoryRuntime(config) {
  if (config.dataStore === "memory") {
    return {
      repositories: createRepositories(createDatabase()),
      close: async () => {},
      mode: "memory",
      warning: "Development-only in-memory repository. Do not use for real users.",
    };
  }

  const pool = await createPostgresPool(config);
  return {
    repositories: createPostgresRepositories(pool),
    close: async () => pool.end(),
    mode: "postgres",
    warning: "",
  };
}
