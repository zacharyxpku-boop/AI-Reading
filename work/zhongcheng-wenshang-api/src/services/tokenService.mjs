import crypto from "node:crypto";

function base64url(input) {
  return Buffer.from(JSON.stringify(input)).toString("base64url");
}

function sign(data, secret) {
  return crypto.createHmac("sha256", secret).update(data).digest("base64url");
}

export function createTokenService({ secret, issuer = "zhongcheng-wenshang-api" } = {}) {
  if (!secret) {
    throw new Error("JWT_SECRET is required for real authentication tokens.");
  }

  return {
    issue(payload, expiresInSeconds = 60 * 60 * 24 * 7) {
      const now = Math.floor(Date.now() / 1000);
      const header = { alg: "HS256", typ: "JWT" };
      const body = {
        iss: issuer,
        iat: now,
        exp: now + expiresInSeconds,
        ...payload,
      };
      const unsigned = `${base64url(header)}.${base64url(body)}`;
      return `${unsigned}.${sign(unsigned, secret)}`;
    },

    verify(token) {
      const parts = token.split(".");
      if (parts.length !== 3) throw new Error("Invalid token format");
      const unsigned = `${parts[0]}.${parts[1]}`;
      const expected = sign(unsigned, secret);
      if (!crypto.timingSafeEqual(Buffer.from(parts[2]), Buffer.from(expected))) {
        throw new Error("Invalid token signature");
      }
      const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
      if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
        throw new Error("Token expired");
      }
      return payload;
    },
  };
}
