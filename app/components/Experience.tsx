"use client";

import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Freelance Developer",
      company: "Garuda Developers",
      date: "2024 - Present",
      desc: "Architected and deployed a corporate portfolio platform focusing on mechanical construction domains, integrating high-performance animations and responsive layouts.",
      tech: ["HTML", "CSS", "JS", "Framer"],
      color: "#ffb5c8"
    },
    {
      role: "Founder & Lead Developer",
      company: "Yunetra",
      date: "2024",
      desc: "Designed and built a peer-to-peer skill exchange platform specifically for college networks to democratize learning without monetary friction.",
      tech: ["Next.js", "Tailwind CSS", "React"],
      color: "#7eb8f7"
    },
    {
      role: "Hackathon Participant",
      company: "Various Tech Events",
      date: "2023 - 2024",
      desc: "Competed in multiple regional hackathons, specializing in rapid prototyping, UI/UX conceptualization, and AI-augmented full-stack development.",
      tech: ["Python", "AI APIs", "Cursor"],
      color: "#f4c776"
    }
  ];

  return (
    <section id="experience" className="relative w-full py-32 px-6 md:px-12 overflow-hidden">
      
      {/* Background Subtle Glow */}
      <div 
        className="absolute top-[20%] left-[-200px] pointer-events-none rounded-full blur-[100px] opacity-10"
        style={{ width: "600px", height: "600px", background: "radial-gradient(circle, #ffb5c8, transparent)" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.p 
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "rgba(255,181,200,0.8)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            The Journey
          </motion.p>
          <motion.h2 
            className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] text-white"
            style={{ fontFamily: "var(--font-heading)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
          >
            Experience.
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 pl-8 md:pl-12 space-y-16">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              className="relative group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
            >
              {/* Timeline Dot */}
              <div 
                className="absolute -left-[37px] md:-left-[53px] top-1.5 w-3 h-3 rounded-full border border-white/20 bg-[#0a0a0f] transition-colors duration-300 group-hover:bg-white"
                style={{ boxShadow: `0 0 10px ${exp.color}40` }}
              />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl md:text-3xl text-white font-medium mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                    {exp.role}
                  </h3>
                  <p className="text-lg font-medium" style={{ color: exp.color, fontFamily: "var(--font-body)" }}>
                    {exp.company}
                  </p>
                </div>
                <div className="text-sm tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {exp.date}
                </div>
              </div>
              
              <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
                {exp.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map(t => (
                  <span key={t} className="px-3 py-1 text-xs rounded border border-white/10 bg-white/5 text-white/50">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
