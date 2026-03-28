"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", scrollPct: 0 },
  { label: "Projects", scrollPct: 0.16 },
  { label: "Skills", scrollPct: 0.41 },
  { label: "Contact", scrollPct: 0.90 },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const handleNavClick = (link: typeof NAV_LINKS[number]) => {
    setActiveLink(link.label);
    setIsOpen(false);
    // Scroll to the percentage of total document height
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    const target = totalScrollable * link.scrollPct;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        background: "rgba(10, 10, 15, 0.4)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <motion.button
          onClick={() => handleNavClick(NAV_LINKS[0])}
          className="text-2xl md:text-3xl font-bold tracking-wider"
          style={{
            fontFamily: "var(--font-heading)",
            color: "#f4c776",
            textShadow: "0 0 20px rgba(244,199,118,0.2)",
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ textShadow: "0 0 30px rgba(244,199,118,0.4)" }}
        >
          YA
        </motion.button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <motion.button
              key={link.label}
              className="relative text-sm tracking-[0.15em] uppercase transition-colors"
              style={{
                fontFamily: "var(--font-body)",
                color:
                  activeLink === link.label
                    ? "#f4c776"
                    : "rgba(255,255,255,0.5)",
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * (i + 1) }}
              onClick={() => handleNavClick(link)}
              whileHover={{ color: "#f4c776" }}
            >
              {link.label}
              {activeLink === link.label && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-[1px]"
                  style={{ background: "#f4c776" }}
                  layoutId="activeLink"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <motion.button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen(!isOpen)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          aria-label="Toggle menu"
        >
          <motion.span
            className="block w-6 h-[1.5px] bg-white/70"
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 5 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-6 h-[1.5px] bg-white/70"
            animate={{ opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.1 }}
          />
          <motion.span
            className="block w-6 h-[1.5px] bg-white/70"
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -5 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden overflow-hidden"
            style={{
              background: "rgba(10, 10, 15, 0.95)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="flex flex-col items-center py-6 gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  className="text-sm tracking-[0.2em] uppercase"
                  style={{
                    color:
                      activeLink === link.label
                        ? "#f4c776"
                        : "rgba(255,255,255,0.5)",
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => handleNavClick(link)}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
