"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Loading from "./components/Loading";
import Navbar from "./components/Navbar";
import NavDots from "./components/NavDots";
import ScrollyCanvas from "./components/ScrollyCanvas";
import Overlay from "./components/Overlay";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const handleProgress = useCallback((progress: number) => {
    setLoadProgress(progress);
  }, []);

  const handleLoaded = useCallback(() => {
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  // Progress bar width mapped to scroll
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <main className="relative" style={{ background: "#0a0a0f" }}>
      {/* Loading screen */}
      <AnimatePresence mode="wait">
        {isLoading && <Loading progress={loadProgress} />}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      {!isLoading && (
        <motion.div
          className="fixed top-0 left-0 h-[2px] z-[60]"
          style={{
            width: progressWidth,
            background: "linear-gradient(90deg, #f4c776, #7eb8f7, #ffb5c8, #f4c776)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity }}
        />
      )}

      {/* Nav Dots */}
      {!isLoading && <NavDots scrollYProgress={scrollYProgress} />}

      {/* Navbar */}
      {!isLoading && <Navbar />}

      {/* Single 1500vh scroll container — EVERYTHING lives here */}
      <div ref={containerRef} className="relative" style={{ height: "1500vh" }}>
        <motion.div
          className="relative"
          style={{ height: "1500vh" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Canvas layer (sticky inside) */}
          <ScrollyCanvas
            scrollYProgress={scrollYProgress}
            onProgress={handleProgress}
            onLoaded={handleLoaded}
          />

          {/* All overlay content on top of canvas */}
          <Overlay scrollYProgress={scrollYProgress} />
        </motion.div>
      </div>
    </main>
  );
}
