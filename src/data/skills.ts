import { Bot, Clapperboard, Database, FlaskConical, Mic, ScanText, SearchCheck, type LucideIcon } from "lucide-react";

export interface Skill {
  name: string;
  /** File name in public/skills, or an icon for tools that have no logo file. */
  logo: string | LucideIcon;
  /** The logo is black and has to be flipped to show on the dark tiles. */
  dark?: boolean;
}

export const skillGroups: { id: string; label: string; skills: Skill[] }[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript", logo: "javascript" },
      { name: "PHP", logo: "php" },
      { name: "Dart", logo: "dart" },
      { name: "Python", logo: "python" },
      { name: "SQL", logo: Database },
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "React", logo: "react" },
      { name: "Vue 3", logo: "vuejs" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "Bootstrap", logo: "bootstrap" },
      { name: "Vite", logo: "vitejs" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    skills: [
      { name: "Flutter", logo: "flutter" },
      { name: "Google ML Kit", logo: ScanText },
    ],
  },
  {
    id: "backend",
    label: "Backend & data",
    skills: [
      { name: "Node.js", logo: "nodejs" },
      { name: "Express", logo: "express", dark: true },
      { name: "CakePHP", logo: "cakephp" },
      { name: "MySQL", logo: "mysql" },
      { name: "SQLite", logo: "sqlite" },
      { name: "Firebase", logo: "firebase" },
    ],
  },
  {
    id: "ai",
    label: "AI automation",
    skills: [
      { name: "Claude API", logo: "claude" },
      { name: "Gemini API", logo: "gemini" },
      { name: "Botpress", logo: Bot },
      { name: "Web Speech API", logo: Mic },
    ],
  },
  {
    id: "3d",
    label: "3D & motion",
    skills: [
      { name: "Three.js", logo: "threejs", dark: true },
      { name: "WebGL", logo: "webgl" },
      { name: "Blender", logo: "blender" },
      { name: "CapCut", logo: Clapperboard },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github", dark: true },
      { name: "GitHub Actions", logo: "githubactions" },
      { name: "Docker", logo: "docker" },
      { name: "Vercel", logo: "vercel", dark: true },
      { name: "Railway", logo: "railway" },
      { name: "Render", logo: "render" },
      { name: "Cloudflare", logo: "cloudflareworkers" },
      { name: "PHPUnit", logo: FlaskConical },
      { name: "PHPStan", logo: SearchCheck },
    ],
  },
];
