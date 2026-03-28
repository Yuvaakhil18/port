"use client";

import { motion, MotionValue, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const DOT_SECTIONS = [
  { label: "Home", scrollPct: 0.0, threshold: 0.08 },
  { label: "Projects", scrollPct: 0.16, threshold: 0.41 },
  { label: "Skills", scrollPct: 0.41, threshold: 0.50 },
  { label: "Certs", scrollPct: 0.50, threshold: 0.60 },
  { label: "Experience", scrollPct: 0.60, threshold: 0.90 },
  { label: "Contact", scrollPct: 0.90, threshold: 1.01 },
];

export default function NavDots({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Track scroll to update active dot
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Find which section we are in
    const currentIndex = DOT_SECTIONS.findIndex(
      (sec, idx) =>
        latest >= sec.scrollPct &&
        latest < (DOT_SECTIONS[idx].threshold || 1.1)
    );
    // Fallback if exactly at 1 or between specific thresholds
    if (currentIndex !== -1 && currentIndex !== activeIndex) {
      setActiveIndex(currentIndex);
    }
  });

  const handleDotClick = (pct: number) => {
    const totalScrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const target = totalScrollable * pct;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4 items-end">
      {DOT_SECTIONS.map((sec, i) => {
        const isActive = i === activeIndex;
        return (
          <div key={sec.label} className="group relative flex items-center justify-end">
            
            {/* Tooltip */}
            <motion.span
              className="absolute right-6 mr-2 px-2 py-1 rounded bg-black/50 text-[10px] tracking-widest uppercase font-medium backdrop-blur-md border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ color: isActive ? "#f4c776" : "rgba(255,255,255,0.7)" }}
              initial={false}
              animate={{ x: isActive ? -5 : 0 }}
            >
              {sec.label}
            </motion.span>
            
            {/* Dot */}
            <button
              onClick={() => handleDotClick(sec.scrollPct)}
              className="relative flex items-center justify-center p-2"
              aria-label={`Scroll to ${sec.label}`}
            >
              <motion.div
                className="rounded-full transition-colors duration-300"
                style={{
                  background: isActive ? "#f4c776" : "#ffffff",
                }}
                animate={{
                  width: isActive ? 6 : 4,
                  height: isActive ? 6 : 4,
                  opacity: isActive ? 1 : 0.3,
                }}
              />
              {/* Invisible larger hit area for hover */}
              <div className="absolute inset-0 rounded-full scale-[2]" />
            </button>
            
          </div>
        );
      })}
    </div>
  );
}
