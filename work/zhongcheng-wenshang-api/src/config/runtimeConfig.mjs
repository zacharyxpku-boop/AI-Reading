export function readRuntimeConfig(env = process.env) {
  const nodeEnv = env.NODE_ENV ?? "development";
  const dataStore = env.DATA_STORE ?? "memory";
  if (!["memory", "postgres"].includes(dataStore)) {
    throw new Error("DATA_STORE must be either memory or postgres.");
  }

  if (dataStore === "postgres" && !env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required when DATA_STORE=postgres.");
  }

  const corsOrigin = env.CORS_ORIGIN ?? (nodeEnv === "production" ? "" : "*");
  if (nodeEnv === "production" && (!corsOrigin || corsOrigin === "*")) {
    throw new Error("CORS_ORIGIN must be explicit and non-wildcard when NODE_ENV=production.");
  }

  const wechatConfigured = Boolean(env.WECHAT_APP_ID || env.WECHAT_APP_SECRET);
  if (nodeEnv === "production" && wechatConfigured && !env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required when WeChat login is configured in production.");
  }

  return {
    nodeEnv,
    port: Number(env.PORT ?? 8787),
    host: env.HOST ?? "127.0.0.1",
    dataStore,
    databaseUrl: env.DATABASE_URL ?? "",
    postgresSsl: env.POSTGRES_SSL === "true",
    postgresMaxConnections: Number(env.POSTGRES_MAX_CONNECTIONS ?? 10),
    jwtSecret: env.JWT_SECRET ?? "",
    wechatAppId: env.WECHAT_APP_ID ?? "",
    wechatAppSecret: env.WECHAT_APP_SECRET ?? "",
    corsOrigin,
    devLoginEnabled: env.DEV_LOGIN_ENABLED ? env.DEV_LOGIN_ENABLED === "true" : nodeEnv !== "production",
    rateLimitWindowMs: Number(env.RATE_LIMIT_WINDOW_MS ?? 60_000),
    rateLimitMax: Number(env.RATE_LIMIT_MAX ?? 120),
    authRateLimitMax: Number(env.AUTH_RATE_LIMIT_MAX ?? 20),
  };
}
