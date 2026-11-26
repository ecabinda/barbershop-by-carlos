import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../config/business.config';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div 
        className="relative w-full max-w-xl bg-charcoal-dark border border-gold/30 rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-charcoal-light flex items-center justify-between bg-obsidian">
          <div className="flex items-center gap-2.5">
            <ShieldCheck size={20} className="text-gold" />
            <h2 id="privacy-modal-title" className="text-lg font-serif text-ivory">
              {t('privacy.title')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-ivory-dark hover:text-gold rounded-full transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-ivory-muted font-sans leading-relaxed">
          <p className="text-ivory font-medium">{t('privacy.intro')}</p>
          <p>{t('privacy.p1')}</p>
          <div className="p-3 bg-obsidian border border-charcoal-light rounded text-xs text-ivory/90">
            {t('privacy.p2')}
          </div>
          <p>{t('privacy.p3')}</p>
          <p>{t('privacy.p4')}</p>
          <div className="pt-2 border-t border-charcoal text-xs text-ivory-dark">
            <p><strong>{BUSINESS_CONFIG.name}</strong></p>
            <p>{BUSINESS_CONFIG.location.fullAddress}</p>
            <p>Telephone / WhatsApp: {BUSINESS_CONFIG.contact.phone}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-obsidian border-t border-charcoal-light flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-charcoal hover:bg-charcoal-light border border-gold/30 text-gold text-xs uppercase tracking-wider rounded transition-colors"
          >
            {t('privacy.close')}
          </button>
        </div>
      </div>
    </div>
  );
};
