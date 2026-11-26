import React, { createContext, useContext, useState } from 'react';
import { BUSINESS_CONFIG } from '../config/business.config';

interface BookingContextType {
  isOpen: boolean;
  openBooking: (preselectedServiceId?: string) => void;
  closeBooking: () => void;
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  customerPhone: string;
  setCustomerPhone: (phone: string) => void;
  customerNotes: string;
  setCustomerNotes: (notes: string) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(BUSINESS_CONFIG.services[0].id);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  const openBooking = (preselectedServiceId?: string) => {
    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
      setCurrentStep(2); // Jump directly to date selection if service is already picked
    } else {
      setCurrentStep(1);
    }
    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
  };

  const resetBooking = () => {
    setCurrentStep(1);
    setSelectedServiceId(BUSINESS_CONFIG.services[0].id);
    setSelectedDate('');
    setSelectedTime('');
    setCustomerName('');
    setCustomerPhone('');
    setCustomerNotes('');
  };

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        openBooking,
        closeBooking,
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
        currentStep,
        setCurrentStep,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
