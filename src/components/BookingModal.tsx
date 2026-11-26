import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon, Clock, User, Phone, ChevronRight, ChevronLeft, MessageSquare, AlertCircle, Sparkles } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../config/business.config';

export const BookingModal: React.FC = () => {
  const {
    isOpen,
    closeBooking,
    currentStep,
    setCurrentStep,
    selectedServiceId,
    setSelectedServiceId,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    customerNotes,
    setCustomerNotes,
  } = useBooking();

  const { t } = useTranslation();
  const [errorMsg, setErrorMsg] = useState('');

  const availableTimeSlots = [
    '09:00', '10:00', '11:00', '12:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];
  const currentService = BUSINESS_CONFIG.services.find((s) => s.id === selectedServiceId) || BUSINESS_CONFIG.services[0];
  const serviceName = t(currentService.nameKey);

  const handleNext = () => {
    setErrorMsg('');
    if (currentStep === 1) {
      if (!selectedServiceId) {
        setErrorMsg(t('booking.validationError'));
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!selectedDate) {
        setErrorMsg(t('booking.validationError'));
        return;
      }
      if (selectedDate < today) {
        setErrorMsg(t('booking.pastDateError'));
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (!selectedTime) {
        setErrorMsg(t('booking.validationError'));
        return;
      }
      setCurrentStep(4);
    } else if (currentStep === 4) {
      if (!customerName.trim() || !customerPhone.trim()) {
        setErrorMsg(t('booking.validationError'));
        return;
      }
      setCurrentStep(5);
    }
  };

  const handleBack = () => {
    setErrorMsg('');
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSendWhatsApp = () => {
    const greeting = t('whatsappMessage.greeting');
    const intro = t('whatsappMessage.intro');
    const nameLabel = t('whatsappMessage.nameField');
    const serviceLabel = t('whatsappMessage.serviceField');
    const dateLabel = t('whatsappMessage.dateField');
    const timeLabel = t('whatsappMessage.timeField');
    const phoneLabel = t('whatsappMessage.phoneField');
    const notesLabel = t('whatsappMessage.notesField');
    const closing = t('whatsappMessage.closing');
    const thanks = t('whatsappMessage.thanks');

    const formattedMessage = `${greeting}\n\n${intro}\n\n${nameLabel}: ${customerName}\n${serviceLabel}: ${serviceName}\n${dateLabel}: ${selectedDate}\n${timeLabel}: ${selectedTime}\n${phoneLabel}: ${customerPhone}${customerNotes ? `\n${notesLabel}: ${customerNotes}` : ''}\n\n${closing}\n\n${thanks}`;

    const whatsappUrl = `${BUSINESS_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/85 backdrop-blur-md transition-all"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div 
        className="relative w-full max-w-2xl bg-charcoal-dark border border-gold/30 rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative px-6 py-5 border-b border-charcoal-light flex items-center justify-between bg-obsidian">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-gold uiverse-pulse-gold"></span>
            <div>
              <h2 id="booking-modal-title" className="text-xl sm:text-2xl font-serif text-ivory tracking-tight">
                {t('booking.title')}
              </h2>
              <p className="text-xs text-ivory-dark font-sans">
                {BUSINESS_CONFIG.name} · {t('booking.timezoneInfo')}
              </p>
            </div>
          </div>
          <button
            onClick={() => closeBooking()}
            className="p-2 text-ivory-dark hover:text-gold transition-colors rounded-full hover:bg-charcoal"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Step Indicator Progress Bar */}
        <div className="px-6 py-3 bg-charcoal/50 border-b border-charcoal-light flex items-center justify-between text-xs font-sans">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  step === currentStep
                    ? 'bg-gold text-obsidian shadow-gold-glow'
                    : step < currentStep
                    ? 'bg-charcoal text-gold border border-gold/40'
                    : 'bg-charcoal text-ivory-dark/60'
                }`}
              >
                {step < currentStep ? '✓' : step}
              </span>
              <span className={`hidden sm:inline ${step === currentStep ? 'text-gold font-medium' : 'text-ivory-dark/70'}`}>
                {step === 1 && t('booking.step1')}
                {step === 2 && t('booking.step2')}
                {step === 3 && t('booking.step3')}
                {step === 4 && t('booking.step4')}
                {step === 5 && t('booking.step5')}
              </span>
              {step < 5 && <span className="text-charcoal-light hidden sm:inline">/</span>}
            </div>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 font-sans">
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-950/40 border border-red-500/30 rounded text-red-200 text-xs flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* STEP 1: Select Service */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="mb-3">
                  <h3 className="text-lg font-serif text-ivory">{t('booking.chooseService')}</h3>
                  <p className="text-xs text-ivory-dark">{t('services.subtitle')}</p>
                </div>

                <div className="grid gap-3">
                  {BUSINESS_CONFIG.services.map((service) => {
                    const isSelected = selectedServiceId === service.id;
                    return (
                      <div
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`p-3 sm:p-4 rounded border transition-all cursor-pointer flex items-center gap-4 ${
                          isSelected
                            ? 'bg-charcoal border-gold shadow-gold-glow'
                            : 'bg-obsidian border-charcoal-light hover:border-gold/40 hover:bg-charcoal/50'
                        }`}
                      >
                        <img
                          src={service.image}
                          alt={t(service.nameKey)}
                          className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded border border-charcoal-light flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm sm:text-base font-serif text-ivory truncate">{t(service.nameKey)}</h4>
                            <span className="text-xs text-gold font-sans uppercase tracking-wider ml-2 whitespace-nowrap">
                              {t('services.pricingNotice')}
                            </span>
                          </div>
                          <p className="text-xs text-ivory-dark line-clamp-2 mt-1">{t(service.descKey)}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-gold bg-gold text-obsidian' : 'border-charcoal-light'
                            }`}
                          >
                            {isSelected && <span className="w-2 h-2 rounded-full bg-obsidian" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: Select Date (UIverse Luxury Input) */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('booking.chooseDate')}</h3>
                  <p className="text-xs text-ivory-dark">{t('booking.timeNotice')}</p>
                </div>

                <div className="bg-obsidian p-4 rounded border border-charcoal-light">
                  <label htmlFor="booking-date" className="block text-xs uppercase tracking-wider text-gold mb-2 flex items-center gap-2">
                    <CalendarIcon size={14} />
                    <span>{t('booking.selectedDate')}</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={today}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="uiverse-input-field px-4 py-3 text-sm"
                  />
                  <p className="text-[11px] text-ivory-dark mt-2">
                    * {t('booking.disclaimer')}
                  </p>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Select Time (UIverse-style interactive cards) */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('booking.chooseTime')}</h3>
                  <p className="text-xs text-ivory-dark">{t('booking.timeNotice')}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                  {availableTimeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 px-4 rounded border text-sm flex items-center justify-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-gold text-obsidian border-gold font-semibold shadow-gold-glow scale-[1.02]'
                            : 'bg-obsidian text-ivory border-charcoal-light hover:border-gold/50 hover:bg-charcoal'
                        }`}
                      >
                        <Clock size={14} className={isSelected ? 'text-obsidian' : 'text-gold'} />
                        <span>{time}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-ivory-dark text-center pt-2">
                  {t('booking.timezoneInfo')}
                </p>
              </motion.div>
            )}

            {/* STEP 4: Customer Details (UIverse Luxury Input Fields) */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('booking.customerInfo')}</h3>
                  <p className="text-xs text-ivory-dark">
                    {t('privacy.p2')}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label htmlFor="customer-name" className="block text-xs uppercase tracking-wider text-gold mb-1 flex items-center gap-2">
                      <User size={13} />
                      <span>{t('booking.nameLabel')} *</span>
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t('booking.namePlaceholder')}
                      className="uiverse-input-field px-4 py-2.5 text-sm placeholder:text-ivory-dark/40"
                    />
                  </div>

                  <div>
                    <label htmlFor="customer-phone" className="block text-xs uppercase tracking-wider text-gold mb-1 flex items-center gap-2">
                      <Phone size={13} />
                      <span>{t('booking.phoneLabel')} *</span>
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={t('booking.phonePlaceholder')}
                      className="uiverse-input-field px-4 py-2.5 text-sm placeholder:text-ivory-dark/40"
                    />
                  </div>

                  <div>
                    <label htmlFor="customer-notes" className="block text-xs uppercase tracking-wider text-gold mb-1">
                      {t('booking.notesLabel')}
                    </label>
                    <textarea
                      id="customer-notes"
                      rows={2}
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      placeholder={t('booking.notesPlaceholder')}
                      className="uiverse-input-field px-4 py-2 text-sm placeholder:text-ivory-dark/40 resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 5: Summary */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-serif text-ivory">{t('booking.summary')}</h3>
                  <p className="text-xs text-ivory-dark">
                    {t('booking.disclaimer')}
                  </p>
                </div>

                <div className="bg-obsidian p-4 rounded border border-charcoal-light space-y-3 divide-y divide-charcoal">
                  <div className="flex justify-between items-center pb-2">
                    <span className="text-xs text-ivory-dark uppercase tracking-wider">{t('booking.selectedService')}</span>
                    <span className="text-sm font-serif text-ivory font-medium">{serviceName}</span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-ivory-dark uppercase tracking-wider">{t('booking.selectedDate')}</span>
                    <span className="text-sm text-ivory">{selectedDate}</span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-ivory-dark uppercase tracking-wider">{t('booking.selectedTime')}</span>
                    <span className="text-sm text-gold font-medium">{selectedTime} ({BUSINESS_CONFIG.openingHours.timezone})</span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-ivory-dark uppercase tracking-wider">{t('booking.customerName')}</span>
                    <span className="text-sm text-ivory">{customerName}</span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-ivory-dark uppercase tracking-wider">{t('booking.customerPhone')}</span>
                    <span className="text-sm text-ivory">{customerPhone}</span>
                  </div>

                  {customerNotes && (
                    <div className="pt-2">
                      <span className="text-xs text-ivory-dark uppercase tracking-wider block mb-1">{t('whatsappMessage.notesField')}</span>
                      <span className="text-xs text-ivory/80 italic">{customerNotes}</span>
                    </div>
                  )}
                </div>

                <div className="p-3 bg-gold/10 border border-gold/30 rounded text-xs text-ivory-muted flex items-start gap-2.5">
                  <Sparkles size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <p>{t('booking.disclaimer')}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-4 bg-obsidian border-t border-charcoal-light flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="px-4 py-2 border border-charcoal-light text-ivory-dark hover:text-ivory hover:border-gold/40 text-xs uppercase tracking-wider rounded flex items-center gap-1.5 transition-colors"
            >
              <ChevronLeft size={14} />
              <span>{t('booking.back')}</span>
            </button>
          ) : (
            <div></div>
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="uiverse-shimmer-btn px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-semibold text-xs uppercase tracking-luxury rounded flex items-center gap-2 transition-all shadow-md"
            >
              <span>{t('booking.next')}</span>
              <ChevronRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="uiverse-shimmer-btn px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-medium text-xs uppercase tracking-wider rounded flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageSquare size={16} />
              <span>{t('booking.sendWhatsApp')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
