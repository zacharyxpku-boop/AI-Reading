import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createPostgresRepositories } from "../src/data/postgresRepositories.mjs";

function createFakePool() {
  const calls = [];

  const client = {
    async query(text, values = []) {
      calls.push({ text, values, via: "client" });
      return fakeResult(text);
    },
    release() {
      calls.push({ text: "RELEASE", values: [], via: "client" });
    },
  };

  return {
    calls,
    async query(text, values = []) {
      calls.push({ text, values, via: "pool" });
      return fakeResult(text);
    },
    async connect() {
      calls.push({ text: "CONNECT", values: [], via: "pool" });
      return client;
    },
  };
}

function fakeResult(text) {
  if (text.includes("FROM registrations")) {
    return {
      rows: [
        {
          id: "reg-1",
          activity_id: "act-1",
          user_id: "user-1",
          source_member_id: "member-1",
        },
      ],
    };
  }
  if (text.includes("UPDATE registrations")) {
    return {
      rows: [
        {
          id: "reg-1",
          activityId: "act-1",
          userId: "user-1",
          sourceMemberId: "member-1",
          status: "checked_in",
        },
      ],
    };
  }
  if (text.includes("FROM learning_items") && text.includes("INSERT INTO learning_completions")) {
    return { rows: [{ id: "lc-1", userId: "user-1", itemId: "learn-1" }] };
  }
  return { rows: [{ id: "row-1" }] };
}

describe("PostgreSQL repository", () => {
  it("uses parameterized SQL for member input", async () => {
    const pool = createFakePool();
    const repositories = createPostgresRepositories(pool);
    const maliciousId = "learn-1'; DROP TABLE users; --";

    await repositories.learning.complete({ id: "user-1" }, maliciousId);

    const joinedSql = pool.calls.map((call) => call.text).join("\n");
    assert.equal(joinedSql.includes(maliciousId), false);
    assert.equal(pool.calls.some((call) => call.values.includes(maliciousId)), true);
  });

  it("uses parameterized SQL for operator-created content", async () => {
    const pool = createFakePool();
    const repositories = createPostgresRepositories(pool);
    const maliciousTitle = "活动'; DROP TABLE activities; --";

    await repositories.activities.create(
      { id: "operator-1" },
      {
        title: maliciousTitle,
        city: "周口",
        venue: "示范门店",
        startsAt: "2026-07-12T14:00:00+08:00",
        type: "公益读书会",
        seats: 30,
        host: "总部运营",
      },
    );

    const joinedSql = pool.calls.map((call) => call.text).join("\n");
    assert.equal(joinedSql.includes(maliciousTitle), false);
    assert.equal(pool.calls.some((call) => call.values.includes(maliciousTitle)), true);
  });

  it("wraps check-in in a transaction", async () => {
    const pool = createFakePool();
    const repositories = createPostgresRepositories(pool);

    const result = await repositories.activities.checkIn({ id: "operator-1" }, "reg-1");

    assert.equal(result.status, "checked_in");
    const sequence = pool.calls.map((call) => call.text);
    assert.equal(sequence.includes("BEGIN"), true);
    assert.equal(sequence.includes("COMMIT"), true);
    assert.equal(sequence.includes("ROLLBACK"), false);
    assert.equal(sequence.at(-1), "RELEASE");
  });
});
