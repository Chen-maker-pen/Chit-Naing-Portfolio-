/** This list is also read by the chatbot on the server, so it holds names only and no components. */
export interface Skill {
  name: string;
  /** File name in public/skills. */
  logo?: string;
  /** For tools that have no logo file. */
  icon?: "bot" | "clapperboard" | "database" | "flask" | "mic" | "scan" | "search";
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
      { name: "SQL", icon: "database" },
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
      { name: "Google ML Kit", icon: "scan" },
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
      { name: "Botpress", icon: "bot" },
      { name: "Web Speech API", icon: "mic" },
    ],
  },
  {
    id: "3d",
    label: "3D & motion",
    skills: [
      { name: "Three.js", logo: "threejs", dark: true },
      { name: "WebGL", logo: "webgl" },
      { name: "Blender", logo: "blender" },
      { name: "CapCut", icon: "clapperboard" },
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
      { name: "PHPUnit", icon: "flask" },
      { name: "PHPStan", icon: "search" },
    ],
  },
];
