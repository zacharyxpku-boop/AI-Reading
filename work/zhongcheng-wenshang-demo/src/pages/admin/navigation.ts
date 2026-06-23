import { BarChart3, CalendarDays, LayoutDashboard, Link2, UserCog, type LucideIcon } from "lucide-react";

export type AdminRouteName = "admin" | "admin-events" | "admin-attribution" | "admin-organizers" | "pmf";

export const adminNav: { name: AdminRouteName; label: string; icon: LucideIcon }[] = [
  { name: "admin", label: "运营", icon: LayoutDashboard },
  { name: "admin-events", label: "活动", icon: CalendarDays },
  { name: "admin-attribution", label: "归因", icon: Link2 },
  { name: "admin-organizers", label: "审核", icon: UserCog },
  { name: "pmf", label: "PMF", icon: BarChart3 },
];
