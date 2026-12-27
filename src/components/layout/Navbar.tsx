import { motion } from "motion/react";
import { projects } from "../../data/projects";
import { MENU, useCurrentSection, useSectionUnderMenu } from "../../lib/router";
import { cn } from "../../lib/utils";
import PageLink from "../ui/PageLink";
import SoundToggle from "./SoundToggle";

export default function Navbar({ visible }: { visible: boolean }) {
  const current = useCurrentSection();
  const under = useSectionUnderMenu();
  const active = projects.some(({ slug }) => slug === current) ? "projects" : current;
  const onDark = under === "projects" || projects.find(({ slug }) => slug === under)?.colour.text === "light";
  // These two scroll like an ordinary page, so their text would run through the menu.
  const covered = under === "about" || under === "skills";

  return (
    <motion.header
      className={cn("fixed top-0 inset-x-0 z-50 transition-colors duration-300", onDark ? "text-paper" : "text-ink", covered && "bg-paper")}
      initial={false}
      animate={{ y: visible ? 0 : -96 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      inert={!visible}
    >
      <nav aria-label="Main" className="h-16 md:h-20 px-3 md:px-8 flex items-center">
        <PageLink href="/" aria-label="Chit Naing, to the top" className="mr-auto shrink-0 p-1">
          <img
            src="/logos/cn-mark-white.png"
            alt=""
            width={40}
            height={40}
            draggable={false}
            className={cn("size-9 md:size-11 object-contain transition-[filter] duration-300", !onDark && "brightness-0")}
          />
        </PageLink>
        {MENU.map(({ id, path, label }) => (
          <PageLink
            key={id}
            href={path}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "h-11 px-2 min-[360px]:px-2.5 md:px-4 flex items-center text-[0.8125rem] min-[360px]:text-sm md:text-base font-bold whitespace-nowrap underline-offset-8 decoration-[3px] hover:underline",
              active === id && "underline",
            )}
          >
            {label}
          </PageLink>
        ))}
        <SoundToggle className="md:ml-2" />
      </nav>
    </motion.header>
  );
}
