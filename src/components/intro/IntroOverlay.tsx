import { useEffect } from "react";
import { motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { siteAudio } from "../../lib/siteAudio";
import SoundToggle from "../layout/SoundToggle";

/** Start anyway if the browser has not switched the sound on by then. */
const SOUND_TIMEOUT_MS = 1000;

interface IntroOverlayProps {
  phase: "loading" | "gate" | "playing";
  onStart: () => void;
  onSkip: () => void;
}

/** The buttons over the intro. The animation itself is in world/HomeSet. */
export default function IntroOverlay({ phase, onStart, onSkip }: IntroOverlayProps) {
  // The intro waits for a press: browsers keep a page silent until there has been one.
  const enterWithSound = () => {
    const timeout = new Promise((resolve) => setTimeout(resolve, SOUND_TIMEOUT_MS));
    void Promise.race([siteAudio.turnOn(), timeout]).then(onStart);
  };
  const enterSilently = () => {
    siteAudio.setMuted(true);
    onStart();
  };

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
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
          <motion.img
            src="/logos/cn-mark-white.png"
            alt=""
            className="h-16 w-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          />
          <button type="button" autoFocus onClick={enterWithSound} className="button-primary hover:scale-105 focus-visible:ring-2 ring-white">
            <Volume2 className="size-5" />
            Enter with sound
          </button>
          <button type="button" data-sound-toggle onClick={enterSilently} className="button-quiet border-transparent">
            Enter without sound
          </button>
        </div>
      )}

      {phase === "playing" && <SoundToggle className="absolute top-5 left-5 bg-bg/60 border border-white/15" />}
      <button type="button" onClick={onSkip} className="button-quiet absolute top-5 right-5 bg-bg/60">
        Skip intro
      </button>
    </motion.div>
  );
}
