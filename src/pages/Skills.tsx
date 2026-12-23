import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Clapperboard, Database, FlaskConical, Mic, ScanText, SearchCheck } from "lucide-react";
import { skillGroups, type Skill } from "../data/skills";
import PageShell from "../components/layout/PageShell";
import { siteAudio } from "../lib/siteAudio";
import { cn } from "../lib/utils";

const icons = {
  bot: Bot,
  clapperboard: Clapperboard,
  database: Database,
  flask: FlaskConical,
  mic: Mic,
  scan: ScanText,
  search: SearchCheck,
};

const filters = [{ id: "all", label: "All" }, ...skillGroups];

export default function Skills() {
  const [filter, setFilter] = useState("all");
  const groups = filter === "all" ? skillGroups : skillGroups.filter((group) => group.id === filter);

  return (
    <PageShell title="Skills" lead="The languages and tools I use in my projects and at work." next={{ href: "/", label: "Back to home" }}>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter skills">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => {
              siteAudio.tap();
              setFilter(id);
            }}
            className={cn(
              "h-11 px-5 rounded-full border text-sm font-semibold transition-colors cursor-pointer",
              filter === id ? "bg-primary-deep border-primary text-white" : "bg-white/5 border-white/10 text-white/75 hover:text-white hover:border-white/30",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={filter} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="mt-10 flex flex-col lg:flex-row lg:flex-wrap gap-x-12 gap-y-10">
          {groups.map((group) => (
            <section key={group.id}>
              <h2 className="mb-4 font-display font-extrabold text-2xl text-white">{group.label}</h2>
              <ul
                style={{ "--columns": Math.min(group.skills.length, 8) } as CSSProperties}
                className="grid gap-3 md:gap-4 grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] lg:grid-cols-[repeat(var(--columns),7.75rem)]"
              >
                {group.skills.map((skill, i) => (
                  <Tile key={skill.name} skill={skill} index={i} />
                ))}
              </ul>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>
    </PageShell>
  );
}

function Tile({ skill, index }: { skill: Skill; index: number }) {
  const { name, logo, icon, dark } = skill;
  const Icon = icon && icons[icon];
  const play = (x: number) => siteAudio.note(index, (x / window.innerWidth) * 1.4 - 0.7);
  return (
    <motion.li
      initial={{ opacity: 0, rotateY: -90 }}
      animate={{ opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: "easeOut" }}
      whileHover={{ y: -8, rotateX: 12, rotateY: -10, transition: { duration: 0.18 } }}
      whileTap={{ scale: 0.94 }}
      style={{ transformPerspective: 600 }}
      onHoverStart={(event) => play(event.clientX)}
      className="skill-tile panel aspect-square flex flex-col items-center justify-center gap-3 p-2 text-center"
    >
      {logo && (
        <img src={`/skills/${logo}.svg`} alt="" draggable={false} className={cn("size-10 md:size-11 object-contain", dark && "invert")} />
      )}
      {Icon && <Icon className="size-10 md:size-11 text-violet-300" strokeWidth={1.5} />}
      <span className="text-sm font-semibold text-white/90 leading-tight">{name}</span>
    </motion.li>
  );
}
