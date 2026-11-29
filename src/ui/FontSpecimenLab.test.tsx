import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FontSpecimenLab } from "./FontSpecimenLab";
import {
  CONFUSABLE_GROUPS,
  GITA_1_1,
  HERO_MATRAS,
  SPECIMEN_FONTS,
  STACKED_CONJUNCTS,
} from "./specimenData";

afterEach(() => cleanup());

describe("Font Specimen Lab", () => {
  it("explains the typographic terms and shows every stress test", () => {
    render(<FontSpecimenLab />);

    expect(screen.getAllByText(/attached vowel mark/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/fused consonant cluster/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/vowel-killer slash/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/headline bar/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/International Alphabet of Sanskrit Transliteration/).length).toBeGreaterThan(0);

    for (const glyph of HERO_MATRAS) {
      const nodes = screen.getAllByText(glyph);
      expect(nodes.length).toBe(SPECIMEN_FONTS.length * 2);
      expect(nodes.some((node) => (node as HTMLElement).style.fontSize === "64px")).toBe(true);
      expect(nodes.some((node) => (node as HTMLElement).style.fontSize === "96px")).toBe(true);
    }

    for (const glyph of STACKED_CONJUNCTS) {
      expect(screen.getAllByText(glyph).length).toBeGreaterThanOrEqual(SPECIMEN_FONTS.length);
    }

    for (const group of CONFUSABLE_GROUPS) {
      for (const glyph of group) {
        expect(screen.getAllByText(glyph).length).toBeGreaterThan(0);
      }
    }

    for (const font of SPECIMEN_FONTS) {
      expect(screen.getAllByRole("heading", { name: font.family }).length).toBeGreaterThan(0);
    }

    expect(screen.getAllByText(GITA_1_1.devanagari[1]).length).toBe(SPECIMEN_FONTS.length);
    expect(screen.getAllByText(GITA_1_1.iast[1]).length).toBe(SPECIMEN_FONTS.length);
    expect(screen.getByText(/Tiro Devanagari Hindi is the modern contrast/)).toBeTruthy();
  });
});
