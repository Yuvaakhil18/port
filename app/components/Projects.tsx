"use client";

import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="relative w-full overflow-hidden py-32 px-6 md:px-12">
      {/* Background Liquid Blob */}
      <div
        className="absolute top-[20%] right-[-200px] pointer-events-none rounded-full mix-blend-screen"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(244,199,118,0.15) 0%, rgba(126,184,247,0.1) 50%, transparent 70%)",
          filter: "blur(80px)",
        }}
        // simple animate via CSS inside standard class or inline style, wait doing framer
      />
      
      <motion.div 
        className="absolute top-[20%] right-[-100px] pointer-events-none w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, #f4c776, #7eb8f7)",
          filter: "blur(120px)",
          opacity: 0.06,
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="mb-24 max-w-3xl">
          <motion.p 
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "rgba(244,199,118,0.8)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            What I&apos;ve Built
          </motion.p>
          <motion.h2 
            className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
          >
            Real projects.<br/>
            Real impact.
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl font-light"
            style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
          >
            From a father&apos;s business to a college startup — every project has a story.
          </motion.p>
        </div>

        {/* Featured Project: Yunetra */}
        <motion.div 
          className="group relative w-full rounded-2xl md:rounded-[32px] overflow-hidden flex flex-col lg:flex-row mb-12 transition-all duration-500"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          whileHover={{ 
            y: -4, 
            borderColor: "rgba(244,199,118,0.3)",
            boxShadow: "0 20px 60px rgba(244,199,118,0.08)" 
          }}
        >
          {/* Left Side Content */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center lg:w-[45%] z-10 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-8 self-start"
                 style={{ borderColor: "rgba(244,199,118,0.4)", background: "rgba(244,199,118,0.05)" }}>
              <span className="text-xs font-medium text-[#f4c776]">⭐ Featured • Hackathon Project</span>
            </div>
            
            <h3 className="text-4xl md:text-5xl text-white font-medium mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Yunetra
            </h3>
            <p className="text-xl md:text-2xl text-[#f4c776] font-light mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Trade Skills. Not Money.
            </p>
            
            <p className="text-sm md:text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
              A peer-to-peer skill exchange platform designed to bridge the gap between college students. Built to democratize learning by trading what you know for what you want to learn.
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {['Next.js', 'React', 'Tailwind', 'Vercel'].map(tech => (
                <span key={tech} className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-white/70">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a href="#" className="px-6 py-3 rounded-full text-sm font-medium transition-transform hover:scale-105"
                 style={{ background: "#f4c776", color: "#0a0a0f" }}>
                View Live &rarr;
              </a>
              <a href="#" className="px-6 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-white/5"
                 style={{ borderColor: "rgba(255,255,255,0.2)", color: "white" }}>
                GitHub &rarr;
              </a>
            </div>
          </div>

          {/* Right Side Mockup */}
          <div className="relative w-full lg:w-[55%] min-h-[300px] lg:min-h-[500px] overflow-hidden border-t lg:border-t-0 lg:border-l border-white/5 bg-black/20 flex items-center justify-center p-8">
            {/* Subtle animated gradient border frame */}
            <div className="absolute inset-0 z-0 opacity-50 bg-[radial-gradient(circle_at_50%_50%,rgba(126,184,247,0.1)_0%,transparent_60%)]" />
            
            <motion.div 
              className="relative z-10 w-full max-w-md aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border border-white/10 group-hover:scale-[1.02] transition-transform duration-500"
              style={{
                background: "linear-gradient(135deg, rgba(126,184,247,0.2), rgba(244,199,118,0.2))"
              }}
            >
              <div className="w-full h-8 bg-black/40 border-b border-white/10 flex items-center px-4 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <div className="w-full h-full p-6 flex flex-col gap-4 opacity-50">
                <div className="w-1/3 h-4 rounded bg-white/20" />
                <div className="w-full h-32 rounded bg-white/10" />
                <div className="w-2/3 h-4 rounded bg-white/10" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Smaller Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          
          <ProjectCard 
            badge="❤️ Personal"
            title="Garuda Developers"
            sub="Built for my father's company"
            desc="A professional corporate portfolio website detailing ongoing mechanical construction projects."
            tech={['HTML', 'CSS', 'JS']}
            accent="#ffb5c8"
            delay={0.1}
          />
          
          <ProjectCard 
            badge="🎬 Creative"
            title="Varanasi"
            sub="SS Rajamouli fan experience"
            desc="A cinematic tribute landing page featuring heavy GSAP animations and scroll interactions."
            tech={['HTML', 'CSS', 'JS']}
            accent="#7eb8f7"
            delay={0.2}
          />

          <ProjectCard 
            badge="🏍️ Practice"
            title="GT650 Landing Page"
            sub="Layout & styling clone"
            desc="A pixel-perfect responsive clone of the Royal Enfield Continental GT650 product page."
            tech={['HTML', 'CSS']}
            accent="#ffffff"
            delay={0.3}
          />

          <ProjectCard 
            badge="🐍 First App"
            title="Temperature Converter"
            sub="My first Python CLI app"
            desc="A simple command line utility tool written completely in Python."
            tech={['Python']}
            accent="#7ef7b8"
            delay={0.4}
          />

        </div>
      </div>
    </section>
  );
}

function ProjectCard({ badge, title, sub, desc, tech, accent, delay }: {
  badge: string, title: string, sub: string, desc: string, tech: string[], accent: string, delay: number
}) {
  return (
    <motion.div 
      className="group relative flex flex-col p-8 rounded-2xl border transition-all duration-500 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.015)",
        borderColor: "rgba(255,255,255,0.06)",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      whileHover={{ 
        y: -4, 
        borderColor: `rgba(${hexToRgb(accent)}, 0.4)`,
        backgroundColor: "rgba(255,255,255,0.03)"
      }}
    >
      {/* Background Hover Glow */}
      <div 
        className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ background: accent }}
      />

      <span className="text-xs font-medium mb-6 inline-block" style={{ color: "rgba(255,255,255,0.6)" }}>
        {badge}
      </span>
      
      <h4 className="text-2xl md:text-3xl text-white font-medium mb-1" style={{ fontFamily: "var(--font-heading)" }}>
        {title}
      </h4>
      <p className="text-sm md:text-base font-medium mb-4 transition-colors duration-300" 
         style={{ color: accent, fontFamily: "var(--font-body)" }}>
        {sub}
      </p>
      
      <p className="text-sm leading-relaxed mb-8 flex-grow" style={{ color: "rgba(255,255,255,0.5)" }}>
        {desc}
      </p>

      <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
        <div className="flex flex-wrap gap-2">
          {tech.map(t => (
            <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded border border-white/10 text-white/50">
              {t}
            </span>
          ))}
        </div>
        <a href="#" className="text-xs font-semibold uppercase tracking-wider transition-colors hover:text-white" 
           style={{ color: "rgba(255,255,255,0.4)" }}>
          View Live &rarr;
        </a>
      </div>
    </motion.div>
  );
}

// Helper for hover glow rgba conversion
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
    : '255, 255, 255';
}
