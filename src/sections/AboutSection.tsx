import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Sparkles } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-charcoal-dark relative overflow-hidden border-t border-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Main Salon Photo */}
            <div className="relative rounded-lg overflow-hidden border border-gold/25 shadow-2xl">
              <img
                src="/images/barbershop/n-ryAobBzlAOEwVnD6bM4wd-lg--opt.webp"
                alt="Barbershop By Carlos Atmosphere"
                className="w-full h-[400px] sm:h-[480px] object-cover filter brightness-95 contrast-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
            </div>

            {/* Overlapping Floating Detail Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 w-48 sm:w-64 bg-obsidian/95 border border-gold/40 p-4 rounded-lg shadow-2xl backdrop-blur-md hidden xs:block"
            >
              <div className="flex items-center gap-2 text-gold mb-1">
                <Sparkles size={16} />
                <span className="text-[11px] uppercase tracking-wider font-semibold font-sans">
                  Ville-Haute
                </span>
              </div>
              <p className="text-xs text-ivory font-serif">
                14 Rue des Bains, Luxembourg
              </p>
              <p className="text-[10px] text-ivory-dark mt-1 font-sans">
                A refined grooming sanctuary in the historic city center.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs uppercase tracking-editorial text-gold font-sans font-semibold block">
              {t('about.sectionTag')}
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif text-ivory font-normal tracking-tight leading-tight">
              {t('about.title')}
            </h2>

            <div className="w-16 h-[1px] bg-gold" />

            <p className="text-base sm:text-lg text-ivory-muted font-sans font-light leading-relaxed">
              "{t('about.paragraph')}"
            </p>

            {/* 3 Value Pillars */}
            <div className="pt-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-gold/30 bg-charcoal flex items-center justify-center text-gold flex-shrink-0 mt-1">
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('about.highlight1Title')}</h3>
                  <p className="text-xs sm:text-sm text-ivory-dark font-sans leading-relaxed">
                    {t('about.highlight1Desc')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-gold/30 bg-charcoal flex items-center justify-center text-gold flex-shrink-0 mt-1">
                  <Compass size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('about.highlight2Title')}</h3>
                  <p className="text-xs sm:text-sm text-ivory-dark font-sans leading-relaxed">
                    {t('about.highlight2Desc')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-gold/30 bg-charcoal flex items-center justify-center text-gold flex-shrink-0 mt-1">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('about.highlight3Title')}</h3>
                  <p className="text-xs sm:text-sm text-ivory-dark font-sans leading-relaxed">
                    {t('about.highlight3Desc')}
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
