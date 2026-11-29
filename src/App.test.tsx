import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildStarterFixture } from "./engine/starterFixture";
import { App } from "./App";

const manifest = JSON.parse(
  readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), "../content/audio/audition-manifest.json"),
    "utf8",
  ),
);

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("lab shell", () => {
  it("switches sections and applies the palette to the document", async () => {
    const starter = buildStarterFixture();
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => ({
        ok: true,
        json: async () => (String(url).includes("starter-manifest") ? starter : manifest),
      })),
    );

    render(<App />);
    expect(screen.getByRole("heading", { name: /Hero flashcards/ })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Calm Night Ink" }));
    expect(document.documentElement.dataset.theme).toBe("night");

    fireEvent.click(screen.getByRole("button", { name: "Audio Audition Bench" }));
    expect(await screen.findByText(/silent switch/i)).toBeTruthy();
    expect(await screen.findByRole("region", { name: "Starter Audio Pack" })).toBeTruthy();
    expect(document.documentElement.dataset.theme).toBe("night");

    fireEvent.click(screen.getByRole("button", { name: "Crisp Editorial Paper" }));
    expect(document.documentElement.dataset.theme).toBe("editorial");

    fireEvent.click(screen.getByRole("button", { name: "Font Specimen Lab" }));
    expect(screen.getByRole("heading", { name: /Hero flashcards/ })).toBeTruthy();
    expect(document.documentElement.dataset.theme).toBe("editorial");
  });
});
