const DEFAULT_ALLOWED_METHODS = "GET,POST,PUT,PATCH,DELETE,OPTIONS";
const DEFAULT_ALLOWED_HEADERS = "content-type,authorization";

export function createCorsHeaders({ corsOrigin = "*" } = {}, requestOrigin = "") {
  const origin = corsOrigin === "request-origin" ? requestOrigin : corsOrigin;
  return {
    "access-control-allow-origin": origin || "null",
    "access-control-allow-methods": DEFAULT_ALLOWED_METHODS,
    "access-control-allow-headers": DEFAULT_ALLOWED_HEADERS,
    "vary": "origin",
  };
}

export function getClientIp(req) {
  const forwardedFor = req.headers["x-forwarded-for"];
  if (typeof forwardedFor === "string" && forwardedFor.trim()) {
    return forwardedFor.split(",")[0].trim();
  }
  return req.socket?.remoteAddress ?? "unknown";
}

export function createRateLimiter({ windowMs = 60_000, max = 120, now = () => Date.now() } = {}) {
  const buckets = new Map();

  return {
    check(key, limit = max) {
      const currentTime = now();
      const existing = buckets.get(key);
      if (!existing || currentTime >= existing.resetAt) {
        buckets.set(key, { count: 1, resetAt: currentTime + windowMs });
        return { allowed: true, remaining: Math.max(limit - 1, 0), resetAt: currentTime + windowMs };
      }

      existing.count += 1;
      const allowed = existing.count <= limit;
      return { allowed, remaining: Math.max(limit - existing.count, 0), resetAt: existing.resetAt };
    },
  };
}
