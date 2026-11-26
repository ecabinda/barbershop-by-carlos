import React from 'react';

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

/**
 * Travelling Border Beam
 * Inspired by naocodei.com/free-code/ (Bordas animadas & feixe de luz)
 * An elegant beam of gold light travelling along the container border.
 */
export const BorderBeam: React.FC<BorderBeamProps> = ({
  className = '',
  size = 150,
  duration = 8,
  colorFrom = '#B89B72',
  colorTo = 'transparent',
}) => {
  return (
    <div
      style={
        {
          '--size': `${size}px`,
          '--duration': `${duration}s`,
          '--color-from': colorFrom,
          '--color-to': colorTo,
        } as React.CSSProperties
      }
      className={`pointer-events-none absolute inset-0 rounded-[inherit] [border:1px_solid_transparent] [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)] ${className}`}
    >
      <div
        className="absolute aspect-square w-[var(--size)] [animation:border-beam_var(--duration)_infinite_linear] [background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] [offset-anchor:calc(var(--size)/2)_50%] [offset-path:rect(0_auto_auto_0_round_inherit)]"
      />
    </div>
  );
};
