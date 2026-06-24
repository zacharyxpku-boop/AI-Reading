function row(result) {
  return result.rows[0] ?? null;
}

function rows(result) {
  return result.rows;
}

async function withTransaction(pool, work) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function appendAudit(queryable, actor, action, entityType, entityId, details = {}) {
  await queryable.query(
    `INSERT INTO audit_logs (actor_id, action, entity_type, entity_id, details)
     VALUES ($1, $2, $3, $4, $5::jsonb)`,
    [actor?.id ?? null, action, entityType, entityId ?? null, JSON.stringify(details)],
  );
}

export function createPostgresRepositories(pool) {
  return {
    users: {
      async findById(id) {
        return row(
          await pool.query(
            `SELECT id, name, phone, role, city
             FROM users
             WHERE id = $1 AND deleted_at IS NULL`,
            [id],
          ),
        );
      },

      async findDevUser(role) {
        return row(
          await pool.query(
            `SELECT id, name, phone, role, city
             FROM users
             WHERE role = $1 AND deleted_at IS NULL
             ORDER BY created_at ASC
             LIMIT 1`,
            [role],
          ),
        );
      },
      async findByOpenid(openid) {
        return row(
          await pool.query(
            `SELECT id, name, phone, role, city
             FROM users
             WHERE openid = $1 AND deleted_at IS NULL`,
            [openid],
          ),
        );
      },
      async createFromWechatProfile(profile) {
        const result = await pool.query(
          `INSERT INTO users (openid, unionid, name, role, city)
           VALUES ($1, $2, $3, 'guest', '未填写')
           ON CONFLICT (openid) DO UPDATE
             SET unionid = COALESCE(EXCLUDED.unionid, users.unionid),
                 updated_at = now()
           RETURNING id, name, phone, role, city`,
          [profile.openid, profile.unionid || null, profile.name ?? "微信用户"],
        );
        const user = row(result);
        await appendAudit(pool, user, "auth.wechatCreateOrUpdateUser", "user", user.id);
        return user;
      },
    },

    learning: {
      async list() {
        return rows(
          await pool.query(
            `SELECT id, title, industries, scene, format, duration, key_takeaway, action, related_course_id, status
             FROM learning_items
             WHERE status = 'published'
             ORDER BY created_at DESC`,
            [],
          ),
        );
      },

      async create(user, payload) {
        const result = await pool.query(
          `INSERT INTO learning_items
             (title, industries, scene, format, duration, key_takeaway, action, related_course_id, status, created_by)
           VALUES ($1, $2::industry_type[], $3, $4, $5, $6, $7, $8, $9, $10)
           RETURNING id, title, industries, scene, format, duration,
             key_takeaway AS "keyTakeaway", action, related_course_id AS "relatedCourseId",
             status, created_by AS "createdBy", created_at`,
          [
            payload.title,
            payload.industries ?? ["餐饮", "酒店"],
            payload.scene,
            payload.format,
            payload.duration,
            payload.keyTakeaway,
            payload.action,
            payload.relatedCourseId ?? null,
            payload.status ?? "published",
            user.id,
          ],
        );
        const item = row(result);
        await appendAudit(pool, user, "learning.create", "learningItem", item.id);
        return item;
      },

      async complete(user, itemId) {
        const result = await pool.query(
          `INSERT INTO learning_completions (user_id, learning_item_id)
           SELECT $1, id
           FROM learning_items
           WHERE id = $2 AND status = 'published'
           ON CONFLICT (user_id, learning_item_id) DO UPDATE
             SET created_at = learning_completions.created_at
           RETURNING id, user_id, learning_item_id AS "itemId", created_at`,
          [user.id, itemId],
        );
        const completion = row(result);
        if (completion) await appendAudit(pool, user, "learning.complete", "learningItem", itemId);
        return completion;
      },
    },

    shares: {
      async findBySourceCode(sourceCode) {
        return row(
          await pool.query(
            `SELECT id, owner_member_id AS "memberId", target_type AS "targetType",
                    target_id AS "targetId", source_code AS "sourceCode", created_at
             FROM share_links
             WHERE source_code = $1`,
            [sourceCode],
          ),
        );
      },

      async create(user, payload) {
        const sourceCode = `ref_${user.id}_${Date.now().toString(36)}`;
        const result = await pool.query(
          `INSERT INTO share_links (owner_member_id, target_type, target_id, title, source_code)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING id, owner_member_id AS "memberId", target_type AS "targetType",
             target_id AS "targetId", source_code AS "sourceCode", created_at`,
          [user.id, payload.targetType, payload.targetId, payload.title ?? "", sourceCode],
        );
        const share = row(result);
        await appendAudit(pool, user, "share.create", payload.targetType, payload.targetId, { sourceCode });
        return share;
      },
    },

    activities: {
      async list() {
        return rows(
          await pool.query(
            `SELECT id, title, city, venue, starts_at, type, audiences, seats, host, status
             FROM activities
             WHERE status = 'published'
             ORDER BY starts_at ASC`,
            [],
          ),
        );
      },

      async listRegistrations(filters = {}) {
        const conditions = [];
        const values = [];
        if (filters.city) {
          values.push(filters.city);
          conditions.push(`r.city = $${values.length}`);
        }
        if (filters.status) {
          values.push(filters.status);
          conditions.push(`r.status = $${values.length}`);
        }
        if (filters.activityId) {
          values.push(filters.activityId);
          conditions.push(`r.activity_id = $${values.length}`);
        }
        if (filters.from) {
          values.push(filters.from);
          conditions.push(`r.created_at >= $${values.length}`);
        }
        if (filters.to) {
          values.push(filters.to);
          conditions.push(`r.created_at <= $${values.length}`);
        }
        const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        return rows(
          await pool.query(
            `SELECT r.id, r.activity_id AS "activityId", a.title AS "activityTitle",
                    r.user_id AS "userId", r.name, r.phone,
                    r.business_name AS "businessName", r.city,
                    r.privacy_consent_at AS "privacyConsentAt",
                    r.source_member_id AS "sourceMemberId", r.status,
                    r.created_at AS "createdAt", r.updated_at AS "updatedAt"
             FROM registrations r
             JOIN activities a ON a.id = r.activity_id
             ${whereClause}
             ORDER BY r.created_at DESC`,
            values,
          ),
        );
      },

      async create(user, payload) {
        const result = await pool.query(
          `INSERT INTO activities
             (title, city, venue, starts_at, type, audiences, seats, host, status, created_by)
           VALUES ($1, $2, $3, $4, $5, $6::industry_type[], $7, $8, $9, $10)
           RETURNING id, title, city, venue, starts_at AS "startsAt", type,
             audiences, seats, host, status, created_by AS "createdBy", created_at`,
          [
            payload.title,
            payload.city,
            payload.venue,
            payload.startsAt,
            payload.type,
            payload.audiences ?? ["餐饮", "酒店"],
            Number(payload.seats),
            payload.host,
            payload.status ?? "published",
            user.id,
          ],
        );
        const activity = row(result);
        await appendAudit(pool, user, "activity.create", "activity", activity.id);
        return activity;
      },

      async register(user, activityId, payload) {
        const activity = row(await pool.query(`SELECT id, city FROM activities WHERE id = $1 AND status = 'published'`, [activityId]));
        if (!activity) return null;

        const result = await pool.query(
          `INSERT INTO registrations (activity_id, user_id, name, phone, industry, business_name, city, source_member_id, privacy_consent_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, now())
           RETURNING id, activity_id AS "activityId", user_id AS "userId", name, phone,
             business_name AS "businessName", city, source_member_id AS "sourceMemberId", status,
             privacy_consent_at AS "privacyConsentAt", created_at`,
          [
            activityId,
            user.id,
            payload.name,
            payload.phone,
            payload.industry ?? "通用经营",
            payload.businessName,
            payload.city ?? activity.city,
            payload.sourceMemberId ?? user.id,
          ],
        );
        const registration = row(result);
        await appendAudit(pool, user, "activity.register", "activity", activityId, { registrationId: registration.id });
        return registration;
      },

      async checkIn(user, registrationId, options = {}) {
        return withTransaction(pool, async (client) => {
          const values = [registrationId];
          const cityCondition = options.city ? `AND city = $2` : "";
          if (options.city) values.push(options.city);
          const registration = row(
            await client.query(
              `SELECT id, activity_id, user_id, source_member_id
               FROM registrations
               WHERE id = $1 AND status = 'registered' ${cityCondition}
               FOR UPDATE`,
              values,
            ),
          );
          if (!registration) return null;

          await client.query(
            `INSERT INTO checkins (registration_id, activity_id, user_id, source_member_id, checked_in_by)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (registration_id) DO NOTHING`,
            [registration.id, registration.activity_id, registration.user_id, registration.source_member_id, user.id],
          );
          const updated = row(
            await client.query(
              `UPDATE registrations
               SET status = 'checked_in', updated_at = now()
               WHERE id = $1
               RETURNING id, activity_id AS "activityId", user_id AS "userId",
                 source_member_id AS "sourceMemberId", status, updated_at`,
              [registrationId],
            ),
          );
          await appendAudit(client, user, "activity.checkIn", "registration", registrationId, options.city ? { cityScope: options.city } : {});
          return updated;
        });
      },
    },

    courses: {
      async list() {
        return rows(
          await pool.query(
            `SELECT id, title, category, audiences, original_price, member_price, format, starts_at, teacher, outcomes, status
             FROM courses
             WHERE status = 'published'
             ORDER BY created_at DESC`,
            [],
          ),
        );
      },

      async listLeads(filters = {}) {
        const conditions = [];
        const values = [];
        if (filters.status) {
          values.push(filters.status);
          conditions.push(`l.status = $${values.length}`);
        }
        if (filters.courseId) {
          values.push(filters.courseId);
          conditions.push(`l.course_id = $${values.length}`);
        }
        if (filters.from) {
          values.push(filters.from);
          conditions.push(`l.created_at >= $${values.length}`);
        }
        if (filters.to) {
          values.push(filters.to);
          conditions.push(`l.created_at <= $${values.length}`);
        }
        const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        return rows(
          await pool.query(
            `SELECT l.id, l.course_id AS "courseId", c.title AS "courseTitle",
                    l.user_id AS "userId", l.name, l.phone,
                    l.business_name AS "businessName",
                    l.source_member_id AS "sourceMemberId", l.note, l.status,
                    l.privacy_consent_at AS "privacyConsentAt",
                    l.created_at AS "createdAt", l.updated_at AS "updatedAt"
             FROM course_leads l
             JOIN courses c ON c.id = l.course_id
             ${whereClause}
             ORDER BY l.created_at DESC`,
            values,
          ),
        );
      },

      async submitLead(user, courseId, payload) {
        const course = row(await pool.query(`SELECT id FROM courses WHERE id = $1 AND status = 'published'`, [courseId]));
        if (!course) return null;

        const result = await pool.query(
          `INSERT INTO course_leads (course_id, user_id, name, phone, business_name, source_member_id, note, privacy_consent_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, now())
           RETURNING id, course_id AS "courseId", user_id AS "userId", name, phone,
             business_name AS "businessName", source_member_id AS "sourceMemberId", note, status,
             privacy_consent_at AS "privacyConsentAt", created_at`,
          [courseId, user.id, payload.name, payload.phone, payload.businessName ?? "", payload.sourceMemberId ?? user.id, payload.note],
        );
        const lead = row(result);
        await appendAudit(pool, user, "courseLead.create", "course", courseId, { leadId: lead.id });
        return lead;
      },

      async convert(user, leadId, payload) {
        return withTransaction(pool, async (client) => {
          const lead = row(
            await client.query(
              `SELECT id, course_id, user_id, source_member_id
               FROM course_leads
               WHERE id = $1 AND status <> 'converted'
               FOR UPDATE`,
              [leadId],
            ),
          );
          if (!lead) return null;

          const conversion = row(
            await client.query(
              `INSERT INTO conversions (course_id, lead_id, user_id, source_member_id, amount, operator_id)
               VALUES ($1, $2, $3, $4, $5, $6)
               RETURNING id, course_id AS "courseId", lead_id AS "leadId", amount, operator_id AS "operatorId", created_at`,
              [lead.course_id, lead.id, lead.user_id, lead.source_member_id, Number(payload.amount ?? 0), user.id],
            ),
          );
          await client.query(`UPDATE course_leads SET status = 'converted', updated_at = now() WHERE id = $1`, [leadId]);
          await client.query(
            `INSERT INTO point_ledger (member_id, points, reason, source_type, source_id, created_by)
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [lead.source_member_id, 300, "课程成交服务贡献", "conversion", conversion.id, user.id],
          );
          await appendAudit(client, user, "courseLead.convert", "courseLead", leadId, { conversionId: conversion.id });
          return conversion;
        });
      },
      async updateStatus(user, leadId, payload) {
        const result = await pool.query(
          `UPDATE course_leads
           SET status = $1, updated_at = now()
           WHERE id = $2 AND status <> 'converted'
           RETURNING id, course_id AS "courseId", user_id AS "userId", name, phone,
             business_name AS "businessName", source_member_id AS "sourceMemberId",
             note, status, updated_at AS "updatedAt"`,
          [payload.status, leadId],
        );
        const lead = row(result);
        if (lead) {
          await appendAudit(pool, user, "courseLead.followUp", "courseLead", leadId, {
            status: payload.status,
            note: payload.note ?? "",
          });
        }
        return lead;
      },
    },

    organizers: {
      async list() {
        return rows(
          await pool.query(
            `SELECT id, user_id AS "userId", city, status, note,
                    reviewer_note AS "reviewNote", reviewed_by AS "reviewedBy",
                    privacy_consent_at AS "privacyConsentAt",
                    created_at AS "createdAt", updated_at AS "updatedAt"
             FROM organizer_applications
             ORDER BY created_at DESC`,
            [],
          ),
        );
      },

      async apply(user, payload) {
        const result = await pool.query(
          `INSERT INTO organizer_applications (user_id, city, note, privacy_consent_at)
           VALUES ($1, $2, $3, now())
           ON CONFLICT (user_id, city) DO UPDATE
             SET note = EXCLUDED.note,
                 status = 'pending',
                 privacy_consent_at = EXCLUDED.privacy_consent_at,
                 updated_at = now()
           RETURNING id, user_id AS "userId", city, status, note,
             privacy_consent_at AS "privacyConsentAt", created_at, updated_at`,
          [user.id, payload.city, payload.note],
        );
        const application = row(result);
        await appendAudit(pool, user, "organizer.apply", "organizerApplication", application.id);
        return application;
      },

      async review(user, applicationId, payload) {
        const result = await pool.query(
          `UPDATE organizer_applications
           SET status = $1, reviewer_note = $2, reviewed_by = $3, updated_at = now()
           WHERE id = $4
           RETURNING id, user_id AS "userId", city, status, note,
             privacy_consent_at AS "privacyConsentAt",
             reviewer_note AS "reviewNote", reviewed_by AS "reviewedBy", updated_at`,
          [payload.status, payload.reviewNote ?? "", user.id, applicationId],
        );
        const application = row(result);
        if (application) await appendAudit(pool, user, "organizer.review", "organizerApplication", applicationId, { status: payload.status });
        return application;
      },
    },

    piiAccess: {
      async list() {
        return rows(
          await pool.query(
            `SELECT id, requester_id AS "requesterId", dataset, fields,
                    date_range AS "dateRange", reason, status,
                    review_note AS "reviewNote", reviewed_by AS "reviewedBy",
                    reviewed_at AS "reviewedAt", created_at AS "createdAt",
                    updated_at AS "updatedAt"
             FROM pii_access_requests
             ORDER BY created_at DESC`,
            [],
          ),
        );
      },

      async create(user, payload) {
        const result = await pool.query(
          `INSERT INTO pii_access_requests (requester_id, dataset, fields, date_range, reason)
           VALUES ($1, $2, $3::text[], $4::jsonb, $5)
           RETURNING id, requester_id AS "requesterId", dataset, fields,
             date_range AS "dateRange", reason, status, review_note AS "reviewNote",
             reviewed_by AS "reviewedBy", reviewed_at AS "reviewedAt", created_at AS "createdAt"`,
          [user.id, payload.dataset, payload.fields, JSON.stringify(payload.dateRange), payload.reason],
        );
        const request = row(result);
        await appendAudit(pool, user, "piiAccess.request", "piiAccessRequest", request.id, {
          dataset: request.dataset,
          fields: request.fields,
          dateRange: request.dateRange,
        });
        return request;
      },

      async review(user, requestId, payload) {
        return withTransaction(pool, async (client) => {
          const result = await client.query(
            `UPDATE pii_access_requests
             SET status = $1,
                 review_note = $2,
                 reviewed_by = $3,
                 reviewed_at = now(),
                 updated_at = now()
             WHERE id = $4 AND requester_id <> $3
             RETURNING id, requester_id AS "requesterId", dataset, fields,
               date_range AS "dateRange", reason, status, review_note AS "reviewNote",
               reviewed_by AS "reviewedBy", reviewed_at AS "reviewedAt", updated_at AS "updatedAt"`,
            [payload.status, payload.reviewNote ?? "", user.id, requestId],
          );
          const request = row(result);
          if (!request) return null;

          let grant = null;
          if (payload.status === "approved") {
            grant = row(
              await client.query(
                `INSERT INTO pii_access_grants
                   (request_id, grantee_id, granted_by, dataset, fields, date_range, reason, expires_at)
                 VALUES ($1, $2, $3, $4, $5::text[], $6::jsonb, $7, $8)
                 RETURNING id, request_id AS "requestId", grantee_id AS "granteeId",
                   granted_by AS "grantedBy", dataset, fields, date_range AS "dateRange",
                   reason, expires_at AS "expiresAt", revoked_at AS "revokedAt",
                   revoked_by AS "revokedBy", revoke_reason AS "revokeReason", created_at AS "createdAt"`,
                [
                  request.id,
                  request.requesterId,
                  user.id,
                  request.dataset,
                  request.fields,
                  JSON.stringify(request.dateRange ?? {}),
                  request.reason,
                  payload.expiresAt,
                ],
              ),
            );
          }

          await appendAudit(client, user, "piiAccess.review", "piiAccessRequest", requestId, {
            status: payload.status,
            grantId: grant?.id ?? null,
            expiresAt: grant?.expiresAt ?? null,
          });
          return grant ? { ...request, grant } : request;
        });
      },

      async findActiveGrant(user, dataset, scope = {}) {
        return row(
          await pool.query(
            `SELECT id, request_id AS "requestId", grantee_id AS "granteeId",
                    granted_by AS "grantedBy", dataset, fields, date_range AS "dateRange",
                    reason, expires_at AS "expiresAt", revoked_at AS "revokedAt",
                    revoked_by AS "revokedBy", revoke_reason AS "revokeReason", created_at AS "createdAt"
             FROM pii_access_grants
             WHERE grantee_id = $1
               AND dataset = $2
               AND revoked_at IS NULL
               AND expires_at > $3
               AND fields @> $4::text[]
               AND (($5::text IS NULL) OR (date_range->>'from' IS NULL) OR ($5::text >= date_range->>'from'))
               AND (($6::text IS NULL) OR (date_range->>'to' IS NULL) OR ($6::text <= date_range->>'to'))
             ORDER BY expires_at DESC
             LIMIT 1`,
            [user.id, dataset, scope.now ?? new Date().toISOString(), scope.fields ?? [], scope.from ?? null, scope.to ?? null],
          ),
        );
      },

      async revokeGrant(user, grantId, payload = {}) {
        const result = await pool.query(
          `UPDATE pii_access_grants
           SET revoked_at = now(),
               revoked_by = $1,
               revoke_reason = $2
           WHERE id = $3 AND revoked_at IS NULL
           RETURNING id, request_id AS "requestId", grantee_id AS "granteeId",
             granted_by AS "grantedBy", dataset, fields, date_range AS "dateRange",
             reason, expires_at AS "expiresAt", revoked_at AS "revokedAt",
             revoked_by AS "revokedBy", revoke_reason AS "revokeReason", created_at AS "createdAt"`,
          [user.id, payload.reason ?? "", grantId],
        );
        const grant = row(result);
        if (grant) await appendAudit(pool, user, "piiAccess.revoke", "piiAccessGrant", grantId, { reason: grant.revokeReason });
        return grant;
      },
    },

    dataRights: {
      async list() {
        return rows(
          await pool.query(
            `SELECT id, requester_id AS "requesterId", request_type AS "requestType",
                    subject_name AS "subjectName", subject_phone AS "subjectPhone",
                    target_dataset AS "targetDataset", target_record_id AS "targetRecordId",
                    requested_change AS "requestedChange", verification_note AS "verificationNote",
                    status, resolution_note AS "resolutionNote", handled_by AS "handledBy",
                    handled_at AS "handledAt", created_at AS "createdAt", updated_at AS "updatedAt"
             FROM data_rights_requests
             ORDER BY created_at DESC`,
            [],
          ),
        );
      },

      async create(user, payload) {
        const result = await pool.query(
          `INSERT INTO data_rights_requests
             (requester_id, request_type, subject_name, subject_phone, target_dataset, target_record_id, requested_change, verification_note)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           RETURNING id, requester_id AS "requesterId", request_type AS "requestType",
             subject_name AS "subjectName", subject_phone AS "subjectPhone",
             target_dataset AS "targetDataset", target_record_id AS "targetRecordId",
             requested_change AS "requestedChange", verification_note AS "verificationNote",
             status, resolution_note AS "resolutionNote", handled_by AS "handledBy",
             handled_at AS "handledAt", created_at AS "createdAt", updated_at AS "updatedAt"`,
          [
            user.id,
            payload.requestType,
            payload.subjectName,
            payload.subjectPhone ?? "",
            payload.targetDataset,
            payload.targetRecordId ?? "",
            payload.requestedChange,
            payload.verificationNote,
          ],
        );
        const request = row(result);
        await appendAudit(pool, user, "dataRights.request", "dataRightsRequest", request.id, {
          requestType: request.requestType,
          targetDataset: request.targetDataset,
          targetRecordId: request.targetRecordId,
        });
        return request;
      },

      async review(user, requestId, payload) {
        const result = await pool.query(
          `UPDATE data_rights_requests
           SET status = $1,
               resolution_note = $2,
               handled_by = $3,
               handled_at = now(),
               updated_at = now()
           WHERE id = $4 AND requester_id <> $3
           RETURNING id, requester_id AS "requesterId", request_type AS "requestType",
             subject_name AS "subjectName", subject_phone AS "subjectPhone",
             target_dataset AS "targetDataset", target_record_id AS "targetRecordId",
             requested_change AS "requestedChange", verification_note AS "verificationNote",
             status, resolution_note AS "resolutionNote", handled_by AS "handledBy",
             handled_at AS "handledAt", created_at AS "createdAt", updated_at AS "updatedAt"`,
          [payload.status, payload.resolutionNote ?? "", user.id, requestId],
        );
        const request = row(result);
        if (request) await appendAudit(pool, user, "dataRights.review", "dataRightsRequest", requestId, { status: payload.status });
        return request;
      },
    },

    audit: {
      async append(actor, action, entityType, entityId, details = {}) {
        await appendAudit(pool, actor, action, entityType, entityId, details);
      },
      async list() {
        return rows(
          await pool.query(
            `SELECT
               a.id,
               a.actor_id AS "actorId",
               COALESCE(u.name, 'system') AS "actorName",
               a.action,
               a.entity_type AS "entityType",
               a.entity_id AS "entityId",
               a.details,
               a.created_at AS "createdAt"
             FROM audit_logs a
             LEFT JOIN users u ON u.id = a.actor_id
             ORDER BY a.created_at DESC
             LIMIT 50`,
            [],
          ),
        );
      },
    },

    analytics: {
      async attributionSummary() {
        const result = await pool.query(
          `WITH source_members AS (
             SELECT owner_member_id AS member_id FROM share_links
             UNION
             SELECT source_member_id AS member_id FROM registrations WHERE source_member_id IS NOT NULL
             UNION
             SELECT source_member_id AS member_id FROM course_leads WHERE source_member_id IS NOT NULL
             UNION
             SELECT source_member_id AS member_id FROM conversions WHERE source_member_id IS NOT NULL
           ),
           share_counts AS (
             SELECT owner_member_id AS member_id, COUNT(*)::int AS shares
             FROM share_links
             GROUP BY owner_member_id
           ),
           registration_counts AS (
             SELECT
               source_member_id AS member_id,
               COUNT(*)::int AS registrations,
               COUNT(*) FILTER (WHERE status = 'checked_in')::int AS check_ins
             FROM registrations
             WHERE source_member_id IS NOT NULL
             GROUP BY source_member_id
           ),
           lead_counts AS (
             SELECT source_member_id AS member_id, COUNT(*)::int AS leads
             FROM course_leads
             WHERE source_member_id IS NOT NULL
             GROUP BY source_member_id
           ),
           conversion_counts AS (
             SELECT source_member_id AS member_id, COUNT(*)::int AS conversions
             FROM conversions
             WHERE source_member_id IS NOT NULL
             GROUP BY source_member_id
           ),
           point_counts AS (
             SELECT member_id, COALESCE(SUM(points), 0)::int AS points
             FROM point_ledger
             GROUP BY member_id
           )
           SELECT
             sm.member_id AS "memberId",
             COALESCE(u.name, sm.member_id::text) AS "memberName",
             COALESCE(sc.shares, 0)::int AS shares,
             COALESCE(rc.registrations, 0)::int AS registrations,
             COALESCE(rc.check_ins, 0)::int AS "checkIns",
             COALESCE(lc.leads, 0)::int AS leads,
             COALESCE(cc.conversions, 0)::int AS conversions,
             COALESCE(pc.points, 0)::int AS "contributionPoints"
           FROM source_members sm
           LEFT JOIN users u ON u.id = sm.member_id
           LEFT JOIN share_counts sc ON sc.member_id = sm.member_id
           LEFT JOIN registration_counts rc ON rc.member_id = sm.member_id
           LEFT JOIN lead_counts lc ON lc.member_id = sm.member_id
           LEFT JOIN conversion_counts cc ON cc.member_id = sm.member_id
           LEFT JOIN point_counts pc ON pc.member_id = sm.member_id
           ORDER BY conversions DESC, "checkIns" DESC, registrations DESC`,
          [],
        );
        return rows(result);
      },

      async memberContribution(memberId) {
        const result = await pool.query(
          `SELECT
             $1::uuid AS "memberId",
             (SELECT COUNT(*)::int FROM learning_completions WHERE user_id = $1) AS learned,
             (SELECT COUNT(*)::int FROM share_links WHERE owner_member_id = $1) AS shares,
             (SELECT COUNT(*)::int FROM registrations WHERE source_member_id = $1) AS registrations,
             (SELECT COUNT(*)::int FROM registrations WHERE source_member_id = $1 AND status = 'checked_in') AS "checkIns",
             (SELECT COUNT(*)::int FROM course_leads WHERE source_member_id = $1) AS leads,
             (SELECT COUNT(*)::int FROM conversions WHERE source_member_id = $1) AS conversions,
             COALESCE((SELECT SUM(points)::int FROM point_ledger WHERE member_id = $1), 0) AS "contributionPoints",
             (SELECT COUNT(*)::int FROM organizer_applications WHERE user_id = $1) AS "organizerApplications"`,
          [memberId],
        );
        return {
          ...row(result),
          cashEquivalent: false,
          warning: "Contribution records are operational signals only. They are not cash, commission, or guaranteed regional income.",
        };
      },

      async pmf() {
        const result = await pool.query(
          `SELECT
             (SELECT COUNT(DISTINCT user_id)::int FROM learning_completions) AS "learnedMembers",
             (SELECT COUNT(*)::int FROM share_links) AS shares,
             (SELECT COUNT(*)::int FROM registrations) AS registrations,
             (SELECT COUNT(*)::int FROM registrations WHERE status = 'checked_in') AS "checkIns",
             (SELECT COUNT(*)::int FROM course_leads) AS leads,
             (SELECT COUNT(*)::int FROM conversions) AS conversions,
             (SELECT COUNT(*)::int FROM organizer_applications) AS "organizerApplications"`,
          [],
        );
        return row(result);
      },
    },
  };
}
