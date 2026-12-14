import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Section } from "../layout/Section";
import { 
  Github, ExternalLink, ArrowUpRight, X, 
  Sparkles, CheckCircle2, ShieldCheck, Trophy, 
  Send, Plus, ShoppingCart, Check, RefreshCw, 
  Code2, Eye, Sliders, Play, PlusCircle, AlertCircle, Coins, ArrowRight,
  Upload, Download
} from "lucide-react";

interface ProjectSpec {
  objective: string;
  features: string[];
  challenges: string;
  solutions: string;
  outcomes: string[];
}

interface Project {
  title: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  colorTheme: string;
  borderColor: string;
  shadowColor: string;
  mockupType: "converter" | "screenshots";
  screenshots?: { src: string; caption: string }[];
  specs: ProjectSpec;
}

const projects: Project[] = [
  {
    title: "MOCOF Renovation Studio",
    description: "A business website and online design studio for an interior design and renovation company in Kuala Lumpur and the Klang Valley. Customers browse services and RM prices, estimate their budget, plan their layout in 2D/3D, and send an enquiry.",
    detailedDescription: "MOCOF Renovation Studio combines a full business website with a browser-based design studio. Customers can browse services, starting prices in RM, completed projects and FAQs, estimate their renovation budget, plan their layout in 2D and 3D, and send an enquiry that reaches the team by WhatsApp and webhook. The frontend is plain JavaScript with no build step, and the backend uses only the Python standard library.",
    tags: ["JAVASCRIPT", "THREE.JS", "PYTHON", "SQLITE", "SVG", "VERCEL"],
    liveUrl: "https://mocof-renovation-studio.vercel.app",
    githubUrl: "https://github.com/Chen-maker-pen/mocof-renovation-studio",
    image: "R",
    colorTheme: "text-[#f59e0b]",
    borderColor: "group-hover:border-amber-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(245,158,11,0.15)]",
    mockupType: "screenshots",
    screenshots: [
      { src: "/projects/renovation-studio/homepage.jpg", caption: "Homepage" },
      { src: "/projects/renovation-studio/design-studio-3d.jpg", caption: "Design studio, 3D view" },
      { src: "/projects/renovation-studio/design-studio-2d.jpg", caption: "Design studio, 2D plan" },
      { src: "/projects/renovation-studio/estimate.jpg", caption: "Cost estimator" }
    ],
    specs: {
      objective: "Give a Klang Valley renovation company one site where customers can learn about its services, price a project, sketch their space and get in touch.",
      features: [
        "Cost estimator with Klang Valley rates per sq ft by property type and scope",
        "Guided floor-plan, style, furnish and review workflow in a 2D SVG editor with a Three.js 3D view",
        "Floor-plan image upload converted into editable wall drafts for review",
        "Enquiry form with Malaysian phone validation, PDPA consent, reference numbers and WhatsApp hand-off"
      ],
      challenges: "Customers need to plan real rooms in the browser, and the 2D plan and 3D model must always agree on walls, doors and windows.",
      solutions: "Built a metre-based SVG editor whose wall openings are shared with the Three.js scene, with undo/redo, measurements and fixed furniture dimensions.",
      outcomes: [
        "Live on Vercel as a static site with a Python API",
        "15 editable sample templates and 20 planning symbols ready to use",
        "Designs can be sent straight from the studio with the enquiry"
      ]
    }
  },
  {
    title: "MOCOF AI Quotation Converter",
    description: "A web app for renovation and custom-joinery teams that turns a Chinese supplier quotation (.xlsx or PDF) into a customer-ready, editable MOCOF quotation in MYR.",
    detailedDescription: "MOCOF AI Quotation Converter reads Chinese supplier Excel or PDF quotations, detects the real customer spaces in the project, applies the matching MOCOF quotation recipe, and produces a professional customer workbook in MYR. Product descriptions are translated into English with Gemini while the source information is kept for review, and the result can be edited in a spreadsheet grid and exported as Excel or PDF.",
    tags: ["REACT", "TYPESCRIPT", "EXPRESS", "GEMINI-API", "EXCELJS", "VERCEL"],
    liveUrl: "https://mocof-ai-quotation-converter-2siq.vercel.app/",
    githubUrl: "https://github.com/Chen-maker-pen/mocof-ai-quotation-converter",
    image: "M",
    colorTheme: "text-[#6366f1]",
    borderColor: "group-hover:border-indigo-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(99,102,241,0.15)]",
    mockupType: "converter",
    specs: {
      objective: "Turn a Chinese supplier renovation quotation into a customer-ready, editable MOCOF quotation in MYR that a manager can review and send.",
      features: [
        "Upload Chinese supplier Excel (.xlsx) or PDF quotations",
        "Detects the quotation Area (1 to 10) by counting real rooms only, not add-on services",
        "Spreadsheet editor (columns A to J) with cell references, formulas and in-cell editing",
        "Plain-English manager instructions applied as audited cell changes, then export to Excel or PDF"
      ],
      challenges: "Long, multi-step Gemini conversions can run past the time limit of a serverless request.",
      solutions: "Moved conversion to a background worker: the file goes to Vercel Blob, a GitHub Actions worker runs the Area recipe, and the browser polls for the finished workbook.",
      outcomes: [
        "Live on Vercel",
        "415 documented MOCOF prompt entries across Areas 1 to 10 stored and traceable in the app",
        "Every AI cell change is marked Applied, Needs Review or Failed"
      ]
    }
  },
  {
    title: "LIFETIME: 100 Years",
    description: "A Myanmar-inspired 3D life simulation for the browser. Explore Thazin Village, follow the mountain trails and travel to Mandalay while farming, trading and building to make the most of your time.",
    detailedDescription: "LIFETIME is a Myanmar-inspired 3D life simulation that runs in the browser. Players explore Thazin Village, the West Forest and mountain trails, and travel to Mandalay by road. They keep track of their remaining time and earn kyat by farming, trading and taking on activities around the village. A shared game clock drives daylight, seasons and crop growth, and the interface includes English and Burmese labels.",
    tags: ["TYPESCRIPT", "THREE.JS", "WEBGL", "BLENDER", "VITE", "CLOUDFLARE"],
    liveUrl: "https://lifetime-100-years.vercel.app/",
    githubUrl: "https://github.com/Chen-maker-pen/lifetime-100-years",
    image: "L",
    colorTheme: "text-[#10b981]",
    borderColor: "group-hover:border-emerald-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(16,185,129,0.15)]",
    mockupType: "screenshots",
    screenshots: [
      { src: "/projects/lifetime/thazin-village.jpg", caption: "Third-person view of Thazin Village" },
      { src: "/projects/lifetime/single-player.jpg", caption: "Single Player home screen" },
      { src: "/projects/lifetime/farming-activities.jpg", caption: "Farming in the Activities Journal" },
      { src: "/projects/lifetime/nyaung-grove.jpg", caption: "Exploring Nyaung Grove" }
    ],
    specs: {
      objective: "Build a 3D life simulation set in Myanmar-inspired places that anyone can play in a browser, alone or with friends.",
      features: [
        "Explore Thazin Village, the West Forest, mountain trails and Mandalay with first-person, third-person and drone cameras",
        "Farm rice with oxen and a plow, then harvest, mill and sell it at village and town shops",
        "Build a house piece by piece in Guided or Free Build mode",
        "Solo saves in the browser, plus a Friends World mode with invite codes, lobbies and nearby chat"
      ],
      challenges: "The same game rules need to run in the browser for solo play and later on a server for multiplayer.",
      solutions: "Wrote every farming rule as a plain command with no Three.js or DOM code, so a multiplayer server can run the same logic, and kept each player's data apart from the shared village.",
      outcomes: [
        "Playable on Vercel",
        "Multiplayer built on WebSockets with Cloudflare Workers and Durable Objects",
        "Original 3D artwork modelled in Blender and loaded as glTF"
      ]
    }
  },
  {
    title: "Chit Reminder",
    description: "A Flutter mobile app for Android and iOS that turns chat messages and screenshots into reminders, in Myanmar, English and Chinese. It finds the task, date and time, asks only when something is unclear, and reminds you on time.",
    detailedDescription: "Deadlines get lost in group chats. With Chit Reminder you share a message or a screenshot and the app finds each task, its date and its time, confirms anything ambiguous such as \"03/04\" or \"9 o'clock\", and reminds you on time. It has a full interface and date understanding in English, Myanmar and Simplified Chinese, an assistant you can ask what is due, and small study-buddy groups that share progress and streaks.",
    tags: ["FLUTTER", "DART", "ANDROID", "IOS", "FIREBASE", "ML-KIT", "GEMINI"],
    liveUrl: "#",
    githubUrl: "https://github.com/Chen-maker-pen/chit-reminder",
    image: "CR",
    colorTheme: "text-[#06b6d4]",
    borderColor: "group-hover:border-cyan-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(6,182,212,0.15)]",
    mockupType: "screenshots",
    screenshots: [
      { src: "/projects/chit-reminder/english.jpg", caption: "Today, review, Ask Chit and study buddy" },
      { src: "/projects/chit-reminder/languages.jpg", caption: "Myanmar and Chinese" },
      { src: "/projects/chit-reminder/recap.jpg", caption: "Reminder detail and weekly recap" }
    ],
    specs: {
      objective: "Help people stop missing deadlines that are buried in group chats, in the languages they actually chat in.",
      features: [
        "Add reminders from a screenshot, pasted text or a chat app's Share button, with several tasks per message",
        "Rule-based date and time parser for Myanmar, English and Chinese that asks before it guesses",
        "Ask Chit by text or voice, plus a morning brief, check-ins, streaks and a weekly recap",
        "Reliable alerts with per-reminder time zones, lock-screen Done and Snooze, and home-screen widgets"
      ],
      challenges: "Dates in chats are ambiguous: \"03/04\" can be 3 April or 4 March, and words like \"tomorrow\" depend on when the message was sent.",
      solutions: "Wrote a parser for all three languages that reads dates relative to the day the message was sent and asks the user whenever a date or time could mean more than one thing.",
      outcomes: [
        "One Flutter codebase for Android and iOS",
        "91 unit and widget tests, with flutter analyze clean",
        "96 screenshots rendered from golden tests in three languages"
      ]
    }
  },
  {
    title: "Chit",
    description: "A floor-log notebook for warehouse and factory teams. Supervisors write shift handovers, incident reports, stock issues and SOPs, and the next shift finds them in one searchable place instead of on paper or in WhatsApp.",
    detailedDescription: "Chit is a full-stack notes app for warehouse and factory teams. It detects order numbers, SKUs, bin locations and equipment inside free text and links notes to the records they mention. An AI shift briefing tells the incoming shift what to watch, written by Claude with a rule-based fallback so it always works, and supervisors can dictate notes by voice in English, Malay, Chinese and Burmese.",
    tags: ["VUE 3", "NODE.JS", "EXPRESS", "SQLITE", "DOCKER", "CLAUDE-API", "RAILWAY"],
    liveUrl: "https://chit-production-221e7a72.up.railway.app",
    githubUrl: "https://github.com/Chen-maker-pen/chit",
    image: "CH",
    colorTheme: "text-[#f97316]",
    borderColor: "group-hover:border-orange-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(249,115,22,0.15)]",
    mockupType: "screenshots",
    screenshots: [
      { src: "/projects/chit/briefing.jpg", caption: "AI shift briefing" },
      { src: "/projects/chit/editor.jpg", caption: "Editor with live reference detection" },
      { src: "/projects/chit/dictate.jpg", caption: "Voice dictation" },
      { src: "/projects/chit/light.jpg", caption: "Light theme" }
    ],
    specs: {
      objective: "Replace scattered shift notes on whiteboards and in chat groups with structured, searchable records the next shift can act on.",
      features: [
        "Notes typed as Handover, Incident, Stock issue, SOP or General, with priority, pinning, search and filters",
        "Detects orders, SKUs, bins and equipment (e.g. SO-10293, A-03-2) as clickable filter chips",
        "AI shift briefing (Urgent / This shift / FYI) by Claude with a rule-based fallback",
        "Voice dictation in English, Malay, Chinese and Burmese, plus light and dark themes"
      ],
      challenges: "The briefing has to work every time, even without an API key or when the AI call fails.",
      solutions: "Claude writes the briefing as structured JSON that is cached until the notes change, and a rule-based briefing takes over whenever the AI is unavailable.",
      outcomes: [
        "Live demo on Railway",
        "54 automated tests, with the CRUD suite running on both SQLite and MySQL",
        "Validation on client and server, accessible dialogs and keyboard shortcuts"
      ]
    }
  },
  {
    title: "Ho-Ren-So Daily Report",
    description: "A CakePHP 5 web app where interns post a daily Ho-Ren-So entry (報告 Report, 連絡 Update, 相談 Consult) and mentors review it, approve it or send it back with comments. English and Japanese UI.",
    detailedDescription: "Ho-Ren-So Daily Report (報連相 日報システム) brings the Japanese workplace habit of Hōkoku, Renraku and Sōdan to a team's daily reports. Interns write one report a day with what they did, facts the team should know and problems they need advice on. Their mentor approves it or sends it back for revision, marks consults as resolved, and discusses it in comments. Admins, mentors and interns each get their own dashboard, and the whole interface is available in English and Japanese.",
    tags: ["PHP 8", "CAKEPHP 5", "MYSQL 8", "BOOTSTRAP 5", "PHPUNIT", "PHPSTAN", "GITHUB-ACTIONS", "DOCKER"],
    liveUrl: "https://horenso-daily-report.onrender.com",
    githubUrl: "https://github.com/Chen-maker-pen/horenso-daily-report",
    image: "HR",
    colorTheme: "text-[#3b82f6]",
    borderColor: "group-hover:border-blue-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(59,130,246,0.15)]",
    mockupType: "screenshots",
    screenshots: [
      { src: "/projects/horenso/review.jpg", caption: "Mentor review of a daily report" },
      { src: "/projects/horenso/reports.jpg", caption: "Daily reports with filters and status" },
      { src: "/projects/horenso/intern-dashboard.jpg", caption: "Intern dashboard" },
      { src: "/projects/horenso/mentor-dashboard-ja.jpg", caption: "Mentor dashboard in Japanese" }
    ],
    specs: {
      objective: "Give interns and mentors one place for daily Ho-Ren-So reports, so progress, team updates and requests for help are written down and reviewed every day.",
      features: [
        "Daily report with 報告 report, 連絡 update and 相談 consult (with priority), hours, condition score and tomorrow's plan",
        "Draft, submit, approve or send back for revision, with reviewed reports locked from editing",
        "Role-based dashboards for admins, mentors and interns, including open consults and low-condition alerts",
        "Full English and Japanese UI, chosen per user, per session or from the browser"
      ],
      challenges: "Three roles see and change different things, and a single forgotten permission check could expose another intern's reports.",
      solutions: "Used one policy class per resource and made every controller action call authorize(), so a missing check fails loudly. Review actions run in a service inside one database transaction.",
      outcomes: [
        "Live demo on Render with demo accounts for every role",
        "GitHub Actions CI tests every change on SQLite and MySQL 8",
        "PHPStan level 8 and the CakePHP coding standard enforced, built step by step in 8 pull requests"
      ]
    }
  }
];

function MocofLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mocofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="80" height="80" rx="18" stroke="url(#mocofGrad)" strokeWidth="3" strokeDasharray="4 4" className="opacity-40" />
      <path d="M25 68V32L50 54L75 32V68" stroke="url(#mocofGrad)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="54" r="4.5" fill="#f59e0b" />
      <path d="M35 32H65" stroke="url(#mocofGrad)" strokeWidth="2.5" strokeLinecap="round" className="opacity-50" />
    </svg>
  );
}

function RenovationLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="renoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <path d="M18 48L50 20L82 48" stroke="url(#renoGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 42V80H74V42" stroke="url(#renoGrad)" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M26 62H74 M50 42V80" stroke="url(#renoGrad)" strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
      <rect x="54" y="66" width="12" height="14" rx="1.5" fill="#ffffff" />
      <circle cx="50" cy="20" r="4" fill="#ffffff" />
    </svg>
  );
}

function LifetimeLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lifetimeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <circle cx="66" cy="30" r="9" fill="#f59e0b" />
      <path d="M12 74L36 42L52 60L64 48L88 74Z" stroke="url(#lifetimeGrad)" strokeWidth="5" strokeLinejoin="round" />
      <path d="M12 84H88" stroke="url(#lifetimeGrad)" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 84V78 M34 84V78 M46 84V78 M58 84V78 M70 84V78 M82 84V78" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function ChitReminderLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chitReminderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M18 26C18 21.6 21.6 18 26 18H64C68.4 18 72 21.6 72 26V50C72 54.4 68.4 58 64 58H38L26 68V58C21.6 58 18 54.4 18 50V26Z" stroke="url(#chitReminderGrad)" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="66" cy="66" r="18" fill="#0a0a0a" stroke="url(#chitReminderGrad)" strokeWidth="5" />
      <path d="M66 57V66L72 70" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChitLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <rect x="24" y="16" width="52" height="68" rx="8" stroke="url(#chitGrad)" strokeWidth="5" />
      <rect x="38" y="10" width="24" height="12" rx="4" fill="#0a0a0a" stroke="url(#chitGrad)" strokeWidth="4" />
      <path d="M34 40H66 M34 52H66 M34 64H54" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <circle cx="64" cy="64" r="4" fill="#f59e0b" />
    </svg>
  );
}

function HorensoLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="horensoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect x="20" y="14" width="60" height="72" rx="8" stroke="url(#horensoGrad)" strokeWidth="5" />
      <rect x="30" y="28" width="40" height="10" rx="3" fill="#3b82f6" />
      <rect x="30" y="45" width="40" height="10" rx="3" fill="#10b981" />
      <rect x="30" y="62" width="40" height="10" rx="3" fill="#f59e0b" />
    </svg>
  );
}

function ProjectLogo({ image, title, customLogo }: { image: string; title: string; customLogo?: string }) {
  if (customLogo) {
    return (
      <img 
        src={customLogo} 
        alt={`${title} logo`} 
        className="w-[84%] h-[84%] object-contain rounded-[1.75rem]"
        referrerPolicy="no-referrer"
      />
    );
  }

  switch (image) {
    case "M":
      return <MocofLogo />;
    case "R":
      return <RenovationLogo />;
    case "L":
      return <LifetimeLogo />;
    case "CR":
      return <ChitReminderLogo />;
    case "CH":
      return <ChitLogo />;
    case "HR":
      return <HorensoLogo />;
    default:
      return <span className="text-3.5xl font-extrabold font-sans uppercase">{image}</span>;
  }
}

function ScreenshotGallery({ shots, title }: { shots: { src: string; caption: string }[]; title: string }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];

  return (
    <div className="w-full max-w-xl flex flex-col gap-3">
      <div className="bg-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src={shot.src}
          alt={`${title}: ${shot.caption}`}
          className="w-full aspect-[16/10] object-contain bg-black"
          loading="lazy"
        />
      </div>
      <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 text-center">{shot.caption}</p>
      <div className="grid grid-cols-4 gap-2">
        {shots.map((s, i) => (
          <button
            key={s.src}
            onClick={() => setActive(i)}
            className={`rounded-lg overflow-hidden border transition-all cursor-pointer ${i === active ? "border-primary" : "border-white/10 opacity-60 hover:opacity-100"}`}
            aria-label={`Show ${s.caption}`}
          >
            <img src={s.src} alt="" className="w-full aspect-[16/10] object-cover object-top" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [customLogos, setCustomLogos] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadedLogos: Record<string, string> = {};
    projects.forEach((proj) => {
      const saved = localStorage.getItem(`project_logo_${proj.title}`);
      if (saved) {
        loadedLogos[proj.title] = saved;
      }
    });
    setCustomLogos(loadedLogos);
  }, []);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>, projectTitle: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Create an optimal canvas to scale down and compress the photo
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 256;
        const MAX_HEIGHT = 256;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/png");
          try {
            localStorage.setItem(`project_logo_${projectTitle}`, dataUrl);
            setCustomLogos(prev => ({ ...prev, [projectTitle]: dataUrl }));
          } catch (storageError) {
            console.error("Local storage allocation failed", storageError);
            const baseResult = reader.result as string;
            setCustomLogos(prev => ({ ...prev, [projectTitle]: baseResult }));
          }
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <Section id="projects" title={<>Software <span className="text-primary">projects.</span></>} subtitle="03 — PROJECTS">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <p className="text-white/60 text-lg leading-relaxed">
            Software I have designed, built and shipped. Click any project to see screenshots, technical details and a link to the live app.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setSelectedProject(project)}
            className={`group relative bg-[#0a0a0a]/85 border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 ${project.borderColor} transition-all duration-300 flex flex-col h-full cursor-pointer hover:shadow-lg`}
          >
            {/* Project Header / Indicator */}
            <div className="p-8 pb-4 flex justify-between items-start relative z-10">
               <span className="text-white/20 font-mono text-xs font-bold tracking-widest">
                 /{String(idx + 1).padStart(2, '0')}
               </span>
               <div className="flex gap-2">
                 <a 
                   href={project.githubUrl}
                   target="_blank"
                   rel="noopener noreferrer"
                   onClick={(e) => {
                     e.stopPropagation();
                   }}
                   className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer"
                   title="GitHub repository"
                 >
                   <Github className="w-4 h-4" />
                 </a>
                 {project.liveUrl !== "#" ? (
                   <a 
                     href={project.liveUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     onClick={(e) => {
                       e.stopPropagation();
                     }}
                     className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer animate-pulse"
                     title="Open live production web app"
                   >
                     <ExternalLink className="w-4 h-4" />
                   </a>
                 ) : (
                   <button 
                     onClick={(e) => {
                       e.stopPropagation();
                       setSelectedProject(project);
                     }}
                     className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer"
                     title="View project details"
                   >
                     <ExternalLink className="w-4 h-4" />
                   </button>
                 )}
               </div>
            </div>

            {/* Central Initial Visual Logo */}
            <div className="flex-1 flex items-center justify-center py-10 relative">
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
               />
               
               {/* Hidden File Input for Logo */}
               <input 
                 type="file"
                 id={`project-logo-input-${idx}`}
                 className="hidden"
                 accept="image/*"
                 onChange={(e) => handleLogoUpload(e, project.title)}
               />

               <div 
                 onClick={(e) => {
                   e.stopPropagation();
                   document.getElementById(`project-logo-input-${idx}`)?.click();
                 }}
                 className={`w-32 h-32 bg-white/5 rounded-[2.5rem] border border-white/10 flex items-center justify-center ${project.colorTheme} shadow-sm ${project.shadowColor} group-hover:scale-110 group-hover:border-white/20 transition-all duration-500 relative overflow-hidden`}
                 title="Click to upload custom logo image for this project"
               >
                 <ProjectLogo image={project.image} title={project.title} customLogo={customLogos[project.title]} />
                 
                 {/* Neon custom hover upload action overlay */}
                 <div className="absolute inset-0 bg-[#07050a]/80 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                   <Upload className="w-5 h-5 text-white animate-bounce" />
                   <span className="text-[8px] font-mono font-black text-white mt-1 tracking-wider uppercase">
                     Upload Logo
                   </span>
                 </div>
               </div>
            </div>

            {/* Project Info card body */}
            <div className="p-8 pt-0 mt-auto">
              <div className="flex items-center justify-between group/title mb-3">
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-white/20 group-hover/title:text-primary transition-all -translate-y-1 translate-x-1" />
              </div>
              
              <p className="text-white/40 text-sm leading-relaxed mb-8 font-mono line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag, i) => (
                  <span key={i} className="text-[9px] font-mono font-bold uppercase tracking-widest text-white/30 bg-white/5 px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-primary bg-primary/5 px-2.5 py-1 rounded-md">
                    +{project.tags.length - 3} MORE
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Advanced Interactive Project Explorer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8">
            {/* Modal Backdrop overlay blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Chassis container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-full max-w-6xl h-[90vh] md:h-[80vh] bg-[#0c0c0c] border border-white/10 rounded-3xl relative overflow-hidden flex flex-col md:flex-row z-[310] shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
            >
              {/* Close Button top-right corner */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-white/60 hover:text-white transition-all z-50 cursor-pointer"
                aria-label="Close details modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Column 1: Live Interactive Mockup Platform (Design Preview Column) */}
              <div className="w-full md:w-1/2 bg-[#060606] border-b md:border-b-0 md:border-r border-white/5 flex flex-col h-[40%] md:h-full relative overflow-hidden">
                <div className="absolute top-6 left-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/30 z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                  {selectedProject.mockupType === "screenshots" ? "Screenshots" : "Interactive Demo"}
                </div>

                {/* Decorative absolute background grid */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
                />

                {/* Real-time interactive previews renderer */}
                <div className="flex-1 flex items-center justify-center p-6 md:p-12 pt-16 md:pt-16">
                  {selectedProject.mockupType === "screenshots" && selectedProject.screenshots ? (
                    <ScreenshotGallery key={selectedProject.title} shots={selectedProject.screenshots} title={selectedProject.title} />
                  ) : (
                    <InteractiveMockup />
                  )}
                </div>
              </div>

              {/* Column 2: Specs detailed writeups (Description Column) */}
              <div className="w-full md:w-1/2 flex flex-col h-[60%] md:h-full overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
                <div className="p-8 md:p-12 space-y-8 text-left">
                  
                  {/* Hero headers info block */}
                  <div>
                    <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-[0.25em] block mb-2">
                      SYSTEM ARCHITECTURE BLUEPRINT
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                      {selectedProject.title}
                    </h2>
                    
                    {/* Tags row in modal */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {selectedProject.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-mono font-bold tracking-wider text-white/60 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Deep descriptive body paragraph */}
                  <div className="space-y-3">
                    <p className="text-white/80 text-sm md:text-base leading-relaxed">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  {/* Specifications Section */}
                  <div className="space-y-6 pt-2 border-t border-white/5">
                    
                    {/* Objective Box */}
                    <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                      <h4 className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-2 flex items-center gap-1.5 font-bold">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        CORE OBJECTIVE
                      </h4>
                      <p className="text-white/90 text-xs md:text-sm leading-relaxed font-sans">
                        {selectedProject.specs.objective}
                      </p>
                    </div>

                    {/* Features checklist bullet array */}
                    <div>
                      <h4 className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-3 font-bold">
                        ENGINEERED CAPABILITIES & FEATURES
                      </h4>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {selectedProject.specs.features.map((feature, i) => (
                          <li key={i} className="flex gap-2.5 items-start text-xs text-white/70">
                            <CheckCircle2 className="w-4.5 h-4.5 text-[#10b981] flex-shrink-0 mt-0.5" />
                            <span className="font-sans leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Challenges and Solutions split block */}
                    <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                      <div>
                        <h4 className="font-mono text-[10px] text-red-400 uppercase tracking-widest mb-2 font-bold flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-red-400" />
                          THE DRIFT / CHALLENGE
                        </h4>
                        <p className="text-white/60 text-xs leading-relaxed font-mono">
                          {selectedProject.specs.challenges}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest mb-2 font-bold flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          SOLVING STRATEGY
                        </h4>
                        <p className="text-white/60 text-xs leading-relaxed font-mono">
                          {selectedProject.specs.solutions}
                        </p>
                      </div>
                    </div>

                    {/* Historic Outcomes of the build */}
                    <div className="pt-4 border-t border-white/5">
                      <h4 className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-3 font-bold flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-amber-500" />
                        MEASURED METRICS & OUTCOMES
                      </h4>
                      <div className="space-y-2.5">
                        {selectedProject.specs.outcomes.map((outcome, i) => (
                          <div key={i} className="flex gap-3 items-center bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                            <span className="font-mono text-xs text-white/25">[OUTCOME_{i+1}]</span>
                            <p className="text-xs text-white/80 font-sans font-medium">{outcome}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Actions / Live Links footer block */}
                  <div className="flex gap-4 pt-6 border-t border-white/5">
                    {selectedProject.liveUrl !== "#" ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-grow flex-1 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 transition-all hover:scale-103 text-center"
                      >
                        <Play className="w-4 h-4 fill-white" /> Open Production App
                      </a>
                    ) : (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 transition-all hover:scale-103 text-center"
                      >
                        <Github className="w-4 h-4" /> View Source on GitHub
                      </a>
                    )}
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-white/15 hover:bg-white/5 text-white underline-none text-xs font-bold uppercase tracking-widest w-16 rounded-xl flex items-center justify-center transition-all cursor-pointer hover:border-white/30"
                      title="Explore source repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/******************************************************************************
 * COMPONENT: InteractiveMockup
 * Renders highly rich prototype simulations for clicked project designs.
 *****************************************************************************/
function InteractiveMockup() {
  // Mockup Interactive States
  
  // 0. Converter (MOCOF) States
  const [converterStep, setConverterStep] = useState<"upload" | "processing" | "result">("upload");
  const [selectedFile, setSelectedFile] = useState<string>("");
  const [markupFactor, setMarkupFactor] = useState<number>(25);
  const [exchangeRate, setExchangeRate] = useState<number>(0.65);
  const [currentLog, setCurrentLog] = useState<string>("");
  const [logProgress, setLogProgress] = useState<number>(0);
  
  const rawFilesList = [
    { name: "Shangpin_Bedroom_Wardrobe.xlsx", size: "142 KB", tabs: ["Specs", "Costing"] },
    { name: "Zhaipei_Living_Console.xlsx", size: "98 KB", tabs: ["Draft", "Standard"] }
  ];

  const quotationItems = [
    { cnName: "衣柜主体 (奥松颗粒板)", enName: "Wardrobe Carcass (Oson Particle Board)", qty: 2.4, unit: "m³", cnyCost: 4500 },
    { cnName: "PET高光肤感吸塑门板", enName: "PET High-Gloss Vacuum Door Panels", qty: 4, unit: "pcs", cnyCost: 2800 },
    { cnName: "海蒂诗全拉阻尼抽屉轨道", enName: "Hettich Soft-Close Drawer Guides", qty: 4, unit: "sets", cnyCost: 720 },
    { cnName: "内置感应嵌入式LED灯带", enName: "Recessed Touch-Sensor LED Light Strip", qty: 3.5, unit: "m", cnyCost: 520 },
    { cnName: "五金不锈钢挂衣杆套件", enName: "Stainless Steel Closet Rod Set", qty: 2, unit: "sets", cnyCost: 380 },
  ];

  const triggerAIConversion = (fileName: string) => {
    setSelectedFile(fileName);
    setConverterStep("processing");
    setLogProgress(0);
    
    const logs = [
      "Initializing sheet buffer streams...",
      "Extracting cells for Shangpin Zhaipei cost matrix...",
      "AI translating: Translating materials Glossary via Context-Mapped LLM...",
      "Applying currency coefficients: 1 CNY = 0.65 MYR...",
      "Compiling final English proposal draft..."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setCurrentLog(log);
        setLogProgress((prev) => prev + 20);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setConverterStep("result");
          }, 800);
        }
      }, (index + 1) * 700);
    });
  };


  return (
    <div className="w-full max-w-sm aspect-[4/5] md:aspect-auto md:h-[450px] bg-black border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl relative">
      {/* Visual Header shell decor */}
      <div className="bg-[#111] border-b border-white/5 py-3.5 px-4 flex items-center justify-between">
        <div className="flex gap-1.5 items-center">
          <span className="w-2.5 h-2.5 bg-red-500/80 rounded-full" />
          <span className="w-2.5 h-2.5 bg-yellow-500/80 rounded-full" />
          <span className="w-2.5 h-2.5 bg-green-500/80 rounded-full" />
        </div>
        <div className="text-[9px] font-mono tracking-widest text-white/30 uppercase bg-[#070707] px-3 py-1 rounded-md border border-white/5">
          SIMULATED_INTERACTIVE_LAYOUT
        </div>
      </div>

      {/* CORE MOCKUP: CHINESE QUOTATION CONVERTER */}
      {(
        <div className="flex-1 flex flex-col bg-[#07080d] text-left p-4 overflow-hidden relative">
          {/* Subtle slate grid background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '16px 16px' }} 
          />

          {converterStep === "upload" && (
            <div className="flex-1 flex flex-col justify-between z-10 font-sans">
              <div className="space-y-4">
                <div className="border-b border-indigo-500/10 pb-2">
                  <span className="text-[10px] font-bold text-indigo-400 font-mono tracking-wider uppercase">
                    INPUT INGESTION DEPOT
                  </span>
                  <p className="text-[9px] text-white/45 font-mono mt-0.5">SUPPORTED FORMATS: .XLS, .XLSX (SHANGPIN / ZHAIPEI)</p>
                </div>

                {/* Drag and Drop Box */}
                <div 
                  onClick={() => triggerAIConversion("Shangpin_Bedroom_Wardrobe.xlsx")}
                  className="border border-dashed border-indigo-500/20 bg-indigo-500/[0.02] hover:bg-indigo-500/[0.05] hover:border-indigo-500/40 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Ingest Raw Supplier Excel</span>
                    <span className="text-[9px] font-mono text-white/35">Drag files here or click to simulate upload</span>
                  </div>
                </div>
              </div>

              {/* Sample files list to let users simulate instantly */}
              <div className="space-y-2 mt-4">
                <span className="text-[8px] font-mono text-white/40 uppercase block tracking-widest font-bold">
                  OR INGEST RECENT COMPANY FILES:
                </span>
                <div className="space-y-2">
                  {rawFilesList.map((file, idx) => (
                    <div 
                      key={idx}
                      onClick={() => triggerAIConversion(file.name)}
                      className="bg-[#0b0c12] border border-white/5 hover:border-indigo-500/25 p-3 rounded-xl flex items-center justify-between cursor-pointer transition-colors group/file"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover/file:bg-indigo-500/10 transition-all font-sans font-bold">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white group-hover/file:text-indigo-400 transition-colors">{file.name}</p>
                          <div className="flex gap-1.5 mt-0.5 text-[8px] font-mono text-white/40">
                            <span>{file.size}</span>
                            <span>•</span>
                            <span>{file.tabs.join(" + ")}</span>
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/20 group-hover/file:text-indigo-400 group-hover/file:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {converterStep === "processing" && (
            <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4 z-10">
              <div className="relative">
                <div className="w-14 h-14 rounded-full border border-indigo-500/20 flex items-center justify-center bg-indigo-500/5 font-sans">
                  <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin" />
                </div>
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-black rounded-full animate-pulse" />
              </div>

              <div className="text-center space-y-1 w-full max-w-[280px]">
                <h4 className="text-xs font-bold text-indigo-400 font-mono uppercase tracking-widest">
                  MOCOF TRANSLATE ENGINE
                </h4>
                <p className="text-[10px] text-white/80 font-mono line-clamp-1">{currentLog}</p>
              </div>

              {/* Indigo themed progress bar */}
              <div className="w-full max-w-[240px]">
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/[0.02]">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-500 ease-out"
                    style={{ width: `${logProgress}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[8px] font-mono text-white/20 mt-1.5 uppercase">
                  <span>Converting</span>
                  <span>{logProgress}%</span>
                </div>
              </div>
            </div>
          )}

          {converterStep === "result" && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden z-10 gap-3 font-sans">
              {/* Top info and download button */}
              <div className="flex justify-between items-center border-b border-indigo-500/10 pb-2">
                <div>
                  <span className="text-[9px] font-mono text-indigo-400 font-bold uppercase tracking-wider block">
                    CONVERSION OUTPUT COMPLETE
                  </span>
                  <p className="text-[9px] font-mono text-white/30 truncate max-w-[180px]">
                    {selectedFile}
                  </p>
                </div>
                <button 
                  onClick={() => alert("Simulating professional PDF Quotation Export formatted for MOCOF Malaysia client proposal.")}
                  className="px-2 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-md text-[8px] font-mono uppercase text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Download className="w-3 h-3" /> Export PDF
                </button>
              </div>

              {/* Scrollable table datasheet */}
              <div className="flex-1 overflow-y-auto space-y-2 border border-white/5 bg-[#030306] rounded-xl p-2.5" style={{ scrollbarWidth: "none" }}>
                {quotationItems.map((item, idx) => {
                  const myrPrice = Math.round(item.cnyCost * exchangeRate * (1 + markupFactor / 100));
                  return (
                    <div key={idx} className="bg-white/[0.02] border border-white/5 p-2 rounded-lg flex justify-between items-center gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[7.5px] font-mono font-bold px-1 py-0.5 rounded bg-white/5 text-white/40">
                            #{idx+1}
                          </span>
                          <span className="text-[10px] font-bold text-white truncate block">
                            {item.enName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[8px] font-mono text-white/30 mt-0.5">
                          <span className="truncate">{item.cnName}</span>
                          <span>•</span>
                          <span>{item.qty} {item.unit}</span>
                          <span>•</span>
                          <span>{item.cnyCost} CNY</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-mono font-bold text-indigo-300">
                          RM {myrPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic state widgets */}
              <div className="bg-[#0b0c12] border border-white/5 p-3 rounded-xl space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between items-center text-[8.5px] font-mono text-white/45 mb-1.5">
                      <span>Markup Factor</span>
                      <span className="text-indigo-400 font-bold">{markupFactor}%</span>
                    </div>
                    <input 
                      type="range" min="10" max="100" value={markupFactor}
                      onChange={(e) => setMarkupFactor(parseInt(e.target.value))}
                      className="w-full accent-indigo-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between items-center text-[8.5px] font-mono text-white/45 mb-1.5">
                      <span>Exchange Rate</span>
                      <span className="text-indigo-400 font-bold">1 CNY = {exchangeRate} RM</span>
                    </div>
                    <input 
                      type="range" min="50" max="80" value={exchangeRate * 100}
                      onChange={(e) => setExchangeRate(parseInt(e.target.value) / 100)}
                      className="w-full accent-indigo-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Grand total segment */}
                <div className="border-t border-white/5 pt-2 flex justify-between items-center">
                  <div className="text-left">
                    <span className="text-[8.5px] font-mono text-white/30 uppercase block">Grand Total Quotation Proposal:</span>
                    <span className="text-[10px] text-indigo-400/80 font-mono">Malaysian Ringgit (MYR) Valuation</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-mono font-black text-indigo-400">
                      RM {quotationItems.reduce((acc, item) => {
                        const myrPrice = Math.round(item.cnyCost * exchangeRate * (1 + markupFactor / 100));
                        return acc + myrPrice;
                      }, 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom control button to retry */}
              <button 
                onClick={() => setConverterStep("upload")}
                className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-[9px] font-mono uppercase text-white/60 hover:text-white transition-all text-center cursor-pointer"
              >
                Injest Another Supplier Excel File
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
