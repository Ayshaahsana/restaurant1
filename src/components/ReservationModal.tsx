import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    
    // Name validation
    if (!values.name.trim()) {
      tempErrors.name = 'Full Name is required';
    } else if (values.name.trim().length < 2) {
      tempErrors.name = 'Please enter your full name';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      tempErrors.email = 'Email Address is required';
    } else if (!emailRegex.test(values.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    // Phone validation (+971 format check)
    // UAE phone formats: +971 50 XXXXXXX, +971 5X XXXXXXX, etc.
    const uaePhoneRegex = /^(971|00971|0)?5[024568]\d{7}$/;
    const digitsOnly = values.phone.replace(/\D/g, ''); // strip all non-digits
    
    if (!values.phone.trim()) {
      tempErrors.phone = 'Phone Number is required';
    } else if (!uaePhoneRegex.test(digitsOnly)) {
      tempErrors.phone = 'Please provide a valid UAE mobile number (e.g. +971 50 123 4567)';
    }

    // Date validation
    if (!values.date) {
      tempErrors.date = 'Reservation date is required';
    } else {
      const selectedDate = new Date(values.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = 'Date cannot be in the past';
      }
    }

    // Time validation
    if (!values.time) {
      tempErrors.time = 'Preferred time is required';
    }

    // Guests validation
    const guestsNum = parseInt(values.guests);
    if (!values.guests) {
      tempErrors.guests = 'Number of guests is required';
    } else if (isNaN(guestsNum) || guestsNum < 1 || guestsNum > 30) {
      tempErrors.guests = 'Reservations must be for 1 to 30 guests';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
    // Clear validation error when typing
    if (errors[name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [name]: undefined,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      // Simulate API delay
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
      }, 1500);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
    });
    setErrors({});
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-950/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.6, ease: 'easeOut' }}
            className="relative bg-charcoal-950 border border-gold-500/20 max-w-xl w-full p-6 md:p-10 shadow-2xl z-10 border-gold-glow overflow-hidden"
          >
            {/* Ambient gold glow in modal */}
            <div className="absolute w-[200px] h-[200px] bg-gold-500/5 rounded-full blur-[60px] -top-12 -right-12"></div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gold-200/60 hover:text-gold-500 transition-colors duration-300 w-8 h-8 flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              /* Booking Form */
              <div className="text-left">
                <div className="mb-8">
                  <span className="text-[10px] tracking-[0.3em] font-semibold text-gold-500 uppercase block mb-1">
                    Fine Dining Reservations
                  </span>
                  <h3 className="text-serif text-2xl md:text-3xl font-light text-white uppercase tracking-wide">
                    Request A Table
                  </h3>
                  <div className="w-12 h-[1px] bg-gold-500 mt-4"></div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-[10px] tracking-[0.2em] font-semibold text-gold-200 uppercase mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      placeholder="e.g. Abdullah Al Maktoum"
                      className="w-full bg-charcoal-900 border border-gold-500/10 focus:border-gold-500/60 text-white text-sm px-4 py-3 rounded-none outline-none transition-colors duration-300"
                    />
                    {errors.name && (
                      <span className="text-[11px] text-red-400 mt-1 block tracking-wide">{errors.name}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email field */}
                    <div>
                      <label htmlFor="email" className="block text-[10px] tracking-[0.2em] font-semibold text-gold-200 uppercase mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="e.g. guest@dubai.ae"
                        className="w-full bg-charcoal-900 border border-gold-500/10 focus:border-gold-500/60 text-white text-sm px-4 py-3 rounded-none outline-none transition-colors duration-300"
                      />
                      {errors.email && (
                        <span className="text-[11px] text-red-400 mt-1 block tracking-wide">{errors.email}</span>
                      )}
                    </div>

                    {/* Phone field */}
                    <div>
                      <label htmlFor="phone" className="block text-[10px] tracking-[0.2em] font-semibold text-gold-200 uppercase mb-2">
                        UAE Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={values.phone}
                        onChange={handleChange}
                        placeholder="+971 50 XXX XXXX"
                        className="w-full bg-charcoal-900 border border-gold-500/10 focus:border-gold-500/60 text-white text-sm px-4 py-3 rounded-none outline-none transition-colors duration-300"
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-red-400 mt-1 block tracking-wide">{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Date field */}
                    <div className="relative">
                      <label htmlFor="date" className="block text-[10px] tracking-[0.2em] font-semibold text-gold-200 uppercase mb-2">
                        Select Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={values.date}
                        onChange={handleChange}
                        className="w-full bg-charcoal-900 border border-gold-500/10 focus:border-gold-500/60 text-white text-sm px-4 py-3 rounded-none outline-none transition-colors duration-300"
                      />
                      {errors.date && (
                        <span className="text-[11px] text-red-400 mt-1 block tracking-wide">{errors.date}</span>
                      )}
                    </div>

                    {/* Time field */}
                    <div>
                      <label htmlFor="time" className="block text-[10px] tracking-[0.2em] font-semibold text-gold-200 uppercase mb-2">
                        Select Time
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={values.time}
                        onChange={handleChange}
                        className="w-full bg-charcoal-900 border border-gold-500/10 focus:border-gold-500/60 text-white text-sm px-4 py-3 rounded-none outline-none transition-colors duration-300 appearance-none"
                      >
                        <option value="">Time Slot</option>
                        <option value="18:00">18:00 (6:00 PM)</option>
                        <option value="18:30">18:30 (6:30 PM)</option>
                        <option value="19:00">19:00 (7:00 PM)</option>
                        <option value="19:30">19:30 (7:30 PM)</option>
                        <option value="20:00">20:00 (8:00 PM)</option>
                        <option value="20:30">20:30 (8:30 PM)</option>
                        <option value="21:00">21:00 (9:00 PM)</option>
                        <option value="21:30">21:30 (9:30 PM)</option>
                        <option value="22:00">22:00 (10:00 PM)</option>
                        <option value="22:30">22:30 (10:30 PM)</option>
                        <option value="23:00">23:00 (11:00 PM)</option>
                      </select>
                      {errors.time && (
                        <span className="text-[11px] text-red-400 mt-1 block tracking-wide">{errors.time}</span>
                      )}
                    </div>

                    {/* Guests field */}
                    <div>
                      <label htmlFor="guests" className="block text-[10px] tracking-[0.2em] font-semibold text-gold-200 uppercase mb-2">
                        Guests
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={values.guests}
                        onChange={handleChange}
                        className="w-full bg-charcoal-900 border border-gold-500/10 focus:border-gold-500/60 text-white text-sm px-4 py-3 rounded-none outline-none transition-colors duration-300"
                      >
                        {[...Array(15)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                        <option value="16">16-20 (Call to confirm)</option>
                        <option value="21">21-30 (Private Event)</option>
                      </select>
                      {errors.guests && (
                        <span className="text-[11px] text-red-400 mt-1 block tracking-wide">{errors.guests}</span>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-6 py-4 bg-gold-500 text-charcoal-950 font-semibold text-xs tracking-[0.25em] hover:bg-white transition-all duration-300 disabled:bg-gold-500/50 disabled:cursor-not-allowed hover:shadow-[0_0_25px_rgba(197,168,128,0.35)] cursor-pointer uppercase"
                  >
                    {isLoading ? 'Processing Request...' : 'Send Reservation Request'}
                  </button>
                </form>
              </div>
            ) : (
              /* Success screen state */
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500 flex items-center justify-center text-gold-500 mb-8 animate-bounce">
                  <ShieldCheck size={36} />
                </div>
                
                <span className="text-[10px] tracking-[0.4em] font-semibold text-gold-500 mb-2 uppercase">
                  Table Secured
                </span>
                
                <h3 className="text-serif text-2xl md:text-3xl font-light text-white uppercase tracking-wider mb-4">
                  Request Has Been Received
                </h3>
                
                <p className="text-sm text-gold-200/60 font-light leading-relaxed max-w-sm mb-10">
                  Thank you. Our reservation host will review availability for <strong>{values.date}</strong> at <strong>{values.time}</strong> and contact you shortly at <strong>{values.phone}</strong>.
                </p>

                <button
                  onClick={handleReset}
                  className="px-8 py-3.5 bg-transparent border border-gold-500 text-gold-500 text-xs font-semibold tracking-[0.25em] hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-300 cursor-pointer uppercase"
                >
                  Return to Site
                </button>
              </motion.div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
