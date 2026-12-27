import { useRef } from "react";
import { motion, useScroll, type MotionValue } from "motion/react";
import { Mail } from "lucide-react";
import SocialLinks from "../components/ui/SocialLinks";
import { profile } from "../data/profile";
import { REDUCED_MOTION, useScrollStyle } from "../lib/motion";

const LINES = ["Got an idea?", "Let's build it."];

/** Lies still underneath the page: the skills slide off it. */
export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end end"] });
  let index = 0;
  return (
    <section ref={section} id="contact" className="relative z-10 h-lvh [clip-path:inset(0)]">
      <div className="fixed inset-0 h-lvh bg-padauk">
        <div className="h-svh px-5 md:px-10 pt-24 pb-6 md:pb-10 flex flex-col">
          <h2 className="display my-auto text-[length:min(13.2vw,24svh)] !leading-[0.9] [perspective:1200px]">
            <span className="sr-only">{LINES.join(" ")}</span>
            {LINES.map((line) => (
              <span key={line} aria-hidden="true" className="block whitespace-pre">
                {[...line].map((char) => (
                  <Letter key={index} char={char} order={index++} progress={scrollYProgress} />
                ))}
              </span>
            ))}
          </h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 pr-20">
            <a href={`mailto:${profile.email}`} className="button-solid md:text-xl md:min-h-16 md:px-8">
              <Mail className="size-6" />
              {profile.email}
            </a>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}

function Letter({ char, order, progress }: { char: string; order: number; progress: MotionValue<number> }) {
  const start = 0.3 + order * 0.017;
  const rotateX = useScrollStyle(progress, [start, start + 0.24], [-95, 0]);
  const y = useScrollStyle(progress, [start, start + 0.24], ["60%", "0%"]);
  return (
    <motion.span className="inline-block" style={REDUCED_MOTION ? undefined : { rotateX, y, transformOrigin: "50% 100%" }}>
      {char}
    </motion.span>
  );
}
