import type { AppState, Member, Registration, User } from "../types";

export function getUserById(state: AppState, userId: string): User | undefined {
  return state.users.find((user) => user.id === userId);
}

export function getMemberByUserId(state: AppState, userId: string): Member | undefined {
  return state.members.find((member) => member.userId === userId);
}

export function getRegistrationsBySource(state: AppState, sourceMemberId: string): Registration[] {
  return state.registrations.filter((registration) => registration.sourceMemberId === sourceMemberId);
}

export function assertMember(state: AppState, userId: string): Member {
  const member = getMemberByUserId(state, userId);
  if (!member) {
    throw new Error("member_required");
  }
  return member;
}

