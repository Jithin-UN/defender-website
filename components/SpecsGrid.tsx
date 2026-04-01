"use client";

import { motion } from "framer-motion";
import { carData } from "@/data/carData";

export default function SpecsGrid() {
  return (
    <section id="specifications" className="relative w-full border-t border-white/5 overflow-hidden bg-defender-black">
      {/* Background Watermark Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 w-full flex justify-center opacity-50">
        <div className="font-orbitron font-black text-[15vw] md:text-[14vw] leading-[0.85] text-white/5 uppercase select-none tracking-tighter text-center flex flex-col items-center w-full">
          <span className="w-full text-center">Supercharged</span>
          <span className="text-[40vw] md:text-[35vw] text-defender-bronze/10 mt-0 md:-mt-8 mb-24 md:mb-32 border-b border-white/5 pb-12 w-full text-center line-height-[0.7]">V8</span>
          <span className="text-[10vw] md:text-[7.5vw] text-white/5 tracking-tighter uppercase font-black mt-4 whitespace-nowrap w-full text-center">
            Capability Unstoppable
          </span>
        </div>
      </div>

      <div className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl text-white tracking-widest uppercase mb-4">
            Technical Mastery
          </h2>
          <div className="w-24 h-1 bg-defender-bronze mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {carData.specifications.map((section, sectionIdx) => (
          <motion.div
            key={sectionIdx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: sectionIdx * 0.1 }}
            className="flex flex-col gap-6"
          >
            <h3 className="font-orbitron font-bold text-2xl text-defender-bronze uppercase tracking-widest border-b border-white/10 pb-4">
              {section.category}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {section.items.map((item, itemIdx) => (
                <motion.div
                  key={itemIdx}
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(212, 175, 55, 0.05)" }}
                  whileTap={{ scale: 0.98, backgroundColor: "rgba(212, 175, 55, 0.1)" }}
                  className="group cursor-pointer border border-white/10 border-l-2 border-l-transparent hover:border-l-defender-bronze active:border-l-defender-bronze p-6 flex flex-col justify-center items-start transition-all duration-300 bg-black/40 backdrop-blur-sm shadow-xl"
                >
                  <span className="font-rajdhani text-white/50 text-xs sm:text-sm tracking-widest uppercase mb-2 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                  <span className="font-orbitron text-lg sm:text-xl text-white group-hover:text-defender-bronze transition-colors break-words">
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
