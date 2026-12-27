import { useSyncExternalStore } from "react";
import type Lenis from "lenis";
import { projects } from "../data/projects";

/** The parts of the page in scroll order. Each has its own address, so any of them can be linked to. */
export const SECTIONS = [
  { id: "home", path: "/", label: "Home", title: "Chit Naing | Software Engineer" },
  { id: "about", path: "/about", label: "About", title: "About me | Chit Naing" },
  { id: "projects", path: "/projects", label: "Projects", title: "Projects | Chit Naing" },
  ...projects.map(({ slug, title }) => ({ id: slug, path: `/projects/${slug}`, label: title, title: `${title} | Chit Naing` })),
  { id: "skills", path: "/skills", label: "Skills", title: "Skills | Chit Naing" },
  { id: "contact", path: "/contact", label: "Contact", title: "Contact | Chit Naing" },
];

/** The menu: everything but the front page and the single projects. */
export const MENU = SECTIONS.filter(({ path }) => path !== "/" && path.lastIndexOf("/") === 0);

export function sectionFromAddress() {
  // Links to the sections of the old one-page site still lead somewhere sensible.
  const path = window.location.pathname.replace(/\/$/, "") || (window.location.hash && `/${window.location.hash.slice(1)}`) || "/";
  if (path === "/education" || path === "/services") return "about";
  return SECTIONS.find((section) => section.path === path)?.id ?? "home";
}

let current = sectionFromAddress();
let underMenu = current;
document.title = SECTIONS.find(({ id }) => id === current)!.title;
let lenis: Lenis | null = null;
const listeners = new Set<() => void>();

export const setScroller = (scroller: Lenis | null) => {
  lenis = scroller;
};

/** Where to scroll to so that a section has finished arriving. */
function restingPlace(id: string) {
  const element = document.getElementById(id);
  if (!element) return 0;
  const past = Number(element.dataset.rest ?? 0) * window.innerHeight;
  return element.getBoundingClientRect().top + window.scrollY + past;
}

export function scrollToSection(id: string, instant = false) {
  const top = restingPlace(id);
  if (lenis && !instant) {
    // Far away takes longer, but never long enough to be a wait.
    const screens = Math.abs(top - window.scrollY) / window.innerHeight;
    lenis.scrollTo(top, { duration: Math.min(2.6, 1 + screens * 0.12), force: true });
  } else if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "instant" });
}

/** Goes to an address of this site by scrolling there. */
export function navigate(path: string) {
  const section = SECTIONS.find((item) => item.path === path);
  if (!section) return;
  if (path !== window.location.pathname) window.history.pushState(null, "", path);
  scrollToSection(section.id);
}

/** Called while scrolling: the section that is behind the menu, which has to stand out against it. */
export function setSectionUnderMenu(id: string) {
  if (id === underMenu) return;
  underMenu = id;
  listeners.forEach((listener) => listener());
}

/** Called while scrolling: keeps the address and the tab title in step with what is on screen. */
export function setCurrentSection(id: string) {
  if (id === current) return;
  current = id;
  const section = SECTIONS.find((item) => item.id === id)!;
  window.history.replaceState(null, "", section.path);
  document.title = section.title;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useCurrentSection = () => useSyncExternalStore(subscribe, () => current);
export const useSectionUnderMenu = () => useSyncExternalStore(subscribe, () => underMenu);
