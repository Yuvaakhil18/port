"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/10 px-6 md:px-12 py-8 mt-12 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <span className="text-2xl font-bold tracking-wider" style={{ fontFamily: "var(--font-heading)", color: "#f4c776" }}>
            YA
          </span>
          <span className="text-sm font-medium text-white/40 tracking-wider uppercase">
            © {new Date().getFullYear()} Yuva Akhil
          </span>
        </div>

        {/* Back to top */}
        <button 
          onClick={handleScrollTop}
          className="group flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </div>
          <span className="text-xs uppercase tracking-widest font-semibold">Back to top</span>
        </button>

        {/* Credits */}
        <div className="text-sm font-medium text-white/40 tracking-wider">
          Crafted with <span className="text-white hover:text-[#f4c776] cursor-default transition-colors">Next.js</span> & <span className="text-white hover:text-[#ffb5c8] cursor-default transition-colors">Framer</span>
        </div>

      </div>
    </footer>
  );
}
