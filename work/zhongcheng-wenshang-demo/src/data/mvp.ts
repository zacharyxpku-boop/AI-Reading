export type Role = "guest" | "member" | "operator" | "organizer_candidate" | "organizer";
export type Industry = "餐饮" | "酒店" | "通用经营";
export type Status = "draft" | "published" | "offline";
export type ApplicationStatus = "not_applied" | "pending" | "approved" | "needs_info" | "rejected";

export type User = {
  id: string;
  name: string;
  phone: string;
  role: Role;
  city: string;
};

export type Member = {
  userId: string;
  inviteCode: string;
  level: string;
  points: number;
  learnedItemIds: string[];
  loginCount: number;
};

export type LearningItem = {
  id: string;
  title: string;
  industry: Industry[];
  scene: string;
  format: "音频" | "短视频" | "图文";
  duration: string;
  keyTakeaway: string;
  action: string;
  relatedCourseId: string;
  status: Status;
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
  host: string;
  status: Status;
};

export type Registration = {
  id: string;
  activityId: string;
  userId: string;
  name: string;
  phone: string;
  industry: Industry;
  businessName: string;
  city: string;
  sourceMemberId: string;
  createdAt: string;
};

export type Checkin = {
  id: string;
  registrationId: string;
  activityId: string;
  userId: string;
  sourceMemberId: string;
  createdAt: string;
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
  teacher: string;
  outcomes: string[];
  status: Status;
};

export type CourseLead = {
  id: string;
  courseId: string;
  userId: string;
  name: string;
  phone: string;
  businessName: string;
  sourceMemberId: string;
  note: string;
  createdAt: string;
};

export type Conversion = {
  id: string;
  courseId: string;
  leadId: string;
  userId: string;
  sourceMemberId: string;
  amount: number;
  createdAt: string;
};

export type ShareLink = {
  id: string;
  ownerMemberId: string;
  targetType: "learning" | "activity" | "course";
  targetId: string;
  title: string;
  url: string;
  visits: number;
  createdAt: string;
};

export type AttributionEvent = {
  id: string;
  memberId: string;
  type: "scan" | "auth" | "registration" | "checkin" | "course_lead" | "conversion";
  targetType: "learning" | "activity" | "course";
  targetId: string;
  createdAt: string;
};

export type PointLedger = {
  id: string;
  memberId: string;
  points: number;
  reason: string;
  createdAt: string;
};

export type OrganizerApplication = {
  id: string;
  userId: string;
  city: string;
  status: ApplicationStatus;
  note: string;
  reviewerNote: string;
  createdAt: string;
  updatedAt: string;
};

export type AppState = {
  users: User[];
  members: Member[];
  learningItems: LearningItem[];
  activities: Activity[];
  registrations: Registration[];
  checkins: Checkin[];
  courses: Course[];
  courseLeads: CourseLead[];
  conversions: Conversion[];
  shareLinks: ShareLink[];
  attributionEvents: AttributionEvent[];
  pointLedger: PointLedger[];
  organizerApplications: OrganizerApplication[];
};

export const demoAccounts = [
  { label: "周口会员", userId: "user-member" },
  { label: "运营后台", userId: "user-operator" },
  { label: "共创官候选人", userId: "user-candidate" },
  { label: "游客", userId: "user-guest" },
];

export const initialState: AppState = {
  users: [
    { id: "user-member", name: "周口餐饮老板王总", phone: "13800000001", role: "member", city: "周口" },
    { id: "user-operator", name: "总部运营", phone: "13800000002", role: "operator", city: "郑州" },
    { id: "user-candidate", name: "周口共创候选人李总", phone: "13800000003", role: "organizer_candidate", city: "周口" },
    { id: "user-guest", name: "游客老板", phone: "", role: "guest", city: "周口" },
  ],
  members: [
    { userId: "user-member", inviteCode: "ZC-0398-ZK", level: "成长会员", points: 2860, learnedItemIds: ["book-cost-map"], loginCount: 8 },
    { userId: "user-candidate", inviteCode: "ZC-0706-ZK", level: "城市共创候选人", points: 4280, learnedItemIds: ["book-service-profit"], loginCount: 12 },
  ],
  learningItems: [
    {
      id: "book-service-profit",
      title: "服务利润链",
      industry: ["餐饮", "酒店"],
      scene: "团队与复购",
      format: "音频",
      duration: "18 分钟",
      keyTakeaway: "老板先把服务标准讲清楚，前厅和后厨才会有同一个目标。",
      action: "今晚复盘一次差评，把它拆成流程问题、人员问题和承诺问题。",
      relatedCourseId: "course-store-growth",
      status: "published",
    },
    {
      id: "book-brand-trust",
      title: "品牌洗脑",
      industry: ["餐饮", "酒店"],
      scene: "品牌与获客",
      format: "短视频",
      duration: "9 分钟",
      keyTakeaway: "品牌不是一句口号，而是顾客愿意替你转述的一句话。",
      action: "写下门店被顾客推荐时最常出现的一句话，把它放进海报主标题。",
      relatedCourseId: "course-brand",
      status: "published",
    },
    {
      id: "book-cost-map",
      title: "小店成本地图",
      industry: ["餐饮", "酒店"],
      scene: "成本与现金流",
      format: "图文",
      duration: "6 分钟",
      keyTakeaway: "能每天看见的成本，才有机会被每天改善。",
      action: "把本周最高损耗的 3 个环节标出来，只先改一个。",
      relatedCourseId: "course-finance",
      status: "published",
    },
  ],
  activities: [
    {
      id: "event-zhoukou-salon",
      title: "周口餐饮酒店老板公益读书会",
      city: "周口",
      venue: "淮阳区示范门店",
      date: "2026-07-06",
      time: "14:30",
      type: "公益讲座",
      audience: ["餐饮", "酒店"],
      seats: 60,
      host: "中成文商书院总部",
      status: "published",
    },
    {
      id: "event-nanyang-visit",
      title: "南阳门店参访：从招牌菜到复购卡",
      city: "南阳",
      venue: "本地标杆餐饮门店",
      date: "2026-07-12",
      time: "09:30",
      type: "门店参访",
      audience: ["餐饮"],
      seats: 35,
      host: "城市共创官候选人",
      status: "published",
    },
  ],
  registrations: [
    {
      id: "reg-1",
      activityId: "event-zhoukou-salon",
      userId: "user-guest",
      name: "张老板",
      phone: "13900000011",
      industry: "餐饮",
      businessName: "周口老味道饭店",
      city: "周口",
      sourceMemberId: "user-member",
      createdAt: "2026-06-23T10:00:00.000Z",
    },
  ],
  checkins: [],
  courses: [
    {
      id: "course-store-growth",
      title: "餐饮门店增长 30 天实战营",
      category: "获客与复购",
      audience: ["餐饮"],
      originalPrice: 3980,
      memberPrice: 3380,
      format: "混合课",
      startsAt: "2026-07-20",
      teacher: "文商书院经营导师组",
      outcomes: ["设计一套复购卡", "搭建门店活动 SOP", "训练店长每日复盘"],
      status: "published",
    },
    {
      id: "course-brand",
      title: "老板品牌表达课",
      category: "品牌与内容",
      audience: ["餐饮", "酒店"],
      originalPrice: 1980,
      memberPrice: 1680,
      format: "线上课",
      startsAt: "随到随学",
      teacher: "文商书院品牌顾问",
      outcomes: ["提炼一句顾客能转述的话", "完成一张门店故事海报", "建立 7 天内容选题表"],
      status: "published",
    },
  ],
  courseLeads: [],
  conversions: [],
  shareLinks: [],
  attributionEvents: [
    { id: "attr-1", memberId: "user-member", type: "scan", targetType: "activity", targetId: "event-zhoukou-salon", createdAt: "2026-06-23T09:00:00.000Z" },
    { id: "attr-2", memberId: "user-member", type: "registration", targetType: "activity", targetId: "event-zhoukou-salon", createdAt: "2026-06-23T10:00:00.000Z" },
  ],
  pointLedger: [
    { id: "pt-1", memberId: "user-member", points: 80, reason: "完成《小店成本地图》学习", createdAt: "2026-06-23T08:00:00.000Z" },
  ],
  organizerApplications: [
    {
      id: "app-1",
      userId: "user-candidate",
      city: "周口",
      status: "pending",
      note: "我可以承接周口本地读书会和门店参访。",
      reviewerNote: "",
      createdAt: "2026-06-23T11:00:00.000Z",
      updatedAt: "2026-06-23T11:00:00.000Z",
    },
  ],
};

export function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function nowIso() {
  return new Date().toISOString();
}
