import React from 'react';

/**
 * Luxury Infinite Marquee Ribbon
 * Inspired by naocodei.com/free-code/ (Faixa em movimento contínuo / Marquee)
 * Creates a hypnotic, smooth infinite ribbon between sections.
 */
export const LuxuryMarquee: React.FC = () => {
  const items = [
    'PRECISION CUTS',
    'LUXURY GROOMING',
    'VILLE-HAUTE LUXEMBOURG',
    '5.0 GOOGLE RATED',
    'MASTER CRAFTSMANSHIP',
    'HOT TOWEL SHAVES',
    '14 RUE DES BAINS',
    'TRADITION & REFINEMENT',
  ];

  return (
    <div className="relative w-full overflow-hidden bg-charcoal border-y border-gold/20 py-4 shadow-luxury select-none">
      {/* Side Fade Masks */}
      <div className="pointer-events-none absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-obsidian to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-obsidian to-transparent z-10" />

      <div className="flex w-max animate-marquee gap-8 items-center text-xs tracking-[0.25em] uppercase font-sans font-medium text-ivory/80">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
          </div>
        ))}
      </div>
    </div>
  );
};
