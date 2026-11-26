import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LuxuryPreloaderProps {
  onComplete: () => void;
}

/**
 * Awwwards & ReactBits Luxury Preloader
 * Features a minimalist counter (00% -> 100%), brand typography, and a seamless
 * curtain wipe inspired by award-winning studio sites.
 */
export const LuxuryPreloader: React.FC<LuxuryPreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check if user already saw preloader in this session
    const hasLoaded = sessionStorage.getItem('barbershop_preloaded');
    if (hasLoaded) {
      onComplete();
      return;
    }

    const duration = 1600; // ms
    const stepTime = 16;
    const totalSteps = duration / stepTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      // GSAP-like easeOutQuad
      const progress = currentStep / totalSteps;
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      const nextCount = Math.min(Math.round(easedProgress * 100), 100);

      setCount(nextCount);

      if (currentStep >= totalSteps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsDone(true);
          sessionStorage.setItem('barbershop_preloaded', 'true');
          setTimeout(onComplete, 700);
        }, 200);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }, // Iconic GSAP Power4.inOut
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between p-8 sm:p-14 bg-obsidian-dark text-ivory select-none"
        >
          {/* Top Tagline */}
          <div className="flex justify-between items-center text-[10px] sm:text-xs tracking-[0.3em] uppercase text-ivory-dark font-sans">
            <span>LUXEMBOURG CITY</span>
            <span>EST. 14 RUE DES BAINS</span>
          </div>

          {/* Center Brand Identity */}
          <div className="flex flex-col items-center justify-center my-auto text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <span className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.25em] text-ivory font-light uppercase">
                BARBERSHOP
              </span>
              <span className="text-xs sm:text-sm tracking-[0.4em] uppercase text-gold font-sans font-light mt-1">
                BY CARLOS
              </span>
            </motion.div>

            {/* Subtle Progress Bar */}
            <div className="w-48 sm:w-64 h-[1px] bg-charcoal relative overflow-hidden mt-6">
              <motion.div
                className="h-full bg-gradient-to-r from-transparent via-gold to-ivory"
                style={{ width: `${count}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>

          {/* Bottom Counter */}
          <div className="flex justify-between items-end">
            <span className="text-xs uppercase tracking-widest text-gold/80 font-sans font-light">
              Refined Male Grooming
            </span>
            <div className="font-serif text-4xl sm:text-6xl text-gold font-light tracking-tight tabular-nums">
              {String(count).padStart(2, '0')}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
