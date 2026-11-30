import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { REQUIRED_STARTER } from "../starterAudioManifest";
import {
  lessonListItems,
  parseStarterCurriculum,
  unlockedWords,
  validateStarterCurriculum,
  type CurriculumBundle,
} from "../starterCurriculum";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8")) as unknown;
}

function bundleFromDisk(): CurriculumBundle {
  const tracks = readJson(join(root, "content/curriculum/tracks.json")) as { tracks: { lessons: { file: string }[] }[] };
  const lessons = tracks.tracks[0].lessons.map((lesson) => readJson(join(root, "content", lesson.file)));
  return {
    symbols: readJson(join(root, "content/curriculum/symbols.json")),
    words: readJson(join(root, "content/texts/starter-words.json")),
    tracks,
    lessons,
    audio: readJson(join(root, "content/audio/starter-manifest.json")),
  };
}

describe("starter curriculum", () => {
  it("parses the authored files and covers every starter item once", () => {
    const bundle = bundleFromDisk();
    expect(validateStarterCurriculum(bundle)).toEqual([]);
    const curriculum = parseStarterCurriculum(bundle);

    expect(curriculum.symbols).toHaveLength(28);
    expect(curriculum.words).toHaveLength(20);
    expect(curriculum.lessons).toHaveLength(6);

    const covered = [
      ...curriculum.symbols.map((symbol) => symbol.audioItemId),
      ...curriculum.words.map((word) => word.audioItemId),
    ];
    expect(covered).toHaveLength(REQUIRED_STARTER.length);
    expect(new Set(covered)).toEqual(new Set(REQUIRED_STARTER.map((item) => item.id)));

    const audioIds = new Set(curriculum.audio.items.map((item) => item.id));
    for (const id of covered) expect(audioIds.has(id)).toBe(true);

    expect(curriculum.words.find((word) => word.lotusMilestone)?.id).toBe("kamala");
    const hook = curriculum.words.find((word) => word.id === "guru")?.syllables.find((syllable) => syllable.devanagari === "रु");
    expect(hook?.tip).toMatch(/र \+ ु/);
    expect(hook?.symbolIds).toEqual(["ra", "ku"]);

    expect(curriculum.lessons[0].cards.filter((card) => card.type === "word").map((card) => card.wordId)).toEqual([
      "kamala",
      "vana",
    ]);
  });

  it("rejects a word that uses a symbol from a later lesson", () => {
    const bundle = bundleFromDisk();
    const words = bundle.words as { words: { id: string; syllables: { symbolIds: string[] }[] }[] };
    const kamala = words.words.find((word) => word.id === "kamala");
    kamala?.syllables[0].symbolIds.push("ga");
    expect(validateStarterCurriculum(bundle).some((problem) => problem.includes("ga") && problem.includes("before"))).toBe(
      true,
    );
  });

  it("derives honest unlocked-word progress from completed lessons", () => {
    const curriculum = parseStarterCurriculum(bundleFromDisk());
    expect(unlockedWords(curriculum, [])).toHaveLength(0);
    expect(unlockedWords(curriculum, ["starter-01"]).map((word) => word.id)).toEqual(["kamala", "vana"]);

    const list = lessonListItems(curriculum, ["starter-01"]);
    expect(list).toHaveLength(6);
    expect(list.every((lesson) => lesson.id.startsWith("starter-"))).toBe(true);
    expect(list[0]).toMatchObject({ completed: true, recommended: false });
    expect(list[1]).toMatchObject({ completed: false, recommended: true, title: "Water, elephant, and a step" });
    expect(list[0].previews.map((preview) => preview.devanagari)).toEqual(["कमल", "वन"]);
    expect(list[0].previews[0].lotusMilestone).toBe(true);
  });
});
