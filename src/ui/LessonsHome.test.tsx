import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { lessonListItems, parseStarterCurriculum, type CurriculumBundle } from "../engine/starterCurriculum";
import { LessonsHome } from "./LessonsHome";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

function curriculum() {
  const tracks = JSON.parse(readFileSync(join(root, "content/curriculum/tracks.json"), "utf8")) as {
    tracks: { lessons: { file: string }[] }[];
  };
  const bundle: CurriculumBundle = {
    symbols: JSON.parse(readFileSync(join(root, "content/curriculum/symbols.json"), "utf8")),
    words: JSON.parse(readFileSync(join(root, "content/texts/starter-words.json"), "utf8")),
    tracks,
    lessons: tracks.tracks[0].lessons.map((lesson) =>
      JSON.parse(readFileSync(join(root, "content", lesson.file), "utf8")),
    ),
    audio: JSON.parse(readFileSync(join(root, "content/audio/starter-manifest.json"), "utf8")),
  };
  return parseStarterCurriculum(bundle);
}

afterEach(() => cleanup());

describe("Lessons home", () => {
  it("lists every starter lesson, toggles the palette, and opens any lesson", () => {
    const data = curriculum();
    const onToggleTheme = vi.fn();
    const onOpenLesson = vi.fn();
    const onOpenLab = vi.fn();
    const onTab = vi.fn();
    const view = render(
      <LessonsHome
        lessons={lessonListItems(data, [])}
        unlockedCount={0}
        wordCount={data.words.length}
        theme="palm"
        onToggleTheme={onToggleTheme}
        onOpenLesson={onOpenLesson}
        onOpenLab={onOpenLab}
        onTab={onTab}
      />,
    );

    expect(screen.getByRole("heading", { name: "No Mud, No Lotus" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("0 of 20 starter words unlocked");
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
    expect(screen.getByRole("button", { name: /Lotus and forest/ }).textContent).toContain("कमल");
    expect(screen.getByRole("button", { name: /Lotus and forest/ }).textContent).toContain("वन");
    expect(screen.getAllByText("Next")).toHaveLength(1);

    for (const lesson of lessonListItems(data, [])) {
      const button = screen.getByRole("button", { name: new RegExp(lesson.title) });
      expect((button as HTMLButtonElement).disabled).toBe(false);
    }

    fireEvent.click(screen.getByRole("button", { name: "Calm Night Ink" }));
    expect(onToggleTheme).toHaveBeenCalledOnce();
    view.rerender(
      <LessonsHome
        lessons={lessonListItems(data, ["starter-01"])}
        unlockedCount={2}
        wordCount={data.words.length}
        theme="night"
        onToggleTheme={onToggleTheme}
        onOpenLesson={onOpenLesson}
        onOpenLab={onOpenLab}
        onTab={onTab}
      />,
    );
    expect(screen.getByRole("button", { name: "Warm Palm-Leaf Ivory" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("2 of 20 starter words unlocked");

    fireEvent.click(screen.getByRole("button", { name: /Water, elephant, and a step/ }));
    expect(onOpenLesson).toHaveBeenCalledWith("starter-02");

    fireEvent.click(screen.getByRole("link", { name: "Font and sound lab" }));
    expect(onOpenLab).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Reference" }));
    expect(onTab).toHaveBeenCalledWith("reference");
  });
});
