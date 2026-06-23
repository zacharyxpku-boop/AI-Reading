import { initialState } from "../mvp";
import type { AppState } from "../../domain/types";
import type { MvpRepository, StateRecipe } from "../repositories/MvpRepository";

export const MOCK_STATE_STORAGE_KEY = "zc-wenshang-mvp-state-v1";

function cloneState(state: AppState): AppState {
  return JSON.parse(JSON.stringify(state)) as AppState;
}

// Mock-only repository. Replace this with an API-backed repository before real pilot use.
export class LocalStorageMvpRepository implements MvpRepository {
  constructor(private readonly storageKey = MOCK_STATE_STORAGE_KEY) {}

  load(): AppState {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return cloneState(initialState);

    try {
      return JSON.parse(raw) as AppState;
    } catch {
      return cloneState(initialState);
    }
  }

  save(state: AppState): void {
    localStorage.setItem(this.storageKey, JSON.stringify(state));
  }

  update(recipe: StateRecipe): AppState {
    const draft = cloneState(this.load());
    recipe(draft);
    this.save(draft);
    return draft;
  }

  reset(): AppState {
    const state = cloneState(initialState);
    this.save(state);
    return state;
  }
}

