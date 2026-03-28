"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

const TOTAL_FRAMES = 480;

interface ScrollyCanvasProps {
  onProgress?: (progress: number) => void;
  onLoaded?: () => void;
  scrollYProgress: MotionValue<number>;
}

export default function ScrollyCanvas({
  onProgress,
  onLoaded,
  scrollYProgress,
}: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [isReady, setIsReady] = useState(false);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1]
  );

  // Draw frame on canvas with cover-fit
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || !img.naturalWidth) return;

    const dpr = window.devicePixelRatio || 1;
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // High quality smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Cover fit logic (better quality without source cropping math)
    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();
  }, []);

  // Resize canvas
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i + 1).padStart(4, "0");
      img.src = `/sequence/frame_${num}.png`;

      img.onload = () => {
        loaded++;
        const pct = (loaded / TOTAL_FRAMES) * 100;
        onProgress?.(pct);
        if (loaded === TOTAL_FRAMES) {
          setIsReady(true);
          onLoaded?.();
          drawFrame(0);
        }
      };

      img.onerror = () => {
        loaded++;
        const pct = (loaded / TOTAL_FRAMES) * 100;
        onProgress?.(pct);
        if (loaded === TOTAL_FRAMES) {
          setIsReady(true);
          onLoaded?.();
        }
      };

      images[i] = img;
    }

    imagesRef.current = images;
  }, [onProgress, onLoaded, drawFrame]);

  // Setup canvas resize
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  // Listen to frame index changes
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!isReady) return;
    const idx = Math.round(latest);
    if (idx !== currentFrameRef.current) {
      currentFrameRef.current = idx;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(idx);
      });
    }
  });

  return (
    <div className="sticky top-0 h-screen w-screen overflow-hidden">
      <canvas
        ref={canvasRef}
        className="block"
        style={{
          width: "100vw",
          height: "100vh",
        }}
      />
    </div>
  );
}
