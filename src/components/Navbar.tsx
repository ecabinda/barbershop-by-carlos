import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, ChevronDown } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useBooking } from '../context/BookingContext';
import { LANGUAGES } from '../locales';
import { BUSINESS_CONFIG } from '../config/business.config';

export const Navbar: React.FC<{ onOpenPrivacy?: () => void }> = () => {
  const { t, language, setLanguage, currentLangMeta } = useTranslation();
  const { openBooking } = useBooking();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setLangDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { href: '#home', label: t('nav.home') },
    { href: '#services', label: t('nav.services') },
    { href: '#about', label: t('nav.about') },
    { href: '#gallery', label: t('nav.gallery') },
    { href: '#reviews', label: t('nav.reviews') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-gold/15 py-3 shadow-luxury'
          : 'bg-gradient-to-b from-obsidian/90 via-obsidian/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#home"
            className="group flex flex-col items-start focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] uppercase text-ivory group-hover:text-gold transition-colors font-semibold">
              BARBERSHOP
            </span>
            <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold font-sans font-light -mt-1">
              BY CARLOS · LUXEMBOURG
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-luxury text-ivory/80 hover:text-gold transition-colors relative py-1 focus:outline-none focus-visible:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Language Selector + UIverse Shimmer Button */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-charcoal-light bg-charcoal/40 hover:border-gold/40 text-xs text-ivory transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                aria-expanded={langDropdownOpen}
                aria-haspopup="true"
                aria-label={t('nav.selectLanguage')}
              >
                <span className="text-sm">{currentLangMeta.flag}</span>
                <span className="font-sans text-[11px] font-medium tracking-wider">{currentLangMeta.shortLabel}</span>
                <ChevronDown size={13} className={`text-gold transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {langDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-44 bg-charcoal-dark border border-gold/25 rounded shadow-xl py-1 z-50 animate-fadeIn"
                  role="menu"
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition-colors ${
                        language === lang.code
                          ? 'bg-gold/15 text-gold font-medium'
                          : 'text-ivory hover:bg-charcoal hover:text-gold'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                      <span className="text-[10px] text-ivory-dark uppercase">{lang.shortLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* UIverse Shimmer Button */}
            <button
              type="button"
              onClick={() => openBooking()}
              className="uiverse-shimmer-btn px-5 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-semibold text-xs uppercase tracking-luxury rounded transition-all shadow-md hover:shadow-gold-glow flex items-center gap-2"
            >
              <Calendar size={14} />
              <span>{t('nav.bookNow')}</span>
            </button>
          </div>

          {/* Mobile Right Controls: Language Pill + Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 px-2 py-1 rounded border border-charcoal-light bg-charcoal/50 text-xs text-ivory"
              aria-label={t('nav.selectLanguage')}
            >
              <span className="text-xs">{currentLangMeta.flag}</span>
              <span className="text-[11px] font-medium">{currentLangMeta.shortLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-ivory hover:text-gold rounded border border-charcoal-light bg-charcoal/40 transition-colors"
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Language Popover */}
        {langDropdownOpen && (
          <div className="lg:hidden mt-2 p-2 bg-charcoal-dark border border-gold/25 rounded shadow-xl grid grid-cols-2 gap-1 z-50">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setLanguage(lang.code);
                  setLangDropdownOpen(false);
                }}
                className={`p-2 rounded text-xs flex items-center gap-2 text-left ${
                  language === lang.code ? 'bg-gold/20 text-gold font-medium' : 'text-ivory hover:bg-charcoal'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-obsidian/98 border-b border-charcoal-light shadow-2xl py-6 px-6 backdrop-blur-xl animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-luxury text-ivory hover:text-gold py-2 border-b border-charcoal/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking();
                }}
                className="uiverse-shimmer-btn w-full py-3 bg-gold text-obsidian font-semibold text-xs uppercase tracking-luxury rounded text-center flex items-center justify-center gap-2 shadow-gold-glow"
              >
                <Calendar size={15} />
                <span>{t('nav.bookNow')}</span>
              </button>
              
              <p className="text-[11px] text-ivory-dark text-center">
                {BUSINESS_CONFIG.location.fullAddress}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
