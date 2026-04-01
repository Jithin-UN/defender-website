"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

export default function DefenderExperience({
  scrollYProgress,
  onEnquire,
}: {
  scrollYProgress: MotionValue<number>;
  onEnquire: () => void;
}) {
  // 0% - 33% (Hero Phase) Let it fade out quickly at 33%
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 1]);
  const heroFadeOut = useTransform(scrollYProgress, [0.3, 0.33], [1, 0]);
  const heroFinalOpacity = useTransform(() => heroOpacity.get() * heroFadeOut.get());
  
  const heroY = useTransform(scrollYProgress, [0, 0.33], [0, -50]);
  const heroPointerEvents = useTransform(
    scrollYProgress,
    (val) => val < 0.3 ? "auto" : "none"
  );

  // 33% - 66% (Design Phase) - strictly 0 until 0.33
  const designOpacity = useTransform(
    scrollYProgress,
    [0.33, 0.38, 0.61, 0.66],
    [0, 1, 1, 0]
  );
  const designY = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [50, 0, 0, -50]);

  // 66% - 100% (Engine Phase) - strictly 0 until 0.66
  const engineOpacity = useTransform(scrollYProgress, [0.66, 0.71, 0.95, 1], [0, 1, 1, 0]);
  const engineY = useTransform(scrollYProgress, [0.66, 0.75, 0.95, 1], [50, 0, 0, -50]);

  return (
    <div id="experience" className="absolute inset-0 pointer-events-none flex items-center z-10">
      <div className="max-w-7xl mx-auto px-6 w-full h-full relative">
        
        {/* HERO PHASE */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents as any }}
          className="absolute inset-0 flex flex-col justify-end pb-32 items-start drop-shadow-2xl"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-orbitron text-5xl md:text-8xl font-black text-white uppercase tracking-tighter"
          >
            {carData.hero.title}
          </motion.h1>
          <div className="flex items-center gap-6 mt-6">
            <span className="font-orbitron text-defender-bronze text-2xl md:text-3xl tracking-widest">
              {carData.hero.price}
            </span>
            <div className="w-16 h-[1px] bg-white/30" />
            <button 
              onClick={onEnquire}
              className="group relative px-8 py-3 bg-transparent border border-defender-bronze text-white text-sm tracking-widest uppercase overflow-hidden hover:border-defender-bronze transition-colors duration-300 pointer-events-auto"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-defender-black font-orbitron font-bold">
                {carData.hero.cta}
              </span>
              <div className="absolute inset-0 bg-defender-bronze scale-x-0 origin-left ease-out transition-transform duration-500 group-hover:scale-x-100" />
            </button>
          </div>
        </motion.div>

        {/* DESIGN PHASE */}
        <motion.div
          style={{ opacity: designOpacity, y: designY }}
          className="absolute inset-0 flex flex-col justify-center items-start -mt-40 drop-shadow-2xl"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-black text-white uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
            {carData.design.title}
          </h2>
          <p className="font-rajdhani text-xl md:text-3xl text-white/80 mt-4 tracking-wide font-light max-w-lg border-l-2 border-defender-bronze pl-6">
            {carData.design.text}
          </p>
        </motion.div>

        {/* ENGINE PHASE */}
        <motion.div
          style={{ opacity: engineOpacity, y: engineY }}
          className="absolute inset-0 flex flex-col justify-center items-end text-right drop-shadow-2xl"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-black text-white uppercase tracking-widest mb-8">
            {carData.engine.title}
          </h2>
          <div className="flex flex-col gap-6">
            {carData.engine.specs.map((spec, index) => (
              <div key={index} className="flex items-center justify-end gap-6">
                <div className="h-[1px] w-24 bg-defender-bronze/50" />
                <span className="font-rajdhani text-3xl md:text-5xl font-light tracking-widest text-white">
                  {spec}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
