"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  const text =
    "YUVA AKHIL  ✦  CS STUDENT  ✦  BUILDER  ✦  VISAKHAPATNAM  ✦  OPEN TO WORK  ✦  ";

  return (
    <div
      className="relative flex overflow-hidden w-full items-center"
      style={{
        background: "rgba(244,199,118,0.04)",
        borderTop: "1px solid rgba(244,199,118,0.15)",
        borderBottom: "1px solid rgba(244,199,118,0.15)",
        padding: "1rem 0",
      }}
    >
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: "-50%" }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* We duplicate the text twice so it scrolls seamlessly */}
          <span
            className="text-xs uppercase tracking-[0.2em] font-semibold"
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(244,199,118,0.7)",
              marginRight: "2rem",
            }}
          >
            {text}
          </span>
          <span
            className="text-xs uppercase tracking-[0.2em] font-semibold"
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(244,199,118,0.7)",
              marginRight: "2rem",
            }}
          >
            {text}
          </span>
          <span
            className="text-xs uppercase tracking-[0.2em] font-semibold"
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(244,199,118,0.7)",
              marginRight: "2rem",
            }}
          >
            {text}
          </span>
          <span
            className="text-xs uppercase tracking-[0.2em] font-semibold"
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(244,199,118,0.7)",
              marginRight: "2rem",
            }}
          >
            {text}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
