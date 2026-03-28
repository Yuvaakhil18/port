"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export default function StatsBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { target: 5, suffix: "+", label: "Projects Shipped" },
    { target: 3, suffix: "", label: "Live Deployments" },
    { target: 4, suffix: "", label: "Certifications" },
    { target: 2, suffix: "nd", label: "Year CS Student" },
  ];

  return (
    <section 
      ref={ref}
      className="w-full py-20 px-6 md:px-12 border-y"
      style={{
        background: "#0a0a0f",
        borderColor: "rgba(244,199,118,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 divide-x-0 md:divide-x divide-white/10">
          {stats.map((stat, idx) => (
            <StatItem 
              key={idx} 
              target={stat.target} 
              suffix={stat.suffix} 
              label={stat.label} 
              inView={isInView}
              delay={idx * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ 
  target, 
  suffix, 
  label, 
  inView, 
  delay 
}: { 
  target: number, 
  suffix: string, 
  label: string, 
  inView: boolean, 
  delay: number 
}) {
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const displayValue = useTransform(springValue, (current) => Math.floor(current));

  useEffect(() => {
    if (inView) {
      setTimeout(() => {
        motionValue.set(target);
      }, delay * 1000);
    }
  }, [inView, target, delay, motionValue]);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center text-center px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.8, delay }}
    >
      <div className="flex items-baseline gap-1 mb-2">
        <motion.span 
          className="text-5xl lg:text-7xl font-light"
          style={{ color: "#f4c776", fontFamily: "var(--font-heading)" }}
        >
          {displayValue}
        </motion.span>
        <span 
          className="text-3xl lg:text-5xl font-light"
          style={{ color: "#f4c776", fontFamily: "var(--font-heading)" }}
        >
          {suffix}
        </span>
      </div>
      <p 
        className="text-sm md:text-base font-medium tracking-wide"
        style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
      >
        {label}
      </p>
    </motion.div>
  );
}
