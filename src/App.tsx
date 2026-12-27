/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import Lenis from "lenis";
import Chatbot from "./components/chat/Chatbot";
import IntroOverlay from "./components/intro/IntroOverlay";
import Navbar from "./components/layout/Navbar";
import { REDUCED_MOTION } from "./lib/motion";
import { SECTIONS, scrollToSection, sectionFromAddress, setCurrentSection, setScroller, setSectionUnderMenu } from "./lib/router";
import { siteAudio } from "./lib/siteAudio";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

/** Give up on the 3D scene and show the plain page if it has not loaded by then. */
const LOAD_TIMEOUT_MS = 8000;
const MENU_MIDDLE_PX = 36;

function supportsWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

export default function App() {
  const [scene, setScene] = useState(supportsWebGL);
  // The intro only plays on the front page, and never for visitors who asked for less motion.
  const [intro, setIntro] = useState<"loading" | "gate" | "playing" | "done">(() =>
    scene && sectionFromAddress() === "home" && !REDUCED_MOTION ? "loading" : "done",
  );
  const introDone = intro === "done";
  const lenis = useRef<Lenis | null>(null);

  const handleReady = useCallback(
    () => setIntro((now) => (now !== "loading" ? now : siteAudio.audible ? "playing" : "gate")),
    [],
  );
  const startIntro = useCallback(() => setIntro((now) => (now === "gate" ? "playing" : now)), []);
  const finishIntro = useCallback(() => setIntro("done"), []);
  const dropScene = useCallback(() => {
    setScene(false);
    setIntro("done");
  }, []);

  // Browsers only allow sound after a press, so the first one anywhere switches it on.
  useEffect(() => {
    const unlock = (event: Event) => {
      if (event.target instanceof Element && event.target.closest("[data-sound-toggle]")) return;
      void siteAudio.unlock();
    };
    // Browsers differ in which of these they accept as a press.
    const presses = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    presses.forEach((press) => window.addEventListener(press, unlock, true));
    return () => presses.forEach((press) => window.removeEventListener(press, unlock, true));
  }, []);

  useEffect(() => {
    if (intro !== "loading") return;
    const timer = setTimeout(dropScene, LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [intro, dropScene]);

  // Smooth scrolling, the address bar, and the browser's back button.
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    if (!REDUCED_MOTION) {
      lenis.current = new Lenis({ autoRaf: true, lerp: 0.11 });
      setScroller(lenis.current);
    }
    const start = sectionFromAddress();
    const land = () => scrollToSection(start, true);
    // Once more when the fonts have changed the length of the page.
    if (start !== "home") {
      land();
      void document.fonts.ready.then(land);
    } else window.scrollTo(0, 0);

    const track = () => {
      const tops = SECTIONS.map(({ id }) => ({ id, top: document.getElementById(id)!.getBoundingClientRect().top }));
      const at = (y: number) => tops.filter(({ top }) => top <= y).pop()?.id ?? "home";
      setCurrentSection(at(window.innerHeight / 2));
      setSectionUnderMenu(at(MENU_MIDDLE_PX));
    };
    const back = () => scrollToSection(sectionFromAddress());
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("popstate", back);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("popstate", back);
      setScroller(null);
      lenis.current?.destroy();
    };
  }, []);

  // The page stays put until the intro is over.
  useEffect(() => {
    document.documentElement.style.overflow = introDone ? "" : "hidden";
    if (introDone) lenis.current?.start();
    else lenis.current?.stop();
  }, [introDone]);

  return (
    <>
      <Navbar visible={introDone} />
      <AnimatePresence>
        {intro !== "done" && <IntroOverlay phase={intro} onStart={startIntro} onSkip={finishIntro} />}
      </AnimatePresence>
      <main>
        <Hero
          scene={scene}
          introPlaying={intro === "playing"}
          introDone={introDone}
          onReady={handleReady}
          onIntroDone={finishIntro}
          onSceneError={dropScene}
        />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      {introDone && <Chatbot />}
    </>
  );
}
