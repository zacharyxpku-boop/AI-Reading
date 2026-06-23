import { useEffect, useState } from "react";

export const STATE_STORAGE_KEY = "zc-wenshang-mvp-state-v1";
export const USER_STORAGE_KEY = "zc-wenshang-current-user-v1";
export const REF_STORAGE_KEY = "zc-wenshang-ref";

export function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
