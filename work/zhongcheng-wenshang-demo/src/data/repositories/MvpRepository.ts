import type { AppState } from "../../domain/types";

export type StateRecipe = (draft: AppState) => void;

export interface MvpRepository {
  load(): AppState;
  save(state: AppState): void;
  update(recipe: StateRecipe): AppState;
  reset(): AppState;
}

