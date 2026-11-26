import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface HeroCanvasLoopProps {
  totalFrames?: number;
  fps?: number;
  className?: string;
}

export const HeroCanvasLoop: React.FC<HeroCanvasLoopProps> = ({
  totalFrames = 238,
  fps = 24,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [loadedPercent, setLoadedPercent] = useState(0);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const animFrameIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const isVisibleRef = useRef(true);

  // Pad index to 3 digits: e.g. 1 -> "001"
  const getFrameUrl = (index: number) => {
    const pad = String(index).padStart(3, '0');
    return `/images/hero-loop/ezgif-frame-${pad}.jpg`;
  };

  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Preload frames progressively
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loadedCount++;
        // Update loaded percentage periodically
        if (loadedCount % 10 === 0 || loadedCount === totalFrames) {
          setLoadedPercent(Math.round((loadedCount / totalFrames) * 100));
        }
        // As soon as the first frame loads, draw it immediately
        if (i === 1 && canvasRef.current) {
          drawFrame(1);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;

    return () => {
      images.forEach((img) => {
        img.onload = null;
      });
    };
  }, [totalFrames]);

  // Handle Resize and High-DPI screens
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Pause when offscreen using IntersectionObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );

    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete) return;

    const cWidth = canvas.width;
    const cHeight = canvas.height;
    const imgRatio = img.width / img.height;
    const canvasRatio = cWidth / cHeight;

    let drawWidth = cWidth;
    let drawHeight = cHeight;
    let offsetX = 0;
    let offsetY = 0;

    // Aspect ratio "cover" positioning (centered)
    if (canvasRatio > imgRatio) {
      drawHeight = cWidth / imgRatio;
      offsetY = (cHeight - drawHeight) / 2;
    } else {
      drawWidth = cHeight * imgRatio;
      offsetX = (cWidth - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Main Animation Loop
  useEffect(() => {
    if (!isPlaying) return;

    const frameInterval = 1000 / fps;

    const loop = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;

      if (elapsed >= frameInterval && isVisibleRef.current) {
        lastTimeRef.current = timestamp - (elapsed % frameInterval);

        currentFrameRef.current = (currentFrameRef.current + 1) % totalFrames;
        drawFrame(currentFrameRef.current);
      }

      animFrameIdRef.current = requestAnimationFrame(loop);
    };

    animFrameIdRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [isPlaying, fps, totalFrames]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* High-Performance Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover filter brightness-[0.40] contrast-[1.18]"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Discrete Motion Play/Pause Control (Luxury Accessibility) */}
      <button
        type="button"
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-6 right-6 z-20 p-2.5 rounded-full bg-obsidian/60 hover:bg-obsidian border border-gold/30 text-gold/80 hover:text-gold backdrop-blur-md transition-all shadow-luxury flex items-center justify-center"
        aria-label={isPlaying ? 'Pause background loop animation' : 'Play background loop animation'}
        title={isPlaying ? 'Pause animation' : 'Play animation'}
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
      </button>

      {/* Subtle Initial Load Progress */}
      {loadedPercent < 100 && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-charcoal/40 z-30 pointer-events-none">
          <div
            className="h-full bg-gold/60 transition-all duration-300"
            style={{ width: `${loadedPercent}%` }}
          />
        </div>
      )}
    </div>
  );
};
