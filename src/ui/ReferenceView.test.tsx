import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAudioPlayer, type AudioPlayer, type Playable } from "../engine/audioPlayer";
import { starterClipKey } from "../engine/starterAudioManifest";
import { parseStarterCurriculum, type CurriculumBundle, type StarterCurriculum } from "../engine/starterCurriculum";
import { ReferenceView } from "./ReferenceView";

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

function fakePlayer(): AudioPlayer & { play: ReturnType<typeof vi.fn> } {
  return {
    play: vi.fn(async (clipId: string) => ({ clipId, latencyMs: 8 })),
    stop: vi.fn(),
    getActiveClipId: () => null,
  };
}

afterEach(() => cleanup());

describe("Reference soundboard", () => {
  it("plays a tapped letter, plays example words for isolated अ, and shows a word breakdown", () => {
    const data = curriculum();
    const player = fakePlayer();
    render(<ReferenceView curriculum={data} player={player} />);

    expect(screen.getByRole("heading", { name: "Vowels" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Consonants" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Mātrās (attached vowel marks)" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Starter words" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Play अ" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Play कमल" }));
    expect(player.play).toHaveBeenCalledWith(starterClipKey("kamala"));

    fireEvent.click(screen.getByRole("button", { name: "क ka" }));
    expect(player.play).toHaveBeenLastCalledWith(starterClipKey("ka"));

    fireEvent.click(screen.getByRole("button", { name: "कमल kamala" }));
    const breakdown = screen.getByLabelText("Syllable breakdown");
    expect(breakdown.textContent).toContain("lotus");
    expect(breakdown.textContent).toContain("ka");
    expect(player.play).toHaveBeenLastCalledWith(starterClipKey("kamala"));
  });

  it("cancels the clip already playing when another tile is tapped", () => {
    const data = curriculum();
    const created: { pause: ReturnType<typeof vi.fn>; play: ReturnType<typeof vi.fn>; src: string }[] = [];
    const player = createAudioPlayer({
      resolveUrl: (key) => (key.startsWith("starter:") ? `/audio/${key}.mp3` : null),
      createAudio: () => {
        const listeners = new Map<string, Set<() => void>>();
        const audio = {
          src: "",
          currentTime: 0,
          pause: vi.fn(),
          play: vi.fn(() => Promise.resolve()),
          addEventListener(type: string, listener: () => void) {
            const set = listeners.get(type) ?? new Set();
            set.add(listener);
            listeners.set(type, set);
          },
          removeEventListener(type: string, listener: () => void) {
            listeners.get(type)?.delete(listener);
          },
        };
        created.push(audio);
        return audio as Playable;
      },
    });
    render(<ReferenceView curriculum={data} player={player} />);

    fireEvent.click(screen.getByRole("button", { name: "क ka" }));
    fireEvent.click(screen.getByRole("button", { name: "म ma" }));

    expect(created).toHaveLength(2);
    expect(created[0].pause).toHaveBeenCalled();
    expect(created[1].play).toHaveBeenCalled();
    expect(created[1].src).toContain("starter:ma");
  });
});
