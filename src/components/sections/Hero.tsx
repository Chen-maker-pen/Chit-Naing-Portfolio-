import { motion } from "motion/react";
import Hero3D from "../canvas/Hero3D";
import { Sparkles, Github, Linkedin, Mail } from "lucide-react";

const Hero = ({ revealed }: { revealed: boolean }) => {
  return (
    <section className="relative w-full min-h-screen mx-auto flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* 3D Background (Centered or slightly offset) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        {revealed && <Hero3D />}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Typography & Bio */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={revealed ? { opacity: 1, x: 0 } : undefined}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative z-20"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8">
             <Sparkles className="w-4 h-4 text-primary" />
             <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60">
               Available for Internships · 2025 / 26
             </span>
          </div>
          
          <h1 className="text-6xl md:text-[110px] font-display font-bold leading-[0.95] tracking-tight text-white mb-4">
            Chit Naing <br />
            <span className="text-primary">Software Engineering Student.</span>
          </h1>
          
          <p className="text-lg text-white/60 max-w-xl mb-12 leading-relaxed">
            Building systems. Solving problems. Shipping ideas. Dual-award student at 
            <span className="text-white font-semibold"> APU & De Montfort University</span>, 
            exploring the intersection of clean code, beautiful interfaces and resilient systems.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center mb-12">
            <a 
              href="#projects"
              className="px-8 py-4 bg-primary text-white font-bold text-sm rounded-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.5)] text-center cursor-pointer inline-flex items-center justify-center"
            >
              View my work
            </a>
            <a 
              href="https://github.com/Chen-maker-pen"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/10 text-white font-bold text-sm rounded-xl hover:bg-white/5 transition-all text-center cursor-pointer inline-flex items-center justify-center"
            >
              Get in touch
            </a>
            
            <div className="flex items-center gap-4 ml-2">
               <a 
                 href="https://github.com/Chen-maker-pen" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:text-primary transition-all"
               >
                  <Github className="w-5 h-5" />
               </a>
               <a 
                 href="https://www.linkedin.com/in/chit-naing-9443a1336" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:text-primary transition-all"
               >
                  <Linkedin className="w-5 h-5" />
               </a>
               <a 
                 href="mailto:chitn0188@gmail.com" 
                 className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:text-primary transition-all"
               >
                  <Mail className="w-5 h-5" />
               </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Code Card & Stats */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           animate={revealed ? { opacity: 1, x: 0 } : undefined}
           transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
           className="relative"
        >
           {/* Code Snippet Card */}
           <div className="glass p-6 rounded-[2rem] border-white/5 relative z-10 mb-6">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-3 h-3 rounded-full bg-rose-500/40" />
                 <div className="w-3 h-3 rounded-full bg-amber-500/40" />
                 <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
                 <div className="ml-auto flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Currently Building</span>
                 </div>
              </div>
              <div className="font-mono text-sm space-y-2">
                 <p className="text-white/40">// CURRENTLY</p>
                 <div className="space-y-1">
                    <p><span className="text-secondary">const</span> <span className="text-primary">me</span> = &#123;</p>
                    <p className="pl-4">name: <span className="text-amber-200">"Chit Naing"</span>,</p>
                    <p className="pl-4">role: <span className="text-amber-200">"SE Student"</span>,</p>
                    <p className="pl-4">stack: [<span className="text-amber-200">"React"</span>, <span className="text-amber-200">"Node"</span>,</p>
                    <p className="pl-16"><span className="text-amber-200">"Python"</span>, <span className="text-amber-200">"Three.js"</span>],</p>
                    <p className="pl-4">status: <span className="text-amber-200">"building"</span>,</p>
                    <p>&#125;;</p>
                 </div>
              </div>
           </div>

           {/* Stat Grid */}
           <div className="grid grid-cols-3 gap-4">
              <div className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                 <p className="text-2xl font-bold text-white mb-1">3+</p>
                 <p className="text-[8px] font-mono uppercase tracking-widest text-white/40">Years Coding</p>
              </div>
              <div className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                 <p className="text-2xl font-bold text-white mb-1">15+</p>
                 <p className="text-[8px] font-mono uppercase tracking-widest text-white/40">Projects</p>
              </div>
              <div className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                 <p className="text-2xl font-bold text-white mb-1">2</p>
                 <p className="text-[8px] font-mono uppercase tracking-widest text-white/40">Universities</p>
              </div>
           </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-mono">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
