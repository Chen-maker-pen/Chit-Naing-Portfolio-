import { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

interface SectionProps {
  children: ReactNode;
  id: string;
  className?: string;
  title?: ReactNode;
  subtitle?: string;
}

export const Section = ({ children, id, className, title, subtitle }: SectionProps) => {
  return (
    <section id={id} className={cn("py-24 px-6 md:px-12 max-w-7xl mx-auto", className)}>
      {(title || subtitle) && (
        <div className="mb-16">
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-mono text-[10px] uppercase tracking-[0.3em] mb-4 font-bold"
            >
              {subtitle.replace(/ /g, "_")}
            </motion.p>
          )}
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold leading-tight"
            >
              {typeof title === "string" ? (
                title.split(" ").map((word, i) => (
                  <span key={i} className={i === 0 ? "text-white" : "text-white/40"}>{word} </span>
                ))
              ) : (
                title
              )}
            </motion.h2>
          )}
        </div>
      )}
      {children}
    </section>
  );
};
