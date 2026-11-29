import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parseAuditionManifest, validateAuditionManifest, type AuditionManifest } from "../auditionManifest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const manifestPath = join(root, "content/audio/audition-manifest.json");

function load(): AuditionManifest {
  return parseAuditionManifest(JSON.parse(readFileSync(manifestPath, "utf8")) as unknown);
}

describe("audition manifest", () => {
  it("matches the litmus schema and keeps every referenced file on disk", () => {
    const raw = JSON.parse(readFileSync(manifestPath, "utf8")) as unknown;
    expect(validateAuditionManifest(raw as AuditionManifest)).toEqual([]);
    const manifest = load();

    for (const clip of manifest.clips) {
      if (clip.status === "available") {
        expect(clip.file).toBeTruthy();
        expect(existsSync(join(root, "content/audio", clip.file!))).toBe(true);
      } else {
        expect(clip.reason && clip.reason.length > 0).toBe(true);
      }
    }
  });
});
