import type { ReactNode } from "react";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import PageLink from "../ui/PageLink";

const PAGES = ["/", "/about", "/projects", "/skills", ...projects.map(({ slug }) => `/projects/${slug}`)];
const FILES_AND_SITES = [
  profile.cv,
  profile.github,
  profile.linkedin,
  `mailto:${profile.email}`,
  ...projects.flatMap(({ liveUrl, githubUrl }) => (liveUrl ? [liveUrl, githubUrl] : [githubUrl])),
];

const PATTERN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|([\w.+-]+@[\w-]+\.[\w.-]*\w)/g;
const linkStyle = "font-semibold text-violet-300 underline underline-offset-2 hover:text-white transition-colors";

/** The answer is written by an AI, so only addresses that belong to the portfolio become links. */
function link(address: string, label: ReactNode, key: number, onNavigate: () => void) {
  const same = (known: string) => known.replace(/\/$/, "") === address.replace(/\/$/, "");
  if (PAGES.includes(address)) {
    return <PageLink key={key} href={address} onClick={onNavigate} className={linkStyle}>{label}</PageLink>;
  }
  const known = FILES_AND_SITES.find(same);
  if (!known) return label;
  return <a key={key} href={known} target="_blank" rel="noreferrer" className={linkStyle}>{label}</a>;
}

function inline(text: string, onNavigate: () => void): ReactNode[] {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(PATTERN)) {
    const [whole, bold, label, address, email] = match;
    parts.push(text.slice(end, match.index));
    if (bold) parts.push(<strong key={match.index} className="font-semibold text-white">{inline(bold, onNavigate)}</strong>);
    else if (email) parts.push(link(`mailto:${email}`, email, match.index, onNavigate));
    else parts.push(link(address, label, match.index, onNavigate));
    end = match.index + whole.length;
  }
  return [...parts, text.slice(end)];
}

/** Shows the few kinds of formatting the assistant is asked to use: lists, bold and links. */
export default function Answer({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return text
    .split("\n")
    .filter((line) => line.trim())
    .map((line, i) => {
      const item = line.match(/^\s*[-*•]\s+(.*)/);
      return item ? (
        <p key={i} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-violet-400">
          {inline(item[1], onNavigate)}
        </p>
      ) : (
        <p key={i}>{inline(line, onNavigate)}</p>
      );
    });
}
