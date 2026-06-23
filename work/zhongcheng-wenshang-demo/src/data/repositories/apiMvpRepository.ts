import type { AppState } from "../../domain/types";
import { ZhongchengApiClient } from "./apiMvpClient";
import type { MvpRepository, StateRecipe } from "./MvpRepository";

export type ApiMvpRepositoryOptions = {
  baseUrl: string;
  accessToken?: string;
};

// Adapter boundary for the real backend.
// Whole-state methods stay intentionally disabled because production must use
// resource endpoints, not load/save/reset of an entire client-side app state.
export class ApiMvpRepository implements MvpRepository {
  readonly client: ZhongchengApiClient;

  constructor(private readonly options: ApiMvpRepositoryOptions) {
    this.client = new ZhongchengApiClient(options.baseUrl);
    if (options.accessToken) this.client.setAccessToken(options.accessToken);
  }

  load(): AppState {
    throw this.notImplemented("load", "GET /api/v1/admin/bootstrap or composed resource queries");
  }

  save(_state: AppState): void {
    throw this.notImplemented("save", "Use resource endpoints instead of whole-state saves");
  }

  update(_recipe: StateRecipe): AppState {
    throw this.notImplemented("update", "Call explicit service methods that map to REST endpoints");
  }

  reset(): AppState {
    throw this.notImplemented("reset", "No production reset endpoint should exist");
  }

  endpoint(path: string) {
    return `${this.options.baseUrl.replace(/\/$/, "")}${path}`;
  }

  authHeaders() {
    return this.options.accessToken ? { Authorization: `Bearer ${this.options.accessToken}` } : {};
  }

  private notImplemented(method: string, replacement: string) {
    return new Error(`ApiMvpRepository.${method} is not implemented. Replace mock repository via real API: ${replacement}.`);
  }
}
