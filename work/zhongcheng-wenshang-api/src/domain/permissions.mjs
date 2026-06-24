export const roles = {
  member: "member",
  operator: "operator",
  organizer: "organizer",
  compliance: "compliance",
};

const permissions = {
  [roles.member]: ["learning:write", "share:write", "activity:register", "course:lead", "organizer:apply", "member:contribution:read"],
  [roles.organizer]: [
    "learning:write",
    "share:write",
    "activity:register",
    "course:lead",
    "organizer:apply",
    "member:contribution:read",
    "activity:assist",
  ],
  [roles.operator]: [
    "learning:write",
    "share:write",
    "activity:register",
    "course:lead",
    "organizer:apply",
    "member:contribution:read",
    "activity:checkin",
    "content:create",
    "activity:create",
    "course:convert",
    "organizer:review",
    "analytics:read",
    "audit:read",
    "ops:export",
    "pii:request",
    "pii:review",
    "dataRights:request",
    "dataRights:review",
  ],
  [roles.compliance]: [
    "audit:read",
    "pii:review",
    "dataRights:review",
  ],
};

export function hasPermission(user, permission) {
  return Boolean(user && permissions[user.role]?.includes(permission));
}

export function requirePermission(user, permission) {
  if (!user) {
    const error = new Error("Missing authentication");
    error.statusCode = 401;
    throw error;
  }

  if (!hasPermission(user, permission)) {
    const error = new Error(`Missing permission: ${permission}`);
    error.statusCode = 403;
    throw error;
  }
}
