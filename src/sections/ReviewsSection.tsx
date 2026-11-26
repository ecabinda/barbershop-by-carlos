import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../config/business.config';

export const ReviewsSection: React.FC = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = BUSINESS_CONFIG.reviews;

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReview = reviews[currentIndex];

  return (
    <section id="reviews" className="py-24 bg-charcoal-dark relative overflow-hidden border-t border-charcoal-light">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-editorial text-gold font-sans font-semibold block mb-3">
            {t('reviews.sectionTag')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-ivory font-normal tracking-tight">
            {t('reviews.title')}
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto my-5"></div>

          {/* Google Score Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-obsidian/80 border border-gold/30 shadow-luxury">
            <div className="flex items-center gap-1 text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} fill="#B89B72" className="text-gold" />
              ))}
            </div>
            <span className="text-sm font-sans font-semibold text-ivory">
              {t('reviews.ratingText')}
            </span>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-obsidian/80 border border-gold/25 rounded-xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
          {/* Decorative Quote Icon */}
          <div className="absolute top-6 left-6 text-gold/15">
            <Quote size={56} />
          </div>

          <div className="relative min-h-[160px] flex flex-col justify-center items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-6 max-w-2xl"
              >
                {/* 5 Stars */}
                <div className="flex items-center justify-center gap-1 text-gold">
                  {[...Array(currentReview.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#B89B72" className="text-gold" />
                  ))}
                </div>

                {/* Exact Client Review Text */}
                <blockquote className="text-xl sm:text-2xl font-serif text-ivory italic leading-relaxed">
                  "{currentReview.text}"
                </blockquote>

                {/* Author Info */}
                <div>
                  <h3 className="text-sm sm:text-base font-sans font-semibold text-gold tracking-wide">
                    {currentReview.author}
                  </h3>
                  <span className="text-xs text-ivory-dark font-sans flex items-center justify-center gap-1 mt-0.5">
                    <span>Google Verified Review</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 pt-6 border-t border-charcoal-light flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {reviews.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentIndex ? 'w-8 bg-gold' : 'bg-charcoal hover:bg-gold/50'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevReview}
                aria-label={t('reviews.carouselPrev')}
                className="p-2.5 rounded-full border border-charcoal-light hover:border-gold text-ivory hover:text-gold transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextReview}
                aria-label={t('reviews.carouselNext')}
                className="p-2.5 rounded-full border border-charcoal-light hover:border-gold text-ivory hover:text-gold transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Read More on Google Button */}
        <div className="mt-12 text-center">
          <a
            href={BUSINESS_CONFIG.location.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-charcoal-light hover:border-gold text-xs uppercase tracking-luxury text-ivory-muted hover:text-gold rounded transition-colors bg-obsidian/60"
          >
            <span>{t('reviews.readMoreGoogle')}</span>
            <ExternalLink size={14} />
          </a>
        </div>

      </div>
    </section>
  );
};
