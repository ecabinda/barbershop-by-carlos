import React, { useEffect, useState } from 'react';

interface TextScrambleProps {
  text: string;
  className?: string;
  speed?: number;
  triggerOnHover?: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

/**
 * Letter Scramble / Decoder Reveal
 * Inspired by naocodei.com/free-code/ (Embaralhamento de letras / Text Scramble)
 * Decodes the text letter-by-letter with rapid character shuffling.
 */
export const TextScramble: React.FC<TextScrambleProps> = ({
  text,
  className = '',
  speed = 35,
  triggerOnHover = false,
}) => {
  const [displayText, setDisplayText] = useState(text);

  const startScramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, speed);

    return () => clearInterval(interval);
  };

  useEffect(() => {
    return startScramble();
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
    >
      {displayText}
    </span>
  );
};
