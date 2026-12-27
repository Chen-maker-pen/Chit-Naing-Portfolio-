import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { Bot, Clapperboard, Database, FlaskConical, Mic, ScanText, SearchCheck } from "lucide-react";
import { skillGroups, type Skill } from "../data/skills";
import { REDUCED_MOTION, useScrollStyle } from "../lib/motion";
import { siteAudio } from "../lib/siteAudio";

const icons = {
  bot: Bot,
  clapperboard: Clapperboard,
  database: Database,
  flask: FlaskConical,
  mic: Mic,
  scan: ScanText,
  search: SearchCheck,
};

/** Slides over the last project. */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-20 bg-paper rounded-t-[2.5rem] md:rounded-t-[4rem]"
      style={{ marginTop: REDUCED_MOTION ? undefined : "-100lvh" }}
    >
      <div className="mx-auto max-w-[90rem] px-5 md:px-10 pt-24 md:pt-36 pb-28 md:pb-44">
        <h2 className="display text-[3.4rem] sm:text-8xl xl:text-[8.5rem]">Skills</h2>
        <p className="mt-5 text-xl md:text-2xl font-semibold max-w-[40ch]">The languages and tools I use in my projects and at work.</p>
        <div className="mt-14 md:mt-24">
          {skillGroups.map((group) => (
            <section key={group.id} className="border-t-[3px] border-ink py-8 md:py-10 grid lg:grid-cols-[1fr_2.6fr] gap-6">
              <h3 className="text-2xl md:text-3xl font-extrabold">{group.label}</h3>
              <ul className="grid grid-cols-3 min-[480px]:grid-cols-4 sm:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {group.skills.map((skill, i) => (
                  <Tile key={skill.name} skill={skill} index={i} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Each tile turns over to face the visitor as it is scrolled to, one after another along the row. */
function Tile({ skill, index }: { skill: Skill; index: number }) {
  const { name, logo, icon } = skill;
  const Icon = icon && icons[icon];
  const tile = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: tile, offset: ["start end", "start 0.6"] });
  const late = (index % 6) * 0.07;
  const rotateX = useScrollStyle(scrollYProgress, [late, 0.6 + late], [-100, 0]);
  const opacity = useScrollStyle(scrollYProgress, [late, 0.25 + late], [0, 1]);
  const play = (x: number) => siteAudio.note(index, (x / window.innerWidth) * 1.4 - 0.7);
  return (
    <motion.li
      ref={tile}
      style={REDUCED_MOTION ? undefined : { rotateX, opacity, transformPerspective: 700, transformOrigin: "50% 100%" }}
      onHoverStart={(event) => play(event.clientX)}
    >
      <div className="aspect-square rounded-2xl bg-white flex flex-col items-center justify-center gap-3 p-2 text-center transition-[transform,background-color] duration-200 hover:-translate-y-1.5 hover:bg-padauk">
        {logo && <img src={`/skills/${logo}.svg`} alt="" loading="lazy" draggable={false} className="size-10 md:size-12 object-contain" />}
        {Icon && <Icon className="size-10 md:size-12" strokeWidth={1.75} />}
        <span className="text-sm md:text-base font-bold leading-tight">{name}</span>
      </div>
    </motion.li>
  );
}
