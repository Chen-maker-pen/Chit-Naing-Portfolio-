import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Section } from "../layout/Section";
import { 
  GraduationCap, 
  Code, 
  Camera, 
  Rocket, 
  Database, 
  Award, 
  Sparkles, 
  Terminal 
} from "lucide-react";

const About = () => {
  const [profileImage, setProfileImage] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Attempt to load the user's uploaded portrait from localStorage
    const savedPhoto = localStorage.getItem("profile_photo");
    if (savedPhoto) {
      setProfileImage(savedPhoto);
    } else {
      // High-quality, beautifully lit professional developer/profile headshot placeholder
      setProfileImage("https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=600&h=750");
    }
  }, []);

  const handleCardClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Create an optimal canvas to scale down and compress the photo
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 400;
        const MAX_HEIGHT = 500;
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
          const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
          try {
            localStorage.setItem("profile_photo", dataUrl);
            setProfileImage(dataUrl);
          } catch (storageError) {
            console.error("Local storage allocation failed", storageError);
            const baseResult = reader.result as string;
            setProfileImage(baseResult);
          }
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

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
             {/* Hidden file input */}
             <input 
               type="file"
               ref={fileInputRef}
               onChange={handleImageChange}
               accept="image/*"
               className="hidden"
             />

             {/* Profile Frame with beautiful glowing ring accents */}
             <div className="absolute inset-x-0 bottom-0 top-0 border border-primary/30 rounded-2xl rotate-3 scale-[1.03] z-0 animate-pulse duration-1000" />
             <div className="absolute inset-x-0 bottom-0 top-0 border border-secondary/30 rounded-2xl -rotate-3 scale-[1.03] z-0 animate-pulse duration-[2000ms]" />
             
             <div 
               onClick={handleCardClick}
               className="relative h-full w-full bg-[#05060b] rounded-2xl overflow-hidden border border-white/10 z-10 group cursor-pointer hover:border-primary/40 transition-colors"
             >
                {profileImage && (
                  <img 
                    src={profileImage} 
                    alt="Chit Naing" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                )}
                
                {/* Custom Overlay for drag/upload feedback */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-black/15 to-transparent opacity-80" />
                
                {/* Upload call to action */}
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white mb-2 shadow-lg">
                    <Camera className="w-5 h-5 animate-pulse" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Click to upload photo
                  </span>
                  <span className="text-[9px] font-mono text-white/50 lowercase mt-0.5">
                    (your exact headshot)
                  </span>
                </div>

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
