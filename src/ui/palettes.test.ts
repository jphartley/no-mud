import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "palettes.css"),
  "utf8",
);

describe("paper-and-ink palettes", () => {
  it("defines foreground, background, and accent tokens for each theme", () => {
    for (const theme of ["palm", "editorial", "night"]) {
      const start = css.indexOf(`data-theme="${theme}"`);
      expect(start, theme).toBeGreaterThan(-1);
      const slice = css.slice(start, css.indexOf("}", start));
      expect(slice).toContain("--bg:");
      expect(slice).toContain("--fg:");
      expect(slice).toContain("--accent:");
    }
    const lineHeight = Number(css.match(/--deva-line-height:\s*([0-9.]+)/)?.[1]);
    expect(lineHeight).toBeGreaterThanOrEqual(1.6);
    expect(lineHeight).toBeLessThanOrEqual(1.9);
    expect(css).toMatch(/--deva-pad-block:\s*0\.[0-9]+em/);
  });
});
