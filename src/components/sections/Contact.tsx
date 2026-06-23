import { motion } from "motion/react";
import { Section } from "../layout/Section";
import { Github, Linkedin, Mail, Send } from "lucide-react";

const Contact = () => {
  return (
    <Section id="contact" title="Get In Touch" subtitle="The Connection">
      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="glass p-10 rounded-[3rem]"
        >
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-mono uppercase tracking-widest text-gray-500 mb-2">Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-mono uppercase tracking-widest text-gray-500 mb-2">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-mono uppercase tracking-widest text-gray-500 mb-2">Message</label>
              <textarea 
                rows={4}
                placeholder="Your message..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <button className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all neon-border">
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>

        <div className="flex flex-col justify-center space-y-8">
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-bold mb-4 font-display">Let's talk about everything!</h3>
              <p className="text-gray-400 max-w-sm">
                Don't like forms? Send me an email directly or follow me on my social media.
              </p>
            </div>
            
            <div className="space-y-6">
               <a href="mailto:chitn0188@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass rounded-full flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-mono text-gray-500 uppercase">Email</p>
                    <p className="text-lg font-medium">chitn0188@gmail.com</p>
                  </div>
               </a>
               <a href="https://github.com/Chen-maker-pen" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass rounded-full flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-mono text-gray-500 uppercase">GitHub</p>
                    <p className="text-lg font-medium">github.com/Chen-maker-pen</p>
                  </div>
               </a>
               <a href="https://www.linkedin.com/in/chit-naing-9443a1336" target="_blank" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass rounded-full flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-mono text-gray-500 uppercase">LinkedIn</p>
                    <p className="text-lg font-medium">linkedin.com/in/chit-naing-9443a1336</p>
                  </div>
               </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
