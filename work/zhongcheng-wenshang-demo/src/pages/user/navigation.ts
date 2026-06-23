import { BarChart3, BookOpen, CalendarDays, Store, TicketPercent, type LucideIcon } from "lucide-react";

export type UserRouteName = "home" | "library" | "events" | "courses" | "sales";

export const userNav: { name: UserRouteName; label: string; icon: LucideIcon }[] = [
  { name: "home", label: "首页", icon: Store },
  { name: "library", label: "书房", icon: BookOpen },
  { name: "events", label: "活动", icon: CalendarDays },
  { name: "courses", label: "课程", icon: TicketPercent },
  { name: "sales", label: "我的", icon: BarChart3 },
];
