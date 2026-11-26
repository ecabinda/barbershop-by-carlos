import React from 'react';
import { motion, Variants } from 'framer-motion';

interface BlurTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * ReactBits & Awwwards Blur Text Reveal
 * Splits a sentence into individual words with blur, translateY, and 3D rotation,
 * producing the signature silky smooth typography entrance of luxury websites.
 */
export const BlurTextReveal: React.FC<BlurTextRevealProps> = ({
  text,
  className = '',
  delay = 0.1,
  stagger = 0.08,
}) => {
  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 25,
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`inline-block ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={wordVariants}
          className="inline-block mr-[0.28em] last:mr-0 will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};
