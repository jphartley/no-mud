import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { clipKey, parseAuditionManifest, type AuditionManifest } from "../engine/auditionManifest";
import type { AudioPlayer } from "../engine/audioPlayer";
import { AudioAuditionBench } from "./AudioAuditionBench";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const manifest: AuditionManifest = parseAuditionManifest(
  JSON.parse(readFileSync(join(root, "content/audio/audition-manifest.json"), "utf8")) as unknown,
);

afterEach(() => cleanup());

function fakePlayer(): AudioPlayer & { play: ReturnType<typeof vi.fn> } {
  return {
    play: vi.fn(async (clipId: string) => ({ clipId, latencyMs: 18 })),
    stop: vi.fn(),
    getActiveClipId: () => null,
  };
}

describe("Audio Audition Bench", () => {
  it("shows cues, teacher links, licenses, and the silent-switch reminder", () => {
    render(<AudioAuditionBench manifest={manifest} player={fakePlayer()} />);

    expect(screen.getByText(/silent switch/i)).toBeTruthy();
    expect(screen.getByText("Apache-2.0")).toBeTruthy();
    expect(screen.getAllByText(/Safe to bundle in an offline iOS App Store app/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/opens externally/).length).toBeGreaterThan(0);

    for (const item of manifest.items) {
      expect(screen.getByRole("heading", { name: item.devanagari })).toBeTruthy();
      expect(screen.getByText(item.listenFor)).toBeTruthy();
      expect(screen.getByText(item.iast)).toBeTruthy();
      if (item.gloss) expect(screen.getByText(new RegExp(item.gloss))).toBeTruthy();
    }

    expect(screen.getAllByText(/Sound that apps often get wrong/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Baseline letter/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Starter word/).length).toBeGreaterThan(0);

    const unavailable = manifest.clips.filter((clip) => clip.status === "unavailable");
    expect(screen.getAllByText("Unavailable").length).toBe(unavailable.length);
  });

  it("plays an available clip from the click and shows tap-to-sound latency", async () => {
    const available = manifest.clips.find((clip) => clip.status === "available");
    if (!available) return;

    const player = fakePlayer();
    render(<AudioAuditionBench manifest={manifest} player={player} />);
    const item = manifest.items.find((entry) => entry.id === available.itemId)!;
    const candidate = manifest.candidates.find((entry) => entry.id === available.candidateId)!;
    fireEvent.click(screen.getByRole("button", { name: `Play ${candidate.name}, ${item.devanagari}` }));

    expect(player.play).toHaveBeenCalledWith(clipKey(candidate.id, item.id));
    expect(await screen.findByText("Tap to sound: 18 ms")).toBeTruthy();
  });
});
