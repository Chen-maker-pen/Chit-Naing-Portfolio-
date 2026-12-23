import { useEffect, useState } from "react";

export const PAGES = [
  { id: "home", path: "/", label: "Home", title: "Chit Naing | Software Engineer" },
  { id: "about", path: "/about", label: "About me", title: "About me | Chit Naing" },
  { id: "projects", path: "/projects", label: "Projects", title: "Projects | Chit Naing" },
  { id: "skills", path: "/skills", label: "Skills", title: "Skills | Chit Naing" },
] as const;

export type PageId = (typeof PAGES)[number]["id"];

export interface Route {
  page: PageId;
  /** The project in /projects/<slug>. */
  slug?: string;
}

function parse(): Route {
  // Links to the sections of the old one-page site still lead somewhere sensible.
  const [first, slug] = (window.location.pathname.slice(1) || window.location.hash.slice(1)).split("/");
  const page = first === "education" || first === "contact" ? "about" : PAGES.find((p) => p.id === first)?.id;
  return { page: page ?? "home", slug: page === "projects" ? slug || undefined : undefined };
}

const CHANGED = "site:navigate";

export function navigate(path: string) {
  if (path === window.location.pathname && !window.location.hash) return;
  window.history.pushState(null, "", path);
  window.dispatchEvent(new Event(CHANGED));
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const update = () => setRoute(parse());
    window.addEventListener("popstate", update);
    window.addEventListener(CHANGED, update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener(CHANGED, update);
    };
  }, []);
  return route;
}
