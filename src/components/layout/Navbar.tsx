import { motion } from "motion/react";
import { PAGES, type PageId } from "../../lib/router";
import { cn } from "../../lib/utils";
import PageLink from "../ui/PageLink";
import SoundToggle from "./SoundToggle";

export default function Navbar({ page, visible }: { page: PageId; visible: boolean }) {
  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50"
      initial={false}
      animate={{ y: visible ? 0 : -96 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      inert={!visible}
    >
      <div
        className={cn(
          "transition-colors duration-500",
          page === "home" ? "bg-transparent" : "bg-bg/70 backdrop-blur-lg border-b border-white/10",
        )}
      >
        <nav aria-label="Main" className={cn("transition-[max-width] mx-auto h-16 md:h-20 px-3 md:px-10 flex items-center gap-1 md:gap-2", page === "home" ? "max-w-[100rem]" : "max-w-7xl")}>
          <PageLink href="/" aria-label="Chit Naing, home" className="mr-auto shrink-0 p-1">
            <img src="/logos/cn-mark-white.png" alt="" width={40} height={40} draggable={false} className="size-9 md:size-10 object-contain" />
          </PageLink>
          {PAGES.map(({ id, path, label }) => (
            <PageLink
              key={id}
              href={path}
              aria-current={page === id ? "page" : undefined}
              className={cn(
                "relative h-11 px-2 min-[360px]:px-2.5 md:px-4 items-center text-[0.8125rem] min-[360px]:text-sm md:text-base font-semibold whitespace-nowrap transition-colors",
                id === "home" ? "hidden sm:flex" : "flex",
                page === id ? "text-white" : "text-white/65 hover:text-white",
              )}
            >
              {label}
              {page === id && (
                <motion.span layoutId="current-page" className="absolute inset-x-2.5 md:inset-x-4 bottom-1 h-0.5 rounded-full bg-primary" />
              )}
            </PageLink>
          ))}
          <SoundToggle className="md:ml-2" />
        </nav>
      </div>
    </motion.header>
  );
}
