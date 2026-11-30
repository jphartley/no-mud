export type LearnerTheme = "palm" | "night";

export const THEME_STORAGE_KEY = "nmnl:v1:theme";
export const COMPLETED_STORAGE_KEY = "nmnl:v1:completedLessons";

function browserStorage(): Storage | null {
  try {
    if (typeof localStorage === "undefined") return null;
    return localStorage;
  } catch {
    return null;
  }
}

function usable(storage: Storage): boolean {
  try {
    const probe = "nmnl:v1:probe";
    storage.setItem(probe, "1");
    storage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function resolveStorage(storage?: Storage | null): Storage | null {
  if (storage === null) return null;
  const target = storage ?? browserStorage();
  if (!target || !usable(target)) return null;
  return target;
}

export function readLearnerTheme(storage?: Storage | null): LearnerTheme {
  const target = resolveStorage(storage);
  if (!target) return "palm";
  try {
    return target.getItem(THEME_STORAGE_KEY) === "night" ? "night" : "palm";
  } catch {
    return "palm";
  }
}

export function writeLearnerTheme(theme: LearnerTheme, storage?: Storage | null): void {
  const target = resolveStorage(storage);
  if (!target) return;
  try {
    target.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The in-memory theme still applies for this visit.
  }
}

export function readCompletedLessonIds(storage?: Storage | null): string[] {
  const target = resolveStorage(storage);
  if (!target) return [];
  try {
    const raw = target.getItem(COMPLETED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string" && id.trim() !== "");
  } catch {
    return [];
  }
}

export function writeCompletedLessonIds(ids: readonly string[], storage?: Storage | null): void {
  const target = resolveStorage(storage);
  if (!target) return;
  try {
    target.setItem(COMPLETED_STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Session state still holds the completed lessons.
  }
}
