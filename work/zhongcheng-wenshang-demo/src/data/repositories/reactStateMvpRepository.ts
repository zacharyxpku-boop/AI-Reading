import type { Dispatch, SetStateAction } from "react";
import type { AppState } from "../../domain/types";
import type { MvpRepository, StateRecipe } from "./MvpRepository";

function cloneState(state: AppState): AppState {
  return structuredClone(state);
}

// Bridge repository for the current React H5 prototype.
// It keeps pages talking to services while the real API repository is not implemented yet.
export function createReactStateMvpRepository(
  getState: () => AppState,
  setState: Dispatch<SetStateAction<AppState>>,
  fallbackState: AppState,
): MvpRepository {
  return {
    load() {
      return getState();
    },
    save(state) {
      setState(state);
    },
    update(recipe: StateRecipe) {
      const draft = cloneState(getState());
      recipe(draft);
      setState(draft);
      return draft;
    },
    reset() {
      const next = cloneState(fallbackState);
      setState(next);
      return next;
    },
  };
}

