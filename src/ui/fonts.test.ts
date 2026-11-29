import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const families = [
  "tiro-devanagari-sanskrit",
  "tiro-devanagari-hindi",
  "shobhika",
  "sahitya",
  "noto-serif-devanagari",
  "gentium-plus",
];

describe("self-hosted fonts", () => {
  it("ships an OFL license and a woff2 binary for every family", () => {
    for (const family of families) {
      const dir = join(root, "content/fonts", family);
      const files = readdirSync(dir);
      expect(files.some((name) => name.endsWith(".woff2") || name.endsWith(".ttf"))).toBe(true);
      const license = readFileSync(join(dir, "OFL.txt"), "utf8");
      expect(license).toMatch(/SIL Open Font License/i);
      expect(existsSync(join(dir, "OFL.txt"))).toBe(true);
    }
  });

  it("declares local @font-face rules only", () => {
    const css = readFileSync(join(root, "src/ui/fonts.css"), "utf8");
    for (const family of [
      "Tiro Devanagari Sanskrit",
      "Tiro Devanagari Hindi",
      "Shobhika",
      "Sahitya",
      "Noto Serif Devanagari",
      "Gentium Plus",
    ]) {
      expect(css).toContain(`font-family: "${family}"`);
    }
    const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]);
    expect(urls.length).toBe(families.length);
    for (const url of urls) {
      expect(url).not.toMatch(/https?:/);
      expect(url).toMatch(/^"\/fonts\//);
    }
  });
});
