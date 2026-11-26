import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../config/business.config';

export const GallerySection: React.FC = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', labelKey: 'gallery.all' },
    { id: 'haircuts', labelKey: 'gallery.haircuts' },
    { id: 'fades', labelKey: 'gallery.fades' },
    { id: 'beards', labelKey: 'gallery.beards' },
    { id: 'the-barbershop', labelKey: 'gallery.theBarbershop' },
  ];

  const filteredPhotos = activeCategory === 'all'
    ? BUSINESS_CONFIG.gallery
    : BUSINESS_CONFIG.gallery.filter((p) => p.category === activeCategory);

  const handleNextPhoto = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => ((prev! + 1) % filteredPhotos.length));
  }, [selectedPhotoIndex, filteredPhotos.length]);

  const handlePrevPhoto = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => ((prev! - 1 + filteredPhotos.length) % filteredPhotos.length));
  }, [selectedPhotoIndex, filteredPhotos.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'Escape') setSelectedPhotoIndex(null);
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, handleNextPhoto, handlePrevPhoto]);

  return (
    <section id="gallery" className="py-24 bg-obsidian relative border-t border-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-editorial text-gold font-sans font-semibold block mb-3">
            {t('gallery.sectionTag')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-ivory font-normal tracking-tight">
            {t('gallery.title')}
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto my-5"></div>
          <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed">
            {t('gallery.subtitle')}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-sans transition-all duration-300 ${
                  isActive
                    ? 'bg-gold text-obsidian font-semibold shadow-gold-glow'
                    : 'bg-charcoal/60 text-ivory-dark hover:text-ivory hover:bg-charcoal border border-charcoal-light'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedPhotoIndex(index)}
                className="group relative h-80 rounded-lg overflow-hidden bg-charcoal border border-charcoal-light cursor-pointer shadow-luxury hover:border-gold/50 transition-all duration-500"
              >
                <img
                  src={photo.url}
                  alt={t(photo.titleKey)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 filter brightness-90 group-hover:brightness-100"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-sans mb-1">
                    {photo.category.replace('-', ' ')}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-serif text-ivory">
                      {t(photo.titleKey)}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-gold/20 text-gold flex items-center justify-center border border-gold/40">
                      <Maximize2 size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Disclaimer Note per Prompt */}
        <div className="mt-12 text-center text-xs text-ivory-dark/60 font-sans max-w-xl mx-auto flex items-center justify-center gap-2">
          <Sparkles size={14} className="text-gold/60 flex-shrink-0" />
          <span>{t('gallery.disclaimer')}</span>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhotoIndex !== null && filteredPhotos[selectedPhotoIndex] && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-6 right-6 p-3 text-ivory hover:text-gold rounded-full bg-charcoal/80 border border-charcoal-light transition-colors z-50"
            aria-label={t('gallery.closeModal')}
          >
            <X size={24} />
          </button>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevPhoto();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 text-ivory hover:text-gold rounded-full bg-charcoal/80 border border-charcoal-light transition-colors z-50"
            aria-label={t('gallery.prevImage')}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNextPhoto();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 text-ivory hover:text-gold rounded-full bg-charcoal/80 border border-charcoal-light transition-colors z-50"
            aria-label={t('gallery.nextImage')}
          >
            <ChevronRight size={24} />
          </button>

          {/* Image & Caption */}
          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredPhotos[selectedPhotoIndex].url}
              alt={t(filteredPhotos[selectedPhotoIndex].titleKey)}
              className="max-h-[75vh] w-auto object-contain rounded border border-gold/30 shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-xl font-serif text-ivory">
                {t(filteredPhotos[selectedPhotoIndex].titleKey)}
              </h3>
              <p className="text-xs text-ivory-dark mt-1 font-sans">
                {selectedPhotoIndex + 1} / {filteredPhotos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
