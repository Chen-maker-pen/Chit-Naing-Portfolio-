import { motion } from "motion/react";
import { Section } from "../layout/Section";
import { Cpu, Globe, Layout, Palette, ArrowRight, Brain, Zap } from "lucide-react";

const services = [
  {
    icon: <Brain className="w-7 h-7 text-[#ec4899]" />,
    title: "AI Agent & LLM Integration",
    desc: "Developing autonomous agentic workflows, custom semantic Search and Grounding modules, vector storage, and tailored pipeline pipelines.",
    code: "AI_COGNITIVE_CORE",
    index: "01"
  },
  {
    icon: <Cpu className="w-7 h-7 text-[#8b5cf6]" />,
    title: "Robust Full-Stack Architectures",
    desc: "Architecting scale-ready databases, blazing-fast Redis caches, resilient background job queues, and securely locked API endpoints.",
    code: "CORE_LOGIC_INIT",
    index: "02"
  },
  {
    icon: <Zap className="w-7 h-7 text-[#06b6d4]" />,
    title: "SaaS & Web Applications",
    desc: "Constructing scalable modern React platforms, robust stripe commerce checkouts, and responsive dashboard environments.",
    code: "SYSTEM_SAAS_PRO",
    index: "03"
  },
  {
    icon: <Layout className="w-7 h-7 text-[#e11d48]" />,
    title: "Flawless UI/UX Engine",
    desc: "Crafting client-facing designs with high-fidelity, extreme layout attention, intuitive negative space, and butter-smooth animation patterns.",
    code: "UI_SYSTEM_v2.0",
    index: "04"
  },
  {
    icon: <Globe className="w-7 h-7 text-[#10b981]" />,
    title: "WebGL & Immersive 3D",
    desc: "Powering rich canvas configurations, web interactions, custom three-dimensional shaders, and attention-grabbing fluid landing overlays.",
    code: "WEBGL_ENGINE_RUN",
    index: "05"
  },
  {
    icon: <Palette className="w-7 h-7 text-[#f59e0b]" />,
    title: "Premium Styling & Brand Systems",
    desc: "Establishing highly optimized typographic structures, corporate vector identities, and unified design tokens to maximize customer conversions.",
    code: "BRAND_IDENT_SYNC",
    index: "06"
  }
];

const Services = () => {
  return (
    <Section id="services" title={<>Available <span className="text-primary">Services</span></>} subtitle="System_Offerings">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#07080d]/60 border border-white/5 p-8 rounded-2xl backdrop-blur-md hover:border-primary/30 hover:bg-[#07080d]/90 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)] transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[340px]"
          >
            {/* Top Glowing Neon Active Line */}
            <div className="absolute top-0 left-0 w-0 h-[3px] bg-gradient-to-r from-primary via-purple-500 to-indigo-500 group-hover:w-full transition-all duration-500" />

            {/* Corner wire lines representing precision design */}
            <div className="absolute top-3 right-3 text-[9px] font-mono text-white/10 uppercase tracking-widest pointer-events-none group-hover:text-white/20 transition-colors">
              // {service.index}
            </div>

            <div className="space-y-6">
              {/* Dual-layered Icon glow bezel */}
              <div className="relative inline-block">
                <div className="absolute inset-x-0 bottom-0 h-8 bg-primary/20 blur-xl rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl group-hover:bg-primary/5 group-hover:border-primary/25 transition-all duration-500">
                  {service.icon}
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-primary transition-colors pr-6">
                  {service.title}
                </h3>
                <p className="text-white/50 text-[12px] leading-relaxed font-sans">
                  {service.desc}
                </p>
              </div>
            </div>

            {/* Micro Details and Action Line */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:animate-ping" />
                <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest group-hover:text-white/45 transition-colors">{service.code}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-white/15 group-hover:text-primary group-hover:translate-x-1.5 transition-all" />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Services;
