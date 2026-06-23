import type { AppState } from "../domain/types";

export type PmfMetrics = ReturnType<typeof calculatePmfMetricsFromState>;

export function calculatePmfMetricsFromState(state: AppState) {
  const memberCount = Math.max(state.members.length, 1);
  const publishedLearning = Math.max(state.learningItems.filter((item) => item.status === "published").length, 1);
  const learningCompletions = state.members.reduce((sum, member) => sum + member.learnedItemIds.length, 0);
  const shareVisits = state.shareLinks.reduce((sum, link) => sum + link.visits, 0);

  return {
    loginRate: percent(state.members.filter((member) => member.loginCount > 0).length, memberCount),
    learningCompletionRate: percent(learningCompletions, memberCount * publishedLearning),
    registrations: state.registrations.length,
    checkinRate: percent(state.checkins.length, Math.max(state.registrations.length, 1)),
    shareVisits,
    inviteRegistrationRate: percent(state.registrations.length, Math.max(shareVisits, 1)),
    courseLeads: state.courseLeads.length,
    conversions: state.conversions.length,
    avgInvites: Number((state.attributionEvents.filter((event) => event.type === "scan").length / memberCount).toFixed(1)),
    organizerCandidates: state.organizerApplications.filter((application) =>
      ["pending", "approved", "needs_info"].includes(application.status),
    ).length,
  };
}

function percent(numerator: number, denominator: number) {
  return Math.round((numerator / denominator) * 100);
}

