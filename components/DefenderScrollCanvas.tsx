"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface DefenderScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export default function DefenderScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
}: DefenderScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Preload Images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `${imageFolderPath}/ezgif-frame-${paddedIndex}.jpg`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === totalFrames) {
            setLoaded(true);
          }
        };
        // Load fallback for broken images
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === totalFrames) {
            setLoaded(true);
          }
        }
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, [totalFrames, imageFolderPath]);

  // Canvas Drawing Logic
  const drawImage = (index: number) => {
    if (!canvasRef.current || images.length === 0 || !images[index]) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];

    // Handle High-DPI displays
    const dpr = window.devicePixelRatio || 1;
    
    // Set logical size
    const logicalWidth = window.innerWidth;
    const logicalHeight = window.innerHeight;

    // Set actual size in memory (scaled to account for extra pixel density)
    canvas.width = logicalWidth * dpr;
    canvas.height = logicalHeight * dpr;

    // Normalize coordinate system to use css pixels
    ctx.scale(dpr, dpr);

    // Object-fit: contain logic
    const hRatio = logicalWidth / img.width;
    const vRatio = logicalHeight / img.height;
    const ratio = Math.min(hRatio, vRatio);

    const centerShift_x = (logicalWidth - img.width * ratio) / 2;
    const centerShift_y = (logicalHeight - img.height * ratio) / 2;

    ctx.clearRect(0, 0, logicalWidth, logicalHeight);
    
    // Check if image actually loaded properly
    if (img.naturalWidth === 0) return;
    
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  };

  // Initial draw once loaded
  useEffect(() => {
    if (loaded && images.length > 0) {
      drawImage(0);
    }
    
    // Handle resize
    const handleResize = () => {
      const currentScroll = scrollYProgress.get();
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(currentScroll * totalFrames))
      );
      drawImage(frameIndex);
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded, images]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(latest * totalFrames))
    );
    drawImage(frameIndex);
  });

  return (
    <div className="absolute inset-0 z-0 bg-defender-black flex items-center justify-center">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-defender-bronze font-orbitron tracking-widest uppercase gap-4 z-20 bg-defender-black">
          <div className="w-16 h-16 border-t-2 border-defender-bronze rounded-full animate-spin"></div>
          <span>Loading Sequence...</span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="block w-[100vw] h-[100vh]"
      />
    </div>
  );
}
