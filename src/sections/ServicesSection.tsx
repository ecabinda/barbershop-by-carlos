import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowUpRight, Sparkles } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useBooking } from '../context/BookingContext';
import { BUSINESS_CONFIG } from '../config/business.config';
import { TiltCard } from '../components/effects/TiltCard';
import { BorderBeam } from '../components/effects/BorderBeam';

export const ServicesSection: React.FC = () => {
  const { t } = useTranslation();
  const { openBooking } = useBooking();

  return (
    <section id="services" className="py-24 bg-obsidian relative border-t border-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-editorial text-gold font-sans font-semibold block mb-3">
            {t('services.sectionTag')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-ivory font-normal tracking-tight">
            {t('services.title')}
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto my-5"></div>
          <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Editorial Grid with 3D Tilt Cards (naocodei.com) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BUSINESS_CONFIG.services.map((service, index) => {
            const isFeatured = index === 3; // Haircut & Beard combo
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={6}
                  className={`group h-full bg-charcoal-dark border rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-gold/60 ${
                    isFeatured
                      ? 'border-gold/40 shadow-luxury'
                      : 'border-charcoal-light hover:shadow-luxury'
                  }`}
                >
                  {isFeatured && (
                    <>
                      {/* Travelling Border Beam for Featured Service */}
                      <BorderBeam size={160} duration={7} colorFrom="#B89B72" />
                      <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-gold text-obsidian text-[10px] font-sans font-bold uppercase tracking-wider rounded">
                        Popular Ritual
                      </div>
                    </>
                  )}

                  {/* Service Image with Zoom Hover */}
                  <div className="relative h-64 overflow-hidden bg-charcoal">
                    <img
                      src={service.image}
                      alt={t(service.nameKey)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-transparent to-transparent opacity-80" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h3 className="text-xl sm:text-2xl font-serif text-ivory group-hover:text-gold transition-colors">
                          {t(service.nameKey)}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-ivory-dark font-sans leading-relaxed mb-6">
                        {t(service.descKey)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-charcoal flex items-center justify-between">
                      <span className="text-xs text-gold uppercase tracking-wider font-sans font-medium">
                        {t('services.pricingNotice')}
                      </span>

                      <button
                        type="button"
                        onClick={() => openBooking(service.id)}
                        className="px-4 py-2 bg-charcoal hover:bg-gold text-ivory hover:text-obsidian border border-charcoal-light hover:border-gold text-xs uppercase tracking-luxury rounded transition-all duration-300 flex items-center gap-1.5 font-medium z-10"
                      >
                        <span>{t('services.bookService')}</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}

          {/* Salonkee Integration Banner Card with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="h-full"
          >
            <TiltCard
              maxTilt={5}
              className="group h-full bg-charcoal/30 border border-gold/20 rounded-lg p-6 sm:p-8 flex flex-col justify-between backdrop-blur-sm"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mb-4">
                  <Sparkles size={20} />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-ivory mb-2">
                  {t('salonkee.title')}
                </h3>
                <p className="text-xs sm:text-sm text-ivory-muted font-sans leading-relaxed mb-4">
                  {t('salonkee.description')}
                </p>
                <div className="p-3 bg-obsidian/70 border border-charcoal-light rounded text-xs text-gold/90 font-sans">
                  {t('salonkee.unconfirmedNotice')}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-charcoal-light/40">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="w-full py-3 bg-charcoal hover:bg-charcoal-light border border-gold/40 text-gold text-xs uppercase tracking-luxury rounded text-center transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Calendar size={14} />
                  <span>{t('booking.sendWhatsApp')}</span>
                </button>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
