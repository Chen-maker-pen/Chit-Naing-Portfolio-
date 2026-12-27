import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowDown, Bot, Box, Code2, Layers, Smartphone } from "lucide-react";
import PageLink from "../components/ui/PageLink";
import SocialLinks from "../components/ui/SocialLinks";
import { fields, profile } from "../data/profile";
import { REDUCED_MOTION, useScrollStyle } from "../lib/motion";
import HeroScene from "../world/HeroScene";
import { getLayout } from "../world/layout";
import { SceneBoundary } from "./SceneBoundary";

const icons = [Code2, Layers, Smartphone, Bot, Box];

interface HeroProps {
  /** False without WebGL: plain words and the photo take the place of the 3D scene. */
  scene: boolean;
  introPlaying: boolean;
  introDone: boolean;
  onReady: () => void;
  onIntroDone: () => void;
  onSceneError: () => void;
}

export default function Hero({ scene, introDone, onSceneError, ...intro }: HeroProps) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [near, setNear] = useState(true);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const layout = useMemo(() => getLayout(size.width, size.height), [size]);

  useEffect(() => {
    const resize = new ResizeObserver(([{ contentRect }]) =>
      setSize({ width: contentRect.width, height: contentRect.height }),
    );
    resize.observe(stage.current!);
    // The 3D scene only draws while it can be seen.
    const view = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting));
    view.observe(section.current!);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  // By this point of the dive the O has filled the window with the paper of the next section.
  const dive = useScrollStyle(scrollYProgress, [0, 1], [0, REDUCED_MOTION ? 0 : 0.7]);
  const copyOpacity = useScrollStyle(scrollYProgress, [0, 0.16], [1, 0]);
  const copyY = useScrollStyle(scrollYProgress, [0, 0.2], [0, -70]);
  const diving = scene && !REDUCED_MOTION;

  return (
    <section ref={section} id="home" className="relative bg-padauk" style={diving ? { height: "235lvh" } : undefined}>
      <div ref={stage} className="sticky top-0 h-lvh overflow-clip">
        <h1 className="sr-only">Chit Naing, Software Engineer</h1>
        {scene ? (
          <SceneBoundary onError={onSceneError}>
            <HeroScene active={near} introDone={introDone} scroll={dive} {...intro} />
          </SceneBoundary>
        ) : (
          <FlatHero />
        )}

        {introDone && (
          <motion.div style={diving ? { opacity: copyOpacity, y: copyY } : undefined} className="absolute inset-x-0 top-0 h-svh pointer-events-none">
            <div
              className="absolute left-1/2 -translate-x-1/2 px-5 wide:px-0 not-wide:bottom-5 flex flex-col items-center gap-3 wide:gap-6 wide:flex-row wide:items-start wide:justify-between"
              style={{ top: layout.wide ? layout.copyTop : undefined, width: layout.copyWidth }}
            >
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="wide:w-[31%] text-center wide:text-left"
              >
                <p className="font-bold text-lg not-wide:sr-only 2xl:wide:text-2xl">Hello, I'm</p>
                <p className="display inline-block text-[2.75rem] not-wide:short:text-4xl wide:text-[length:min(5vw,9lvh)] not-wide:bg-ink not-wide:text-padauk not-wide:px-4 not-wide:py-2 whitespace-nowrap">
                  {profile.name}
                </p>
                <SocialLinks className="pointer-events-auto mt-3 wide:mt-5 justify-center wide:justify-start not-wide:[&_a]:bg-padauk" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="wide:w-[29%] flex flex-col items-center wide:items-start gap-3 wide:gap-[min(2lvh,1.25rem)]"
              >
                <ul className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-1 wide:flex-col wide:gap-[min(1lvh,0.6rem)] not-wide:bg-padauk not-wide:px-3 not-wide:py-2 not-wide:rounded-2xl">
                  {fields.map((field, i) => {
                    const Icon = icons[i];
                    return (
                      <li
                        key={field}
                        className="flex items-center gap-2 wide:gap-3 font-bold text-[0.8125rem] sm:text-base wide:text-[length:clamp(0.8rem,min(1.5vw,2.7lvh),1.9rem)] leading-tight"
                      >
                        <Icon className="size-[1.15em] shrink-0 not-wide:hidden" strokeWidth={2.5} />
                        {field}
                      </li>
                    );
                  })}
                </ul>
                <PageLink href="/projects" className="button-solid pointer-events-auto group not-wide:short:hidden">
                  See my work
                  <ArrowDown className="size-5 transition-transform group-hover:translate-y-1" />
                </PageLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function FlatHero() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <p className="display absolute inset-x-0 top-20 text-center text-[13.5vw] wide:text-[length:min(13vw,24lvh)] leading-[0.86]">
        SOFTWARE
        <br />
        ENGINEER
      </p>
      <img
        src="/profile/chit-naing-waist-up.webp"
        alt=""
        className="absolute left-1/2 -translate-x-1/2 bottom-0 max-w-none h-[68lvh] wide:h-[88lvh]"
      />
    </div>
  );
}
