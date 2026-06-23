import { createId, nowIso } from "../data/mvp";
import type { AppState, AttributionEvent, ShareLink } from "../domain/types";

export type ShareTargetType = "learning" | "activity" | "course";
export type AttributionEventType = AttributionEvent["type"];

export function createShareLinkEntity(
  state: AppState,
  ownerMemberId: string,
  targetType: ShareTargetType,
  targetId: string,
  title: string,
): ShareLink {
  const shareLink: ShareLink = {
    id: createId("share"),
    ownerMemberId,
    targetType,
    targetId,
    title,
    url: `#/share/${targetType}/${targetId}?ref=${ownerMemberId}`,
    visits: 0,
    createdAt: nowIso(),
  };

  state.shareLinks.push(shareLink);
  return shareLink;
}

export function recordAttributionEvent(
  state: AppState,
  memberId: string,
  type: AttributionEventType,
  targetType: ShareTargetType,
  targetId: string,
): AttributionEvent {
  const event: AttributionEvent = {
    id: createId("attr"),
    memberId,
    type,
    targetType,
    targetId,
    createdAt: nowIso(),
  };
  state.attributionEvents.push(event);
  return event;
}

