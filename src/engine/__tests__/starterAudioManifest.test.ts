import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  REQUIRED_STARTER,
  SHORT_A_GAP_ID,
  parseStarterAudioManifest,
  validateStarterAudioManifest,
  type StarterAudioManifest,
  type StarterItem,
} from "../starterAudioManifest";

function item(index: number, patch: Partial<StarterItem> = {}): StarterItem {
  const required = REQUIRED_STARTER[index];
  const base: StarterItem = {
    id: required.id,
    devanagari: required.devanagari,
    iast: required.id,
    category: required.category,
    gloss: required.category === "word" ? "a plain meaning" : null,
    sourceId: "vagdhenu",
    file: `starter/${required.id}.mp3`,
  };
  if (required.id === SHORT_A_GAP_ID) {
    return {
      ...base,
      sourceId: null,
      file: undefined,
      unavailableReason: "Isolated short a has no usable clip.",
      exampleItemIds: ["kamala", "vana", "jala", "gaja", "pada"],
      ...patch,
    };
  }
  return { ...base, ...patch };
}

function manifest(patches: Partial<StarterItem>[] = []): StarterAudioManifest {
  return {
    voiceRule: "Vāgdhenu is the starter voice, and it is a placeholder.",
    sources: [
      {
        id: "vagdhenu",
        name: "Vāgdhenu",
        sourceUrl: "https://github.com/prathoshap/vagdhenu",
        license: "Apache-2.0",
        appStoreSafe: true,
        method: "Pre-rendered locally.",
        notes: "Apache-2.0.",
      },
    ],
    items: REQUIRED_STARTER.map((_, index) => item(index, patches[index] ?? {})),
  };
}

describe("starter audio manifest", () => {
  it("accepts a complete pack and requires the audio files on disk", () => {
    const directory = join(tmpdir(), `starter-audio-${Date.now()}`);
    mkdirSync(join(directory, "starter"), { recursive: true });
    const data = manifest();
    for (const entry of data.items) {
      if (entry.file) writeFileSync(join(directory, entry.file), "not-empty");
    }
    const fileExists = (file: string) => {
      try {
        return statSync(join(directory, file)).size > 0;
      } catch {
        return false;
      }
    };
    expect(validateStarterAudioManifest(data, fileExists)).toEqual([]);
    expect(parseStarterAudioManifest(data).items).toHaveLength(48);
  });

  it("rejects a missing item and a missing file", () => {
    const dropped = manifest();
    dropped.items = dropped.items.filter((entry) => entry.id !== "ka");
    expect(validateStarterAudioManifest(dropped).some((problem) => problem.includes("क"))).toBe(true);

    const missingFile = manifest();
    expect(
      validateStarterAudioManifest(missingFile, () => false).some((problem) => problem.includes("not on disk")),
    ).toBe(true);
  });

  it("accepts the generated starter pack, with isolated short a as the only gap", () => {
    const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
    const data = JSON.parse(readFileSync(join(root, "content/audio/starter-manifest.json"), "utf8"));
    const fileExists = (file: string) => {
      try {
        return statSync(join(root, "content/audio", file)).size > 0;
      } catch {
        return false;
      }
    };
    expect(validateStarterAudioManifest(data, fileExists)).toEqual([]);
    const parsed = parseStarterAudioManifest(data);
    expect(parsed.items.filter((entry) => entry.file)).toHaveLength(47);
    expect(parsed.items.find((entry) => entry.id === SHORT_A_GAP_ID)?.file).toBeUndefined();
  });

  it("rejects a source that is not safe to ship", () => {
    const shareAlike = manifest();
    shareAlike.sources[0].license = "CC BY-SA";
    shareAlike.sources[0].appStoreSafe = false;
    shareAlike.sources[0].sourceUrl = "http://example.com/voice";
    const problems = validateStarterAudioManifest(shareAlike);
    expect(problems.some((problem) => problem.includes("permissive"))).toBe(true);
    expect(problems.some((problem) => problem.includes("appStoreSafe"))).toBe(true);
    expect(problems.some((problem) => problem.includes("https"))).toBe(true);
  });
});
