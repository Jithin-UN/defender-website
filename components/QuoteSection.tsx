"use client";

import { motion } from "framer-motion";

interface QuoteSectionProps {
  onEnquire: () => void;
}

export default function QuoteSection({ onEnquire }: QuoteSectionProps) {
  return (
    <section className="py-32 px-6 relative z-20 border-t border-white/5 bg-defender-black overflow-hidden flex items-center justify-center">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-defender-bronze/5 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white uppercase tracking-widest mb-12">
          A Bloodline of <span className="text-defender-bronze">Dominance</span>
        </h2>
        
        <p className="font-rajdhani text-2xl md:text-4xl text-white/80 font-light leading-relaxed mb-12 italic px-4 md:px-0">
          "The Defender isn't just an SUV—it's a declaration. A middle finger to impassable terrain, a love letter to adventure, and a monument to those who refuse to settle for anything less than absolute capability."
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-1 bg-defender-bronze"></div>
          <span className="font-orbitron tracking-widest text-defender-bronze uppercase font-bold text-lg">
            — Land Rover
          </span>
        </div>

        <div className="mt-24 mb-8 relative inline-block">
          {/* Static glowing background element */}
          <div className="absolute inset-0 bg-defender-bronze blur-2xl opacity-50 rounded-full pointer-events-none"></div>
          
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 40px rgba(212, 175, 55, 0.8)" }}
            whileTap={{ scale: 0.95, boxShadow: "0px 0px 60px rgba(212, 175, 55, 1)" }}
            onClick={onEnquire}
            className="relative z-10 font-orbitron bg-defender-bronze text-white px-12 py-5 text-lg font-bold tracking-widest uppercase rounded-full shadow-2xl transition-colors hover:bg-white hover:text-defender-black active:bg-white active:text-defender-black"
          >
            Claim Your Legend
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
