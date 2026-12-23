import { useEffect } from "react";
import { motion } from "motion/react";
import { Volume2 } from "lucide-react";
import SoundToggle from "../layout/SoundToggle";

/** Start silently if the visitor has not clicked by then. */
const GATE_SECONDS = 5;

interface IntroOverlayProps {
  phase: "loading" | "gate" | "playing";
  onStart: () => void;
  onSkip: () => void;
}

/** The buttons over the intro. The animation itself is in world/HomeSet. */
export default function IntroOverlay({ phase, onStart, onSkip }: IntroOverlayProps) {
  useEffect(() => {
    if (phase !== "gate") return;
    const timer = setTimeout(onStart, GATE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [phase, onStart]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onSkip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onSkip]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Intro: Chit Naing, Software Engineer"
      className="fixed inset-0 z-[100] select-none"
      exit={{ opacity: 0, pointerEvents: "none" }}
      transition={{ duration: 0.4 }}
    >
      {phase === "gate" && (
        <button
          type="button"
          autoFocus
          onClick={onStart}
          className="absolute inset-0 flex flex-col items-center justify-center gap-6 cursor-pointer outline-none group"
        >
          <motion.img
            src="/logos/cn-mark-white.png"
            alt=""
            className="h-16 w-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          />
          <span className="button-primary group-hover:scale-105 group-focus-visible:ring-2 ring-white">
            <Volume2 className="size-5" />
            Enter with sound
          </span>
          <span className="block w-40 h-0.5 rounded-full bg-white/10 overflow-hidden">
            <motion.span
              className="block h-full bg-primary origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: GATE_SECONDS, ease: "linear" }}
            />
          </span>
        </button>
      )}

      {phase === "playing" && <SoundToggle className="absolute top-5 left-5 bg-bg/60 border border-white/15" />}
      <button type="button" onClick={onSkip} className="button-quiet absolute top-5 right-5 bg-bg/60">
        Skip intro
      </button>
    </motion.div>
  );
}
