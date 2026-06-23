import { nowIso, type AppState, type Role, type Status } from "../data/mvp";

export function findById<T extends { id: string }>(items: T[], id: string): T {
  return items.find((item) => item.id === id) ?? items[0];
}

export function published<T extends { status: Status }>(items: T[]) {
  return items.filter((item) => item.status === "published");
}

export function setStatusInState(state: AppState, type: "learning" | "activity" | "course", id: string, status: Status) {
  const list = type === "learning" ? state.learningItems : type === "activity" ? state.activities : state.courses;
  const item = list.find((entry) => entry.id === id);
  if (item) item.status = status;
}

export function editTitleInState(state: AppState, type: "learning" | "activity" | "course", id: string) {
  const list = type === "learning" ? state.learningItems : type === "activity" ? state.activities : state.courses;
  const item = list.find((entry) => entry.id === id);
  if (item && !item.title.endsWith("（已编辑）")) item.title = `${item.title}（已编辑）`;
}

export function reviewApplicationInState(state: AppState, id: string, status: "approved" | "needs_info" | "rejected") {
  const app = state.organizerApplications.find((item) => item.id === id);
  if (!app) return;
  app.status = status;
  app.reviewerNote = status === "approved" ? "通过试点审核" : status === "needs_info" ? "请补充活动复盘和场地信息" : "暂不符合试点要求";
  app.updatedAt = nowIso();
  const user = state.users.find((item) => item.id === app.userId);
  if (user && status === "approved") user.role = "organizer";
}

export function getMemberFunnel(state: AppState, memberId: string) {
  const events = state.attributionEvents.filter((item) => item.memberId === memberId);
  return {
    scans: events.filter((item) => item.type === "scan").length,
    auths: events.filter((item) => item.type === "auth").length,
    registrations: state.registrations.filter((item) => item.sourceMemberId === memberId).length,
    checkins: state.checkins.filter((item) => item.sourceMemberId === memberId).length,
    leads: state.courseLeads.filter((item) => item.sourceMemberId === memberId).length,
    conversions: state.conversions.filter((item) => item.sourceMemberId === memberId).length,
  };
}

export function getPmfMetrics(state: AppState) {
  const memberCount = Math.max(state.members.length, 1);
  const loginMembers = state.members.filter((item) => item.loginCount > 0).length;
  const learningCompleted = state.members.reduce((sum, item) => sum + item.learnedItemIds.length, 0);
  const possibleLearning = Math.max(state.members.length * state.learningItems.filter((item) => item.status === "published").length, 1);
  const shareVisits = state.shareLinks.reduce((sum, item) => sum + item.visits, 0);
  return {
    loginRate: pct(loginMembers, memberCount),
    learningCompletionRate: pct(learningCompleted, possibleLearning),
    registrations: state.registrations.length,
    checkinRate: pct(state.checkins.length, Math.max(state.registrations.length, 1)),
    shareVisits,
    inviteRegistrationRate: pct(state.registrations.length, Math.max(shareVisits, 1)),
    courseLeads: state.courseLeads.length,
    conversions: state.conversions.length,
    avgInvites: Number((state.attributionEvents.filter((item) => item.type === "scan").length / memberCount).toFixed(1)),
    organizerCandidates: state.organizerApplications.filter((item) => ["pending", "approved", "needs_info"].includes(item.status)).length,
  };
}

export function appStatus(status: string) {
  const labels: Record<string, string> = {
    not_applied: "未申请",
    pending: "待审核",
    approved: "已通过",
    needs_info: "需补充资料",
    rejected: "已驳回",
  };
  return labels[status] ?? status;
}

export function roleLabel(role: Role) {
  const labels: Record<Role, string> = {
    guest: "游客",
    member: "会员",
    operator: "运营",
    organizer_candidate: "共创候选人",
    organizer: "城市共创官",
  };
  return labels[role];
}

export function currency(value: number) {
  return new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY", maximumFractionDigits: 0 }).format(value);
}

function pct(numerator: number, denominator: number) {
  return Math.round((numerator / denominator) * 100);
}
