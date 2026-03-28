"use client";

import { motion } from "framer-motion";

export default function Certifications() {
  const certs = [
    { icon: "🐍", issuer: "Infosys Springboard", title: "Python Basics", year: "2024", tag: "Programming", color: "#7eb8f7" },
    { icon: "💼", issuer: "TCS iON", title: "Young Professional", year: "2024", tag: "Professional", color: "#b87ef7" },
    { icon: "📊", issuer: "Accenture Forage", title: "Data Analytics", year: "2024", tag: "Analytics", color: "#f4c776" },
    { icon: "🌐", issuer: "IBM (edX)", title: "HTML & CSS", year: "2024", tag: "Web Dev", color: "#7eb8f7" },
    { icon: "🔬", issuer: "Accenture NA", title: "Virtual Experience", year: "2024", tag: "Simulation", color: "#ffb5c8" },
  ];

  return (
    <section id="certifications" className="w-full py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <motion.p 
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "rgba(126,184,247,0.8)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Certified & Verified
          </motion.p>
          <motion.h2 
            className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] text-white"
            style={{ fontFamily: "var(--font-heading)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
          >
            Learning backed<br/>
            by proof.
          </motion.h2>
        </div>

        {/* Horizontal Scroll Area */}
        <div className="relative -mx-6 px-6 md:mx-0 md:px-0">
          <div className="flex overflow-x-auto pb-12 snap-x snap-mandatory md:snap-none hide-scrollbar gap-6 md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
            {certs.map((cert, index) => (
              <motion.div
                key={index}
                className="group relative flex-shrink-0 w-[260px] md:w-auto snap-center flex flex-col p-6 rounded-2xl border transition-all duration-500 overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "rgba(255,255,255,0.06)",
                }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.6, type: "spring", bounce: 0.4 }}
                whileHover={{ 
                  y: -8, 
                  borderColor: `rgba(${hexToRgb(cert.color)}, 0.3)`,
                  backgroundColor: "rgba(255,255,255,0.04)"
                }}
              >
                {/* Top Accent Line */}
                <div 
                  className="absolute top-0 left-0 right-0 h-[3px] opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{ background: cert.color }}
                />

                {/* Background Hover Glow */}
                <div 
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ background: cert.color }}
                />

                <span className="text-3xl mb-6 block">{cert.icon}</span>
                
                <p className="text-xs uppercase tracking-wider mb-2 font-medium" style={{ color: cert.color }}>
                  {cert.issuer}
                </p>
                <h3 className="text-xl text-white font-medium mb-8" style={{ fontFamily: "var(--font-heading)" }}>
                  {cert.title}
                </h3>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-xs text-white/50">
                  <span>{cert.year}</span>
                  <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10">{cert.tag}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
    : '255, 255, 255';
}
