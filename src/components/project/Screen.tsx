import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Project } from "../../data/projects";
import { REDUCED_MOTION } from "../../lib/motion";
import { useCurrentSection } from "../../lib/router";
import { siteAudio } from "../../lib/siteAudio";
import { cn } from "../../lib/utils";

const SLIDE_MS = 2600;

/** What runs in a project's frame: a short cut of its demo, or its screenshots in turn. */
export default function Screen({ project, live }: { project: Project; live: boolean }) {
  const { slug, title, hasDemo, screenshots = [] } = project;
  return hasDemo ? (
    <Loop slug={slug} title={title} live={live} />
  ) : (
    <Slides title={title} shots={screenshots.map(({ src }) => src)} live={live} />
  );
}

function Loop({ slug, title, live }: { slug: string; title: string; live: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (live && !REDUCED_MOTION) video.current!.play().catch(() => {});
    else video.current!.pause();
  }, [live]);

  // Two clips can be on screen while one project covers the other: only the current one is heard.
  const audible = useSyncExternalStore(siteAudio.subscribe, siteAudio.isAudible);
  const heard = useCurrentSection() === slug && live && audible && !REDUCED_MOTION;
  useEffect(() => {
    if (!heard) return;
    const clip = video.current!;
    let sound: AudioBuffer | null = null;
    let stop = () => {};
    // The video leads: the sound starts again from its position whenever that jumps, as it does at each repeat.
    const follow = () => {
      stop();
      stop = sound && !clip.paused && clip.readyState > 2 ? siteAudio.play(sound, clip.currentTime) : () => {};
    };
    const wait = () => stop();
    let left = false;
    siteAudio
      .load(`/demos/${slug}-loop.m4a`)
      .then((loaded) => {
        if (left) return;
        sound = loaded;
        follow();
      })
      .catch(() => {}); // The clip stays silent.
    clip.addEventListener("playing", follow);
    clip.addEventListener("seeked", follow);
    clip.addEventListener("waiting", wait);
    clip.addEventListener("pause", wait);
    return () => {
      left = true;
      stop();
      clip.removeEventListener("playing", follow);
      clip.removeEventListener("seeked", follow);
      clip.removeEventListener("waiting", wait);
      clip.removeEventListener("pause", wait);
    };
  }, [heard, slug]);

  return (
    <video
      ref={video}
      // Nothing is downloaded until the project is on its way in.
      preload="none"
      src={`/demos/${slug}-loop.mp4`}
      poster={`/demos/${slug}.webp`}
      aria-label={`${title}, short clip`}
      muted
      loop
      playsInline
      className="size-full object-cover"
    />
  );
}

function Slides({ title, shots, live }: { title: string; shots: string[]; live: boolean }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!live || REDUCED_MOTION) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % shots.length), SLIDE_MS);
    return () => clearInterval(timer);
  }, [live, shots.length]);
  return (
    <div role="img" aria-label={`${title}, screenshots`} className="size-full">
      {shots.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className={cn(
            "absolute inset-0 size-full object-cover object-top transition-[opacity,scale] duration-700",
            i === active ? "opacity-100" : "opacity-0 scale-105",
          )}
        />
      ))}
    </div>
  );
}
