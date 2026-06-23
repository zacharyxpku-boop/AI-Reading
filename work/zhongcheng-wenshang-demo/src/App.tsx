import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  ReceiptText,
  RefreshCw,
  Share2,
  ShieldCheck,
  TicketPercent,
  UserRoundCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Card,
  FormField,
  Metric,
  MetricCard,
  Page,
  PosterBox,
  PrimaryButton,
  SectionTitle,
  SelectField,
  TextArea,
  type Notice,
  type Poster,
} from "./components/ui";
import { calculatePmfMetricsFromState, type PmfMetrics } from "./analytics/pmf";
import { type Activity, type Course, type Industry, type LearningItem } from "./data/mvp";
import { ZhongchengApiClient, type ApiPmfMetrics } from "./data/repositories/apiMvpClient";
import { createReactStateMvpRepository } from "./data/repositories/reactStateMvpRepository";
import { REF_STORAGE_KEY, STATE_STORAGE_KEY, USER_STORAGE_KEY, usePersistentState } from "./data/store";
import { demoAccounts, initialState } from "./data/seed";
import { getMemberFunnel } from "./services/mvpService";
import { MvpActionsService } from "./services/mvpActions";

type View = "home" | "learning" | "events" | "courses" | "mine" | "admin" | "pmf";
type RegistrationForm = { name: string; phone: string; industry: Industry; businessName: string; city: string };
type LeadForm = { name: string; phone: string; businessName: string; note: string };
type ApiDevState =
  | { status: "idle"; message: string; baseUrl: string; repositoryMode?: string; pmf?: ApiPmfMetrics }
  | { status: "ok"; message: string; baseUrl: string; repositoryMode: string; pmf: ApiPmfMetrics }
  | { status: "error"; message: string; baseUrl: string; repositoryMode?: string; pmf?: ApiPmfMetrics };

const industryOptions: Industry[] = initialState.learningItems[0]?.industry ?? [];

export default function App() {
  const [state, setState] = usePersistentState(STATE_STORAGE_KEY, initialState);
  const [currentUserId, setCurrentUserId] = usePersistentState(USER_STORAGE_KEY, demoAccounts[0].userId);
  const [view, setView] = useState<View>("home");
  const [notice, setNotice] = useState<Notice>(null);
  const [poster, setPoster] = useState<Poster>(null);
  const [selectedActivityId, setSelectedActivityId] = useState(state.activities[0]?.id ?? "");
  const [selectedCourseId, setSelectedCourseId] = useState(state.courses[0]?.id ?? "");
  const [conversionLeadId, setConversionLeadId] = useState(state.courseLeads[0]?.id ?? "");
  const [conversionAmount, setConversionAmount] = useState("3980");
  const [organizerNote, setOrganizerNote] = useState("我可以协助周口本地读书会和门店参访活动。");
  const [registrationForm, setRegistrationForm] = useState<RegistrationForm>({
    name: "张老板",
    phone: "13800000009",
    industry: industryOptions[0],
    businessName: "周口样板餐厅",
    city: "周口",
  });
  const [leadForm, setLeadForm] = useState<LeadForm>({
    name: "张老板",
    phone: "13800000009",
    businessName: "周口样板餐厅",
    note: "想了解门店增长课程",
  });
  const apiBaseUrl = import.meta.env.VITE_ZHONGCHENG_API_URL || "http://127.0.0.1:8787";
  const [apiDev, setApiDev] = useState<ApiDevState>({
    status: "idle",
    message: "开发 API 未检查。此面板只用于技术联调，不代表真实上线。",
    baseUrl: apiBaseUrl,
  });

  const currentUser = state.users.find((user) => user.id === currentUserId) ?? state.users[0];
  const currentMember = state.members.find((member) => member.userId === currentUser.id);
  const repository = createReactStateMvpRepository(() => state, setState, initialState);
  const actions = new MvpActionsService(repository);
  const pmf = useMemo(() => calculatePmfMetricsFromState(state), [state]);

  function toast(text: string, type: "success" | "error" = "success") {
    setNotice({ text, type });
    window.setTimeout(() => setNotice(null), 2200);
  }

  function sourceMemberId() {
    const ref = sessionStorage.getItem(REF_STORAGE_KEY);
    const refMember = ref ? state.members.find((member) => member.inviteCode === ref) : undefined;
    return refMember?.userId ?? currentMember?.userId ?? state.members[0]?.userId ?? "user-member";
  }

  function share(targetType: "learning" | "activity" | "course", targetId: string, title: string) {
    if (!currentMember) return toast("请先切换到会员账号，游客不能生成专属分享。", "error");
    const result = actions.createShareLink(currentMember.userId, targetType, targetId, title);
    if (!result.ok || !result.data) return toast(result.message, "error");
    setPoster({
      title,
      subtitle: "专属邀约链接已生成。当前仍是本地 mock，未来应替换为服务端小程序码。",
      url: `${window.location.origin}${window.location.pathname}${result.data.url}`,
      code: result.data.sourceCode,
    });
    toast("专属分享已生成，并写入 mock attribution event。");
  }

  function completeLearning(item: LearningItem) {
    if (!currentMember) return toast("只有会员可以记录学习。", "error");
    const result = actions.completeLearning(currentMember.userId, item.id);
    toast(result.message, result.ok ? "success" : "error");
  }

  function registerActivity(activityId: string) {
    const result = actions.registerActivity(activityId, sourceMemberId(), registrationForm);
    toast(result.message, result.ok ? "success" : "error");
  }

  function checkIn(registrationId: string) {
    const result = actions.checkInActivity(registrationId, currentUser.id);
    toast(result.message, result.ok ? "success" : "error");
  }

  function submitLead(courseId: string) {
    const result = actions.submitCourseLead(courseId, sourceMemberId(), currentUser.id, leadForm);
    toast(result.message, result.ok ? "success" : "error");
    if (result.ok) setConversionLeadId(result.data.leadId);
  }

  function recordConversion() {
    const result = actions.recordConversion({ leadId: conversionLeadId, amount: Number(conversionAmount) });
    toast(result.message, result.ok ? "success" : "error");
  }

  function submitOrganizer() {
    const result = actions.submitOrganizerApplication(currentUser.id, currentUser.city, { note: organizerNote });
    toast(result.message, result.ok ? "success" : "error");
  }

  function reviewOrganizer(id: string, status: "approved" | "needs_info" | "rejected") {
    const result = actions.reviewOrganizerApplication(id, status);
    toast(result.message, result.ok ? "success" : "error");
  }

  function reset() {
    repository.reset();
    setPoster(null);
    toast("已重置为 mock 初始数据。");
  }

  async function checkApiDev() {
    setApiDev({ status: "idle", message: "正在检查开发 API...", baseUrl: apiBaseUrl });
    try {
      const client = new ZhongchengApiClient(apiBaseUrl);
      const health = await client.getHealth();
      await client.devLogin("operator");
      const pmfFromApi = await client.getPmfMetrics();
      setApiDev({
        status: "ok",
        message: "开发 API 可访问；仍需真实微信登录和真实数据库验证。",
        baseUrl: apiBaseUrl,
        repositoryMode: health.repositoryMode,
        pmf: pmfFromApi,
      });
    } catch (error) {
      setApiDev({
        status: "error",
        message: error instanceof Error ? error.message : "开发 API 检查失败",
        baseUrl: apiBaseUrl,
      });
    }
  }

  const tabs: Array<{ id: View; label: string }> = [
    { id: "home", label: "首页" },
    { id: "learning", label: "学习" },
    { id: "events", label: "活动" },
    { id: "courses", label: "课程" },
    { id: "mine", label: "文商台" },
    { id: "admin", label: "运营" },
    { id: "pmf", label: "PMF" },
  ];

  return (
    <div className="min-h-dvh bg-stone-100 text-stone-950">
      <div className="mx-auto min-h-dvh max-w-5xl bg-[#fbfbf7] shadow-2xl shadow-stone-300/70">
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-[#fbfbf7]/95 px-5 py-4 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-emerald-800">中成文商书院 MVP 底座</p>
              <h1 className="text-xl font-semibold">会员学习、活动邀约、课程意向、归因运营</h1>
              <p className="mt-1 text-sm text-stone-600">当前仍是 H5 + mock repository，不是已上线微信小程序。</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={currentUser.id}
                onChange={(event) => setCurrentUserId(event.target.value)}
                className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm"
              >
                {demoAccounts.map((account) => (
                  <option key={account.userId} value={account.userId}>
                    {account.label}
                  </option>
                ))}
              </select>
              <button type="button" onClick={reset} className="inline-flex h-10 items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 text-sm font-semibold">
                <RefreshCw className="size-4" />
                重置
              </button>
            </div>
          </div>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`h-9 shrink-0 rounded-lg px-3 text-sm font-semibold ${view === tab.id ? "bg-emerald-900 text-white" : "border border-stone-300 bg-white text-stone-800"}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
          {notice && <div className={`mt-3 rounded-lg px-3 py-2 text-sm font-medium ${notice.type === "error" ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-900"}`}>{notice.text}</div>}
          <div className={`mt-3 rounded-lg border px-3 py-2 text-xs ${apiDev.status === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-950" : apiDev.status === "error" ? "border-red-200 bg-red-50 text-red-900" : "border-stone-200 bg-white text-stone-700"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                开发 API：{apiDev.baseUrl} · 状态 {apiDev.status}
                {apiDev.repositoryMode ? ` · 仓库 ${apiDev.repositoryMode}` : ""}
              </span>
              <button type="button" onClick={checkApiDev} className="rounded-md border border-current px-2 py-1 font-semibold">
                检查 API
              </button>
            </div>
            <p className="mt-1">{apiDev.message}</p>
            {apiDev.pmf && (
              <p className="mt-1">
                后端 PMF：报名 {apiDev.pmf.registrations}，签到 {apiDev.pmf.checkIns}，意向 {apiDev.pmf.leads}，成交 {apiDev.pmf.conversions}
              </p>
            )}
          </div>
        </header>

        <main className="pb-16">
          {view === "home" && <Home state={state} currentUser={currentUser.name} currentMember={currentMember?.inviteCode} pmf={pmf} setView={setView} />}
          {view === "learning" && <Learning items={state.learningItems} learnedIds={currentMember?.learnedItemIds ?? []} onComplete={completeLearning} onShare={share} />}
          {view === "events" && (
            <Events
              activities={state.activities}
              registrations={state.registrations}
              checkins={state.checkins}
              selectedActivityId={selectedActivityId}
              setSelectedActivityId={setSelectedActivityId}
              form={registrationForm}
              setForm={setRegistrationForm}
              onRegister={registerActivity}
              onCheckIn={checkIn}
              onShare={share}
            />
          )}
          {view === "courses" && (
            <Courses
              courses={state.courses}
              leads={state.courseLeads}
              selectedCourseId={selectedCourseId}
              setSelectedCourseId={setSelectedCourseId}
              leadForm={leadForm}
              setLeadForm={setLeadForm}
              conversionLeadId={conversionLeadId}
              setConversionLeadId={setConversionLeadId}
              conversionAmount={conversionAmount}
              setConversionAmount={setConversionAmount}
              onLead={submitLead}
              onConversion={recordConversion}
              onShare={share}
            />
          )}
          {view === "mine" && <Mine state={state} memberId={currentMember?.userId} note={organizerNote} setNote={setOrganizerNote} onApply={submitOrganizer} />}
          {view === "admin" && <Admin state={state} onCheckIn={checkIn} onReview={reviewOrganizer} />}
          {view === "pmf" && <Pmf metrics={pmf} />}
          <Page>
            <PosterBox poster={poster} onClose={() => setPoster(null)} />
          </Page>
        </main>
      </div>
    </div>
  );
}

function Home({ state, currentUser, currentMember, pmf, setView }: { state: typeof initialState; currentUser: string; currentMember?: string; pmf: PmfMetrics; setView: (view: View) => void }) {
  return (
    <Page>
      <SectionTitle eyebrow="今日工作台" title={`你好，${currentUser}`} />
      <div className="grid gap-3 md:grid-cols-4">
        <MetricCard label="内容" value={state.learningItems.length} />
        <MetricCard label="活动报名" value={state.registrations.length} />
        <MetricCard label="课程意向" value={state.courseLeads.length} />
        <MetricCard label="人工成交" value={state.conversions.length} />
      </div>
      <Card>
        <p className="text-sm text-stone-600">会员来源码</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">{currentMember ?? "游客无来源码"}</p>
        <p className="mt-3 text-sm leading-6 text-stone-700">这个版本的重点不是页面花哨，而是让学习、分享、报名、签到、意向、成交、归因、共创官审核都从 service/repository 层流动起来。</p>
      </Card>
      <div className="grid gap-3 md:grid-cols-3">
        <PrimaryButton icon={BookOpen} label="学习内容" onClick={() => setView("learning")} full />
        <PrimaryButton icon={CalendarDays} label="报名活动" onClick={() => setView("events")} full />
        <PrimaryButton icon={BarChart3} label={`PMF ${pmf?.checkinRate ?? 0}% 到场`} onClick={() => setView("pmf")} full />
      </div>
    </Page>
  );
}

function Learning({ items, learnedIds, onComplete, onShare }: { items: LearningItem[]; learnedIds: string[]; onComplete: (item: LearningItem) => void; onShare: (type: "learning", id: string, title: string) => void }) {
  return (
    <Page>
      <SectionTitle eyebrow="会员学习" title="老板能读的书，能转发的内容" />
      <div className="grid gap-3 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id}>
            <p className="text-xs font-semibold text-emerald-800">{item.industry.join(" / ")} · {item.scene}</p>
            <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">{item.keyTakeaway}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <PrimaryButton icon={CheckCircle2} label={learnedIds.includes(item.id) ? "已学习" : "标记学习"} onClick={() => onComplete(item)} />
              <PrimaryButton icon={Share2} label="生成分享" onClick={() => onShare("learning", item.id, item.title)} />
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

function Events(props: {
  activities: Activity[];
  registrations: typeof initialState.registrations;
  checkins: typeof initialState.checkins;
  selectedActivityId: string;
  setSelectedActivityId: (id: string) => void;
  form: RegistrationForm;
  setForm: (form: RegistrationForm) => void;
  onRegister: (activityId: string) => void;
  onCheckIn: (registrationId: string) => void;
  onShare: (type: "activity", id: string, title: string) => void;
}) {
  const selected = props.activities.find((activity) => activity.id === props.selectedActivityId) ?? props.activities[0];
  return (
    <Page>
      <SectionTitle eyebrow="同城活动" title="邀约、报名、签到都走服务层" />
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card>
          <SelectField label="选择活动" value={selected.id} onChange={props.setSelectedActivityId} options={props.activities.map((activity) => activity.id)} />
          <h3 className="mt-4 text-xl font-semibold">{selected.title}</h3>
          <p className="mt-2 text-sm text-stone-600">{selected.city} · {selected.venue} · {selected.date}</p>
          <div className="mt-4 flex gap-2">
            <PrimaryButton icon={Share2} label="生成活动分享" onClick={() => props.onShare("activity", selected.id, selected.title)} />
          </div>
        </Card>
        <Card>
          <FormField label="姓名" value={props.form.name} onChange={(name) => props.setForm({ ...props.form, name })} />
          <FormField label="手机号" value={props.form.phone} onChange={(phone) => props.setForm({ ...props.form, phone })} />
          <FormField label="门店/酒店" value={props.form.businessName} onChange={(businessName) => props.setForm({ ...props.form, businessName })} />
          <FormField label="城市" value={props.form.city} onChange={(city) => props.setForm({ ...props.form, city })} />
          <div className="mt-4">
            <PrimaryButton icon={ClipboardList} label="提交报名" onClick={() => props.onRegister(selected.id)} full />
          </div>
        </Card>
      </div>
      <Card>
        <h3 className="font-semibold">报名与签到</h3>
        <div className="mt-3 grid gap-2">
          {props.registrations.map((registration) => {
            const checked = props.checkins.some((checkin) => checkin.registrationId === registration.id);
            return (
              <div key={registration.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-stone-50 p-3">
                <span className="text-sm">{registration.name} · {registration.businessName} · 来源 {registration.sourceMemberId}</span>
                <PrimaryButton icon={CheckCircle2} label={checked ? "已签到" : "标记签到"} onClick={() => props.onCheckIn(registration.id)} />
              </div>
            );
          })}
        </div>
      </Card>
    </Page>
  );
}

function Courses(props: {
  courses: Course[];
  leads: typeof initialState.courseLeads;
  selectedCourseId: string;
  setSelectedCourseId: (id: string) => void;
  leadForm: LeadForm;
  setLeadForm: (form: LeadForm) => void;
  conversionLeadId: string;
  setConversionLeadId: (id: string) => void;
  conversionAmount: string;
  setConversionAmount: (value: string) => void;
  onLead: (courseId: string) => void;
  onConversion: () => void;
  onShare: (type: "course", id: string, title: string) => void;
}) {
  const course = props.courses.find((item) => item.id === props.selectedCourseId) ?? props.courses[0];
  return (
    <Page>
      <SectionTitle eyebrow="课程转化" title="只做意向与人工成交，不接真实支付" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SelectField label="选择课程" value={course.id} onChange={props.setSelectedCourseId} options={props.courses.map((item) => item.id)} />
          <h3 className="mt-4 text-xl font-semibold">{course.title}</h3>
          <p className="mt-2 text-sm text-stone-600">会员价 {course.memberPrice}，当前不接微信支付。</p>
          <div className="mt-4 flex gap-2">
            <PrimaryButton icon={Share2} label="生成课程分享" onClick={() => props.onShare("course", course.id, course.title)} />
          </div>
        </Card>
        <Card>
          <FormField label="姓名" value={props.leadForm.name} onChange={(name) => props.setLeadForm({ ...props.leadForm, name })} />
          <FormField label="手机号" value={props.leadForm.phone} onChange={(phone) => props.setLeadForm({ ...props.leadForm, phone })} />
          <FormField label="门店/酒店" value={props.leadForm.businessName} onChange={(businessName) => props.setLeadForm({ ...props.leadForm, businessName })} />
          <TextArea label="备注" value={props.leadForm.note} onChange={(note) => props.setLeadForm({ ...props.leadForm, note })} />
          <div className="mt-4">
            <PrimaryButton icon={TicketPercent} label="提交课程意向" onClick={() => props.onLead(course.id)} full />
          </div>
        </Card>
      </div>
      <Card>
        <h3 className="font-semibold">人工成交录入</h3>
        <SelectField label="选择意向" value={props.conversionLeadId} onChange={props.setConversionLeadId} options={props.leads.map((lead) => lead.id)} />
        <FormField label="成交金额" value={props.conversionAmount} onChange={props.setConversionAmount} />
        <div className="mt-4">
          <PrimaryButton icon={ReceiptText} label="录入人工成交" onClick={props.onConversion} />
        </div>
      </Card>
    </Page>
  );
}

function Mine({ state, memberId, note, setNote, onApply }: { state: typeof initialState; memberId?: string; note: string; setNote: (note: string) => void; onApply: () => void }) {
  const funnel = memberId ? getMemberFunnel(state, memberId) : null;
  const app = state.organizerApplications.find((item) => item.userId === memberId);
  return (
    <Page>
      <SectionTitle eyebrow="我的文商台" title="贡献记录用于运营审核，不等于现金收益" />
      <div className="grid gap-3 md:grid-cols-5">
        <Metric label="扫码" value={funnel?.scans ?? 0} />
        <Metric label="报名" value={funnel?.registrations ?? 0} />
        <Metric label="签到" value={funnel?.checkins ?? 0} />
        <Metric label="意向" value={funnel?.leads ?? 0} />
        <Metric label="成交" value={funnel?.conversions ?? 0} />
      </div>
      <Card>
        <TextArea label="共创官申请说明" value={note} onChange={setNote} />
        <div className="mt-4 flex items-center gap-3">
          <PrimaryButton icon={UserRoundCheck} label="提交/更新申请" onClick={onApply} />
          <span className="text-sm text-stone-600">当前状态：{app?.status ?? "未申请"}</span>
        </div>
      </Card>
    </Page>
  );
}

function Admin({ state, onCheckIn, onReview }: { state: typeof initialState; onCheckIn: (id: string) => void; onReview: (id: string, status: "approved" | "needs_info" | "rejected") => void }) {
  return (
    <Page>
      <SectionTitle eyebrow="总部运营后台" title="运营能看到报名、签到、意向、成交、共创官审核" />
      <Card>
        <h3 className="font-semibold">报名签到</h3>
        <div className="mt-3 grid gap-2">
          {state.registrations.map((registration) => (
            <div key={registration.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-stone-50 p-3">
              <span className="text-sm">{registration.name} · {registration.phone} · {registration.businessName}</span>
              <PrimaryButton icon={CheckCircle2} label="签到" onClick={() => onCheckIn(registration.id)} />
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold">共创官审核</h3>
        <div className="mt-3 grid gap-2">
          {state.organizerApplications.map((app) => (
            <div key={app.id} className="rounded-lg bg-stone-50 p-3">
              <p className="text-sm font-semibold">{app.city} · {app.status}</p>
              <p className="mt-1 text-sm text-stone-600">{app.note}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <PrimaryButton icon={ShieldCheck} label="通过" onClick={() => onReview(app.id, "approved")} />
                <PrimaryButton icon={ClipboardList} label="补资料" onClick={() => onReview(app.id, "needs_info")} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Page>
  );
}

function Pmf({ metrics }: { metrics: PmfMetrics }) {
  return (
    <Page>
      <SectionTitle eyebrow="PMF 看板" title="这里只能展示 mock 状态变化，不能证明 PMF" />
      <div className="grid gap-3 md:grid-cols-4">
        <MetricCard label="登录率" value={`${metrics?.loginRate ?? 0}%`} />
        <MetricCard label="学习完成率" value={`${metrics?.learningCompletionRate ?? 0}%`} />
        <MetricCard label="到场率" value={`${metrics?.checkinRate ?? 0}%`} />
        <MetricCard label="课程成交" value={metrics?.conversions ?? 0} />
      </div>
      <Card>
        <p className="text-sm leading-6 text-stone-700">真实 PMF 必须来自微信登录、后端数据库、真实活动报名和人工成交记录。当前只验证本地状态流是否能闭环。</p>
      </Card>
    </Page>
  );
}
