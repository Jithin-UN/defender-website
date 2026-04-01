"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onEnquire: () => void;
}

export default function Navbar({ onEnquire }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Experience", href: "#experience" },
    { name: "Specifications", href: "#specifications" },
    { name: "Features", href: "#features" },
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          scrolled || isMenuOpen ? "bg-defender-black/90 backdrop-blur-md border-b border-defender-bronze/20" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMenuOpen(false); }}
            className="flex items-center gap-2 group cursor-pointer relative z-50"
          >
            <div className="w-10 h-10 bg-defender-bronze rounded-sm flex items-center justify-center text-defender-black font-orbitron font-black text-xl shadow-[0_0_15px_rgba(212,175,55,0.3)] group-hover:scale-110 transition-transform duration-300">
              D
            </div>
            <span className="font-orbitron text-2xl font-black tracking-tighter text-white group-hover:text-defender-bronze transition-colors duration-300">
              DEFENDER<span className="text-defender-bronze">90</span>
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-rajdhani font-semibold text-white/70 hover:text-defender-bronze transition-all duration-300 uppercase tracking-widest text-sm relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-defender-bronze transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <button 
              onClick={onEnquire}
              className="bg-defender-bronze text-defender-black px-6 py-2 font-orbitron font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-defender-black transition-all duration-300 shadow-lg shadow-defender-bronze/20"
            >
              Enquire
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className="md:hidden relative z-50 text-white p-2 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="flex flex-col gap-1.5 w-8">
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-defender-bronze rounded-full origin-center"
              ></motion.span>
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-defender-bronze rounded-full"
              ></motion.span>
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-defender-bronze rounded-full origin-center"
              ></motion.span>
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-defender-black/95 backdrop-blur-xl md:hidden overflow-hidden flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-12">
              {navLinks.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  whileTap={{ scale: 0.9, color: "#D4AF37" }}
                  onClick={handleLinkClick}
                  className="font-orbitron text-3xl font-bold text-white hover:text-defender-bronze uppercase tracking-widest"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { onEnquire(); setIsMenuOpen(false); }}
                className="bg-defender-bronze text-defender-black px-12 py-4 font-orbitron font-bold text-lg uppercase tracking-widest hover:bg-white active:bg-white transition-all duration-300 mt-4 shadow-[0_0_30px_rgba(212,175,55,0.2)]"
              >
                Enquire Now
              </motion.button>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[150vw] h-[150vw] bg-defender-bronze/5 rounded-full blur-[120px] pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
