import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AudioPlayer } from "../engine/audioPlayer";
import { starterClipKey } from "../engine/starterAudioManifest";
import { parseStarterCurriculum, type CurriculumBundle, type StarterCurriculum } from "../engine/starterCurriculum";
import { LessonPlayer } from "./LessonPlayer";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

function curriculum(): StarterCurriculum {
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

function fakePlayer() {
  const play = vi.fn(async (clipId: string) => ({ clipId, latencyMs: 12 }));
  const stop = vi.fn();
  const player: AudioPlayer = {
    play,
    stop,
    getActiveClipId: () => null,
  };
  return { player, play, stop };
}

function advance(times: number) {
  for (let count = 0; count < times; count += 1) {
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  }
}

afterEach(() => cleanup());

describe("Lesson player", () => {
  it("teaches Lesson 1 through कमल and वन, and plays example words for isolated अ", () => {
    const data = curriculum();
    const { player, play, stop } = fakePlayer();
    const onExit = vi.fn();
    const onComplete = vi.fn();
    const lesson = data.lessons[0];
    render(
      <LessonPlayer lesson={lesson} curriculum={data} player={player} onExit={onExit} onComplete={onComplete} />,
    );

    expect(screen.queryByRole("button", { name: "Reference" })).toBeNull();
    expect(screen.getByRole("heading", { name: /Six short lessons/ })).toBeTruthy();
    advance(2);

    expect(screen.getByText(/no standalone clip/i)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Play अ" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Play कमल" }));
    fireEvent.click(screen.getByRole("button", { name: "Play वन" }));
    expect(play).toHaveBeenNthCalledWith(1, starterClipKey("kamala"));
    expect(play).toHaveBeenNthCalledWith(2, starterClipKey("vana"));

    advance(1);
    fireEvent.click(screen.getByRole("button", { name: "Play क" }));
    expect(play).toHaveBeenLastCalledWith(starterClipKey("ka"));

    advance(5);
    expect(screen.getByText("Lotus milestone")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "क" }));
    expect(screen.getByText("ka")).toBeTruthy();
    expect(screen.queryByText("kamala")).toBeNull();
    expect(screen.queryByText("lotus")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Reveal & Hear" }));
    expect(screen.getByText("kamala")).toBeTruthy();
    expect(screen.getByText("lotus")).toBeTruthy();
    expect(play).toHaveBeenLastCalledWith(starterClipKey("kamala"));

    advance(1);
    fireEvent.click(screen.getByRole("button", { name: "Reveal & Hear" }));
    expect(screen.getByText("vana")).toBeTruthy();
    expect(screen.getByText("forest")).toBeTruthy();
    expect(play).toHaveBeenLastCalledWith(starterClipKey("vana"));

    advance(1);
    expect(screen.getByText(/Lesson 1 is complete/)).toBeTruthy();
    expect(onComplete).toHaveBeenCalledWith("starter-01");
    stop.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(stop).toHaveBeenCalled();
    expect(onExit).toHaveBeenCalledOnce();
  });

  it("stops audio when the learner leaves mid-lesson", () => {
    const data = curriculum();
    const { player, stop } = fakePlayer();
    const onExit = vi.fn();
    render(
      <LessonPlayer
        lesson={data.lessons[0]}
        curriculum={data}
        player={player}
        onExit={onExit}
        onComplete={vi.fn()}
      />,
    );
    stop.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(stop).toHaveBeenCalled();
    expect(onExit).toHaveBeenCalledOnce();
  });

  it("reveals the गुरु shape note and plays the word", () => {
    const data = curriculum();
    const { player, play } = fakePlayer();
    render(
      <LessonPlayer
        lesson={data.lessons[4]}
        curriculum={data}
        player={player}
        onExit={vi.fn()}
        onComplete={vi.fn()}
      />,
    );
    advance(6);
    expect(screen.getByRole("button", { name: "रु" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reveal & Hear" }));
    expect(screen.getByText(/र \+ ु = रु/)).toBeTruthy();
    expect(screen.getByText("teacher")).toBeTruthy();
    expect(screen.getByText("guru")).toBeTruthy();
    expect(play).toHaveBeenCalledWith(starterClipKey("guru"));
  });
});
