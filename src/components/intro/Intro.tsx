import { Component, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import IntroScene from "./IntroScene";
import { IntroAudio } from "./introAudio";
import { EXIT_FADE } from "./timeline";

/** Start silently if the visitor has not clicked by then. */
const GATE_SECONDS = 5;
/** Give up and show the site if the scene has not loaded by then. */
const LOAD_TIMEOUT_MS = 8000;

/** The intro is skipped for links to a section, reduced motion, and browsers without WebGL. */
export function shouldPlayIntro() {
  if (window.location.hash) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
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

type Phase = "loading" | "gate" | "playing" | "leaving";

interface IntroProps {
  /** The intro starts to fade: the site underneath can come alive. */
  onReveal: () => void;
  /** The intro is fully gone and can be unmounted. */
  onDone: () => void;
}

export default function Intro({ onReveal, onDone }: IntroProps) {
  const [phase, setPhase] = useState<Phase>("loading");
  const [showName, setShowName] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audio = useRef<IntroAudio | null>(null);

  useEffect(() => {
    const instance = new IntroAudio();
    audio.current = instance;
    return () => {
      instance.dispose();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    const { style } = document.documentElement;
    const previous = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previous;
    };
  }, []);

  const handleReady = useCallback(() => {
    // Some browsers already allow sound for returning visitors; they need no gate.
    const audible = audio.current?.audible ?? false;
    setSoundOn(audible);
    setPhase((current) => (current === "loading" ? (audible ? "playing" : "gate") : current));
  }, []);
  const handleName = useCallback(() => setShowName(true), []);
  const leave = useCallback(() => setPhase("leaving"), []);

  const enableSound = useCallback(async () => {
    audio.current?.setMuted(false);
    setSoundOn((await audio.current?.unlock()) ?? false);
  }, []);

  const start = useCallback(() => {
    void enableSound();
    setPhase((current) => (current === "gate" ? "playing" : current));
  }, [enableSound]);

  const toggleSound = () => {
    if (soundOn) {
      audio.current?.setMuted(true);
      setSoundOn(false);
    } else {
      void enableSound();
    }
  };

  useEffect(() => {
    if (phase === "loading") {
      const timer = setTimeout(leave, LOAD_TIMEOUT_MS);
      return () => clearTimeout(timer);
    }
    if (phase === "gate") {
      const timer = setTimeout(() => setPhase("playing"), GATE_SECONDS * 1000);
      return () => clearTimeout(timer);
    }
    if (phase === "leaving") {
      onReveal();
      audio.current?.fadeOut(EXIT_FADE);
      const timer = setTimeout(onDone, EXIT_FADE * 1000);
      return () => clearTimeout(timer);
    }
  }, [phase, leave, onReveal, onDone]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [leave]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Intro: Chit Naing, Software Engineer"
      className="fixed inset-0 z-[100] bg-bg overflow-hidden select-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: EXIT_FADE, ease: "easeInOut" }}
      style={{ pointerEvents: phase === "leaving" ? "none" : "auto" }}
    >
      <SceneBoundary onError={leave}>
        <Suspense fallback={null}>
          <IntroScene
            playing={phase === "playing" || phase === "leaving"}
            audio={audio}
            onReady={handleReady}
            onName={handleName}
            onExit={leave}
          />
        </Suspense>
      </SceneBoundary>

      {phase === "gate" && (
        <button
          type="button"
          autoFocus
          onClick={start}
          className="absolute inset-0 flex flex-col items-center justify-center gap-6 cursor-pointer outline-none group"
        >
          <motion.img
            src="/logos/cn-mark-white.png"
            alt=""
            className="h-16 w-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          />
          <span className="px-8 py-4 rounded-xl bg-primary text-white font-bold text-sm flex items-center gap-3 shadow-[0_0_30px_rgba(139,92,246,0.5)] group-hover:scale-105 group-focus-visible:ring-2 ring-white transition-transform">
            <Volume2 className="w-4 h-4" />
            Enter with sound
          </span>
          <span className="block w-40 h-px bg-white/10 overflow-hidden">
            <motion.span
              className="block h-full bg-primary origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: GATE_SECONDS, ease: "linear" }}
            />
          </span>
        </button>
      )}

      <motion.div
        className="absolute inset-x-0 bottom-0 pt-24 pb-[7vh] text-center pointer-events-none bg-gradient-to-t from-bg via-bg/80 to-transparent wide:bg-none wide:left-[7vw] wide:right-auto wide:pb-[13vh] wide:text-left"
        initial={{ opacity: 0, y: 24 }}
        animate={showName ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-violet-300 mb-2">Hello, I'm</p>
        <p className="font-display font-extrabold text-5xl md:text-7xl wide:text-[5vw] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
          Chit Naing
        </p>
      </motion.div>

      {phase === "playing" && (
        <button
          type="button"
          onClick={toggleSound}
          className="absolute top-5 left-5 h-11 px-4 rounded-xl glass flex items-center gap-2 text-sm text-white/80 hover:text-white cursor-pointer"
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          {soundOn ? "Mute" : "Turn on sound"}
        </button>
      )}
      {phase !== "leaving" && (
        <button
          type="button"
          onClick={leave}
          className="absolute top-5 right-5 h-11 px-5 rounded-xl glass text-sm text-white/80 hover:text-white cursor-pointer"
        >
          Skip intro
        </button>
      )}
    </motion.div>
  );
}
