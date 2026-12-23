/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import Chatbot from "./components/chat/Chatbot";
import IntroOverlay from "./components/intro/IntroOverlay";
import Navbar from "./components/layout/Navbar";
import { PAGES, useRoute, type PageId } from "./lib/router";
import { siteAudio } from "./lib/siteAudio";
import About from "./pages/About";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import World, { type Turn } from "./world/World";

/** Give up on the 3D scene and show plain pages if it has not loaded by then. */
const LOAD_TIMEOUT_MS = 8000;
/** The 3D scene drives page changes. If it stalls, the page changes anyway. */
const TURN_TIMEOUT_MS = 6000;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function supportsWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }> {
  declare props: { onError: () => void; children: ReactNode };
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const position = (page: PageId) => PAGES.findIndex(({ id }) => id === page);

export default function App() {
  const route = useRoute();
  const [scene, setScene] = useState(supportsWebGL);
  /** The page on screen. It follows the route once the transition reaches its middle. */
  const [page, setPage] = useState(route.page);
  const [turn, setTurn] = useState<Turn | null>(null);
  // The intro only plays on the front page, and never for visitors who asked for less motion.
  const [intro, setIntro] = useState<"loading" | "gate" | "playing" | "done">(() =>
    scene && route.page === "home" && !reducedMotion() ? "loading" : "done",
  );

  const introDone = intro === "done";
  const handleReady = useCallback(
    () => setIntro((now) => (now !== "loading" ? now : siteAudio.audible ? "playing" : "gate")),
    [],
  );
  const startIntro = useCallback(() => setIntro((now) => (now === "gate" ? "playing" : now)), []);
  const finishIntro = useCallback(() => setIntro("done"), []);
  const swap = useCallback(() => turn && setPage(turn.to), [turn]);
  const endTurn = useCallback(() => setTurn(null), []);
  const dropScene = useCallback(() => {
    setScene(false);
    setIntro("done");
    setTurn(null);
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

  // Going to another page starts a transition, or simply swaps when there is nothing to animate.
  useEffect(() => {
    if (turn || route.page === page) return;
    if (!scene || !introDone || reducedMotion()) {
      setPage(route.page);
      return;
    }
    setTurn({
      from: page,
      to: route.page,
      direction: position(route.page) > position(page) ? 1 : -1,
      title: PAGES[position(route.page)].label.toUpperCase(),
    });
  }, [route.page, page, turn, scene, introDone]);

  useEffect(() => {
    if (!turn) return;
    const timer = setTimeout(() => {
      setPage(turn.to);
      setTurn(null);
    }, TURN_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [turn]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.title = PAGES[position(page)].title;
  }, [page]);

  const leaving = turn !== null && turn.to !== page;

  return (
    <div className="relative min-h-svh bg-bg">
      {scene && (
        <SceneBoundary onError={dropScene}>
          <World
            introPlaying={intro === "playing"}
            introDone={introDone}
            page={page}
            turn={turn}
            onReady={handleReady}
            onIntroDone={finishIntro}
            onSwap={swap}
            onTurnDone={endTurn}
          />
        </SceneBoundary>
      )}

      <Navbar page={turn?.to ?? page} visible={introDone} />

      <AnimatePresence>
        {intro !== "done" && (
          <IntroOverlay phase={intro} onStart={startIntro} onSkip={finishIntro} />
        )}
      </AnimatePresence>

      {introDone && (
        <PageStage key={page} leaving={leaving} direction={turn?.direction ?? 0}>
          {page === "home" && <Home sceneless={!scene} />}
          {page === "about" && <About />}
          {page === "projects" && <Projects slug={route.page === "projects" ? route.slug : undefined} />}
          {page === "skills" && <Skills />}
        </PageStage>
      )}

      {introDone && <Chatbot />}
    </div>
  );
}

/** Flies a page in from the distance and, when it is left, on past the viewer. */
function PageStage({ leaving, direction, children }: { leaving: boolean; direction: number; children: ReactNode }) {
  // Pages can be long, so they turn around the middle of the window rather than their own.
  const [entered] = useState(direction);
  const origin = `50% ${window.scrollY + window.innerHeight / 2}px`;
  const still = reducedMotion() || (!entered && !leaving);
  return (
    <div className="relative z-10 overflow-x-clip" inert={leaving}>
      <motion.div
        style={{ transformPerspective: 1100, transformOrigin: leaving ? origin : "50% 50vh" }}
        initial={still ? { opacity: 0 } : { opacity: 0, z: -900 * entered, rotateX: 14, rotateY: entered * 8 }}
        animate={
          leaving
            ? { opacity: 0, z: 500 * direction, rotateX: -12, rotateY: direction * -10 }
            : { opacity: 1, z: 0, rotateX: 0, rotateY: 0, transitionEnd: { transform: "none" } }
        }
        transition={leaving ? { duration: 0.4, ease: "easeIn" } : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
