"use client";

import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section id="skills" className="relative w-full overflow-hidden py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 max-w-2xl">
          <motion.p 
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "rgba(255,181,200,0.8)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            My Arsenal
          </motion.p>
          <motion.h2 
            className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
          >
            The tools I use<br/>
            to build and ship.
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl font-light"
            style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
          >
            I don&apos;t just know tools — I know which tool for which job.
          </motion.p>
        </div>

        {/* Skills Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-8">
          
          {/* Row 1: Large Featured Card */}
          <motion.div 
            className="md:col-span-6 relative rounded-[32px] overflow-hidden group p-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            {/* Animated Shimmer Border */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(126,184,247,0.3)_50%,transparent_100%)] bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite]" />
            
            <div className="relative h-full w-full bg-[#0a0a0f] rounded-[30px] p-8 md:p-12 border border-white/10 group-hover:bg-[#0d0d1a] transition-colors duration-500 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(126,184,247,0.1),transparent_50%)]" />
              
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start justify-between">
                <div className="max-w-md">
                  <h3 className="text-3xl md:text-4xl text-white font-medium mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                    AI-Augmented Builder
                  </h3>
                  <p className="text-lg text-white/60 mb-8 leading-relaxed">
                    I know which AI to use for what. That&apos;s the real skill in 2026. 🚀
                  </p>
                </div>
                
                {/* AI Tools Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full md:w-auto">
                  {['Gemini', 'Claude', 'Cursor', 'Kling AI', 'Weavy AI', 'Canva AI'].map((ai, i) => (
                    <div key={i} className="px-4 py-3 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-sm font-medium text-white/80 whitespace-nowrap">
                      {ai}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Row 2: Two Equal Cards */}
          <Card 
            title="Languages" 
            className="md:col-span-3"
            accent="#f4c776"
            delay={0.1}
          >
            <div className="grid grid-cols-2 gap-6 mt-6">
              {[
                { name: 'Python', pct: '85%' },
                { name: 'HTML/CSS', pct: '90%' },
                { name: 'JavaScript', pct: '80%' },
                { name: 'TypeScript', pct: '60%' }
              ].map(lang => (
                <div key={lang.name} className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/80">{lang.name}</span>
                    <span className="text-[#f4c776]">{lang.pct}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-[#f4c776] rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: lang.pct }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card 
            title="Frameworks & Tools" 
            className="md:col-span-3"
            accent="#7eb8f7"
            delay={0.2}
          >
            <div className="flex flex-wrap gap-3 mt-6">
              {['Next.js', 'React.js', 'Tailwind CSS', 'Framer Motion', 'Git', 'GitHub', 'VS Code', 'Vercel'].map(tool => (
                <span 
                  key={tool} 
                  className="px-4 py-2 text-sm rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/10 hover:text-white"
                >
                  {tool}
                </span>
              ))}
            </div>
          </Card>

          {/* Row 3: Three Small Cards */}
          <Card 
            title="Design" 
            className="md:col-span-2"
            accent="#ffb5c8"
            delay={0.3}
          >
            <ul className="mt-6 flex flex-col gap-3 text-white/70 text-sm">
              <li className="flex items-center gap-2"><span className="text-[#ffb5c8]">✦</span> Canva AI Pro</li>
              <li className="flex items-center gap-2"><span className="text-[#ffb5c8]">✦</span> Figma Basics</li>
              <li className="flex items-center gap-2"><span className="text-[#ffb5c8]">✦</span> UI/UX Intuition</li>
            </ul>
          </Card>

          <Card 
            title="Deployment" 
            className="md:col-span-2"
            accent="#7ef7b8"
            delay={0.4}
          >
            <ul className="mt-6 flex flex-col gap-3 text-white/70 text-sm">
              <li className="flex items-center gap-2"><span className="text-[#7ef7b8]">✦</span> GitHub Pages</li>
              <li className="flex items-center gap-2"><span className="text-[#7ef7b8]">✦</span> Vercel hosting</li>
              <li className="flex items-center gap-2"><span className="text-[#7ef7b8]">✦</span> Domain Mgmt</li>
            </ul>
          </Card>

          <Card 
            title="Soft Skills" 
            className="md:col-span-2"
            accent="#f4c776"
            delay={0.5}
          >
            <ul className="mt-6 flex flex-col gap-3 text-white/70 text-sm">
              <li className="flex items-center gap-2"><span className="text-[#f4c776]">✦</span> Creative Problem Solving</li>
              <li className="flex items-center gap-2"><span className="text-[#f4c776]">✦</span> Fast Learner</li>
              <li className="flex items-center gap-2"><span className="text-[#f4c776]">✦</span> Shipping Mindset</li>
            </ul>
          </Card>

        </div>
      </div>
    </section>
  );
}

function Card({ 
  title, 
  className = "", 
  children,
  accent,
  delay = 0
}: { 
  title: string, 
  className?: string, 
  children: React.ReactNode,
  accent: string,
  delay?: number
}) {
  return (
    <motion.div 
      className={`relative p-8 rounded-3xl border transition-all duration-500 overflow-hidden group ${className}`}
      style={{
        background: "rgba(255,255,255,0.02)",
        borderColor: "rgba(255,255,255,0.06)",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      whileHover={{ 
        y: -4, 
        borderColor: `rgba(${hexToRgb(accent)}, 0.4)`,
      }}
    >
      <div 
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ background: accent }}
      />
      <h3 className="text-2xl text-white font-medium mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
    : '255, 255, 255';
}
