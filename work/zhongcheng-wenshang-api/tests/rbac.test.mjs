import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { createServer } from "../src/http/app.mjs";

let server;
let baseUrl;

function request(path, { method = "GET", token, body } = {}) {
  return fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function json(path, options) {
  const response = await request(path, options);
  const payload = await response.json();
  return { response, payload };
}

async function login(role) {
  const { response, payload } = await json("/auth/dev-login", { method: "POST", body: { role } });
  assert.equal(response.status, 200);
  return payload.data.token;
}

async function expectStatus(label, path, token, expectedStatus, options = {}) {
  const { response, payload } = await json(path, { ...options, token });
  assert.equal(response.status, expectedStatus, `${label} expected ${expectedStatus}, got ${response.status}: ${payload.error || ""}`);
  return payload;
}

describe("role-based access control", () => {
  before(async () => {
    server = createServer({ accessLogger: () => {}, errorLogger: () => {} });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("keeps protected endpoints behind authentication", async () => {
    const protectedEndpoints = [
      ["/shares", { method: "POST", body: { targetType: "learning", targetId: "learn-001" } }],
      ["/member/contribution", {}],
      ["/registrations", {}],
      ["/analytics/pmf", {}],
      ["/audit-logs", {}],
      ["/pii-access-requests", {}],
      ["/data-rights-requests", {}],
      ["/exports/registrations.csv", {}],
    ];

    for (const [path, options] of protectedEndpoints) {
      const response = await request(path, options);
      assert.equal(response.status, 401, `${path} should require authentication`);
    }
  });

  it("enforces the first-release role permission matrix for sensitive operations", async () => {
    const tokens = {
      member: await login("member"),
      organizer: await login("organizer"),
      operator: await login("operator"),
      compliance: await login("compliance"),
    };

    const checks = [
      {
        label: "full registration list",
        path: "/registrations",
        allowed: ["operator"],
        denied: ["member", "organizer", "compliance"],
      },
      {
        label: "organizer city-scoped registration list",
        path: "/organizer/registrations",
        allowed: ["organizer"],
        denied: ["member", "operator", "compliance"],
      },
      {
        label: "course lead desk",
        path: "/course-leads",
        allowed: ["operator"],
        denied: ["member", "organizer", "compliance"],
      },
      {
        label: "PMF analytics",
        path: "/analytics/pmf",
        allowed: ["operator"],
        denied: ["member", "organizer", "compliance"],
      },
      {
        label: "source attribution analytics",
        path: "/analytics/attribution",
        allowed: ["operator"],
        denied: ["member", "organizer", "compliance"],
      },
      {
        label: "audit logs",
        path: "/audit-logs",
        allowed: ["operator", "compliance"],
        denied: ["member", "organizer"],
      },
      {
        label: "PII access review queue",
        path: "/pii-access-requests",
        allowed: ["operator", "compliance"],
        denied: ["member", "organizer"],
      },
      {
        label: "data rights review queue",
        path: "/data-rights-requests",
        allowed: ["operator", "compliance"],
        denied: ["member", "organizer"],
      },
    ];

    for (const check of checks) {
      for (const role of check.allowed) {
        await expectStatus(`${role} can access ${check.label}`, check.path, tokens[role], 200);
      }
      for (const role of check.denied) {
        await expectStatus(`${role} cannot access ${check.label}`, check.path, tokens[role], 403);
      }
    }
  });

  it("limits PII request creation, approval, and exports to separated roles", async () => {
    const tokens = {
      member: await login("member"),
      organizer: await login("organizer"),
      operator: await login("operator"),
      compliance: await login("compliance"),
    };
    const boundedRequest = {
      dataset: "registrations",
      fields: ["phone"],
      dateRange: { from: "2020-01-01T00:00:00.000Z", to: "2099-12-31T23:59:59.999Z" },
      reason: "RBAC regression check for bounded PII access.",
    };

    await expectStatus("member cannot request PII", "/pii-access-requests", tokens.member, 403, { method: "POST", body: boundedRequest });
    await expectStatus("organizer cannot request PII", "/pii-access-requests", tokens.organizer, 403, { method: "POST", body: boundedRequest });
    await expectStatus("compliance cannot request PII for itself", "/pii-access-requests", tokens.compliance, 403, { method: "POST", body: boundedRequest });

    const created = await expectStatus("operator can request PII", "/pii-access-requests", tokens.operator, 201, { method: "POST", body: boundedRequest });
    const requestId = created.data.id;

    await expectStatus("member cannot review PII", `/pii-access-requests/${requestId}/review`, tokens.member, 403, {
      method: "POST",
      body: { status: "approved", reviewNote: "must be denied", expiresAt: "2099-12-31T23:59:59.999Z" },
    });
    await expectStatus("organizer cannot review PII", `/pii-access-requests/${requestId}/review`, tokens.organizer, 403, {
      method: "POST",
      body: { status: "approved", reviewNote: "must be denied", expiresAt: "2099-12-31T23:59:59.999Z" },
    });
    await expectStatus("operator cannot self-review PII", `/pii-access-requests/${requestId}/review`, tokens.operator, 403, {
      method: "POST",
      body: { status: "approved", reviewNote: "self review must stay denied", expiresAt: "2099-12-31T23:59:59.999Z" },
    });

    const approved = await expectStatus("compliance can approve operator PII request", `/pii-access-requests/${requestId}/review`, tokens.compliance, 200, {
      method: "POST",
      body: { status: "approved", reviewNote: "separate review", expiresAt: "2099-12-31T23:59:59.999Z" },
    });
    assert.equal(approved.data.grant.granteeId, "user-operator-001");

    const exportPath = "/exports/registrations.csv?includePii=true&from=2020-01-01T00%3A00%3A00.000Z&to=2099-12-31T23%3A59%3A59.999Z";
    assert.equal((await request(exportPath, { token: tokens.member })).status, 403);
    assert.equal((await request(exportPath, { token: tokens.organizer })).status, 403);
    assert.equal((await request(exportPath, { token: tokens.compliance })).status, 403);
    assert.equal((await request(exportPath, { token: tokens.operator })).status, 200);
  });

  it("limits data rights request creation and review to separated operations roles", async () => {
    const tokens = {
      member: await login("member"),
      organizer: await login("organizer"),
      operator: await login("operator"),
      compliance: await login("compliance"),
    };
    const requestBody = {
      requestType: "deletion",
      subjectName: "RBAC Owner",
      subjectPhone: "13800000009",
      targetDataset: "registrations",
      targetRecordId: "reg-rbac",
      requestedChange: "Delete the test registration after identity verification.",
      verificationNote: "Operator callback verified before recording request.",
    };

    await expectStatus("member cannot record data rights request", "/data-rights-requests", tokens.member, 403, { method: "POST", body: requestBody });
    await expectStatus("organizer cannot record data rights request", "/data-rights-requests", tokens.organizer, 403, { method: "POST", body: requestBody });
    await expectStatus("compliance cannot record data rights request for itself", "/data-rights-requests", tokens.compliance, 403, { method: "POST", body: requestBody });

    const created = await expectStatus("operator can record data rights request", "/data-rights-requests", tokens.operator, 201, {
      method: "POST",
      body: requestBody,
    });
    const requestId = created.data.id;

    await expectStatus("member cannot review data rights request", `/data-rights-requests/${requestId}/review`, tokens.member, 403, {
      method: "POST",
      body: { status: "completed", resolutionNote: "must be denied" },
    });
    await expectStatus("organizer cannot review data rights request", `/data-rights-requests/${requestId}/review`, tokens.organizer, 403, {
      method: "POST",
      body: { status: "completed", resolutionNote: "must be denied" },
    });
    await expectStatus("operator cannot self-review data rights request", `/data-rights-requests/${requestId}/review`, tokens.operator, 403, {
      method: "POST",
      body: { status: "completed", resolutionNote: "self review must stay denied" },
    });

    const reviewed = await expectStatus("compliance can complete data rights request", `/data-rights-requests/${requestId}/review`, tokens.compliance, 200, {
      method: "POST",
      body: { status: "completed", resolutionNote: "Manual handling completed; audit retained." },
    });
    assert.equal(reviewed.data.status, "completed");
    assert.equal(reviewed.data.handledBy, "user-compliance-001");
    assert.match(reviewed.data.warning, /manual handling only/);
  });
});
