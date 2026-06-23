import assert from "node:assert/strict";
import { createServer } from "../../zhongcheng-wenshang-api/src/http/app.mjs";

let server;

function request(baseUrl, path, { method = "GET", token, body, headers = {} } = {}) {
  return fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function json(baseUrl, path, options) {
  const response = await request(baseUrl, path, options);
  const payload = await response.json();
  return { response, payload };
}

async function main() {
  server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const cors = await request(baseUrl, "/learning-items", {
    method: "OPTIONS",
    headers: { origin: "http://127.0.0.1:5173" },
  });
  assert.equal(cors.status, 204);
  assert.equal(cors.headers.get("access-control-allow-origin"), "*");

  const memberLogin = await json(baseUrl, "/auth/dev-login", { method: "POST", body: { role: "member" } });
  const operatorLogin = await json(baseUrl, "/auth/dev-login", { method: "POST", body: { role: "operator" } });
  const memberToken = memberLogin.payload.data.token;
  const operatorToken = operatorLogin.payload.data.token;

  const createdLearning = await json(baseUrl, "/learning-items", {
    method: "POST",
    token: operatorToken,
    body: {
      title: "Zhoukou owner trial content",
      industries: ["restaurant", "hotel"],
      scene: "same-city invitation",
      format: "article",
      duration: "8 minutes",
      keyTakeaway: "Content should lead to offline event invitations.",
      action: "List three owners to invite this week.",
    },
  });
  assert.equal(createdLearning.response.status, 201);

  const learning = await json(baseUrl, "/learning-items");
  assert.equal(learning.payload.data.some((item) => item.id === createdLearning.payload.data.id), true);
  const learningItemId = createdLearning.payload.data.id;
  await json(baseUrl, `/learning-items/${learningItemId}/complete`, { method: "POST", token: memberToken });
  await json(baseUrl, "/shares", {
    method: "POST",
    token: memberToken,
    body: { targetType: "learning", targetId: learningItemId },
  });

  const createdActivity = await json(baseUrl, "/activities", {
    method: "POST",
    token: operatorToken,
    body: {
      title: "Zhoukou owner reading event",
      city: "Zhoukou",
      venue: "Zhoukou demo store",
      startsAt: "2026-07-12T14:00:00+08:00",
      type: "reading salon",
      audiences: ["restaurant", "hotel"],
      seats: 30,
      host: "HQ",
    },
  });
  assert.equal(createdActivity.response.status, 201);

  const activities = await json(baseUrl, "/activities");
  assert.equal(activities.payload.data.some((activity) => activity.id === createdActivity.payload.data.id), true);
  const registration = await json(baseUrl, `/activities/${createdActivity.payload.data.id}/registrations`, {
    method: "POST",
    token: memberToken,
    body: {
      name: "Zhang Boss",
      phone: "13800000009",
      businessName: "Zhoukou Pilot Restaurant",
      privacyConsent: true,
      sourceMemberId: "user-member-001",
    },
  });
  assert.equal(registration.response.status, 201);
  await json(baseUrl, `/registrations/${registration.payload.data.id}/check-in`, { method: "POST", token: operatorToken });

  const courses = await json(baseUrl, "/courses");
  const lead = await json(baseUrl, `/courses/${courses.payload.data[0].id}/leads`, {
    method: "POST",
    token: memberToken,
    body: {
      name: "Zhang Boss",
      phone: "13800000009",
      businessName: "Zhoukou Pilot Restaurant",
      note: "Wants to learn store growth course.",
      privacyConsent: true,
    },
  });
  assert.equal(lead.response.status, 201);
  await json(baseUrl, `/course-leads/${lead.payload.data.id}/conversion`, {
    method: "POST",
    token: operatorToken,
    body: { amount: 3980 },
  });

  const application = await json(baseUrl, "/organizer-applications", {
    method: "POST",
    token: memberToken,
    body: {
      city: "Zhoukou",
      note: "Can help local reading events and store visits.",
      privacyConsent: true,
    },
  });
  assert.equal(application.response.status, 201);
  await json(baseUrl, `/organizer-applications/${application.payload.data.id}/review`, {
    method: "POST",
    token: operatorToken,
    body: { status: "approved", reviewNote: "Approved for trial operations observation." },
  });

  const pmf = await json(baseUrl, "/analytics/pmf", { token: operatorToken });
  assert.equal(pmf.payload.data.learnedMembers, 1);
  assert.equal(pmf.payload.data.checkIns, 1);
  assert.equal(pmf.payload.data.conversions, 1);
  assert.equal(pmf.payload.data.organizerApplications, 1);

  console.log("H5/API integration check passed.");
}

try {
  await main();
} finally {
  if (server) await new Promise((resolve) => server.close(resolve));
}
