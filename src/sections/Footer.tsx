import React from 'react';
import { MapPin, Phone, MessageSquare, ArrowUp } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../config/business.config';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-obsidian-dark text-ivory border-t border-charcoal-light pt-20 pb-14 font-sans overflow-hidden">
      {/* Awwwards Iconic Oversized Typographic Watermark */}
      <div 
        className="pointer-events-none select-none absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9.5vw] font-serif font-bold text-charcoal/15 whitespace-nowrap leading-none z-0 tracking-tight"
        aria-hidden="true"
      >
        BARBERSHOP BY CARLOS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-charcoal/70">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.2em] uppercase text-ivory block font-semibold">
              BARBERSHOP
            </span>
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-light block -mt-3">
              BY CARLOS · LUXEMBOURG
            </span>
            <p className="text-xs sm:text-sm text-ivory-dark max-w-sm leading-relaxed pt-2">
              {t('footer.tagline')}
            </p>
            <div className="pt-2 text-xs text-gold/80 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold uiverse-pulse-gold"></span>
              <span>{BUSINESS_CONFIG.rating.badgeText}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-luxury text-gold font-semibold mb-4">
              {t('footer.navigationTitle')}
            </h4>
            <ul className="space-y-2.5 text-xs text-ivory-dark">
              <li>
                <a href="#home" className="hover:text-gold transition-colors block py-0.5">{t('nav.home')}</a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold transition-colors block py-0.5">{t('nav.services')}</a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold transition-colors block py-0.5">{t('nav.about')}</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold transition-colors block py-0.5">{t('nav.gallery')}</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-gold transition-colors block py-0.5">{t('nav.reviews')}</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gold transition-colors block py-0.5">{t('nav.contact')}</a>
              </li>
            </ul>
          </div>

          {/* Contact Details & Back to Top */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs uppercase tracking-luxury text-gold font-semibold">
                {t('footer.contactTitle')}
              </h4>
              {/* Smooth Back to Top Button */}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="p-2.5 rounded-full border border-charcoal-light hover:border-gold text-ivory hover:text-gold bg-charcoal/50 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center group"
              >
                <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-ivory-dark leading-relaxed">
              <p className="flex items-start gap-2.5">
                <MapPin size={15} className="text-gold flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.location.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={15} className="text-gold flex-shrink-0" />
                <a href={`tel:${BUSINESS_CONFIG.contact.phoneRaw}`} className="hover:text-gold transition-colors">
                  {BUSINESS_CONFIG.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageSquare size={15} className="text-[#25D366] flex-shrink-0" />
                <a href={BUSINESS_CONFIG.contact.whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  WhatsApp: {BUSINESS_CONFIG.contact.phone}
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-dark/70">
          <div>
            © {currentYear} {BUSINESS_CONFIG.name}. {t('footer.rights')}
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-gold transition-colors underline-offset-4 hover:underline"
            >
              {t('footer.privacyPolicy')}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-gold transition-colors underline-offset-4 hover:underline"
            >
              {t('footer.legalNotice')}
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
