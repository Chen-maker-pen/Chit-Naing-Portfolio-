import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Chapter from "../components/project/Chapter";
import PageLink from "../components/ui/PageLink";
import { projects, type Project } from "../data/projects";
import { REDUCED_MOTION, useScrollStyle } from "../lib/motion";
import { useCurrentSection } from "../lib/router";
import { cn } from "../lib/utils";

export default function Projects() {
  return (
    <div className="relative bg-ink">
      <Tunnel />
      {projects.map((project, i) => (
        <Chapter key={project.slug} project={project} order={i} />
      ))}
      <Index />
    </div>
  );
}

/** Where each project flies past: across and down from the middle in % of the window, and how far away it starts. */
const PATHS = [
  { x: -34, y: -20, depth: 900 },
  { x: 33, y: 16, depth: 1700 },
  { x: -30, y: 27, depth: 2500 },
  { x: 32, y: -26, depth: 3300 },
  { x: -36, y: 2, depth: 4100 },
  { x: 30, y: 30, depth: 4900 },
  { x: 6, y: -34, depth: 5600 },
];
const TRAVEL = 6300;

/** The opening of the projects: they all rush past the visitor before each one gets the whole screen. */
function Tunnel() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end end"] });
  const scale = useScrollStyle(scrollYProgress, [0.1, 0.75], [0.8, 1.15]);
  const heading = (
    <>
      <h2 className="display text-[3.4rem] sm:text-8xl xl:text-[8.5rem]">Seven things I've built</h2>
      <p className="mt-5 text-lg md:text-2xl font-semibold">Games, business tools and apps. Scroll to step inside each one.</p>
    </>
  );

  if (REDUCED_MOTION) {
    return (
      <section id="projects" className="text-paper px-5 md:px-10 py-32 text-center">
        {heading}
      </section>
    );
  }
  return (
    <section ref={section} id="projects" data-rest={0.35} className="relative h-[340lvh] text-paper">
      <div className="sticky top-0 h-lvh overflow-clip [perspective:900px]">
        <motion.div style={{ scale }} className="absolute inset-0 z-[1] pointer-events-none grid place-content-center text-center px-6 max-w-6xl mx-auto">
          {heading}
        </motion.div>
        {projects.map((project, i) => (
          <Flyer key={project.slug} project={project} path={PATHS[i % PATHS.length]} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

const still = (project: Project) =>
  project.hasDemo ? `/demos/${project.slug}.webp` : (project.screenshots?.[0].src ?? project.logo);

function Flyer({ project, path, progress }: { project: Project; path: (typeof PATHS)[number]; progress: MotionValue<number> }) {
  // The last third is where the first project covers the tunnel.
  const z = useScrollStyle(progress, [0, 0.8], [-path.depth, TRAVEL - path.depth]);
  const transform = useTransform(
    z,
    (depth) => `translate(-50%, -50%) translate3d(${path.x}vw, ${path.y}lvh, ${depth}px) rotateY(${path.x * -0.7}deg)`,
  );
  const opacity = useScrollStyle(z, [-3600, -900, 500, 780], [0, 1, 1, 0]);
  const visibility = useTransform(z, (depth) => (depth > 780 ? "hidden" : "visible"));
  // Behind the headline until it is about to pass, so the words stay readable.
  const zIndex = useTransform(z, (depth) => (depth > -250 ? 2 : 0));
  return (
    <motion.div style={{ transform, opacity, visibility, zIndex }} className="absolute left-1/2 top-1/2 w-[max(15rem,30vw)]">
      <PageLink href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block rounded-xl overflow-hidden">
        <img src={still(project)} alt="" width={1280} height={720} className="w-full aspect-video object-cover object-top" />
      </PageLink>
    </motion.div>
  );
}

/** Jumps between projects, at the right-hand edge of a large screen. */
function Index() {
  const current = useCurrentSection();
  const active = projects.find(({ slug }) => slug === current);
  return (
    <nav
      aria-label="Projects"
      inert={!active}
      className={cn(
        "hidden split:flex fixed z-40 right-3 top-1/2 -translate-y-1/2 flex-col transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
        active?.colour.text === "light" ? "text-paper" : "text-ink",
      )}
    >
      {projects.map(({ slug, title }) => (
        <PageLink
          key={slug}
          href={`/projects/${slug}`}
          aria-label={title}
          aria-current={slug === current ? "location" : undefined}
          className="group relative h-9 w-10 flex items-center justify-end"
        >
          <span className={cn("h-1 rounded-full bg-current transition-[width]", slug === current ? "w-9" : "w-4 group-hover:w-7")} />
          <span className="absolute right-full mr-2 px-3 py-1.5 rounded-lg bg-ink text-paper text-sm font-bold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
            {title}
          </span>
        </PageLink>
      ))}
    </nav>
  );
}
