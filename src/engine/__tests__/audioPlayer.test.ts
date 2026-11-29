import { describe, expect, it, vi } from "vitest";
import {
  CancelledPlaybackError,
  createAudioPlayer,
  MissingClipError,
  type Playable,
} from "../audioPlayer";

interface FakeAudio {
  src: string;
  currentTime: number;
  pause: ReturnType<typeof vi.fn>;
  play: ReturnType<typeof vi.fn<() => Promise<void>>>;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
  emit: (type: string) => void;
}

function makeAudio(): FakeAudio {
  const listeners = new Map<string, Set<() => void>>();
  return {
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
    emit(type: string) {
      for (const listener of [...(listeners.get(type) ?? [])]) listener();
    },
  };
}

function harness(urls: Record<string, string | null> = { "vagdhenu:ka": "/audio/audition/vagdhenu/ka.mp3" }) {
  const created: FakeAudio[] = [];
  let time = 100;
  const player = createAudioPlayer({
    resolveUrl: (clipId) => (clipId in urls ? urls[clipId] : `/audio/${clipId}.mp3`),
    createAudio: () => {
      const audio = makeAudio();
      created.push(audio);
      return audio as Playable;
    },
    now: () => time,
  });
  return {
    player,
    created,
    setTime(value: number) {
      time = value;
    },
  };
}

describe("audio player", () => {
  it("starts one clip synchronously and reports tap-to-playing latency", async () => {
    const { player, created, setTime } = harness();
    const pending = player.play("vagdhenu:ka");
    expect(created).toHaveLength(1);
    expect(created[0].play).toHaveBeenCalledTimes(1);
    expect(created[0].src).toBe("/audio/audition/vagdhenu/ka.mp3");
    setTime(137);
    created[0].emit("playing");
    await expect(pending).resolves.toEqual({ clipId: "vagdhenu:ka", latencyMs: 37 });
    expect(player.getActiveClipId()).toBe("vagdhenu:ka");
  });

  it("stops the active clip before starting the next one", async () => {
    const { player, created } = harness();
    const first = player.play("vagdhenu:ka");
    created[0].emit("playing");
    await first;

    const second = player.play("vagdhenu:ma");
    expect(created[0].pause).toHaveBeenCalledTimes(1);
    expect(created[0].currentTime).toBe(0);
    expect(created[1].play).toHaveBeenCalledTimes(1);
    created[1].emit("playing");
    await expect(second).resolves.toMatchObject({ clipId: "vagdhenu:ma" });
    expect(player.getActiveClipId()).toBe("vagdhenu:ma");
  });

  it("cancels a clip that has not started when another tap arrives", async () => {
    const { player, created } = harness();
    const first = player.play("vagdhenu:ka");
    const second = player.play("vagdhenu:ma");
    await expect(first).rejects.toBeInstanceOf(CancelledPlaybackError);
    expect(created[0].pause).toHaveBeenCalledTimes(1);
    created[1].emit("playing");
    await expect(second).resolves.toMatchObject({ clipId: "vagdhenu:ma" });
  });

  it("rejects a missing clip without creating an audio element", async () => {
    const { player, created } = harness({ "vagdhenu:lv": null });
    await expect(player.play("vagdhenu:lv")).rejects.toBeInstanceOf(MissingClipError);
    expect(created).toHaveLength(0);
  });
});
