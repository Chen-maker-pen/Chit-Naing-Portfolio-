/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Services from "./components/sections/Services"; // Added
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import FinanceDashboard from "./components/sections/FinanceDashboard";
import Contact from "./components/sections/Contact";
import StarsCanvas from "./components/canvas/Stars";
import AIChatbot from "./components/layout/AIChatbot";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative z-0 bg-bg">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-[0%] z-[60]" 
        style={{ scaleX }} 
      />

      {/* Atmospheric Background Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[150px]" />
        <div 
          className="absolute bottom-0 left-0 w-full h-[30%] opacity-5 grid-floor" 
          style={{ transform: "perspective(500px) rotateX(60deg) translateY(50px)" }}
        />
      </div>

      <Navbar />
      
      <div className="relative">
        <Hero />
        <StarsCanvas />
      </div>

      <div className="relative z-10">
        <About />
        <Skills />
        <Services /> {/* Added */}
        <FinanceDashboard />
        <Projects />
        <Education />
        <Contact />
      </div>

      <footer className="py-12 border-t border-white/10 text-center text-gray-500 font-mono text-xs uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Chit Naing. All rights reserved.</p>
        <p className="mt-2 text-[10px] opacity-50">Built with React, Three.js & Firebase</p>
      </footer>

      {/* Floating Interactive Virtual Assistant & AI Chatbot */}
      <AIChatbot />
    </div>
  );
}
