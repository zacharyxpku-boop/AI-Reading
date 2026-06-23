import { calculatePmfMetricsFromState } from "../analytics/pmf";
import { createShareLinkEntity, recordAttributionEvent, type ShareTargetType } from "../attribution/attribution";
import { createId, nowIso } from "../data/mvp";
import type { MvpRepository } from "../data/repositories/MvpRepository";
import { assertMember } from "../domain/entities/mvp";
import type { ApplicationStatus, Industry } from "../domain/types";
import {
  validateActivityRegistration,
  validateConversion,
  validateCourseLead,
  validateOrganizerApplication,
  type ActivityRegistrationInput,
  type ConversionInput,
  type CourseLeadInput,
  type OrganizerApplicationInput,
} from "../validation/forms";

export type ActionResult<T = undefined> =
  | { ok: true; data: T; message: string }
  | { ok: false; errors: Record<string, string>; message: string };

export class MvpActionsService {
  constructor(private readonly repository: MvpRepository) {}

  completeLearning(userId: string, learningItemId: string): ActionResult {
    try {
      this.repository.update((draft) => {
        const member = assertMember(draft, userId);
        if (!member.learnedItemIds.includes(learningItemId)) {
          member.learnedItemIds.push(learningItemId);
          member.points += 80;
          draft.pointLedger.push({
            id: createId("pt"),
            memberId: userId,
            points: 80,
            reason: "完成学习内容。未来接入真实 API 后由服务端写入流水。",
            createdAt: nowIso(),
          });
        }
      });
      return ok(undefined, "学习记录已更新");
    } catch {
      return fail("当前用户不是会员，不能记录学习", { userId: "member_required" });
    }
  }

  createShareLink(userId: string, targetType: ShareTargetType, targetId: string, title: string) {
    try {
      let share: { id: string; url: string; sourceCode: string } | undefined;
      this.repository.update((draft) => {
        const member = assertMember(draft, userId);
        const shareLink = createShareLinkEntity(draft, member.userId, targetType, targetId, title);
        shareLink.visits += 1;
        recordAttributionEvent(draft, member.userId, "scan", targetType, targetId);
        share = { id: shareLink.id, url: shareLink.url, sourceCode: member.inviteCode };
      });
      return ok(share, "分享链接已生成");
    } catch {
      return fail("当前用户不是会员，不能生成专属分享", { userId: "member_required" });
    }
  }

  registerActivity(activityId: string, sourceMemberId: string, input: ActivityRegistrationInput): ActionResult {
    const validation = validateActivityRegistration(input);
    if (!validation.ok) return fail("报名信息不完整", validation.errors);

    this.repository.update((draft) => {
      const user = draft.users.find((item) => item.phone === input.phone);
      const userId = user?.id ?? createId("guest-user");
      draft.registrations.push({
        id: createId("reg"),
        activityId,
        userId,
        name: input.name,
        phone: input.phone,
        industry: input.industry as Industry,
        businessName: input.businessName,
        city: input.city,
        sourceMemberId,
        createdAt: nowIso(),
      });
      recordAttributionEvent(draft, sourceMemberId, "registration", "activity", activityId);
    });

    return ok(undefined, "活动报名已提交");
  }

  checkInActivity(registrationId: string, operatorUserId: string): ActionResult {
    this.repository.update((draft) => {
      const registration = draft.registrations.find((item) => item.id === registrationId);
      if (!registration) return;
      const exists = draft.checkins.some((item) => item.registrationId === registrationId);
      if (exists) return;
      draft.checkins.push({
        id: createId("checkin"),
        registrationId,
        activityId: registration.activityId,
        userId: registration.userId,
        sourceMemberId: registration.sourceMemberId,
        createdAt: nowIso(),
      });
      draft.pointLedger.push({
        id: createId("pt"),
        memberId: registration.sourceMemberId,
        points: 160,
        reason: `活动签到，操作人 ${operatorUserId}。未来接入真实 API 后写审计日志。`,
        createdAt: nowIso(),
      });
      recordAttributionEvent(draft, registration.sourceMemberId, "checkin", "activity", registration.activityId);
    });
    return ok(undefined, "签到已记录");
  }

  submitCourseLead(courseId: string, sourceMemberId: string, userId: string, input: CourseLeadInput): ActionResult<{ leadId: string }> {
    const validation = validateCourseLead(input);
    if (!validation.ok) return fail("课程意向信息不完整", validation.errors);

    let leadId = "";
    this.repository.update((draft) => {
      leadId = createId("lead");
      draft.courseLeads.push({
        id: leadId,
        courseId,
        userId,
        name: input.name,
        phone: input.phone,
        businessName: input.businessName,
        sourceMemberId,
        note: input.note,
        createdAt: nowIso(),
      });
      recordAttributionEvent(draft, sourceMemberId, "course_lead", "course", courseId);
    });
    return ok({ leadId }, "课程意向已提交");
  }

  recordConversion(input: ConversionInput): ActionResult {
    const validation = validateConversion(input);
    if (!validation.ok) return fail("成交信息不完整", validation.errors);

    this.repository.update((draft) => {
      const lead = draft.courseLeads.find((item) => item.id === input.leadId);
      if (!lead) return;
      draft.conversions.push({
        id: createId("conv"),
        courseId: lead.courseId,
        leadId: lead.id,
        userId: lead.userId,
        sourceMemberId: lead.sourceMemberId,
        amount: input.amount,
        createdAt: nowIso(),
      });
      const member = draft.members.find((item) => item.userId === lead.sourceMemberId);
      if (member) member.points += 300;
      draft.pointLedger.push({
        id: createId("pt"),
        memberId: lead.sourceMemberId,
        points: 300,
        reason: "课程成交服务贡献。未来接入真实 API 后由服务端写入流水。",
        createdAt: nowIso(),
      });
      recordAttributionEvent(draft, lead.sourceMemberId, "conversion", "course", lead.courseId);
    });
    return ok(undefined, "人工成交已录入");
  }

  submitOrganizerApplication(userId: string, city: string, input: OrganizerApplicationInput): ActionResult {
    const validation = validateOrganizerApplication(input);
    if (!validation.ok) return fail("共创官申请信息不完整", validation.errors);

    this.repository.update((draft) => {
      const existing = draft.organizerApplications.find((item) => item.userId === userId);
      if (existing) {
        existing.note = input.note;
        existing.status = "pending";
        existing.updatedAt = nowIso();
        return;
      }
      draft.organizerApplications.push({
        id: createId("app"),
        userId,
        city,
        status: "pending",
        note: input.note,
        reviewerNote: "",
        createdAt: nowIso(),
        updatedAt: nowIso(),
      });
    });
    return ok(undefined, "共创官申请已提交");
  }

  reviewOrganizerApplication(applicationId: string, status: Extract<ApplicationStatus, "approved" | "needs_info" | "rejected">) {
    this.repository.update((draft) => {
      const application = draft.organizerApplications.find((item) => item.id === applicationId);
      if (!application) return;
      application.status = status;
      application.reviewerNote =
        status === "approved" ? "通过试运营审核" : status === "needs_info" ? "请补充活动复盘和场地信息" : "暂不符合试点要求";
      application.updatedAt = nowIso();
      const user = draft.users.find((item) => item.id === application.userId);
      if (user && status === "approved") user.role = "organizer";
    });
    return ok(undefined, "共创官审核已更新");
  }

  calculatePmfMetrics() {
    return ok(calculatePmfMetricsFromState(this.repository.load()), "PMF 指标已计算");
  }
}

function ok<T>(data: T, message: string): ActionResult<T> {
  return { ok: true, data, message };
}

function fail(message: string, errors: Record<string, string>): ActionResult<never> {
  return { ok: false, errors, message };
}
