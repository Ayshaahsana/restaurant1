import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<any>(null);

  const testimonials: Testimonial[] = [
    {
      quote: "Every detail felt intentional. From the fire to the final course.",
      author: "AMAL H.",
      role: "Dubai Culinary Critic"
    },
    {
      quote: "One of the most beautiful dining experiences in Dubai.",
      author: "OMAR R.",
      role: "Premium Gastronomy Enthusiast"
    },
    {
      quote: "The flavours, the ambience, the hospitality — absolutely exceptional.",
      author: "LAYLA M.",
      role: "Luxury Lifestyle Blogger"
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Autoplay functionality
  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 5000);
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPaused, currentIndex]);

  return (
    <section className="relative py-24 md:py-36 bg-charcoal-900 overflow-hidden border-t border-b border-gold-500/10">
      {/* Decorative ambient lighting elements */}
      <div className="absolute w-[350px] h-[350px] bg-gold-500/5 rounded-full blur-[100px] top-1/4 left-10 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center select-none">
        
        {/* Quote Icon */}
        <div className="flex justify-center mb-10 text-gold-500/30">
          <Quote size={52} className="rotate-180" />
        </div>

        {/* Heading */}
        <span className="text-gold-500 text-xs font-semibold tracking-[0.4em] mb-4 block uppercase">
          Client Appreciations
        </span>
        <h2 className="text-serif text-2xl md:text-4xl font-light text-white tracking-[0.03em] uppercase mb-12">
          Heard Around The Table
        </h2>

        {/* Carousel slide container */}
        <div 
          className="relative min-h-[160px] md:min-h-[140px] flex items-center justify-center cursor-pointer"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="max-w-2xl"
            >
              <blockquote className="text-serif text-xl md:text-3xl font-light italic text-gold-100/90 leading-relaxed mb-8">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <cite className="not-italic">
                <span className="text-[10px] tracking-[0.4em] font-bold text-gold-500 block mb-1">
                  {testimonials[currentIndex].author}
                </span>
                <span className="text-[9px] tracking-[0.2em] font-light text-gold-200/50 uppercase">
                  {testimonials[currentIndex].role}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls Layout */}
        <div className="flex items-center justify-center space-x-6 mt-12">
          <button
            onClick={handlePrev}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="w-10 h-10 rounded-full border border-gold-500/20 flex items-center justify-center text-gold-200 hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 transition-all duration-300 cursor-pointer"
            aria-label="Previous quote"
          >
            <ChevronLeft size={16} />
          </button>
          
          {/* Pagers */}
          <div className="flex space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className={`h-1 transition-all duration-500 cursor-pointer ${
                  idx === currentIndex ? 'w-6 bg-gold-500' : 'w-2 bg-gold-500/20'
                }`}
                aria-label={`Go to quote ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="w-10 h-10 rounded-full border border-gold-500/20 flex items-center justify-center text-gold-200 hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 transition-all duration-300 cursor-pointer"
            aria-label="Next quote"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
};
