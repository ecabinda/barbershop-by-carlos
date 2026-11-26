import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useBooking } from '../context/BookingContext';

export const FloatingWhatsApp: React.FC = () => {
  const { t } = useTranslation();
  const { openBooking } = useBooking();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center">
      {/* Tooltip on Desktop */}
      {isHovered && (
        <div className="hidden sm:block mr-3 px-3 py-1.5 bg-charcoal-dark border border-gold/30 rounded shadow-luxury text-xs text-ivory font-sans animate-fadeIn whitespace-nowrap">
          {t('floating.whatsappTooltip')}
        </div>
      )}

      {/* Rock-solid, smooth Floating Button */}
      <button
        type="button"
        onClick={() => openBooking()}
        aria-label={t('floating.whatsappTooltip')}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 group relative"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gold rounded-full border-2 border-obsidian animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gold rounded-full border-2 border-obsidian"></span>
        <MessageSquare size={26} className="text-white drop-shadow" />
      </button>
    </div>
  );
};
