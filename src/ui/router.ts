import { useCallback, useEffect, useState } from "react";

export type AppRoute =
  | { name: "home" }
  | { name: "lesson"; lessonId: string }
  | { name: "lab" };

export function parseRoute(pathname: string): AppRoute {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/lab") return { name: "lab" };
  const match = /^\/lesson\/([^/]+)$/.exec(path);
  if (match) return { name: "lesson", lessonId: decodeURIComponent(match[1]) };
  return { name: "home" };
}

export function hrefFor(route: AppRoute): string {
  if (route.name === "lab") return "/lab";
  if (route.name === "lesson") return `/lesson/${encodeURIComponent(route.lessonId)}`;
  return "/";
}

export function useRoute(): { route: AppRoute; navigate: (route: AppRoute) => void } {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    const href = hrefFor(next);
    if (window.location.pathname !== href) {
      window.history.pushState({ href }, "", href);
    }
    setRoute(parseRoute(href));
  }, []);

  return { route, navigate };
}
