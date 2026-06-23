import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Section } from "../layout/Section";
import { 
  Layout, Cpu, Database, Wrench, 
  Atom, Wind, Boxes, Code, Layers, 
  Server, Zap, Binary, FlaskConical, 
  Leaf, Flame, GitBranch, Package, PenTool, Send,
  Cloud, Sparkles, Terminal
} from "lucide-react";

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: <Layout className="w-5 h-5" />,
    count: 8,
    items: [
      { 
        name: "React", 
        value: 90, 
        icon: <Atom className="w-5 h-5 text-[#61dafb]" />, 
        color: "from-[#61dafb]/15 to-transparent", 
        borderColor: "hover:border-[#61dafb]/30 hover:shadow-[0_0_15px_rgba(97,218,251,0.05)]", 
        barColor: "bg-[#61dafb]" 
      },
      { 
        name: "Tailwind CSS", 
        value: 88, 
        icon: <Wind className="w-5 h-5 text-[#38bdf8]" />, 
        color: "from-[#38bdf8]/15 to-transparent", 
        borderColor: "hover:border-[#38bdf8]/30 hover:shadow-[0_0_15px_rgba(56,189,248,0.05)]", 
        barColor: "bg-[#38bdf8]" 
      },
      { 
        name: "TypeScript", 
        value: 92, 
        icon: <Code className="w-5 h-5 text-[#3178c6]" />, 
        color: "from-[#3178c6]/15 to-transparent", 
        borderColor: "hover:border-[#3178c6]/30 hover:shadow-[0_0_15px_rgba(49,120,198,0.05)]", 
        barColor: "bg-[#3178c6]" 
      },
      { 
        name: "Next.js", 
        value: 85, 
        icon: <Layers className="w-5 h-5 text-[#ffffff]" />, 
        color: "from-white/15 to-transparent", 
        borderColor: "hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]", 
        barColor: "bg-white" 
      },
      { 
        name: "Three.js / R3F", 
        value: 70, 
        icon: <Boxes className="w-5 h-5 text-[#ff007f]" />, 
        color: "from-[#ff007f]/15 to-transparent", 
        borderColor: "hover:border-[#ff007f]/30 hover:shadow-[0_0_15px_rgba(255,0,127,0.05)]", 
        barColor: "bg-[#ff007f]" 
      },
      { 
        name: "Framer Motion", 
        value: 88, 
        icon: <Sparkles className="w-5 h-5 text-[#a855f7]" />, 
        color: "from-[#a855f7]/15 to-transparent", 
        borderColor: "hover:border-[#a855f7]/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.05)]", 
        barColor: "bg-[#a855f7]" 
      },
      { 
        name: "Vue.js", 
        value: 75, 
        icon: <Atom className="w-5 h-5 text-[#42b883]" />, 
        color: "from-[#42b883]/15 to-transparent", 
        borderColor: "hover:border-[#42b883]/30 hover:shadow-[0_0_15px_rgba(66,184,131,0.05)]", 
        barColor: "bg-[#42b883]" 
      },
      { 
        name: "WebGL / Custom Shaders", 
        value: 72, 
        icon: <Boxes className="w-5 h-5 text-[#06b6d4]" />, 
        color: "from-[#06b6d4]/15 to-transparent", 
        borderColor: "hover:border-[#06b6d4]/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.05)]", 
        barColor: "bg-[#06b6d4]" 
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: <Cpu className="w-5 h-5" />,
    count: 7,
    items: [
      { 
        name: "Node.js", 
        value: 85, 
        icon: <Server className="w-5 h-5 text-[#339933]" />, 
        color: "from-[#339933]/15 to-transparent", 
        borderColor: "hover:border-[#339933]/30 hover:shadow-[0_0_15px_rgba(51,153,51,0.05)]", 
        barColor: "bg-[#339933]" 
      },
      { 
        name: "Express", 
        value: 80, 
        icon: <Zap className="w-5 h-5 text-[#828282]" />, 
        color: "from-[#828282]/15 to-transparent", 
        borderColor: "hover:border-[#828282]/30 hover:shadow-[0_0_15px_rgba(130,130,130,0.05)]", 
        barColor: "bg-[#828282]" 
      },
      { 
        name: "Python", 
        value: 82, 
        icon: <Binary className="w-5 h-5 text-[#3776ab]" />, 
        color: "from-[#3776ab]/15 to-transparent", 
        borderColor: "hover:border-[#3776ab]/30 hover:shadow-[0_0_15px_rgba(55,118,171,0.05)]", 
        barColor: "bg-[#3776ab]" 
      },
      { 
        name: "FastAPI", 
        value: 78, 
        icon: <Zap className="w-5 h-5 text-[#059669]" />, 
        color: "from-[#059669]/15 to-transparent", 
        borderColor: "hover:border-[#059669]/30 hover:shadow-[0_0_15px_rgba(5,150,105,0.05)]", 
        barColor: "bg-[#059669]" 
      },
      { 
        name: "Go (Golang)", 
        value: 72, 
        icon: <Terminal className="w-5 h-5 text-[#00add8]" />, 
        color: "from-[#00add8]/15 to-transparent", 
        borderColor: "hover:border-[#00add8]/30 hover:shadow-[0_0_15px_rgba(0,173,216,0.05)]", 
        barColor: "bg-[#00add8]" 
      },
      { 
        name: "GraphQL", 
        value: 80, 
        icon: <GitBranch className="w-5 h-5 text-[#e10098]" />, 
        color: "from-[#e10098]/15 to-transparent", 
        borderColor: "hover:border-[#e10098]/30 hover:shadow-[0_0_15px_rgba(225,0,152,0.05)]", 
        barColor: "bg-[#e10098]" 
      },
      { 
        name: "Flask", 
        value: 75, 
        icon: <FlaskConical className="w-5 h-5 text-[#00a88f]" />, 
        color: "from-[#00a88f]/15 to-transparent", 
        borderColor: "hover:border-[#00a88f]/30 hover:shadow-[0_0_15px_rgba(0,168,143,0.05)]", 
        barColor: "bg-[#00a88f]" 
      },
    ],
  },
  {
    id: "database",
    label: "Database & Cloud",
    icon: <Database className="w-5 h-5" />,
    count: 7,
    items: [
      { 
        name: "PostgreSQL", 
        value: 82, 
        icon: <Database className="w-5 h-5 text-[#4169e1]" />, 
        color: "from-[#4169e1]/15 to-transparent", 
        borderColor: "hover:border-[#4169e1]/30 hover:shadow-[0_0_15px_rgba(65,105,225,0.05)]", 
        barColor: "bg-[#4169e1]" 
      },
      { 
        name: "Supabase", 
        value: 84, 
        icon: <Database className="w-5 h-5 text-[#3ecf8e]" />, 
        color: "from-[#3ecf8e]/15 to-transparent", 
        borderColor: "hover:border-[#3ecf8e]/30 hover:shadow-[0_0_15px_rgba(62,207,142,0.05)]", 
        barColor: "bg-[#3ecf8e]" 
      },
      { 
        name: "MongoDB", 
        value: 80, 
        icon: <Leaf className="w-5 h-5 text-[#47a248]" />, 
        color: "from-[#47a248]/15 to-transparent", 
        borderColor: "hover:border-[#47a248]/30 hover:shadow-[0_0_15px_rgba(71,162,72,0.05)]", 
        barColor: "bg-[#47a248]" 
      },
      { 
        name: "Firestore", 
        value: 85, 
        icon: <Flame className="w-5 h-5 text-[#ffca28]" />, 
        color: "from-[#ffca28]/15 to-transparent", 
        borderColor: "hover:border-[#ffca28]/30 hover:shadow-[0_0_15px_rgba(255,202,40,0.05)]", 
        barColor: "bg-[#ffca28]" 
      },
      { 
        name: "Google Cloud (GCP)", 
        value: 75, 
        icon: <Cloud className="w-5 h-5 text-[#4285f4]" />, 
        color: "from-[#4285f4]/15 to-transparent", 
        borderColor: "hover:border-[#4285f4]/30 hover:shadow-[0_0_15px_rgba(66,133,244,0.05)]", 
        barColor: "bg-[#4285f4]" 
      },
      { 
        name: "Prisma / Drizzle ORM", 
        value: 86, 
        icon: <Layers className="w-5 h-5 text-[#2b2254]" />, 
        color: "from-[#2b2254]/15 to-transparent", 
        borderColor: "hover:border-[#2b2254]/30 hover:shadow-[0_0_15px_rgba(43,34,84,0.05)]", 
        barColor: "bg-[#5a45ff]" 
      },
      { 
        name: "Redis", 
        value: 70, 
        icon: <Zap className="w-5 h-5 text-[#d82c20]" />, 
        color: "from-[#d82c20]/15 to-transparent", 
        borderColor: "hover:border-[#d82c20]/30 hover:shadow-[0_0_15px_rgba(216,44,32,0.05)]", 
        barColor: "bg-[#d82c20]" 
      },
    ],
  },
  {
    id: "tools",
    label: "Creative & Engineering Tools",
    icon: <Wrench className="w-5 h-5" />,
    count: 7,
    items: [
      { 
        name: "GenAI (Gemini & OpenAI)", 
        value: 90, 
        icon: <Sparkles className="w-5 h-5 text-[#ec4899]" />, 
        color: "from-[#ec4899]/15 to-transparent", 
        borderColor: "hover:border-[#ec4899]/30 hover:shadow-[0_0_15px_rgba(236,72,153,0.05)]", 
        barColor: "bg-gradient-to-r from-[#ec4899] to-[#8b5cf6]" 
      },
      { 
        name: "Git & GitHub", 
        value: 95, 
        icon: <GitBranch className="w-5 h-5 text-[#f1502f]" />, 
        color: "from-[#f1502f]/15 to-transparent", 
        borderColor: "hover:border-[#f1502f]/30 hover:shadow-[0_0_15px_rgba(241,80,47,0.05)]", 
        barColor: "bg-[#f1502f]" 
      },
      { 
        name: "Docker", 
        value: 75, 
        icon: <Package className="w-5 h-5 text-[#2496ed]" />, 
        color: "from-[#2496ed]/15 to-transparent", 
        borderColor: "hover:border-[#2496ed]/30 hover:shadow-[0_0_15px_rgba(36,150,237,0.05)]", 
        barColor: "bg-[#2496ed]" 
      },
      { 
        name: "Figma", 
        value: 80, 
        icon: <PenTool className="w-5 h-5 text-[#f24e1e]" />, 
        color: "from-[#f24e1e]/15 to-transparent", 
        borderColor: "hover:border-[#f24e1e]/30 hover:shadow-[0_0_15px_rgba(242,78,30,0.05)]", 
        barColor: "bg-[#f24e1e]" 
      },
      { 
        name: "Firebase", 
        value: 88, 
        icon: <Flame className="w-5 h-5 text-[#ffa000]" />, 
        color: "from-[#ffa000]/15 to-transparent", 
        borderColor: "hover:border-[#ffa000]/30 hover:shadow-[0_0_15px_rgba(255,160,0,0.05)]", 
        barColor: "bg-[#ffa000]" 
      },
      { 
        name: "Postman", 
        value: 90, 
        icon: <Send className="w-5 h-5 text-[#ff6c37]" />, 
        color: "from-[#ff6c37]/15 to-transparent", 
        borderColor: "hover:border-[#ff6c37]/30 hover:shadow-[0_0_15px_rgba(255,108,55,0.05)]", 
        barColor: "bg-[#ff6c37]" 
      },
      { 
        name: "CI/CD & GitHub Actions", 
        value: 82, 
        icon: <GitBranch className="w-5 h-5 text-[#ffffff]" />, 
        color: "from-white/10 to-transparent", 
        borderColor: "hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]", 
        barColor: "bg-white" 
      },
    ],
  },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id);

  return (
    <Section id="skills" title={<>A toolkit built for <span className="text-primary">shipping.</span></>} subtitle="02 — SKILLS">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
        <div className="max-w-xl lg:ml-auto lg:text-right">
          <p className="text-white/60 text-lg leading-relaxed">
            I care more about the right tool for the job than any one stack. Here's where I'm fluent today.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Tab Selectors */}
        <div className="lg:w-[30%] flex flex-col gap-3">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`p-6 rounded-2xl border transition-all text-left flex items-center gap-6 ${
                activeTab === cat.id
                  ? "bg-[#111111] border-white/10 shadow-[0_0_20px_rgba(139,92,246,0.05)]"
                  : "bg-transparent border-transparent opacity-40 hover:opacity-65"
              }`}
            >
              <div className={`p-3 rounded-xl transition-all ${
                activeTab === cat.id ? "bg-primary text-white" : "bg-white/5 text-white"
              }`}>
                {cat.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">
                  {cat.label}
                </h3>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                  {cat.count} Tools
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content holding Brand logos grids */}
        <div className="lg:w-[70%] glass rounded-3xl p-10 md:p-12 relative overflow-hidden flex flex-col justify-center">
           <div className="relative z-10">
              <AnimatePresence mode="wait">
                 <motion.div
                   key={activeTab}
                   initial={{ opacity: 0, scale: 0.98 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.98 }}
                   className="grid sm:grid-cols-2 gap-6"
                 >
                    {skillCategories.find(c => c.id === activeTab)?.items.map((skill, i) => (
                      <div 
                        key={i} 
                        className={`group/skill relative bg-[#0b0b0b]/60 border border-white/5 ${skill.borderColor} rounded-2xl p-5 transition-all duration-300 flex items-center gap-5`}
                      >
                        {/* Glow Gradient back of the logo */}
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} border border-white/10 flex items-center justify-center relative flex-shrink-0 group-hover/skill:scale-105 transition-transform duration-300`}>
                           {skill.icon}
                        </div>
                        
                        {/* Information body block */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-bold text-white group-hover/skill:text-primary transition-colors truncate">
                              {skill.name}
                            </span>
                            <span className="text-[11px] font-mono text-white/30 group-hover/skill:text-white/60 transition-colors">
                              {skill.value}%
                            </span>
                          </div>
                          
                          {/* Colored responsive brand progress fill bar */}
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.value}%` }}
                              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                              className={`h-full ${skill.barColor} shadow-[0_0_12px_rgba(255,255,255,0.08)]`} 
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                 </motion.div>
              </AnimatePresence>
           </div>
           
           {/* Decorative Background Labels */}
           <div className="absolute inset-x-0 bottom-0 py-4 flex flex-wrap gap-8 justify-center opacity-[0.03] pointer-events-none border-t border-white/5 overflow-hidden">
              {["TYPESCRIPT", "REACT", "NEXT.JS", "THREE.JS", "TAILWIND CSS", "NODE.JS"].map((label, i) => (
                <span key={i} className="text-[10px] font-mono uppercase tracking-[0.6em] whitespace-nowrap">
                   {label} •
                </span>
              ))}
           </div>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
