import type { ReactNode } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { profile } from "../../data/profile";
import PageLink from "../ui/PageLink";

interface PageShellProps {
  title: string;
  lead?: ReactNode;
  next: { href: string; label: string };
  children: ReactNode;
}

/** Shared frame of About, Projects and Skills: a title, the content, and the way on to the next page. */
export default function PageShell({ title, lead, next, children }: PageShellProps) {
  return (
    <main className="relative max-w-7xl mx-auto px-5 md:px-10 pt-28 md:pt-36 pb-28">
      <h1 className="chrome-text w-fit font-display font-extrabold text-5xl md:text-7xl tracking-tight pb-2">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg text-white/75 leading-relaxed">{lead}</p>}
      <div className="mt-10 md:mt-14">{children}</div>
      <footer className="mt-20 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
        <a href={`mailto:${profile.email}`} className="flex items-center gap-3 min-h-11 text-white/75 hover:text-white transition-colors">
          <Mail className="size-5 text-violet-300" />
          {profile.email}
        </a>
        <PageLink href={next.href} className="button-primary group">
          {next.label}
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </PageLink>
      </footer>
    </main>
  );
}
