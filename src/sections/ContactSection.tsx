import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Calendar, Navigation, Clock, ExternalLink } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useBooking } from '../context/BookingContext';
import { BUSINESS_CONFIG } from '../config/business.config';

export const ContactSection: React.FC = () => {
  const { t } = useTranslation();
  const { openBooking } = useBooking();

  return (
    <section id="contact" className="py-24 bg-obsidian relative border-t border-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-editorial text-gold font-sans font-semibold block mb-3">
            {t('contact.sectionTag')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-ivory font-normal tracking-tight">
            {t('contact.title')}
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto my-5"></div>
          <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Business Details & UIverse Quick Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Address Card */}
            <div className="p-6 bg-charcoal-dark border border-charcoal-light hover:border-gold/30 rounded-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-gold/30 bg-charcoal flex items-center justify-center text-gold flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-gold mb-1">
                    {t('contact.addressTitle')}
                  </h3>
                  <p className="text-base font-serif text-ivory">
                    {BUSINESS_CONFIG.name}
                  </p>
                  <p className="text-sm text-ivory-muted mt-1 font-sans">
                    {BUSINESS_CONFIG.location.street}
                  </p>
                  <p className="text-sm text-ivory-muted font-sans">
                    {BUSINESS_CONFIG.location.postalCode} {BUSINESS_CONFIG.location.locality}
                  </p>
                  <p className="text-sm text-ivory-dark font-sans">
                    {BUSINESS_CONFIG.location.country}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Card */}
            <div className="p-6 bg-charcoal-dark border border-charcoal-light hover:border-gold/30 rounded-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-gold/30 bg-charcoal flex items-center justify-center text-gold flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-gold mb-1">
                    {t('contact.phoneTitle')} & {t('contact.whatsappTitle')}
                  </h3>
                  <a
                    href={`tel:${BUSINESS_CONFIG.contact.phoneRaw}`}
                    className="text-lg font-serif text-ivory hover:text-gold transition-colors block"
                  >
                    {BUSINESS_CONFIG.contact.phone}
                  </a>
                  <p className="text-xs text-ivory-dark mt-1 font-sans">
                    Available for direct calls and WhatsApp messaging.
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours Notice Card */}
            <div className="p-6 bg-charcoal-dark border border-charcoal-light hover:border-gold/30 rounded-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-gold/30 bg-charcoal flex items-center justify-center text-gold flex-shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-gold mb-1">
                    {t('contact.hoursTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory-muted font-sans leading-relaxed">
                    {t('contact.hoursNotice')}
                  </p>
                </div>
              </div>
            </div>

            {/* UIverse Action Cards (Corner glow + micro-elevation) */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={BUSINESS_CONFIG.location.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-glass-btn p-3 rounded text-center transition-all flex flex-col items-center gap-1.5 group"
              >
                <Navigation size={18} className="text-gold group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-sans uppercase tracking-wider text-ivory group-hover:text-gold font-medium">
                  {t('contact.getDirections')}
                </span>
              </a>

              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneRaw}`}
                className="uiverse-glass-btn p-3 rounded text-center transition-all flex flex-col items-center gap-1.5 group"
              >
                <Phone size={18} className="text-gold group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-sans uppercase tracking-wider text-ivory group-hover:text-gold font-medium">
                  {t('contact.callUs')}
                </span>
              </a>

              <a
                href={BUSINESS_CONFIG.contact.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-glass-btn p-3 rounded text-center transition-all flex flex-col items-center gap-1.5 group"
              >
                <MessageSquare size={18} className="text-[#25D366] group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-sans uppercase tracking-wider text-ivory group-hover:text-gold font-medium">
                  {t('contact.contactWhatsApp')}
                </span>
              </a>

              <button
                type="button"
                onClick={() => openBooking()}
                className="uiverse-shimmer-btn p-3 bg-gold hover:bg-gold-light rounded text-center transition-all flex flex-col items-center gap-1.5 shadow-md group"
              >
                <Calendar size={18} className="text-obsidian group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-sans uppercase tracking-wider text-obsidian font-bold">
                  {t('contact.bookAppointment')}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 h-[420px] lg:h-[550px] rounded-lg overflow-hidden border border-gold/30 shadow-2xl relative bg-charcoal"
          >
            <iframe
              title="Barbershop By Carlos Location Map"
              src="https://maps.google.com/maps?q=14%20Rue%20des%20Bains,%201212%20Luxembourg&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(95%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay Banner */}
            <div className="absolute bottom-4 left-4 right-4 bg-obsidian/90 backdrop-blur-md border border-charcoal-light p-3 rounded flex items-center justify-between text-xs">
              <span className="text-ivory font-serif">14 Rue des Bains, 1212 Ville-Haute, Luxembourg</span>
              <a
                href={BUSINESS_CONFIG.location.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline flex items-center gap-1 font-sans"
              >
                <span>Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
