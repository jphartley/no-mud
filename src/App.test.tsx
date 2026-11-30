import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function installFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => ({
      ok: true,
      json: async () => JSON.parse(readFileSync(join(root, "content", String(url).replace(/^\//, "")), "utf8")),
    })),
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
  window.history.replaceState({}, "", "/");
  document.documentElement.dataset.theme = "palm";
});

async function openHome() {
  render(<App />);
  expect(await screen.findByRole("heading", { name: "No Mud, No Lotus" })).toBeTruthy();
}

describe("No Mud, No Lotus", () => {
  it("opens the learner app, keeps lessons unlocked, and preserves the lab on /lab", async () => {
    window.innerWidth = 1280;
    window.innerHeight = 900;
    installFetch();
    await openHome();

    expect(document.querySelector(".phone-bezel")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("0 of 20 starter words unlocked");
    expect(screen.getByText("Next")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Calm Night Ink" }));
    expect(document.documentElement.dataset.theme).toBe("night");

    fireEvent.click(screen.getByRole("button", { name: /Lotus and forest/ }));
    expect(await screen.findByRole("button", { name: "Continue" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Reference" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(await screen.findByRole("heading", { name: "No Mud, No Lotus" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Reference" }));
    expect(screen.getByRole("heading", { name: "Vowels" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Starter words" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Lessons" }));
    fireEvent.click(screen.getByRole("link", { name: "Font and sound lab" }));
    expect(await screen.findByRole("heading", { name: /Hero flashcards/ })).toBeTruthy();
    expect(document.querySelector(".phone-bezel")).toBeNull();
    expect(document.documentElement.dataset.theme).toBe("night");

    fireEvent.click(screen.getByRole("button", { name: "Audio Audition Bench" }));
    expect(await screen.findByText(/silent switch/i)).toBeTruthy();
    expect(await screen.findByRole("region", { name: "Starter Audio Pack" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Crisp Editorial Paper" }));
    expect(document.documentElement.dataset.theme).toBe("editorial");

    fireEvent.click(screen.getByRole("button", { name: "Font Specimen Lab" }));
    expect(screen.getByRole("heading", { name: /Hero flashcards/ })).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: "Back to No Mud, No Lotus" }));
    expect(await screen.findByRole("heading", { name: "No Mud, No Lotus" })).toBeTruthy();
    expect(document.documentElement.dataset.theme).toBe("night");
    expect(document.querySelector(".phone-bezel")).toBeTruthy();
  });

  it("records Lesson 1 after a reload and recommends Lesson 2", async () => {
    installFetch();
    await openHome();
    fireEvent.click(screen.getByRole("button", { name: /Lotus and forest/ }));
    expect(await screen.findByRole("button", { name: "Continue" })).toBeTruthy();
    for (let guard = 0; guard < 20; guard += 1) {
      const done = screen.queryByRole("button", { name: "Done" });
      if (done) {
        fireEvent.click(done);
        break;
      }
      fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    }

    expect(await screen.findByText("2 of 20 starter words unlocked")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Water, elephant, and a step/ }).textContent).toMatch(/Next/);
    expect(screen.getByRole("button", { name: /Lotus and forest/ }).textContent).toMatch(/Done/);

    cleanup();
    render(<App />);
    expect(await screen.findByText("2 of 20 starter words unlocked")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Water, elephant, and a step/ }).textContent).toMatch(/Next/);
  });

  it("sends an unknown lesson back home with a notice", async () => {
    installFetch();
    window.history.replaceState({}, "", "/lesson/missing");
    render(<App />);
    expect(await screen.findByText("That lesson is not on the starter path.")).toBeTruthy();
    expect(window.location.pathname).toBe("/");
  });

  it("fills a narrow viewport without the desktop bezel", async () => {
    window.innerWidth = 390;
    window.innerHeight = 844;
    installFetch();
    await openHome();
    expect(document.querySelector(".phone-bleed")).toBeTruthy();
    expect(document.querySelector(".phone-bezel")).toBeNull();
  });
});
