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
        "size-11 shrink-0 grid place-items-center rounded-full hover:bg-current/15 transition-colors cursor-pointer",
        className,
      )}
    >
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}
