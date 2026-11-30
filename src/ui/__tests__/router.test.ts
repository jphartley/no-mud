import { act, createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { hrefFor, parseRoute, useRoute } from "../router";

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
});

function Harness() {
  const { route, navigate } = useRoute();
  const label = route.name === "lesson" ? `lesson:${route.lessonId}` : route.name;
  return createElement(
    "div",
    null,
    createElement("p", null, label),
    createElement(
      "button",
      { type: "button", onClick: () => navigate({ name: "lesson", lessonId: "starter-01" }) },
      "Open lesson",
    ),
    createElement("button", { type: "button", onClick: () => navigate({ name: "lab" }) }, "Open lab"),
    createElement("button", { type: "button", onClick: () => navigate({ name: "home" }) }, "Open home"),
  );
}

describe("router", () => {
  it("parses home, lesson, and lab paths", () => {
    expect(parseRoute("/")).toEqual({ name: "home" });
    expect(parseRoute("/lab/")).toEqual({ name: "lab" });
    expect(parseRoute("/lesson/starter-01")).toEqual({ name: "lesson", lessonId: "starter-01" });
    expect(parseRoute("/somewhere-else")).toEqual({ name: "home" });
    expect(hrefFor({ name: "home" })).toBe("/");
    expect(hrefFor({ name: "lab" })).toBe("/lab");
    expect(hrefFor({ name: "lesson", lessonId: "starter-01" })).toBe("/lesson/starter-01");
  });

  it("updates history and follows popstate", () => {
    window.history.replaceState({}, "", "/");
    render(createElement(Harness));
    expect(screen.getByText("home")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Open lesson" }));
    expect(screen.getByText("lesson:starter-01")).toBeTruthy();
    expect(window.location.pathname).toBe("/lesson/starter-01");

    fireEvent.click(screen.getByRole("button", { name: "Open lab" }));
    expect(window.location.pathname).toBe("/lab");
    expect(screen.getByText("lab")).toBeTruthy();

    act(() => {
      window.history.pushState({}, "", "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(screen.getByText("home")).toBeTruthy();
    expect(window.location.pathname).toBe("/");
  });
});
