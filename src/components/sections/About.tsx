import { motion } from "motion/react";
import { Section } from "../layout/Section";
import { 
  GraduationCap, 
  Code, 
  Rocket, 
  Database, 
  Award, 
  Sparkles, 
  Terminal 
} from "lucide-react";

const About = () => {
  const cards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-primary" />,
      title: "Academic Path",
      desc: "Dual degree student at APU (Malaysia) and DMU (UK), specializing in Software Engineering. High scores in Algorithms, Data Structures, and System Analysis.",
    },
    {
      icon: <Database className="w-5 h-5 text-secondary" />,
      title: "Full-Stack Proficiency",
      desc: "Deep knowledge in full-stack engineering, designing optimized PostgreSQL schemas, modular server endpoints, and asynchronous worker queues.",
    },
    {
      icon: <Code className="w-5 h-5 text-primary" />,
      title: "Core Obsession",
      desc: "Architecting complex event loops, secure authentication pipelines, real-time sync systems, and immersive cosmic-themed portfolios.",
    },
    {
      icon: <Award className="w-5 h-5 text-secondary" />,
      title: "Milestones & Achievements",
      desc: "Engineered NEXUS AI Talent assessment portal, awarded Best Hackathon Pick for outstanding architectural logic and visual clarity.",
    }
  ];

  return (
    <Section id="about" title="Personnel Profile" subtitle="System_Analysis">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        {/* Left main info card list (Span 7) */}
        <div className="md:col-span-7 order-2 md:order-1 space-y-6">
          {/* Neon header tag */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest text-purple-300">
            <Terminal className="w-3.5 h-3.5 animate-pulse" />
            <span>OPERATOR_ID: CHIT_NAING_v2026</span>
          </div>

          <p className="text-lg text-white/85 leading-relaxed font-sans font-medium">
            I am a Software Engineering virtuoso driven by an absolute obsession to construct 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 font-black tracking-wide"> INTERACTIVE & COGNITIVE EXPERIENCES</span>. 
            My duality in robust backend systems engineering and pixel-perfect design rhythm facilitates pristine solutions where artistic visual flow meets mathematically optimized performance.
          </p>

          {/* Quick interactive parameters grid */}
          <div className="grid grid-cols-2 gap-4 bg-white/[0.01] border border-white/5 p-4 rounded-2xl">
            {[
              { label: "ACADEMIC RANK", val: "BSc (Hons) Software Engineering" },
              { label: "INSTITUTIONS", val: "APU (Malaysia) & DMU (UK)" },
              { label: "SPECIALIZED FEATS", val: "LLM Pipelines, Event Locks, shaders" },
              { label: "DESIGN CREED", val: "Honesty, Symmetry, Negative Space" }
            ].map((param, i) => (
              <div key={i} className="font-mono text-left">
                <span className="text-[8px] text-white/30 block uppercase tracking-widest font-black leading-none">{param.label}</span>
                <span className="text-xs text-white/70 block mt-1 uppercase font-bold">{param.val}</span>
              </div>
            ))}
          </div>

          {/* Cards loop with modern visual grid */}
          <div className="grid sm:grid-cols-2 gap-4.5">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-[#05040a]/40 border border-white/5 p-5 rounded-2xl flex flex-col gap-3.5 hover:bg-white/5 hover:border-primary/20 transition-all border-l-2 border-l-primary group cursor-default"
              >
                <div className="bg-white/[0.03] border border-white/10 w-fit p-2.5 rounded-xl group-hover:bg-primary/10 group-hover:border-primary/25 transition-all">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-1.5 text-white group-hover:text-primary transition-colors">{card.title}</h3>
                  <p className="text-[10.5px] text-white/45 leading-relaxed font-sans">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right profile photo layout (Span 5) */}
        <div className="md:col-span-5 relative order-1 md:order-2 flex justify-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-full max-w-[340px] aspect-[4/5] relative"
          >
             {/* Profile Frame with beautiful glowing ring accents */}
             <div className="absolute inset-x-0 bottom-0 top-0 border border-primary/30 rounded-2xl rotate-3 scale-[1.03] z-0 animate-pulse duration-1000" />
             <div className="absolute inset-x-0 bottom-0 top-0 border border-secondary/30 rounded-2xl -rotate-3 scale-[1.03] z-0 animate-pulse duration-[2000ms]" />
             
             <div 
               className="relative h-full w-full bg-[#05060b] rounded-2xl overflow-hidden border border-white/10 z-10 group hover:border-primary/40 transition-colors"
             >
                <img 
                  src="/profile/chit-naing.jpg" 
                  alt="Chit Naing" 
                  width={680}
                  height={850}
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 select-none"
                />
                
                {/* Bottom fade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-black/15 to-transparent opacity-80" />
                
                {/* Tech overlays */}
                <div className="absolute top-4 right-4 flex gap-1 z-20">
                   {[1,2,3].map(i => <div key={i} className="w-1 h-4 bg-primary/40 rounded-full" />)}
                </div>
                <div className="absolute bottom-6 left-6 z-20 flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded border border-white/5">
                   <Sparkles className="w-3 h-3 text-primary animate-spin" style={{ animationDuration: '4s' }} />
                   <p className="text-[9px] font-mono text-primary uppercase tracking-widest font-black">AUTHENTICATED_OPERATOR</p>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default About;
