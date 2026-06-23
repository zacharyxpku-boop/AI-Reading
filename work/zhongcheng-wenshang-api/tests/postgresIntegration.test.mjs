import assert from "node:assert/strict";
import path from "node:path";
import process from "node:process";
import { describe, it } from "node:test";
import { readRuntimeConfig } from "../src/config/runtimeConfig.mjs";
import { applyMigrations, applySeeds } from "../src/data/migrationRunner.mjs";
import { createPostgresPool } from "../src/data/postgresPool.mjs";
import { createRepositoryRuntime } from "../src/data/repositoryFactory.mjs";
import { createServer } from "../src/http/app.mjs";

const hasDatabase = Boolean(process.env.DATABASE_URL);
const root = process.cwd();

async function json(baseUrl, pathName, { method = "GET", token, body } = {}) {
  const response = await fetch(`${baseUrl}${pathName}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { response, payload: await response.json() };
}

describe("PostgreSQL integration", { skip: hasDatabase ? false : "DATABASE_URL is not configured" }, () => {
  it("runs the MVP API flow against PostgreSQL", async () => {
    const config = readRuntimeConfig({ ...process.env, DATA_STORE: "postgres" });
    const setupPool = await createPostgresPool(config);

    try {
      await applyMigrations(setupPool, path.join(root, "db", "migrations"));
      await applySeeds(setupPool, path.join(root, "db", "seeds"));
    } finally {
      await setupPool.end();
    }

    const runtime = await createRepositoryRuntime(config);
    const server = createServer({
      repositories: runtime.repositories,
      repositoryMode: runtime.mode,
    });

    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    try {
      const health = await json(baseUrl, "/health");
      assert.equal(health.payload.repositoryMode, "postgres");

      const memberLogin = await json(baseUrl, "/auth/dev-login", { method: "POST", body: { role: "member" } });
      const operatorLogin = await json(baseUrl, "/auth/dev-login", { method: "POST", body: { role: "operator" } });
      const organizerLogin = await json(baseUrl, "/auth/dev-login", { method: "POST", body: { role: "organizer" } });
      const memberToken = memberLogin.payload.data.token;
      const operatorToken = operatorLogin.payload.data.token;
      const organizerToken = organizerLogin.payload.data.token;
      assert.equal(organizerLogin.payload.data.user.city, "Zhoukou");

      const createdLearning = await json(baseUrl, "/learning-items", {
        method: "POST",
        token: operatorToken,
        body: {
          title: "周口老板试点内容",
          industries: ["餐饮", "酒店"],
          scene: "同城邀约",
          format: "图文",
          duration: "8 分钟",
          keyTakeaway: "内容必须能带到线下活动",
          action: "列出 3 位可邀约老板",
        },
      });
      assert.equal(createdLearning.response.status, 201);

      const learning = await json(baseUrl, "/learning-items");
      assert.equal(learning.response.status, 200);
      const learningItemId = createdLearning.payload.data.id;

      const completion = await json(baseUrl, `/learning-items/${learningItemId}/complete`, {
        method: "POST",
        token: memberToken,
      });
      assert.equal(completion.response.status, 200);

      const createdActivity = await json(baseUrl, "/activities", {
        method: "POST",
        token: operatorToken,
        body: {
          title: "周口餐饮酒店老板公益读书会",
          city: "周口",
          venue: "淮阳区示范门店",
          startsAt: "2026-07-12T14:00:00+08:00",
          type: "公益读书会",
          audiences: ["餐饮", "酒店"],
          seats: 30,
          host: "中成文商书院总部",
        },
      });
      assert.equal(createdActivity.response.status, 201);

      const registration = await json(baseUrl, `/activities/${createdActivity.payload.data.id}/registrations`, {
        method: "POST",
        token: memberToken,
        body: {
          name: "张老板",
          phone: "13800000009",
          privacyConsent: true,
          industry: "餐饮",
          businessName: "周口样板餐厅",
        },
      });
      assert.equal(registration.response.status, 201);

      const checkIn = await json(baseUrl, `/registrations/${registration.payload.data.id}/check-in`, {
        method: "POST",
        token: operatorToken,
      });
      assert.equal(checkIn.response.status, 200);
      assert.equal(checkIn.payload.data.status, "checked_in");

      const organizerActivity = await json(baseUrl, "/activities", {
        method: "POST",
        token: operatorToken,
        body: {
          title: "Zhoukou organizer scoped activity",
          city: "Zhoukou",
          venue: "Zhoukou local store",
          startsAt: "2026-07-20T14:00:00+08:00",
          type: "Organizer support session",
          audiences: ["椁愰ギ", "閰掑簵"],
          seats: 20,
          host: "HQ",
        },
      });
      assert.equal(organizerActivity.response.status, 201);

      const organizerRegistration = await json(baseUrl, `/activities/${organizerActivity.payload.data.id}/registrations`, {
        method: "POST",
        token: memberToken,
        body: {
          name: "Organizer Scope Owner",
          phone: "13800000010",
          privacyConsent: true,
          industry: "椁愰ギ",
          businessName: "Zhoukou Scope Restaurant",
        },
      });
      assert.equal(organizerRegistration.response.status, 201);

      const outCityActivity = await json(baseUrl, "/activities", {
        method: "POST",
        token: operatorToken,
        body: {
          title: "Nanyang organizer denied activity",
          city: "Nanyang",
          venue: "Nanyang local store",
          startsAt: "2026-07-21T14:00:00+08:00",
          type: "Organizer support session",
          audiences: ["椁愰ギ", "閰掑簵"],
          seats: 20,
          host: "HQ",
        },
      });
      assert.equal(outCityActivity.response.status, 201);

      const outCityRegistration = await json(baseUrl, `/activities/${outCityActivity.payload.data.id}/registrations`, {
        method: "POST",
        token: memberToken,
        body: {
          name: "Out City Owner",
          phone: "13800000011",
          privacyConsent: true,
          industry: "椁愰ギ",
          businessName: "Nanyang Scope Restaurant",
        },
      });
      assert.equal(outCityRegistration.response.status, 201);

      const organizerRegistrations = await json(baseUrl, "/organizer/registrations", { token: organizerToken });
      assert.equal(organizerRegistrations.response.status, 200);
      assert.equal(
        organizerRegistrations.payload.data.some((entry) => entry.id === organizerRegistration.payload.data.id),
        true,
      );
      assert.equal(
        organizerRegistrations.payload.data.some((entry) => entry.id === outCityRegistration.payload.data.id),
        false,
      );
      const organizerVisibleRegistration = organizerRegistrations.payload.data.find((entry) => entry.id === organizerRegistration.payload.data.id);
      assert.equal(organizerVisibleRegistration.phone, "138****0010");
      assert.equal(JSON.stringify(organizerRegistrations.payload.data).includes("13800000010"), false);

      const deniedOutCityCheckIn = await json(baseUrl, `/organizer/registrations/${outCityRegistration.payload.data.id}/check-in`, {
        method: "POST",
        token: organizerToken,
      });
      assert.equal(deniedOutCityCheckIn.response.status, 404);

      const organizerCheckIn = await json(baseUrl, `/organizer/registrations/${organizerRegistration.payload.data.id}/check-in`, {
        method: "POST",
        token: organizerToken,
      });
      assert.equal(organizerCheckIn.response.status, 200);
      assert.equal(organizerCheckIn.payload.data.status, "checked_in");

      const courses = await json(baseUrl, "/courses");
      const lead = await json(baseUrl, `/courses/${courses.payload.data[0].id}/leads`, {
        method: "POST",
        token: memberToken,
        body: {
          name: "张老板",
          phone: "13800000009",
          privacyConsent: true,
          businessName: "周口样板餐厅",
          note: "想了解门店增长课程",
        },
      });
      assert.equal(lead.response.status, 201);

      const conversion = await json(baseUrl, `/course-leads/${lead.payload.data.id}/conversion`, {
        method: "POST",
        token: operatorToken,
        body: { amount: 3980 },
      });
      assert.equal(conversion.response.status, 201);

      const pmf = await json(baseUrl, "/analytics/pmf", { token: operatorToken });
      assert.equal(pmf.response.status, 200);
      assert.equal(pmf.payload.data.checkIns >= 1, true);
      assert.equal(pmf.payload.data.conversions >= 1, true);
    } finally {
      await new Promise((resolve) => server.close(resolve));
      await runtime.close();
    }
  });
});
