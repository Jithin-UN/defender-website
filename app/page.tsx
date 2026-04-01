"use client";

import { useRef, useState } from "react";
import { useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/Navbar";
import DefenderScrollCanvas from "@/components/DefenderScrollCanvas";
import DefenderExperience from "@/components/DefenderExperience";
import SpecsGrid from "@/components/SpecsGrid";
import Features from "@/components/Features";
import QuoteSection from "@/components/QuoteSection";
import Footer from "@/components/Footer";
import EnquireModal from "@/components/EnquireModal";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth the scroll progress to ensure perfectly smooth animations
  // and completely eliminate "colliding" or "choppy" jump frames.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="bg-defender-black min-h-screen relative">
      <Navbar onEnquire={() => setIsModalOpen(true)} />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <DefenderScrollCanvas
            scrollYProgress={smoothProgress}
            totalFrames={240}
            imageFolderPath="/images/defender-sequence"
          />
          <DefenderExperience 
            scrollYProgress={smoothProgress} 
            onEnquire={() => setIsModalOpen(true)}
          />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-defender-black">
        
        <SpecsGrid />

        <Features />

        <QuoteSection onEnquire={() => setIsModalOpen(true)} />

        <Footer />
      </div>

      <EnquireModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
