"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative w-full py-32 px-6 md:px-12 flex flex-col items-center justify-center min-h-[70vh] text-center overflow-hidden">
      
      {/* Background Central Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full blur-[120px] opacity-10"
        style={{ width: "800px", height: "800px", background: "radial-gradient(circle, #f4c776, #7eb8f7, transparent)" }}
      />

      <div className="relative z-10 max-w-3xl flex flex-col items-center">
        
        <motion.p 
          className="text-xs font-semibold tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(244,199,118,0.8)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Next Steps
        </motion.p>
        
        <motion.h2 
          className="text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight leading-none text-white mb-10"
          style={{ fontFamily: "var(--font-heading)" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          Say Hello.
        </motion.h2>

        <motion.p 
          className="text-lg md:text-2xl font-light mb-16 max-w-2xl"
          style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-body)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
        >
          Whether you have a project in mind, an internship opportunity, or just want to chat about AI workflows, my inbox is open.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 w-full justify-center"
        >
          {/* Email Button */}
          <a 
            href="mailto:yuvaakhil2318@gmail.com"
            className="group relative px-8 py-5 rounded-full overflow-hidden flex items-center justify-center border border-white/10"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <div className="absolute inset-0 bg-[#f4c776] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
            <span className="relative z-10 text-base md:text-lg tracking-wider font-medium group-hover:text-[#0a0a0f] transition-colors duration-500 delay-100">
              yuvaakhil2318@gmail.com
            </span>
          </a>

          {/* Social Links */}
          <div className="flex gap-4 justify-center">
            <a 
              href="https://linkedin.com" 
              target="_blank" rel="noreferrer"
              className="w-[68px] h-[68px] rounded-full flex items-center justify-center border border-white/10 bg-white/5 transition-colors hover:bg-white/10 hover:border-white/20"
            >
              <span className="text-xl">in</span>
            </a>
            <a 
              href="https://github.com" 
              target="_blank" rel="noreferrer"
              className="w-[68px] h-[68px] rounded-full flex items-center justify-center border border-white/10 bg-white/5 transition-colors hover:bg-white/10 hover:border-white/20"
            >
              <span className="text-xl">gh</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
