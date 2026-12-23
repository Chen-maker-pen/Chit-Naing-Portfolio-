import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, Github, GalleryHorizontal, LayoutGrid } from "lucide-react";
import { projects, type Project } from "../data/projects";
import PageShell from "../components/layout/PageShell";
import PageLink from "../components/ui/PageLink";
import Tilt from "../components/ui/Tilt";
import { navigate } from "../lib/router";
import { siteAudio } from "../lib/siteAudio";
import { cn } from "../lib/utils";

export default function Projects({ slug }: { slug?: string }) {
  const found = projects.findIndex((project) => project.slug === slug);
  const single = found >= 0;
  const top = useRef<HTMLDivElement>(null);

  // A card low on the page, or Next at the end of a long project, must open at the top.
  useEffect(() => {
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  }, [slug]);

  return (
    <PageShell
      title="Projects"
      lead="Software I have designed, built and shipped. Look at them all together, or go through them one by one."
      next={{ href: "/skills", label: "See my skills" }}
    >
      <div ref={top} className="scroll-mt-28 inline-flex p-1 rounded-2xl bg-white/5 border border-white/10" role="group" aria-label="How to show projects">
        <ViewLink href="/projects" active={!single}>
          <LayoutGrid className="size-4" /> All together
        </ViewLink>
        <ViewLink href={`/projects/${projects[0].slug}`} active={single}>
          <GalleryHorizontal className="size-4" /> One by one
        </ViewLink>
      </div>
      <div className="mt-8">{single ? <Showcase index={found} /> : <Grid />}</div>
    </PageShell>
  );
}

const ViewLink = ({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) => (
  <PageLink
    href={href}
    aria-current={active ? "true" : undefined}
    className={cn(
      "h-11 px-4 flex items-center gap-2 rounded-xl text-sm font-semibold transition-colors",
      active ? "bg-primary-deep text-white" : "text-white/70 hover:text-white",
    )}
  >
    {children}
  </PageLink>
);

function Grid() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, i) => (
        <motion.li
          key={project.slug}
          initial={{ opacity: 0, rotateX: 25, y: 40 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 0.55, delay: i * 0.06, ease: "easeOut" }}
          style={{ transformPerspective: 1000 }}
        >
          <Tilt className="h-full rounded-3xl">
            <PageLink href={`/projects/${project.slug}`} className="panel h-full p-5 flex flex-col group hover:border-primary/60 transition-colors">
              <div className="rounded-2xl bg-white/[0.04] overflow-hidden">
                <img
                  src={project.logo}
                  alt=""
                  width={900}
                  height={600}
                  draggable={false}
                  className="w-full h-auto aspect-[3/2] object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h2 className="mt-5 text-xl font-bold text-white">{project.title}</h2>
              <p className="mt-2 text-white/70 leading-relaxed">{project.summary}</p>
              <p className="mt-auto pt-4 text-sm text-violet-300">{project.tags.slice(0, 3).join(", ")}</p>
            </PageLink>
          </Tilt>
        </motion.li>
      ))}
    </ul>
  );
}

function Showcase({ index }: { index: number }) {
  const reduced = useReducedMotion();
  const last = useRef(index);
  const direction = useRef(1);
  if (last.current !== index) {
    direction.current = index === (last.current + 1) % projects.length ? 1 : -1;
    last.current = index;
  }

  const go = (step: number) => {
    siteAudio.flip(step);
    navigate(`/projects/${projects[(index + step + projects.length) % projects.length].slug}`);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const project = projects[index];
  const swing = (side: number) => (reduced ? { opacity: 0 } : { opacity: 0, rotateY: side * 65, x: `${side * 45}%`, z: -300 });

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-5">
        <button type="button" onClick={() => go(-1)} className="button-quiet" aria-label="Previous project">
          <ChevronLeft className="size-5" /> <span className="hidden sm:inline">Previous</span>
        </button>
        <p className="text-white/70 tabular-nums" aria-live="polite">
          {index + 1} of {projects.length}
        </p>
        <button type="button" onClick={() => go(1)} className="button-quiet" aria-label="Next project">
          <span className="hidden sm:inline">Next</span> <ChevronRight className="size-5" />
        </button>
      </div>
      <div className="overflow-x-clip -mx-5 px-5 md:-mx-10 md:px-10">
        <AnimatePresence mode="wait" initial={false} custom={direction.current}>
          <motion.article
            key={project.slug}
            custom={direction.current}
            variants={{
              enter: (side: number) => swing(side),
              center: { opacity: 1, rotateY: 0, x: "0%", z: 0 },
              leave: (side: number) => swing(-side),
            }}
            initial="enter"
            animate="center"
            exit="leave"
            transition={{ duration: 0.32, ease: "easeInOut" }}
            style={{ transformPerspective: 1400 }}
          >
            <Detail project={project} />
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Detail({ project }: { project: Project }) {
  const { specs } = project;
  return (
    <div className="panel p-5 md:p-9 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
      <Media project={project} />
      <div className="space-y-7">
        <div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white text-balance">{project.title}</h2>
          <p className="mt-4 text-white/80 leading-relaxed">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
              <ExternalLink className="size-5" /> Open the app
            </a>
          )}
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button-quiet">
            <Github className="size-5" /> Code
          </a>
        </div>
        <Block title="What it does">
          <Bullets items={specs.features} />
        </Block>
        <Block title="The hard part">
          <p>{specs.challenges}</p>
          <p className="mt-2">{specs.solutions}</p>
        </Block>
        <Block title="Result">
          <Bullets items={specs.outcomes} />
        </Block>
        <Block title="Built with">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="px-3 py-1 rounded-lg bg-white/[0.07] text-sm text-white/85">
                {tag}
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </div>
  );
}

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="text-white/75 leading-relaxed">
    <h3 className="mb-2 font-bold text-lg text-white">{title}</h3>
    {children}
  </section>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 space-y-1.5 marker:text-violet-400">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

function Media({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const shots = project.screenshots;
  if (!shots) {
    return <img src={project.logo} alt={`${project.title} logo`} width={900} height={600} className="w-full h-auto rounded-2xl bg-white/[0.04] p-8" />;
  }
  const shot = shots[active];
  return (
    <div className="lg:sticky lg:top-28">
      <figure>
        <img src={shot.src} alt={`${project.title}: ${shot.caption}`} className="w-full aspect-[16/10] object-contain rounded-2xl bg-black border border-white/10" />
        <figcaption className="mt-3 text-sm text-white/65">{shot.caption}</figcaption>
      </figure>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {shots.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => {
              siteAudio.tap();
              setActive(i);
            }}
            aria-label={`Show ${item.caption}`}
            aria-pressed={i === active}
            className={cn(
              "rounded-xl overflow-hidden border-2 transition cursor-pointer",
              i === active ? "border-primary" : "border-white/10 opacity-60 hover:opacity-100",
            )}
          >
            <img src={item.src} alt="" className="w-full aspect-[16/10] object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}
