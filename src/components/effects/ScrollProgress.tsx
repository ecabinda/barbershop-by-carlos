import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Scroll Progress Indicator
 * Inspired by Awwwards websites — displays a 2px Antique Gold progress line
 * tracking the user's scroll depth across the entire page.
 */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-dark via-gold to-gold-light origin-left z-50 pointer-events-none shadow-gold-glow"
      aria-hidden="true"
    />
  );
};
