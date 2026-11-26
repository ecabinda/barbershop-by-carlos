import React from 'react';

interface ShinyTextProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // seconds
}

/**
 * ReactBits Shiny Text
 * Applies a luxurious metallic shimmer sweep continuously across text.
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  children,
  className = '',
  speed = 4,
}) => {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(245, 242, 235, 0.75) 25%, #B89B72 50%, rgba(245, 242, 235, 0.75) 75%)',
        backgroundSize: '200% 100%',
        animation: `shiny-sweep ${speed}s linear infinite`,
      }}
    >
      {children}
    </span>
  );
};
