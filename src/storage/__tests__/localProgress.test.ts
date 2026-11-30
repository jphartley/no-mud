import { afterEach, describe, expect, it } from "vitest";
import {
  COMPLETED_STORAGE_KEY,
  THEME_STORAGE_KEY,
  readCompletedLessonIds,
  readLearnerTheme,
  writeCompletedLessonIds,
  writeLearnerTheme,
} from "../localProgress";

afterEach(() => {
  localStorage.clear();
});

function blockedStorage(): Storage {
  const fail = () => {
    throw new Error("storage unavailable");
  };
  return {
    get length() {
      return 0;
    },
    clear: fail,
    getItem: fail,
    key: fail,
    removeItem: fail,
    setItem: fail,
  };
}

describe("local progress", () => {
  it("persists the learner theme and completed lessons across a reload", () => {
    expect(readLearnerTheme()).toBe("palm");
    writeLearnerTheme("night");
    writeCompletedLessonIds(["starter-01"]);

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("night");
    expect(JSON.parse(localStorage.getItem(COMPLETED_STORAGE_KEY) ?? "[]")).toEqual(["starter-01"]);
    expect(readLearnerTheme()).toBe("night");
    expect(readCompletedLessonIds()).toEqual(["starter-01"]);
  });

  it("ignores stored values that are not a learner theme or a list of ids", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "editorial");
    localStorage.setItem(COMPLETED_STORAGE_KEY, "{\"nope\":true}");
    expect(readLearnerTheme()).toBe("palm");
    expect(readCompletedLessonIds()).toEqual([]);
  });

  it("falls back quietly when storage is unavailable", () => {
    const storage = blockedStorage();
    expect(readLearnerTheme(storage)).toBe("palm");
    expect(readCompletedLessonIds(storage)).toEqual([]);
    expect(() => writeLearnerTheme("night", storage)).not.toThrow();
    expect(() => writeCompletedLessonIds(["starter-01"], storage)).not.toThrow();
    expect(readLearnerTheme(null)).toBe("palm");
    expect(readCompletedLessonIds(null)).toEqual([]);
  });
});
