import React from 'react';
import { motion } from 'framer-motion';
import { Star, Calendar, ArrowDown, MapPin } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useBooking } from '../context/BookingContext';
import { BUSINESS_CONFIG } from '../config/business.config';
import { HeroCanvasLoop } from '../components/HeroCanvasLoop';
import { BorderBeam } from '../components/effects/BorderBeam';
import { TextScramble } from '../components/effects/TextScramble';
import { BlurTextReveal } from '../components/effects/BlurTextReveal';
import { ShinyText } from '../components/effects/ShinyText';

export const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const { openBooking } = useBooking();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian pt-24 pb-20"
    >
      {/* High-Performance Canvas Image Sequence Animation Loop */}
      <div className="absolute inset-0 z-0">
        <HeroCanvasLoop totalFrames={238} fps={24} />
        
        {/* Luxury Vignette & Editorial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-obsidian/75 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/60 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-obsidian/30 to-obsidian pointer-events-none" />
        <div className="absolute inset-0 bg-noise opacity-25 pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Trust Badge with UIverse Pulse & Border Beam */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/30 bg-charcoal-dark/80 backdrop-blur-md mb-8 shadow-luxury overflow-hidden"
        >
          <BorderBeam size={80} duration={6} colorFrom="#B89B72" />
          <span className="w-2 h-2 rounded-full bg-gold uiverse-pulse-gold relative z-10" />
          <div className="flex items-center gap-1 text-gold relative z-10">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} fill="#B89B72" className="text-gold" />
            ))}
          </div>
          <span className="text-xs font-sans tracking-wide font-medium relative z-10">
            <ShinyText>{t('hero.badge')}</ShinyText>
          </span>
        </motion.div>

        {/* Main Title with Awwwards / ReactBits Blur Text Reveal */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-ivory font-normal tracking-tight leading-[1.05] max-w-4xl drop-shadow-2xl">
          <BlurTextReveal
            text={t('hero.title')}
            delay={0.15}
            stagger={0.1}
          />
        </h1>

        {/* Gold Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent my-6"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-ivory-muted font-sans font-light max-w-2xl leading-relaxed mb-10 drop-shadow-md"
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* Action Buttons: UIverse Shimmer Button & Glass Glow Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* UIverse Metallic Shimmer Button */}
          <button
            type="button"
            onClick={() => openBooking()}
            className="uiverse-shimmer-btn w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-light text-obsidian font-semibold text-xs sm:text-sm uppercase tracking-luxury rounded transition-all duration-300 shadow-luxury hover:shadow-gold-glow hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-3 group"
          >
            <Calendar size={16} className="text-obsidian" />
            <span>{t('hero.bookBtn')}</span>
          </button>

          {/* UIverse Neon Glass Button */}
          <a
            href="#services"
            className="uiverse-glass-btn w-full sm:w-auto px-8 py-4 text-ivory hover:text-gold font-medium text-xs sm:text-sm uppercase tracking-luxury rounded transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>{t('hero.servicesBtn')}</span>
          </a>
        </motion.div>

        {/* Discrete Location Pill with Interactive Text Scramble */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 flex items-center gap-2 text-xs text-ivory-dark font-sans tracking-wide bg-obsidian/50 px-3.5 py-1.5 rounded-full border border-charcoal-light/60 backdrop-blur-sm cursor-default"
        >
          <MapPin size={14} className="text-gold" />
          <TextScramble text={BUSINESS_CONFIG.location.fullAddress} triggerOnHover={true} />
        </motion.div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <a
        href="#services"
        aria-label="Scroll down to services"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory-dark/60 hover:text-gold transition-colors flex flex-col items-center gap-1 z-10 animate-bounce"
      >
        <span className="text-[10px] uppercase tracking-widest font-sans font-light">Scroll</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
};
