"use client";

import { motion } from "framer-motion";

interface LoadingProps {
  progress: number;
}

export default function Loading({ progress }: LoadingProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: "#0a0a0f" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* YA Monogram */}
      <motion.div
        className="relative mb-12"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.span
          className="text-6xl md:text-7xl font-bold tracking-wider"
          style={{
            fontFamily: "var(--font-heading)",
            color: "#f4c776",
            textShadow: "0 0 40px rgba(244,199,118,0.3)",
          }}
          animate={{
            textShadow: [
              "0 0 40px rgba(244,199,118,0.3)",
              "0 0 80px rgba(244,199,118,0.5)",
              "0 0 40px rgba(244,199,118,0.3)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          YA
        </motion.span>
      </motion.div>

      {/* Progress bar */}
      <div className="w-48 md:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, #f4c776, #ffdd9b)",
          }}
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>

      {/* Loading text */}
      <motion.p
        className="text-sm md:text-base tracking-[0.2em] uppercase"
        style={{ color: "rgba(255,255,255,0.4)" }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Loading Yuva&apos;s Story...
      </motion.p>

      {/* Progress percentage */}
      <motion.p
        className="mt-3 text-xs tracking-widest"
        style={{ color: "rgba(244,199,118,0.5)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {Math.round(progress)}%
      </motion.p>
    </motion.div>
  );
}
