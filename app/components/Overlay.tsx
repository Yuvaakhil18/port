"use client";

import { useRef, useEffect, useMemo, useState } from "react";
import {
  motion,
  useTransform,
  MotionValue,
} from "framer-motion";

/* ══════════════════════════════════════════════════════
   SECTION DATA — Map 0%–100%
   ══════════════════════════════════════════════════════ */

interface Section {
  id: string;
  start: number;
  end: number;
  position: "center" | "left" | "right" | "center-top" | "contact-area";
  content: React.ReactNode;
}

/* ── Reusable Small Components ── */

function Label({ children, color = "rgba(244,199,118,0.8)" }: { children: React.ReactNode; color?: string }) {
  return (
    <p
      className="text-label mb-4 md:mb-6"
      style={{ color }}
    >
      {children}
    </p>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-section mb-3 md:mb-5">{children}</h2>;
}

function Sub({ children, color = "rgba(255,255,255,0.7)" }: { children: React.ReactNode; color?: string }) {
  return (
    <p className="text-body mb-2" style={{ color }}>
      {children}
    </p>
  );
}

function Desc({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm md:text-base leading-relaxed mt-4 max-w-lg" style={{ color: "rgba(255,255,255,0.55)" }}>
      {children}
    </p>
  );
}

function TagPills({ tags, color = "#f4c776", bg = "rgba(244,199,118,0.05)" }: { tags: string[], color?: string, bg?: string }) {
  return (
    <div className="flex flex-wrap gap-2 mt-5">
      {tags.map((t) => (
        <span
          key={t}
          className="px-3 py-1.5 rounded-full text-[10px] sm:text-xs border"
          style={{ borderColor: color.replace(")", ", 0.3)").replace("rgb", "rgba"), color, background: bg }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function GoldLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-block mt-5 text-xs sm:text-sm tracking-[0.15em] uppercase font-medium transition-opacity hover:opacity-80"
      style={{ color: "#f4c776" }}
    >
      {children} →
    </a>
  );
}

/* ── Content definitions ── */

function IntroContent() {
  return (
    <>
      <h1 className="text-display mb-4">Yuva Akhil</h1>
      <Sub>Computer Science Student</Sub>
      <p className="text-sm md:text-base mt-2" style={{ color: "rgba(255,255,255,0.4)" }}>
        Visakhapatnam, India • 2023–2027
      </p>
    </>
  );
}

function WhatIDoContent() {
  return (
    <>
      <Heading>I build real things</Heading>
      <Sub>For real people. With real impact.</Sub>
      {/* Inline mini marquee */}
      <div className="mt-8 overflow-hidden w-full max-w-lg">
        <motion.div
          className="flex whitespace-nowrap gap-6"
          animate={{ x: [0, -300] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          {[1, 2].map((n) => (
            <span
              key={n}
              className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold"
              style={{ color: "rgba(244,199,118,0.7)" }}
            >
              NEXT.JS ✦ PYTHON ✦ HTML ✦ CSS ✦ AI WORKFLOWS ✦&nbsp;
            </span>
          ))}
        </motion.div>
      </div>
    </>
  );
}

function Project01Content() {
  return (
    <>
      <Label>Project 01</Label>
      <Heading>Garuda Developers</Heading>
      <Sub color="#ffb5c8">Built for my father&apos;s company ❤️</Sub>
      <Desc>Full business website for a civil infrastructure company in Visakhapatnam.</Desc>
      <TagPills tags={["HTML", "CSS", "JavaScript"]} />
      <GoldLink href="#">garuda-infra-website</GoldLink>
    </>
  );
}

function Project02Content() {
  return (
    <>
      <Label>Project 02 • Hackathon</Label>
      <Heading>Yunetra</Heading>
      <Sub color="#7eb8f7">Trade Skills. Not Money.</Sub>
      <Desc>India&apos;s peer-to-peer skill exchange platform for college students.</Desc>
      <TagPills tags={["Next.js", "React", "Tailwind", "Vercel"]} color="#7eb8f7" bg="rgba(126,184,247,0.05)" />
      <GoldLink href="https://yunetra.vercel.app">yunetra.vercel.app</GoldLink>
    </>
  );
}

function Project03Content() {
  return (
    <>
      <Label>Project 03 • Creative</Label>
      <Heading>Varanasi</Heading>
      <Sub color="#ffb5c8">A cinematic fan experience 🎬</Sub>
      <Desc>SS Rajamouli fan-made countdown site with Sanskrit quotes and audio.</Desc>
      <TagPills tags={["HTML", "CSS", "JavaScript"]} color="#ffb5c8" bg="rgba(255,181,200,0.05)" />
      <GoldLink href="https://yuvaakhil18.github.io/varanasi">yuvaakhil18.github.io/varanasi</GoldLink>
    </>
  );
}

function SkillsContent() {
  return (
    <>
      <Label color="rgba(255,181,200,0.8)">My Arsenal</Label>
      <Heading>The tools I use</Heading>
      <Sub>to build and ship.</Sub>
      <div className="mt-6 space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Languages</p>
          <TagPills tags={["Python", "HTML", "CSS", "JavaScript"]} />
        </div>
        <div className="mt-4">
          <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>AI Tools</p>
          <TagPills tags={["Gemini", "Claude", "Cursor", "Kling AI", "Weavy AI"]} color="#7eb8f7" bg="rgba(126,184,247,0.05)" />
        </div>
      </div>
      <p className="text-sm mt-6" style={{ color: "rgba(244,199,118,0.7)" }}>I know which AI to use for what 🚀</p>
    </>
  );
}

function CertsContent() {
  const certs = [
    { icon: "🐍", name: "Python Basics", issuer: "Infosys Springboard", year: "2024" },
    { icon: "💼", name: "Young Professional", issuer: "TCS iON", year: "2024" },
    { icon: "📊", name: "Data Analytics", issuer: "Accenture Forage", year: "2024" },
    { icon: "🌐", name: "HTML & CSS", issuer: "IBM edX", year: "2024" },
  ];
  return (
    <>
      <Label color="rgba(126,184,247,0.8)">Certified &amp; Verified</Label>
      <Heading>Learning backed</Heading>
      <Sub>by proof.</Sub>
      <div className="mt-6 space-y-3">
        {certs.map((c, i) => (
          <motion.div key={i} className="flex items-center gap-3 text-sm md:text-base">
            <span className="text-lg">{c.icon}</span>
            <span style={{ color: "rgba(255,255,255,0.8)" }}>{c.name}</span>
            <span style={{ color: "rgba(255,255,255,0.35)" }}>— {c.issuer}, {c.year}</span>
          </motion.div>
        ))}
      </div>
    </>
  );
}

function ExperienceContent() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Label color="#a855f7">Real World</Label>
      <Heading>Where learning<br />met practice.</Heading>
      
      {/* Accenture Large Card */}
      <div 
        className="mt-8 flex flex-col md:flex-row rounded-[20px] overflow-hidden backdrop-blur-sm border transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]"
        style={{
          background: "rgba(168,85,247,0.04)",
          borderColor: "rgba(168,85,247,0.15)",
        }}
      >
        <div className="md:w-[40%] p-8 md:p-12 relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#a855f7] opacity-60" />
          <h3 className="text-3xl md:text-4xl font-medium text-[#a855f7]" style={{ fontFamily: "var(--font-heading)" }}>Accenture</h3>
          <p className="text-sm mt-1 mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>Forage Virtual Program</p>
          <div className="text-lg md:text-xl font-medium text-white mb-2">Data Analytics &amp; Visualization</div>
          <div className="text-sm text-white/40 flex items-center gap-2">
            North America <span className="w-1 h-1 rounded-full bg-white/20" /> Remote <span className="w-1 h-1 rounded-full bg-white/20" /> 2024
          </div>
        </div>
        <div className="md:w-[60%] p-8 md:p-12 border-t md:border-t-0 md:border-l border-[#a855f7]/10 flex flex-col justify-center">
          <p className="text-base text-white/60 leading-relaxed">
            Hands-on simulation focusing on robust data cleaning methodologies, interactive dashboard creation, and presenting compelling client analytics reports that drive business decisions.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Data Cleaning", "Excel Dashboards", "Client Reporting", "Business Storytelling"].map(t => (
              <span key={t} className="px-3 py-1 text-xs rounded-full border border-[#a855f7]/30 bg-[#a855f7]/10 text-[#a855f7]/80">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExtraContent() {
  const cards = [
    { icon: "🏏", text: "Represented CSE in college cricket league", color: "#7ef7b8" },
    { icon: "🎨", text: "Designed posters for college fests with Canva", color: "#ffb5c8" },
    { icon: "🚀", text: "E-Cell IIT Bombay startup workshop", color: "#f4c776" },
  ];
  return (
    <div className="w-full">
      <Label>Beyond Code</Label>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <div key={i} className="p-6 rounded-[16px] border border-white/5 bg-white/5 backdrop-blur-sm transition-transform hover:-translate-y-1">
            <div className="text-3xl mb-4">{c.icon}</div>
            <p className="text-sm text-white/80 leading-relaxed font-light">{c.text}</p>
            <div className="mt-4 w-6 h-[2px]" style={{ background: c.color }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsContent() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center w-full max-w-4xl mb-24">
        {[
          { num: "5+", label: "Projects Shipped" },
          { num: "3", label: "Live Deployments" },
          { num: "4", label: "Certifications" },
          { num: "2nd", label: "Year CS Student" },
        ].map((s, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <span className="text-6xl md:text-7xl lg:text-8xl font-light mb-4" style={{ color: "#f4c776", fontFamily: "var(--font-heading)" }}>
              {s.num}
            </span>
            <span className="text-xs md:text-sm tracking-[0.2em] font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Second Marquee Component integrated here so it fades with stats */}
      <div className="w-[100vw] overflow-hidden py-4 border-y border-[#7eb8f7]/15 bg-[#7eb8f7]/5">
        <motion.div
          className="flex whitespace-nowrap gap-8"
          animate={{ x: [-600, 0] }} // scrolls RIGHT
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          {[1, 2, 3].map((n) => (
            <span key={n} className="text-xs md:text-sm uppercase tracking-[0.3em] font-medium" style={{ color: "rgba(126,184,247,0.7)" }}>
              AVAILABLE FOR INTERNSHIPS ✦ OPEN TO COLLABORATE ✦ LET&apos;S BUILD SOMETHING ✦ VISAKHAPATNAM → WORLD ✦&nbsp;
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function ContactContent() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("yuvaakhil2318@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full flex flex-col items-center justify-between min-h-[90vh] pb-12 pt-20">
      
      <div className="w-full max-w-[720px] relative">
        {/* Massive Liquid Blob Behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] pointer-events-none opacity-10 blur-[100px] animate-blob" 
             style={{ background: "linear-gradient(45deg, #f4c776, #ffb5c8)" }} />

        <div className="relative z-10 p-8 md:p-16 rounded-[24px] bg-white/[0.02] border border-white/[0.08] backdrop-blur-sm overflow-hidden group">
          
          {/* Animated gradient border on hover using a shiny sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f4c776]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

          {/* Top Section */}
          <div className="text-center mb-12 relative z-10">
            <Label color="rgba(255,255,255,0.4)">What&apos;s Next</Label>
            <div className="text-4xl md:text-5xl mb-4 animate-[wave_2s_infinite_transform-origin:70%_70%] inline-block">👋</div>
            <Heading>Say hello.</Heading>
            <p className="text-white/60 text-sm md:text-base leading-relaxed mt-4">
              I&apos;m Yuva Akhil — CS student from Vizag.<br />
              Got a project? An idea? Or just want to talk?<br />
              I&apos;m always open to new opportunities.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3 relative z-10">
            {/* Email Row */}
            <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group/row">
              <div className="flex items-center gap-4">
                <span className="text-xl opacity-50">📧</span>
                <span className="text-sm md:text-base text-white/80">yuvaakhil2318@gmail.com</span>
              </div>
              <button onClick={copyEmail} className="text-xs md:text-sm text-[#f4c776] tracking-wider font-medium opacity-0 group-hover/row:opacity-100 transition-opacity whitespace-nowrap">
                {copied ? "Copied! ✅" : "Copy →"}
              </button>
            </div>
            
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/c-yuva-akhil-71b1b3328" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group/row">
              <div className="flex items-center gap-4">
                <span className="text-xl opacity-50">💼</span>
                <span className="text-sm md:text-base text-white/80">linkedin.com/in/c-yuva-akhil-71b1b3328</span>
              </div>
              <span className="text-xs md:text-sm text-[#7eb8f7] tracking-wider font-medium opacity-0 group-hover/row:opacity-100 transition-opacity">Open →</span>
            </a>

            {/* GitHub */}
            <a href="https://github.com/yuvaakhil18" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group/row">
              <div className="flex items-center gap-4">
                <span className="text-xl opacity-50">🐙</span>
                <span className="text-sm md:text-base text-white/80">github.com/yuvaakhil18</span>
              </div>
              <span className="text-xs md:text-sm text-white/60 tracking-wider font-medium opacity-0 group-hover/row:opacity-100 transition-opacity">Open →</span>
            </a>

            {/* Location */}
            <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
              <div className="flex items-center gap-4">
                <span className="text-xl opacity-50">📍</span>
                <span className="text-sm md:text-base text-white/80">Visakhapatnam, Andhra Pradesh, India</span>
              </div>
              <span className="text-xl">🇮🇳</span>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="mailto:yuvaakhil2318@gmail.com"
            className="mt-8 relative w-full p-[18px] rounded-[12px] flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(244,199,118,0.3)] group/btn"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#f4c776] to-[#ffb5c8] opacity-90 group-hover/btn:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
            <span className="relative z-10 text-[#0a0a0f] text-base md:text-lg tracking-widest font-bold uppercase">
              Start a Conversation →
            </span>
          </a>

        </div>
      </div>

      {/* Footer Strip */}
      <footer className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-white/[0.05] mt-auto">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 w-full">
          <span className="text-2xl font-bold tracking-wider" style={{ fontFamily: "var(--font-heading)", color: "#f4c776" }}>
            YA
          </span>
          <div className="flex gap-4">
            <a href="https://linkedin.com" className="text-xs uppercase tracking-widest text-white/40 hover:text-[#f4c776] transition-colors">LinkedIn</a>
            <a href="https://github.com" className="text-xs uppercase tracking-widest text-white/40 hover:text-[#f4c776] transition-colors">GitHub</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between w-full text-center gap-2">
          <span className="text-[10px] md:text-xs text-white/30 tracking-widest uppercase">© 2026 Yuva Akhil. All rights reserved.</span>
          <span className="text-[10px] md:text-xs text-white/30 tracking-widest uppercase">Built with code, AI, and purpose. 🎌</span>
          <span className="text-[10px] md:text-xs text-white/30 tracking-widest uppercase flex items-center gap-1">Visakhapatnam, India 🇮🇳</span>
        </div>

        {/* Back to top handled in a fixed UI component or here */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="md:fixed bottom-6 right-6 w-12 h-12 rounded-full border border-[#f4c776]/30 bg-[#f4c776]/10 text-[#f4c776] flex flex-col items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(244,199,118,0.4)] z-50"
          aria-label="Back to top"
        >
          <span className="text-sm font-bold">↑</span>
        </button>
      </footer>

    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SECTION MAP
   ══════════════════════════════════════════════════════ */

const SECTIONS: Section[] = [
  { id: "intro",       start: 0.00, end: 0.08, position: "center",     content: <IntroContent /> },
  { id: "whatido",     start: 0.08, end: 0.16, position: "left",       content: <WhatIDoContent /> },
  { id: "project01",   start: 0.16, end: 0.24, position: "right",      content: <Project01Content /> },
  { id: "project02",   start: 0.24, end: 0.33, position: "left",       content: <Project02Content /> },
  { id: "project03",   start: 0.33, end: 0.41, position: "right",      content: <Project03Content /> },
  { id: "skills",      start: 0.41, end: 0.50, position: "left",       content: <SkillsContent /> },
  { id: "certs",       start: 0.50, end: 0.60, position: "right",      content: <CertsContent /> },
  { id: "experience",  start: 0.60, end: 0.70, position: "center",     content: <ExperienceContent /> },
  { id: "extra",       start: 0.70, end: 0.80, position: "center",     content: <ExtraContent /> },
  { id: "stats",       start: 0.80, end: 0.90, position: "center",     content: <StatsContent /> },
  { id: "contact",     start: 0.90, end: 1.00, position: "contact-area", content: <ContactContent /> },
];

/* ══════════════════════════════════════════════════════
   OVERLAY SECTION RENDERER
   ══════════════════════════════════════════════════════ */

function OverlaySection({
  section,
  scrollYProgress,
}: {
  section: Section;
  scrollYProgress: MotionValue<number>;
}) {
  const { start, end, position } = section;
  const fadeInEnd = start + (end - start) * 0.2;
  const fadeOutStart = start + (end - start) * 0.8;

  const opacity = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 1, 1, 0]
  );

  const slideX = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    position === "left"
      ? [-80, 0, 0, -80]
      : position === "right"
      ? [80, 0, 0, 80]
      : [0, 0, 0, 0]
  );

  const slideY = useTransform(
    scrollYProgress,
    [start, fadeInEnd],
    position === "center" || position === "center-top" || position === "contact-area" ? [30, 0] : [0, 0]
  );

  // Position classes
  let positionClasses = "items-center justify-center text-center px-6";
  let maxWidth = "max-w-xl";

  if (position === "center-top") {
    positionClasses = "items-center justify-start text-center pt-32 px-6";
  } else if (position === "left") {
    positionClasses = "items-start justify-center text-left pl-8 md:pl-20 lg:pl-32 pr-6";
  } else if (position === "right") {
    positionClasses = "items-end justify-center text-right pr-8 md:pr-20 lg:pr-32 pl-6";
  } else if (position === "contact-area") {
    positionClasses = "items-center justify-start px-2 w-full";
    maxWidth = "w-full"; // Contacts/Extra maps out entirely
  }

  // Handle subtle bg tint shifts based on section ID
  let tintColor = "rgba(10,10,15,0.7)";
  if (section.id.includes("project")) tintColor = "rgba(20, 15, 10, 0.75)"; // warm tint
  if (section.id === "skills") tintColor = "rgba(10, 15, 25, 0.75)"; // cool blue tint
  if (section.id === "certs" || section.id === "experience") tintColor = "rgba(20, 10, 25, 0.75)"; // purple tint
  if (section.id === "contact") tintColor = "rgba(25, 20, 10, 0.85)"; // gold tint
  
  // Gradient direction based on position
  const gradientBg =
    position === "left"
      ? `linear-gradient(to right, ${tintColor.replace('0.75', '0.9')} 0%, ${tintColor.replace('0.75', '0.4')} 60%, transparent 100%)`
      : position === "right"
      ? `linear-gradient(to left, ${tintColor.replace('0.75', '0.9')} 0%, ${tintColor.replace('0.75', '0.4')} 60%, transparent 100%)`
      : position === "contact-area"
      ? `linear-gradient(to top, ${tintColor.replace('0.85', '0.95')} 0%, ${tintColor.replace('0.85', '0.6')} 80%, transparent 100%)`
      : `radial-gradient(ellipse at center, ${tintColor} 0%, transparent 70%)`;

  return (
    <motion.div
      className={`absolute inset-0 flex flex-col ${positionClasses} pointer-events-none`}
      style={{ opacity }}
    >
      {/* Dark gradient backdrop */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-1000"
        style={{ background: gradientBg }}
      />

      {/* Content */}
      <motion.div
        className={`relative z-10 w-full ${maxWidth} pointer-events-auto`}
        style={{ x: slideX, y: slideY }}
      >
        {section.content}
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN EXPORT
   ══════════════════════════════════════════════════════ */

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  return (
    <div className="absolute inset-0 z-10" style={{ height: "1500vh" }}>
      <div className="sticky top-0 h-screen w-full">
        {/* All overlay sections */}
        {SECTIONS.map((section) => (
          <OverlaySection
            key={section.id}
            section={section}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  );
}
