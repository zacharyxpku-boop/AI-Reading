export type RouteName =
  | "home"
  | "library"
  | "events"
  | "courses"
  | "sales"
  | "organizer";

export type Route =
  | { name: RouteName }
  | { name: "book"; id: string }
  | { name: "event"; id: string }
  | { name: "signup"; id: string }
  | { name: "course"; id: string };

export type Industry = "餐饮" | "酒店" | "通用经营";

export type LearningItem = {
  id: string;
  title: string;
  subtitle: string;
  industry: Industry[];
  scene: string;
  format: "音频" | "短视频" | "图文";
  duration: string;
  completion: number;
  keyTakeaway: string;
  action: string;
  relatedCourseId: string;
};

export type Activity = {
  id: string;
  title: string;
  city: string;
  venue: string;
  date: string;
  time: string;
  type: "公益讲座" | "读书会" | "门店参访";
  audience: Industry[];
  seats: number;
  registered: number;
  host: string;
  conversionGoal: string;
};

export type Course = {
  id: string;
  title: string;
  category: string;
  audience: Industry[];
  originalPrice: number;
  memberPrice: number;
  format: "线上课" | "线下课" | "混合课";
  startsAt: string;
  outcomes: string[];
  teacher: string;
};

export type InviteRecord = {
  id: string;
  source: string;
  scans: number;
  signups: number;
  deals: number;
  points: number;
};

export type MemberProfile = {
  name: string;
  role: string;
  city: string;
  inviteCode: string;
  level: string;
  points: number;
  invited: number;
  signups: number;
  deals: number;
  conversionAmount: number;
};
