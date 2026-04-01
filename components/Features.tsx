"use client";

import { motion } from "framer-motion";
import { carData } from "@/data/carData";

export default function Features() {
  return (
    <section id="features" className="relative w-full border-t border-white/5 bg-defender-black overflow-hidden">
      {/* Background Watermark Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 w-full flex justify-center opacity-50">
        <div className="font-orbitron font-black text-white/5 uppercase select-none tracking-tighter text-center flex flex-col items-center w-full leading-[0.85]">
          <span className="text-[15vw] md:text-[13vw] w-full text-center whitespace-nowrap">Defender</span>
          <span className="text-[17vw] md:text-[15vw] text-defender-bronze/10 mt-0 md:-mt-4 mb-16 md:mb-24 border-b border-white/5 pb-12 w-full text-center">90 V8</span>
          <span className="text-[20vw] md:text-[18vw] w-full text-center whitespace-nowrap mt-4">Unstoppable</span>
        </div>
      </div>

      <div className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl text-white tracking-widest uppercase mb-4">
            Off-Road DNA
          </h2>
          <div className="w-24 h-1 bg-defender-bronze mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {carData.features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -5, backgroundColor: "rgba(212, 175, 55, 0.05)" }}
            whileTap={{ scale: 0.98, backgroundColor: "rgba(212, 175, 55, 0.1)" }}
            className="group cursor-pointer border border-white/10 p-8 flex flex-col justify-start items-center text-center transition-all duration-300 hover:border-defender-bronze active:border-defender-bronze bg-black/40 backdrop-blur-sm shadow-xl"
          >
            <div className="text-4xl mb-6 bg-white/5 p-4 rounded-full border border-white/10 group-hover:border-defender-bronze group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300 flex items-center justify-center w-20 h-20 shadow-inner relative z-10 bg-black">
              {feature.icon}
            </div>
            <h3 className="font-orbitron font-bold text-lg text-defender-bronze uppercase tracking-widest mb-4">
              {feature.title}
            </h3>
            <p className="font-rajdhani text-white/60 tracking-wider font-light flex-grow leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
