import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import type { Project } from "../../data/projects";
import { siteAudio } from "../../lib/siteAudio";
import { cn } from "../../lib/utils";

interface DialogProps {
  project: Project;
  onClose: () => void;
}

function Dialog({ label, className, onClose, children }: { label: string; className: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    siteAudio.tap();
    return () => element.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={label}
      data-lenis-prevent
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className={cn("m-auto backdrop:bg-ink/85 open:animate-[rise_0.35s_ease-out]", className)}
    >
      {children}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 right-3 z-10 size-12 grid place-items-center rounded-full bg-ink text-paper hover:bg-black cursor-pointer"
      >
        <X className="size-6" />
      </button>
    </dialog>
  );
}

export function DemoDialog({ project, onClose }: DialogProps) {
  return (
    <Dialog
      label={`${project.title} demo`}
      onClose={onClose}
      className="w-[min(96vw,calc(90svh*16/9))] max-w-none bg-black rounded-2xl overflow-hidden"
    >
      <video src={`/demos/${project.slug}.mp4`} poster={`/demos/${project.slug}.webp`} controls autoPlay playsInline className="block w-full aspect-video" />
    </Dialog>
  );
}

export function DetailsDialog({ project, onClose }: DialogProps) {
  const { title, description, specs, tags, screenshots, colour } = project;
  return (
    <Dialog
      label={title}
      onClose={onClose}
      className="w-[min(94vw,62rem)] max-w-none max-h-[90svh] overflow-y-auto overscroll-contain rounded-3xl bg-paper text-ink"
    >
      <header
        className="px-6 md:px-12 pt-16 pb-10 md:pt-20"
        style={{ backgroundColor: colour.background, color: colour.text === "light" ? "var(--color-paper)" : undefined }}
      >
        <h3 className="display text-4xl md:text-6xl">{title}</h3>
        <p className="mt-5 text-lg leading-relaxed max-w-[65ch]">{description}</p>
      </header>
      <div className="px-6 md:px-12 py-10 grid md:grid-cols-2 gap-x-12 gap-y-10 text-lg leading-relaxed">
        <Block title="What it does">
          <List items={specs.features} />
        </Block>
        <Block title="Result">
          <List items={specs.outcomes} />
        </Block>
        <Block title="The hard part">
          <p>{specs.challenges}</p>
        </Block>
        <Block title="How I solved it">
          <p>{specs.solutions}</p>
        </Block>
        <Block title="Built with">
          <p>{tags.join(", ")}</p>
        </Block>
      </div>
      {screenshots && (
        <div className="px-6 md:px-12 pb-12 grid sm:grid-cols-2 gap-6">
          {screenshots.map(({ src, caption }) => (
            <figure key={src}>
              <img src={src} alt="" loading="lazy" className="w-full aspect-[16/10] object-contain bg-ink rounded-xl" />
              <figcaption className="mt-2 font-semibold">{caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </Dialog>
  );
}

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h4 className="mb-2 text-xl font-extrabold">{title}</h4>
    {children}
  </section>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 space-y-2 marker:text-ink/50">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
