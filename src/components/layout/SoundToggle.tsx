import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { siteAudio } from "../../lib/siteAudio";
import { cn } from "../../lib/utils";

export default function SoundToggle({ className }: { className?: string }) {
  const on = useSyncExternalStore(siteAudio.subscribe, siteAudio.isAudible);
  const toggle = () => {
    if (on) siteAudio.setMuted(true);
    else void siteAudio.turnOn().then(() => siteAudio.tap());
  };
  return (
    <button
      type="button"
      // The site-wide "first press turns sound on" must not undo this button.
      data-sound-toggle
      onClick={toggle}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      title={on ? "Turn sound off" : "Turn sound on"}
      className={cn(
        "size-11 shrink-0 grid place-items-center rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer",
        className,
      )}
    >
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}
