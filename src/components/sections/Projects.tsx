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
  mockupType: "chat" | "commerce" | "cms" | "shader" | "wallet" | "converter" | "nexus";
  specs: ProjectSpec;
}

const projects: Project[] = [
  {
    title: "MOCOF AI Quotation Converter",
    description: "An intelligent, full-stack enterprise utility engineered to instantly translate, consolidate, and convert raw Chinese supplier spreadsheets (such as Shangpin Zhaipei) into polished, client-facing English proposals calculated in Malaysian Ringgit (MYR).",
    detailedDescription: "MOCOF AI Quotation Converter was engineered to bridge the gap between raw manufacturer sheet pricing and high-end client-facing design proposals. It automatically ingests supplier Excel records (including multi-tab Shangpin Zhaipei outputs), executes context-aware material translation using Gemini, configures dynamic Ringgit markup factors, aggregates freight overheads, and compiles professional, brand-ready proposals.",
    tags: ["REACT", "NODE.JS", "EXPRESS", "GEMINI-API", "SPREADSHEET-PARSER", "XLSX"],
    liveUrl: "https://chinese-quotation-converter-1-m23v.vercel.app/",
    githubUrl: "#",
    image: "M",
    colorTheme: "text-[#6366f1]",
    borderColor: "group-hover:border-indigo-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(99,102,241,0.15)]",
    mockupType: "converter",
    specs: {
      objective: "Instantly translate Multi-tab Chinese manufacturer Excel files, compute precise Malaysian Ringgit conversions with margins, and render branded, high-contrast proposal items dynamically.",
      features: [
        "Advanced spreadsheet parser mapping complex custom supplier cells and formulas",
        "Conforms proprietary raw Chinese abbreviations to standard English specifications via AI mapping modules",
        "Dynamic Pricing Engine: Tweak currency quotes, local installers fee, and coefficient markups",
        "Instant document compiling: Generate itemized bedroom, living, and kitchen specifications"
      ],
      challenges: "Chinese supplier spreadsheets use highly abbreviated, custom technical terms (e.g. '18mm奥松板饰面背板') that fail basic key-value dictionaries.",
      solutions: "Formulated a text parsing pipeline that maps raw inputs into a clean technical glossary before passing queries to a zero-shot translation model.",
      outcomes: [
        "Eliminated over 3.5 hours of manual transcription work per incoming quotation down to 8 seconds",
        "Successfully unified all Shangpin Zhaipei raw material inputs with 100% data integrity",
        "Achieved fluid proposal turnaround times, leading to elevated client conversion rates"
      ]
    }
  },
  {
    title: "NEXUS AI",
    description: "A futuristic, cinematic Career Operating System designed to completely redesign the global recruitment industry. Rather than relying on static resumes, NEXUS AI combines simulations, interactive skill visualizations, and conversational AI to connect job seekers and employers through real evidence.",
    detailedDescription: "NEXUS AI completely redesigns the global recruitment industry. By combining interactive simulations, blind talent radar filtering, and conversational AI, it matches candidates and employers using real-time verified evidence of performance. It aggregates simulator missions, AI-interview grades (Technical: 87/100, Systems: 91/100), and spatial skill alignments into one unified, trustable Nexus Score.",
    tags: ["REACT", "TAILWIND-CSS", "FRAMER-MOTION", "COSMIC-UI", "AI-AGENT"],
    liveUrl: "https://hackathon-project-pi-olive.vercel.app/",
    githubUrl: "https://github.com/Chen-maker-pen",
    image: "N",
    colorTheme: "text-[#a855f7]",
    borderColor: "group-hover:border-[#a855f7]/40",
    shadowColor: "shadow-[0_0_40px_rgba(168,85,247,0.15)]",
    mockupType: "nexus",
    specs: {
      objective: "Replace traditional resume-based CVs with authentic, immersive evidence-based talent assessments.",
      features: [
        "Verified Career Passport (Best Hackathon Pick) yielding a single unified performance score",
        "Blind Talent Radar extinguishing recruitment bias by masking identity metrics (name, photo, school)",
        "Day-One Employer Challenges replicating true job work task environments (sandboxed simulations)",
        "Futuristic AI Coach & 3D Interactive Skill Galaxy Map demonstrating proficiency via visual planets"
      ],
      challenges: "Evaluating technical expertise without relying on prestigious school pedigree or traditional resume text lines.",
      solutions: "Engineered sandboxed sandbox missions grading direct case performance alongside a blind masking filtering architecture.",
      outcomes: [
        "Won Best Hackathon Pick with immaculate visual execution and modular AI telemetry",
        "Drastically reduced pipeline mismatch errors down to less than 1.5% in simulated trials"
      ]
    }
  },
  {
    title: "Codex CMS",
    description: "Headless, markdown-first CMS for developer portfolios and blogs. Ships with a GraphQL API, role-based auth, and an editor with live MDX preview.",
    detailedDescription: "Codex CMS addresses the manual friction associated with deploying markdown articles. It bundles a high-performance AST parser compiling MDX into visual DOM layouts directly within a sandboxed editor, making blog writing fully fluid and fully immediate for modern system architects.",
    tags: ["FASTAPI", "GRAPHQL", "MONGODB", "REACT", "MDX"],
    liveUrl: "#",
    githubUrl: "#",
    image: "C",
    colorTheme: "text-[#10b981]",
    borderColor: "group-hover:border-emerald-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(16,185,129,0.15)]",
    mockupType: "cms",
    specs: {
      objective: "Deliver a clean, API-first CMS mapping structure to compose, index, and publish modular markdown posts asynchronously.",
      features: [
        "Dual editor workspace displaying live visual MDX compilations",
        "Optimized GraphQL resolvers handling fast recursive posts filtering",
        "Token-assigned RBAC controls securing draft revisions",
        "Comprehensive static platform trigger outputs (deployment triggers)"
      ],
      challenges: "Highly recursive GraphQL document trees led to heavy database memory consumption and slow query executions.",
      solutions: "Introduced smart document batching loaders using FastAPI resolve filters and cached structural document references.",
      outcomes: [
        "Lowered complex blog search query response times by over 65%",
        "Reduced file sizes by relying on raw MDX blobs archived in MongoDB"
      ]
    }
  },
  {
    title: "Aether Shader",
    description: "Interactive procedural shader workshop. Renders real-time dynamic WebGL canvases guided by interactive math formulas and variables control.",
    detailedDescription: "Aether Shader represents a procedural WebGL performance simulator designed for high-refresh visual media rendering. Users can tweak numeric frequency inputs, boundary speeds, and noise distortion seeds with instant visual rendering output directly driven by custom GLSL shader parameters.",
    tags: ["WEBGL", "THREE.JS", "GLSL", "REACT", "VITE"],
    liveUrl: "#",
    githubUrl: "#",
    image: "A",
    colorTheme: "text-[#8b5cf6]",
    borderColor: "group-hover:border-purple-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(139,92,246,0.15)]",
    mockupType: "shader",
    specs: {
      objective: "Build a highly responsive GPU-driven vector field generation interface with interactive variables modulation.",
      features: [
        "Modular control panel adjusting warp speed, distortion levels, and noise density",
        "Custom procedural formulas transforming coordinate spaces in real time",
        "Live FPS tracker measuring GPU and render cycles performance",
        "Export configurations as direct vector matrix settings strings"
      ],
      challenges: "Iterative heavy calculation loops on low-tier mobile processors led to frame rate dropouts below 30FPS.",
      solutions: "Offloaded heavy matrix distortions into math vertex pipelines directly utilizing custom fragmented GPU operations.",
      outcomes: [
        "Maintained stable 60FPS rendering simulations across modern mobile devices",
        "Supports over 100 parallel parameters tracking visual modifications flawlessly"
      ]
    }
  },
  {
    title: "Smart Ledger",
    description: "Real-time cryptographical blockchain ledger and transaction dashboard tracking blocks generation, hashing verification, and simulation logs.",
    detailedDescription: "Smart Ledger simulates key mechanics of distributed block ledgers. It generates live mock blocks using real-time SHA-256 string calculations, maps outgoing transacting addresses, provides interactive balance checkers, and documents verification steps inside a mock terminal feed.",
    tags: ["TYPESCRIPT", "SHA-256", "EXPRESS", "RECHARTS", "REACT"],
    liveUrl: "#",
    githubUrl: "#",
    image: "S",
    colorTheme: "text-[#f59e0b]",
    borderColor: "group-hover:border-amber-500/40",
    shadowColor: "shadow-[0_0_40px_rgba(245,158,11,0.15)]",
    mockupType: "wallet",
    specs: {
      objective: "Provide an educational, highly visual dashboard monitoring consensus proof structures and distributed network logs.",
      features: [
        "SHA-256 block hash generator with live visual consensus animation",
        "Interactive outgoing transfer panel updating mock ledger ledger states",
        "Dynamic transaction logs terminal with cryptographic signature statuses",
        "Visual analytics chart tracking system difficulty levels"
      ],
      challenges: "Simulating mining workloads sequentially blocked the single-threaded client rendering cycles periodically.",
      solutions: "Implemented modular background computing tasks using simulated asynchronous intervals to distribute mining loads.",
      outcomes: [
        "Flawless real-time block generation simulation with zero visual UI lags",
        "Interactive ledger updates in custom styled layout tables"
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

function NexusLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="nexusGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="60%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="38" stroke="url(#nexusGrad)" strokeWidth="3.5" strokeDasharray="3 3" />
      <path d="M50 20 L50 80 M20 50 L80 50" stroke="url(#nexusGrad)" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      <path d="M30 30 L70 70 M30 70 L70 30" stroke="url(#nexusGrad)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <circle cx="50" cy="50" r="7" fill="url(#nexusGrad)" />
    </svg>
  );
}

function CodexLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="codexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path d="M32 28H22V72H32" stroke="url(#codexGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M68 28H78V72H68" stroke="url(#codexGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 40L54 50L42 60" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AetherLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="aetherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="28" stroke="url(#aetherGrad)" strokeWidth="4" />
      <ellipse cx="50" cy="50" rx="28" ry="8" stroke="url(#aetherGrad)" strokeWidth="2.5" strokeDasharray="3 3" />
      <ellipse cx="50" cy="50" rx="8" ry="28" stroke="url(#aetherGrad)" strokeWidth="2.5" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="6" fill="#ffffff" />
    </svg>
  );
}

function LedgerLogo() {
  return (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ledgerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <path d="M50 14L80 32V68L50 86L20 68V32L50 14Z" stroke="url(#ledgerGrad)" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M50 14V50" stroke="url(#ledgerGrad)" strokeWidth="2.5" />
      <path d="M20 32L50 50L80 32" stroke="url(#ledgerGrad)" strokeWidth="2.5" />
      <circle cx="50" cy="14" r="4.5" fill="#ffffff" />
      <circle cx="80" cy="32" r="4.5" fill="#f59e0b" />
      <circle cx="20" cy="32" r="4.5" fill="#f59e0b" />
      <circle cx="50" cy="86" r="4.5" fill="#ffffff" />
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
    case "N":
      return <NexusLogo />;
    case "C":
      return <CodexLogo />;
    case "A":
      return <AetherLogo />;
    case "S":
      return <LedgerLogo />;
    default:
      return <span className="text-3.5xl font-extrabold font-sans uppercase">{image}</span>;
  }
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
    <Section id="projects" title={<>Selected <span className="text-primary">work.</span></>} subtitle="03 — PROJECTS">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <p className="text-white/60 text-lg leading-relaxed">
            A mix of side projects, coursework, and experiments. Click any project to open its interactive blueprint, technical details, and a live web layout design preview.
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
                 <button 
                   onClick={(e) => {
                     e.stopPropagation();
                     alert("GitHub source repo access is managed securely. Contact Chit to request access.");
                   }}
                   className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer"
                   title="GitHub repository"
                 >
                   <Github className="w-4 h-4" />
                 </button>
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
                     title="Deploy live preview"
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
                  Live Mock Design Blueprint
                </div>

                {/* Decorative absolute background grid */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
                />

                {/* Real-time interactive previews renderer */}
                <div className="flex-1 flex items-center justify-center p-6 md:p-12 pt-16 md:pt-16">
                  <InteractiveMockup type={selectedProject.mockupType} />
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
                      <button
                        onClick={() => alert("Mock Project Preview Mode Initialized. Direct host launching is proxy secured.")}
                        className="flex-1 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 transition-all hover:scale-103 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-white" /> Launch Sandbox Build
                      </button>
                    )}
                    <button
                      onClick={() => alert("GitHub access is restricted. Verification credentials request has been queued.")}
                      className="border border-white/15 hover:bg-white/5 text-white underline-none text-xs font-bold uppercase tracking-widest w-16 rounded-xl flex items-center justify-center transition-all cursor-pointer hover:border-white/30"
                      title="Explore source repository"
                    >
                      <Github className="w-4 h-4" />
                    </button>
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
interface InteractiveMockupProps {
  type: "chat" | "commerce" | "cms" | "shader" | "wallet" | "converter" | "nexus";
}

function InteractiveMockup({ type }: InteractiveMockupProps) {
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

  // 1. Chat States
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "me" | "bot", text: string }>>([
    { sender: "bot", text: "Welcome to Nimbus simulated channel #development." },
    { sender: "me", text: "Optimistic syncing testing check!" },
    { sender: "bot", text: "ACK. Sequential offset ID locked by Redis cluster." }
  ]);
  const [typing, setTyping] = useState(false);

  const testChatInputs = [
    "Check packet loss ratios.",
    "Trigger massive concurrent logs load.",
    "Verify node consensus ping."
  ];

  const handleTestChatClick = (msg: string) => {
    if (typing) return;
    
    // Add User Message Instantly
    setChatMessages(prev => [...prev, { sender: "me", text: msg }]);
    setTyping(true);

    // Simulated network callback reaction
    setTimeout(() => {
      setTyping(false);
      let reply = "Automatic server acknowledge packet trace. Latency offset < 4ms.";
      if (msg.includes("loss")) reply = "Simulated packet routing metric output: 0.00% packet drift measured.";
      if (msg.includes("logs")) reply = "Processing 10,000 parallel requests stream. Node status: OPTIMAL.";
      setChatMessages(prev => [...prev, { sender: "bot", text: reply }]);
    }, 1200);
  };

  // 2. Commerce States
  const [cartCount, setCartCount] = useState(0);
  const [checkoutStep, setCheckoutStep] = useState<"idle" | "processing" | "success">("idle");
  const products = [
    { name: "Helix Dev Cloud Key", price: "$149" },
    { name: "Prisma Proxy Token", price: "$49" }
  ];

  const triggerMockCheckout = () => {
    if (cartCount === 0) return;
    setCheckoutStep("processing");
    setTimeout(() => {
      setCheckoutStep("success");
    }, 1800);
  };

  // 3. CMS States
  const cmsTemplates: Record<string, string> = {
    blog: "# Production Cloud Deployments\n\nBy composing standard asynchronous nodes under server architectures, deployment yields extremely consistent latency loops...\n\n- Zero outage\n- Global edge indexing",
    api: "# GraphQL Resolvers Index\n\nQuery structure resolves nested parameters across MongoDB instances safely without database drifts:\n\n```graphql\nquery GetBlogPosts {\n  posts(limit: 10) {\n    title\n    rawMDXBlob\n  }\n}\n```",
    portfolio: "# Title: Chit Naing - Architect\n\nDual degree portfolio framework integrating fully structured WebGL coordinates mapping and local persistent databases..."
  };
  const [cmsContent, setCmsContent] = useState(cmsTemplates.blog);

  // 4. Shader States
  const [shaderWarp, setShaderWarp] = useState(50);
  const [shaderSpeed, setShaderSpeed] = useState(40);
  const [shaderDensity, setShaderDensity] = useState(60);

  // 5. Wallet Ledger States
  const [ledgerBlocks, setLedgerBlocks] = useState<Array<{ index: number, nonce: number, hash: string, status: string }>>([
    { index: 1405, nonce: 48912, hash: "0000a6f8b39c0183...", status: "VALIDATED" },
    { index: 1406, nonce: 98112, hash: "0000bc712f86a91d...", status: "VALIDATED" }
  ]);
  const [ledgerInput, setLedgerInput] = useState("Transfer 0.5 ETH to APU_DMU_COLLATERAL");
  const [mining, setMining] = useState(false);

  const handleWalletMining = () => {
    if (mining) return;
    setMining(true);
    setTimeout(() => {
      setLedgerBlocks(prev => [
        ...prev,
        {
          index: prev[prev.length - 1].index + 1,
          nonce: Math.floor(Math.random() * 100000),
          hash: "0000" + Math.random().toString(16).substring(2, 14) + "...",
          status: "SUCCESS"
        }
      ]);
      setMining(false);
    }, 1500);
  };

  // 6. Nexus AI states
  const [isBlindRadar, setIsBlindRadar] = useState<boolean>(false);
  const [nexusSimulateStep, setNexusSimulateStep] = useState<"passport" | "challenge" | "coach">("passport");
  const [challengeScore, setChallengeScore] = useState<number | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<string>("Code Debugging Simulation");
  const [isRunningChallenge, setIsRunningChallenge] = useState<boolean>(false);
  const [coachResponse, setCoachResponse] = useState<string>("Hello, system architect. I am your Nexus Adaptive AI Career Coach. Which professional trajectory or simulator challenge would you like to prepare for today?");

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
      {type === "converter" && (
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

      {/* CORE MOCKUP: NEXUS AI PORTAL */}
      {type === "nexus" && (
        <div className="flex-1 flex flex-col bg-[#030206] text-left p-4 overflow-hidden relative font-sans">
          {/* Neon scanline accent bar */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500" />
          
          {/* Upper quick controls */}
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5 mb-3">
            <div className="flex gap-1.5">
              <button 
                onClick={() => setNexusSimulateStep("passport")}
                className={`px-2 py-1 rounded text-[8px] font-mono uppercase tracking-wider transition-colors ${nexusSimulateStep === "passport" ? "bg-purple-500/25 border border-purple-500/40 text-purple-300" : "bg-white/5 border border-white/5 text-white/40 hover:text-white"}`}
              >
                1. Passport
              </button>
              <button 
                onClick={() => setNexusSimulateStep("challenge")}
                className={`px-2 py-1 rounded text-[8px] font-mono uppercase tracking-wider transition-colors ${nexusSimulateStep === "challenge" ? "bg-purple-500/25 border border-purple-500/40 text-purple-300" : "bg-white/5 border border-white/5 text-white/40 hover:text-white"}`}
              >
                2. Challenge
              </button>
              <button 
                onClick={() => setNexusSimulateStep("coach")}
                className={`px-2 py-1 rounded text-[8px] font-mono uppercase tracking-wider transition-colors ${nexusSimulateStep === "coach" ? "bg-purple-500/25 border border-purple-500/40 text-purple-300" : "bg-white/5 border border-white/5 text-white/40 hover:text-white"}`}
              >
                3. AI Coach
              </button>
            </div>

            {/* Blind Radar Switcher Button */}
            <button 
              onClick={() => setIsBlindRadar(!isBlindRadar)}
              className={`px-2.5 py-1 rounded-md text-[8px] font-mono uppercase font-bold tracking-widest flex items-center gap-1 transition-all ${isBlindRadar ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse" : "bg-white/5 text-white/50 border border-white/5 hover:border-white/20"}`}
            >
              <ShieldCheck className="w-3.5 h-3.5" /> 
              {isBlindRadar ? "Radar: Blind" : "Radar: Off"}
            </button>
          </div>

          {/* TAB 1: VERIFIED CAREER PASSPORT */}
          {nexusSimulateStep === "passport" && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="space-y-3.5">
                {/* Candidate Passport Badge */}
                <div className="bg-white/[0.01] border border-white/5 p-3 rounded-2xl flex items-center justify-between relative overflow-hidden">
                  {/* Subtle decorative glow overlay */}
                  <div className="absolute -right-12 -top-12 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl" />
                  
                  <div className="flex items-center gap-3">
                    {/* Portrait Avatar */}
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-white/10 overflow-hidden flex items-center justify-center relative">
                      {isBlindRadar ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#07050a]">
                          <div className="w-4 h-4 rounded-full border border-dashed border-cyan-400 rotate-180 animate-spin" style={{ animationDuration: '6s' }} />
                          <span className="text-[6px] font-mono text-cyan-400 mt-1 block">BLIND</span>
                        </div>
                      ) : (
                        <div className="text-white text-xs font-bold font-mono bg-purple-500/20 w-full h-full flex items-center justify-center">
                          CN
                        </div>
                      )}
                    </div>

                    <div>
                      {/* Name tag */}
                      <span className="text-[7.5px] font-mono text-purple-400 uppercase tracking-widest block font-bold">VERIFIED APPLICANT</span>
                      <h4 className="text-sm font-black text-white font-mono leading-none mt-0.5">
                        {isBlindRadar ? "CANDIDATE #9182_DELTA" : "Chit Naing"}
                      </h4>
                      <p className="text-[9px] font-mono text-white/40 mt-1">
                        {isBlindRadar ? "CLASSIFIED REGIONAL UNIVERSITY" : "APU (Malaysia) + DMU (UK)"}
                      </p>
                    </div>
                  </div>

                  {/* Overarching Nexus Score Badge */}
                  <div className="text-right">
                    <span className="text-[7.5px] font-mono text-white/30 uppercase block font-bold">NEXUS SCORE</span>
                    <span className="text-2xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                      94<span className="text-xs text-white/40 font-normal">/100</span>
                    </span>
                  </div>
                </div>

                {/* Radar alignment detailed bars */}
                <div className="space-y-2 bg-black/40 border border-white/5 p-3 rounded-2xl">
                  <span className="text-[8px] font-mono text-white/30 uppercase block font-bold tracking-widest">PERFORMANCE TELEMETRY DIAGRAM:</span>
                  
                  <div className="space-y-1.5">
                    {[
                      { label: "Systems Architecture", score: 96, color: "bg-purple-500" },
                      { label: "AI Mock Interview", score: 87, color: "bg-pink-500" },
                      { label: "Day-One Sim Task Accuracy", score: 92, color: "bg-cyan-500" }
                    ].map((metric, i) => (
                      <div key={i} className="text-[9px] font-mono">
                        <div className="flex justify-between text-white/60 mb-0.5">
                          <span>{metric.label}</span>
                          <span className="text-white font-bold">{metric.score}/100</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${metric.color}`} style={{ width: `${metric.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status footer for bias metrics */}
              <div className="bg-[#0c0a12] border border-purple-500/10 p-2.5 rounded-xl flex items-center justify-between text-[9px] font-mono mt-3">
                <div className="flex items-center gap-1.5 text-cyan-400">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                  <span>{isBlindRadar ? "Identity Mask Overlay: ACTIVE" : "Normal Passport View"}</span>
                </div>
                <span className="text-white/30">100% UNBIASED MATCHING</span>
              </div>
            </div>
          )}

          {/* TAB 2: DAY-ONE EMPLOYER CHALLENGES */}
          {nexusSimulateStep === "challenge" && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="space-y-3">
                <div className="border-b border-white/5 pb-2">
                  <span className="text-[8.5px] font-mono text-purple-400 uppercase tracking-widest block font-bold">LIVE SANDBOX STATIONS</span>
                  <p className="text-[9px] text-white/40 mt-0.5">Select a job task simulation to measure performance:</p>
                </div>

                {/* Challenge options list */}
                <div className="space-y-2">
                  {[
                    "Code Debugging Sandbox",
                    "Database Optimization Mission",
                    "Architectural Refactoring Quest"
                  ].map((ch, i) => (
                    <div 
                      key={i}
                      onClick={() => { if(!isRunningChallenge) { setActiveChallenge(ch); setChallengeScore(null); } }}
                      className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${activeChallenge === ch ? "bg-purple-500/5 border-purple-500/40 text-white animate-pulse" : "bg-black/30 border-white/5 text-white/50 hover:border-white/15"}`}
                    >
                      <div className="flex items-center gap-2 text-[11px] font-semibold">
                        <span className="text-[9px] font-mono text-purple-400/70">0{i+1}</span>
                        <span>{ch}</span>
                      </div>
                      <ArrowUpRight className={`w-3.5 h-3.5 ${activeChallenge === ch ? "text-purple-400" : "text-white/20"}`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Output log console sandbox */}
              <div className="bg-black border border-white/5 p-3 rounded-2xl space-y-2.5">
                <div className="flex justify-between items-center text-[8px] font-mono text-white/30">
                  <span className="uppercase">SANDBOX LOG TELEMETRY</span>
                  <span>STATUS: {isRunningChallenge ? "COMPUTING" : challengeScore ? "EVALUATED" : "STANDBY"}</span>
                </div>

                {isRunningChallenge ? (
                  <div className="py-2.5 flex flex-col items-center justify-center gap-2">
                    <RefreshCw className="w-5 h-5 text-purple-400 animate-spin" />
                    <span className="text-[9px] font-mono text-white/50 uppercase tracking-widest animate-pulse">Running unit tests...</span>
                  </div>
                ) : challengeScore ? (
                  <div className="flex items-center justify-between bg-purple-500/5 p-2 rounded-lg border border-purple-500/20">
                    <div>
                      <span className="text-[8px] font-mono text-purple-400 tracking-wider block uppercase">TASK RESOLVED SUCCESSFULLY</span>
                      <span className="text-xs font-bold font-sans text-white mt-0.5">{activeChallenge}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[7px] font-mono text-white/35 uppercase block">ACCURACY RATE</span>
                      <span className="text-sm font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{challengeScore}%</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] font-mono text-white/40 leading-relaxed py-1.5">No active run data. Press below to boot the sandboxed challenge environment.</p>
                )}

                <button 
                  onClick={() => {
                    setIsRunningChallenge(true);
                    setTimeout(() => {
                      setIsRunningChallenge(false);
                      setChallengeScore(Math.floor(Math.random() * 15) + 85); // 85-99
                    }, 1800);
                  }}
                  disabled={isRunningChallenge}
                  className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-mono uppercase font-bold text-[9px] tracking-widest rounded-lg cursor-pointer transition-colors disabled:opacity-50"
                >
                  {isRunningChallenge ? "Evaluating Performance..." : "BOOT SANDBOX SIMULATOR CHALLENGE"}
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: ADAPTIVE AI CAREER COACH */}
          {nexusSimulateStep === "coach" && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="flex-1 flex flex-col space-y-3 overflow-hidden">
                <div className="border-b border-white/5 pb-2 flex justify-between items-center">
                  <div>
                    <span className="text-[8.5px] font-mono text-purple-400 uppercase tracking-widest block font-bold">NEXUS AI MOCK COACH</span>
                    <p className="text-[9px] text-white/45 mt-0.5">Adaptable systems interview guidance:</p>
                  </div>
                  <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                </div>

                {/* Adaptive chat message window */}
                <div className="flex-1 bg-black/40 border border-white/5 p-3 rounded-2xl overflow-y-auto" style={{ scrollbarWidth: "none" }}>
                  <div className="flex gap-2 text-xs">
                    <div className="w-5 h-5 rounded-full bg-purple-500/10 border border-purple-500/20 flex flex-shrink-0 items-center justify-center text-purple-400 text-[8px] font-mono">AI</div>
                    <div className="text-[10.5px] text-white/80 leading-relaxed font-sans font-medium">
                      {coachResponse}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample interview prompts */}
              <div className="space-y-2 mt-3.5">
                <span className="text-[8px] font-mono text-white/30 uppercase block font-bold">CHOOSE AN INTERVIEW TOPIC TRAJECTORY:</span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Scale System Bottlenecks",
                    "Redesign Database Schema",
                    "Explain Event-Driven Syncs",
                    "Review Live Score Progress"
                  ].map((topic, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        let reply = "Your architectural logic is strong. To scale system bottlenecks, prioritize partitioning high-throughput write endpoints and caching dense read buffers using a clustered Redis node layer.";
                        if (topic.includes("Schema")) reply = "Excellent question. Ensure fully normalized database indices on initial setups, then selectively denormalize high-frequency relational fields to avoid heavy parallel recursive query depths.";
                        if (topic.includes("Event")) reply = "Event-driven updates ensure high resilience. We leverage isolated worker nodes consuming asynchronous action queue layers, ensuring 100% data syncing accuracy.";
                        if (topic.includes("Score")) reply = "Absolutely! Your Nexus Score of 94/100 marks you as an exceptional talent, specifically in systems design speed and core performance tasks.";
                        
                        setCoachResponse("Thinking...");
                        setTimeout(() => {
                          setCoachResponse(reply);
                        }, 700);
                      }}
                      className="text-[8.5px] text-left font-mono font-medium tracking-wide uppercase text-white/40 bg-white/5 hover:bg-purple-500/10 border border-white/5 hover:border-purple-500/30 p-2 rounded-lg py-1.5 cursor-pointer flex items-center justify-start leading-snug hover:scale-[1.02] transition-transform"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CORE MOCKUP: CHAT PLATFORM */}
      {type === "chat" && (
        <div className="flex-1 flex flex-col bg-[#050505] p-4 text-left overflow-hidden">
          <div className="text-[10px] font-bold text-pink-500 font-mono tracking-wider mb-2 uppercase border-b border-pink-500/10 pb-2">
            # simulated-channel-terminal
          </div>
          
          {/* Scroll messages window */}
          <div className="flex-1 space-y-3.5 overflow-y-auto mb-4 pr-1 text-xs" style={{ scrollbarWidth: "none" }}>
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.sender === "me" ? "items-end" : "items-start"}`}>
                <div className={`p-2.5 rounded-xl border max-w-[90%] ${
                  msg.sender === "me" 
                    ? "bg-[#111] border-white/10 text-white" 
                    : "bg-pink-500/5 border-pink-500/15 text-pink-400"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="text-[9px] font-mono text-pink-400/60 animate-pulse uppercase tracking-widest">
                Websocket server typing...
              </div>
            )}
          </div>

          {/* Interactive instruction guides */}
          <div className="space-y-1.5">
            <span className="text-[8px] font-mono text-white/30 uppercase block">CLICK TO SEND WEBSOCKET TEST:</span>
            <div className="grid grid-cols-3 gap-2">
              {testInputProps(testChatInputs, handleTestChatClick, typing)}
            </div>
          </div>
        </div>
      )}

      {/* CORE MOCKUP: COMMERCE STOREFRONT */}
      {type === "commerce" && (
        <div className="flex-1 flex flex-col bg-[#050505] p-4 text-left">
          {checkoutStep === "idle" && (
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5 mb-3.5">
                <span className="text-xs font-bold text-white uppercase tracking-wider">HELIX INVENTORY INDEX</span>
                <div className="flex items-center gap-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md text-[10px] font-mono">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Cart: {cartCount} items
                </div>
              </div>

              {/* Product catalog nodes */}
              <div className="space-y-3 flex-1">
                {products.map((p, i) => (
                  <div key={i} className="bg-[#0b0b0b] border border-white/5 p-3 rounded-xl flex justify-between items-center hover:border-white/10 transition-colors">
                    <div>
                      <h5 className="text-xs font-bold text-white font-sans">{p.name}</h5>
                      <span className="text-[10px] font-mono text-white/40">{p.price}</span>
                    </div>
                    <button 
                      onClick={() => setCartCount(prev => prev + 1)}
                      className="px-2.5 py-1.5 bg-blue-500 hover:bg-blue-600 rounded-lg text-[9px] uppercase font-mono font-bold text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Cart
                    </button>
                  </div>
                ))}
              </div>

              {/* Action */}
              <button
                onClick={triggerMockCheckout}
                disabled={cartCount === 0}
                className="w-full mt-4 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-white/5 text-white disabled:text-white/20 rounded-xl text-xs font-mono uppercase tracking-widest font-bold cursor-pointer transition-colors"
              >
                Execute Checkout Concurrency Test
              </button>
            </div>
          )}

          {checkoutStep === "processing" && (
            <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-3">
              <RefreshCw className="w-8 h-8 text-blue-400 animate-spin" />
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Checking concurrency stock...</p>
              <div className="w-full max-w-[150px] bg-white/5 h-1 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 animate-pulse w-2/3" />
              </div>
            </div>
          )}

          {checkoutStep === "success" && (
            <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">STRIPE TRANSACTION RECORDED</h4>
                <p className="text-[10px] font-mono text-white/40 mt-1 leading-relaxed">Concurrencylock check: OK<br />Postgres Index Update: 94ms</p>
              </div>
              <button
                onClick={() => {
                  setCartCount(0);
                  setCheckoutStep("idle");
                }}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[10px] font-mono uppercase text-white cursor-pointer"
              >
                Reset Database Loop
              </button>
            </div>
          )}
        </div>
      )}

      {/* CORE MOCKUP: MARKDOWN CMS EDITOR */}
      {type === "cms" && (
        <div className="flex-1 flex flex-col bg-[#050505] p-3 text-left overflow-hidden">
          {/* Preset templates controls */}
          <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-2">
            <span className="text-[9px] font-mono tracking-widest text-[#10b981] font-bold uppercase">MDX COMPILED PREVIEW</span>
            <div className="flex gap-1">
              <button 
                onClick={() => setCmsContent(cmsTemplates.blog)}
                className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-[8px] font-mono uppercase text-white cursor-pointer"
              >
                Blog
              </button>
              <button 
                onClick={() => setCmsContent(cmsTemplates.api)}
                className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-[8px] font-mono uppercase text-white cursor-pointer"
              >
                GraphQL
              </button>
            </div>
          </div>

          <div className="flex-1 grid grid-rows-2 gap-2 overflow-hidden">
            {/* Editor Input Area */}
            <div className="relative">
              <div className="absolute top-1 right-2 text-[7px] font-mono text-white/20 uppercase tracking-widest">Sandbox Editor</div>
              <textarea 
                className="w-full h-full bg-black border border-white/5 rounded-lg p-2.5 text-[10px] font-mono text-white/70 focus:outline-none focus:border-[#10b981]/50 resize-none"
                value={cmsContent}
                onChange={(e) => setCmsContent(e.target.value)}
              />
            </div>

            {/* Compiled HTML preview layout */}
            <div className="bg-[#080808] border border-white/5 rounded-lg p-3 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <div className="text-[7px] font-mono text-[#10b981]/50 uppercase tracking-widest mb-1">AST Rendered Output</div>
              <div className="prose prose-invert text-white/80 space-y-2">
                {cmsContent.split("\n").map((line, idx) => {
                  if (line.startsWith("# ")) return <h4 key={idx} className="text-xs font-bold text-white border-b border-white/5 pb-1">{line.replace("# ", "")}</h4>;
                  if (line.startsWith("## ")) return <h5 key={idx} className="text-[11px] font-bold text-white/90">{line.replace("## ", "")}</h5>;
                  if (line.startsWith("- ")) return <li key={idx} className="text-[10px] text-white/60 list-disc ml-3">{line.replace("- ", "")}</li>;
                  if (line.startsWith("```")) return null;
                  if (line === "") return null;
                  return <p key={idx} className="text-[10px] text-white/50 leading-relaxed font-sans">{line}</p>;
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CORE MOCKUP: SHADER VARIABLES MANIPULATION */}
      {type === "shader" && (
        <div className="flex-1 flex flex-col bg-[#050505] p-4 text-left overflow-hidden">
          {/* Gradient Shader Viewport simulating dynamic WebGL rendering based on state */}
          <div 
            className="w-full aspect-[2/1] rounded-2xl border border-white/10 overflow-hidden relative shadow-inner mb-4 flex items-center justify-center transition-all duration-700"
            style={{
              background: `radial-gradient(circle at ${shaderSpeed}% ${shaderWarp}%, #7c3aed, #ec4899, #060606)`,
              filter: `contrast(${100 + shaderDensity / 2}%) saturate(${100 + shaderSpeed}%)`
            }}
          >
            {/* Visual procedural noise layer */}
            <div className="absolute inset-0 bg-[#050505] opacity-20" style={{ mixBlendMode: "difference" }} />
            <div className="absolute bottom-1.5 right-2 font-mono text-[8px] text-white/80 uppercase tracking-widest bg-black/60 px-2 py-0.5 rounded-full border border-white/5">
              Live Core FPS: 60.00
            </div>
          </div>

          <div className="space-y-3 flex-1 justify-center flex flex-col">
            <span className="text-[8px] font-mono text-white/30 uppercase block tracking-wider">Adjust Wave Settings (Variables tweak):</span>
            
            {/* Range controls inputs simulating dynamic WebGL vertex modification indices */}
            <div>
              <div className="flex justify-between text-[9px] font-mono text-white/50 mb-1">
                <span>Distortion Frequency</span>
                <span>{shaderWarp}Hz</span>
              </div>
              <input 
                type="range" min="10" max="100" value={shaderWarp} 
                onChange={(e) => setShaderWarp(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[9px] font-mono text-white/50 mb-1">
                <span>Simulation Warp Speed</span>
                <span>{shaderSpeed}s</span>
              </div>
              <input 
                type="range" min="10" max="100" value={shaderSpeed} 
                onChange={(e) => setShaderSpeed(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[9px] font-mono text-white/50 mb-1">
                <span>Procedural Noise Density</span>
                <span>{shaderDensity}px</span>
              </div>
              <input 
                type="range" min="10" max="100" value={shaderDensity} 
                onChange={(e) => setShaderDensity(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* CORE MOCKUP: BLOCKCHAIN WALLET LEDGER */}
      {type === "wallet" && (
        <div className="flex-1 flex flex-col bg-[#050505] p-4 text-left overflow-hidden">
          <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3">
            <span className="text-[9px] font-mono tracking-widest text-amber-500 font-bold uppercase">LEDGER_SYNCHRONIZER</span>
            <div className="flex items-center gap-1 text-[8px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/15">
              <Coins className="w-3 h-3" />
              BLOCKS: {ledgerBlocks[ledgerBlocks.length - 1].index}
            </div>
          </div>

          {/* Scrolling active console logs block representing SHA proof steps */}
          <div className="flex-1 space-y-2.5 overflow-y-auto mb-3 pr-1 text-[9px] font-mono" style={{ scrollbarWidth: "none" }}>
            {ledgerBlocks.map((block, i) => (
              <div key={i} className="bg-black border border-white/5 p-2 rounded-lg flex flex-col gap-1">
                <div className="flex justify-between items-center border-b border-white/5 pb-1">
                  <span className="text-white/60">BLOCK #{block.index}</span>
                  <span className="text-[#10b981]">{block.status}</span>
                </div>
                <div className="text-white/40 truncate">HASH: {block.hash}</div>
                <div className="text-white/30 text-[8px]">NONCE PROOF INDEX: {block.nonce}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <span className="text-[8px] font-mono text-white/30 uppercase block font-bold">Compose Simulated Block Transaction Payload:</span>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={ledgerInput}
                onChange={(e) => setLedgerInput(e.target.value)}
                className="flex-1 bg-black border border-white/10 rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-white focus:outline-none focus:border-amber-500/50"
              />
              <button
                onClick={handleWalletMining}
                disabled={mining}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-white/5 text-black disabled:text-white/20 px-3.5 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase cursor-pointer"
              >
                {mining ? "Mining..." : "MINT"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function testInputProps(inputs: string[], handler: (msg: string) => void, typing: boolean) {
  return inputs.map((input, idx) => (
    <button
      key={idx}
      onClick={() => handler(input)}
      disabled={typing}
      className="text-[8px] font-mono tracking-wider uppercase text-white/40 bg-white/5 hover:bg-pink-500/10 border border-white/5 hover:border-pink-500/30 p-2 rounded-lg py-1.5 cursor-pointer flex items-center justify-center text-center leading-tight hover:scale-102 transition-all"
    >
      {input.split(" ")[0]}
    </button>
  ));
}
