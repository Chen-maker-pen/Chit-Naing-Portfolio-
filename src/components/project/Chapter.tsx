import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Github, ListTree, Play } from "lucide-react";
import type { Project } from "../../data/projects";
import { REDUCED_MOTION, useScrollStyle } from "../../lib/motion";
import { siteAudio } from "../../lib/siteAudio";
import { cn } from "../../lib/utils";
import { INK, PAPER } from "../../theme";
import { DetailsDialog, DemoDialog } from "./Dialogs";
import Screen from "./Screen";

/*
 * A chapter is three windows tall and the next one starts in its last third, so in thirds of the scroll:
 * it swings up over the previous project with its video filling the window, then the video
 * folds back into its place beside the words, then the next project covers it.
 */
const ENTERED = 1 / 3;
const SETTLED = 0.52;
const COVERED = 2 / 3;

const smooth = (x: number) => x * x * (3 - 2 * x);

export default function Chapter({ project, order }: { project: Project; order: number }) {
  const { title, summary, tags, liveUrl, githubUrl, hasDemo, colour, slug } = project;
  const section = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState<"demo" | "details" | null>(null);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start end", "end end"] });

  // What it takes to blow the video up from its place to the whole window.
  const fill = useMotionValue({ x: 0, y: 0, scale: 1 });
  useLayoutEffect(() => {
    const measure = () => {
      const { offsetWidth: width, offsetHeight: height } = slot.current!;
      let x = width / 2;
      let y = height / 2;
      for (let node: HTMLElement | null = slot.current; node && node !== section.current; node = node.offsetParent as HTMLElement | null) {
        if (node.dataset.panel !== undefined) break;
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      const panel = section.current!.querySelector<HTMLElement>("[data-panel]")!;
      fill.set({
        x: panel.offsetWidth / 2 - x,
        y: panel.offsetHeight / 2 - y,
        scale: Math.max(panel.offsetWidth / width, panel.offsetHeight / height) * 1.01,
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(slot.current!);
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, [fill]);

  const panel = useTransform(p, (v) => {
    const arriving = 1 - Math.min(1, v / ENTERED);
    const leaving = Math.max(0, (v - COVERED) / (1 - COVERED));
    return `perspective(1300px) rotateX(${arriving * -32 - leaving * -9}deg) scale(${1 - arriving * 0.2 - leaving * 0.12})`;
  });
  const radius = useScrollStyle(p, [0, ENTERED * 0.7, ENTERED, COVERED, COVERED + 0.05], [56, 40, 0, 0, 32]);
  const shade = useScrollStyle(p, [COVERED, 1], [0, 0.65]);
  const settle = useTransform(p, (v) => smooth(Math.min(1, Math.max(0, (v - ENTERED) / (SETTLED - ENTERED)))));
  const screen = useTransform(() => {
    const { x, y, scale } = fill.get();
    const out = 1 - settle.get();
    const swing = Math.sin(settle.get() * Math.PI);
    return `perspective(1600px) translate3d(${x * out}px, ${y * out}px, 0) scale(${1 + (scale - 1) * out}) rotateY(${swing * -24}deg) rotateX(${swing * 7}deg)`;
  });
  const screenRadius = useScrollStyle(settle, [0, 1], [0, 24]);
  const words = useScrollStyle(settle, [0.55, 1], [0, 1]);
  const wordsY = useScrollStyle(settle, [0.55, 1], [60, 0]);

  useMotionValueEvent(p, "change", (v) => {
    setLive(v > 0.02 && v < 0.99);
    const before = p.getPrevious() ?? v;
    if (before < ENTERED !== v < ENTERED && Math.abs(v - before) < 0.2) siteAudio.flip(v > before ? 1 : -1);
  });

  const moving = !REDUCED_MOTION;
  const light = colour.text === "light";

  return (
    <article
      ref={section}
      id={slug}
      data-rest={moving ? 0.68 : 0}
      aria-label={title}
      className={cn("relative", moving ? "h-[300lvh] -mt-[100lvh]" : "min-h-svh")}
      style={{ zIndex: order + 1 }}
    >
      <div className={cn("h-lvh overflow-clip", moving && "sticky top-0")}>
        <motion.div
          data-panel
          className={cn("absolute inset-0 overflow-hidden", light && "on-dark")}
          style={{
            backgroundColor: colour.background,
            color: light ? PAPER : INK,
            transformOrigin: "50% 0%",
            ...(moving && { transform: panel, borderRadius: radius }),
          }}
        >
          <div className="h-svh px-5 pt-18 pb-5 split:pl-[4vw] split:pr-20 split:py-24 short:split:pt-16 short:split:pb-3 flex flex-col split:grid split:grid-cols-[minmax(18rem,1fr)_minmax(0,1.9fr)] split:gap-[3.5vw] split:items-center">
            <div className="relative order-2 mt-6 short:mt-3 split:order-none split:mt-0 flex flex-col">
              {/* In the panel's own colour: a label on the video while it fills the window, invisible once it has folded back. */}
              <h3
                className="display relative z-20 self-start -ml-3 px-3 py-2 rounded-xl text-[2.35rem] sm:text-5xl split:text-[length:clamp(2.25rem,4.1vw,5rem)] short:text-[1.75rem] short:py-1"
                style={{ backgroundColor: colour.background }}
              >
                {title}
              </h3>
              <motion.div style={moving ? { opacity: words, y: wordsY } : undefined} className="relative z-0">
                <p className="mt-3 split:mt-5 text-lg split:text-[length:clamp(1.05rem,1.45vw,1.6rem)] font-semibold leading-snug text-pretty short:mt-1.5 short:text-base">{summary}</p>
                <div className="mt-5 split:mt-8 short:mt-3 flex flex-wrap gap-2.5">
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="button-solid">
                      Try it live <ArrowUpRight className="size-5" />
                    </a>
                  )}
                  {hasDemo && (
                    <button type="button" onClick={() => setOpen("demo")} className={liveUrl ? "button-line" : "button-solid"}>
                      <Play className="size-5" /> Watch the demo
                    </button>
                  )}
                  <button type="button" onClick={() => setOpen("details")} className="button-line">
                    <ListTree className="size-5" /> How it works
                  </button>
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="button-line">
                    <Github className="size-5" /> <span className="not-split:sr-only short:sr-only">Code</span>
                  </a>
                </div>
                <p className="mt-5 split:mt-8 font-semibold opacity-80 short:hidden">{tags.join(", ")}</p>
              </motion.div>
            </div>

            <div ref={slot} className="relative z-10 order-1 split:order-none w-full aspect-video shrink-0">
              <motion.div
                className="absolute inset-0 overflow-hidden bg-ink"
                style={moving ? { transform: screen, borderRadius: screenRadius } : { borderRadius: 24 }}
              >
                <Screen project={project} live={live && !open} />
              </motion.div>
            </div>
          </div>
          {moving && <motion.div style={{ opacity: shade }} className="absolute inset-0 z-30 bg-ink pointer-events-none" />}
        </motion.div>
      </div>
      {open === "demo" && <DemoDialog project={project} onClose={() => setOpen(null)} />}
      {open === "details" && <DetailsDialog project={project} onClose={() => setOpen(null)} />}
    </article>
  );
}
