import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../config/business.config';

export const FaqSection: React.FC = () => {
  const { t } = useTranslation();
  const [openFaqId, setOpenFaqId] = useState<string | null>(BUSINESS_CONFIG.faqs[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section className="py-24 bg-charcoal-dark relative border-t border-charcoal-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-editorial text-gold font-sans font-semibold block mb-3">
            {t('faq.sectionTag')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-ivory font-normal tracking-tight">
            {t('faq.title')}
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto my-5"></div>
          <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {BUSINESS_CONFIG.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-obsidian border border-charcoal-light rounded-lg overflow-hidden transition-all duration-300 hover:border-gold/30"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <span className="text-base sm:text-lg font-serif text-ivory tracking-wide">
                    {t(faq.questionKey)}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gold transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-ivory-muted font-sans leading-relaxed border-t border-charcoal/50">
                        {t(faq.answerKey)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
