export type ApiEnvelope<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type DevLoginRole = "member" | "operator" | "organizer";

export type DevLoginResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    role: DevLoginRole;
    city: string;
  };
  warning: string;
};

export type ApiPmfMetrics = {
  learnedMembers: number;
  shares: number;
  registrations: number;
  checkIns: number;
  leads: number;
  conversions: number;
  organizerApplications: number;
};

export type ApiHealth = {
  ok: boolean;
  service: string;
  repositoryMode: "memory" | "postgres";
};

export class ZhongchengApiClient {
  private accessToken = "";

  constructor(private readonly baseUrl: string) {
    if (!baseUrl) {
      throw new Error("ZhongchengApiClient requires a baseUrl. Use VITE_ZHONGCHENG_API_URL for H5 dev integration.");
    }
  }

  setAccessToken(token: string) {
    this.accessToken = token;
  }

  async devLogin(role: DevLoginRole): Promise<DevLoginResponse> {
    const result = await this.request<DevLoginResponse>("/auth/dev-login", {
      method: "POST",
      body: { role },
      auth: false,
    });
    this.setAccessToken(result.token);
    return result;
  }

  loginWithWechat(code: string) {
    return this.request("/auth/wechat-login", {
      method: "POST",
      body: { code },
      auth: false,
    });
  }

  getHealth() {
    return this.request<ApiHealth>("/health", { auth: false });
  }

  getHomeSummary() {
    return this.request("/mvp/home-summary");
  }

  listLearningItems() {
    return this.request("/learning-items");
  }

  createLearningItem(payload: {
    title: string;
    industries?: string[];
    scene: string;
    format: string;
    duration: string;
    keyTakeaway: string;
    action: string;
    relatedCourseId?: string;
    status?: "draft" | "published" | "offline";
  }) {
    return this.request("/learning-items", { method: "POST", body: payload });
  }

  completeLearning(itemId: string) {
    return this.request(`/learning-items/${itemId}/complete`, { method: "POST" });
  }

  createShareLink(payload: { targetType: "learning" | "activity" | "course"; targetId: string }) {
    return this.request("/shares", { method: "POST", body: payload });
  }

  listActivities() {
    return this.request("/activities");
  }

  createActivity(payload: {
    title: string;
    city: string;
    venue: string;
    startsAt: string;
    type: string;
    audiences?: string[];
    seats: number;
    host: string;
    status?: "draft" | "published" | "offline";
  }) {
    return this.request("/activities", { method: "POST", body: payload });
  }

  registerActivity(activityId: string, payload: { name: string; phone: string; businessName: string; city?: string; sourceMemberId?: string }) {
    return this.request(`/activities/${activityId}/registrations`, { method: "POST", body: payload });
  }

  checkInActivity(registrationId: string) {
    return this.request(`/registrations/${registrationId}/check-in`, { method: "POST" });
  }

  listCourses() {
    return this.request("/courses");
  }

  submitCourseLead(courseId: string, payload: { name: string; phone: string; businessName?: string; note: string; sourceMemberId?: string }) {
    return this.request<{ id: string }>(`/courses/${courseId}/leads`, { method: "POST", body: payload });
  }

  recordConversion(leadId: string, payload: { amount: number }) {
    return this.request(`/course-leads/${leadId}/conversion`, { method: "POST", body: payload });
  }

  submitOrganizerApplication(payload: { city: string; note: string }) {
    return this.request<{ id: string }>("/organizer-applications", { method: "POST", body: payload });
  }

  reviewOrganizerApplication(applicationId: string, payload: { status: "approved" | "rejected"; reviewNote?: string }) {
    return this.request(`/organizer-applications/${applicationId}/review`, { method: "POST", body: payload });
  }

  getPmfMetrics() {
    return this.request<ApiPmfMetrics>("/analytics/pmf");
  }

  private async request<T>(path: string, options: { method?: string; body?: unknown; auth?: boolean } = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}${path}`, {
      method: options.method ?? "GET",
      headers: {
        "content-type": "application/json",
        ...(options.auth === false || !this.accessToken ? {} : { authorization: `Bearer ${this.accessToken}` }),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const envelope = (await response.json()) as ApiEnvelope<T>;
    if (!response.ok || !envelope.ok) {
      const message = envelope.ok ? `HTTP ${response.status}` : envelope.error;
      throw new Error(message);
    }
    return envelope.data;
  }
}

export function createZhongchengApiClientFromEnv() {
  return new ZhongchengApiClient(import.meta.env.VITE_ZHONGCHENG_API_URL);
}
