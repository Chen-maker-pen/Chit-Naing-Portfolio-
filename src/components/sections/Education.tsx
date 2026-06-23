import { motion } from "motion/react";
import { Section } from "../layout/Section";

const timeline = [
  {
    period: "2024 - Present",
    title: "Software Engineering (Dual Degree)",
    org: "Asia Pacific University (APU) & De Montfort University (UK)",
    desc: "Focusing on advanced systems design, data structures, and emerging technologies. Consistently maintaining high academic standards.",
  },
  {
    period: "2023 - 2024",
    title: "Foundation in Computing",
    org: "Asia Pacific University (APU)",
    desc: "Gained core logical foundations, mathematics for computing, and basic software development principles.",
  },
];

const Education = () => {
  return (
    <Section id="education" title={<>Academic <span className="text-primary">Path</span></>} subtitle="Chronicle_Logs">
      <div className="grid md:grid-cols-2 gap-8">
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-secondary opacity-20 group-hover:opacity-100 transition-all" />
            <span className="font-mono text-primary text-[10px] tracking-[0.3em] block mb-4 uppercase font-bold">
              [{item.period}]
            </span>
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors uppercase tracking-tight">{item.title}</h3>
            <p className="text-white/60 font-mono text-xs mb-4 uppercase tracking-tighter">{item.org}</p>
            <p className="text-white/40 leading-relaxed text-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
