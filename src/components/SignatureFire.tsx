import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Dish {
  id: string;
  number: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export const SignatureFire: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const dishes: Dish[] = [
    {
      id: '01',
      number: '01',
      name: 'EMBER ROYAL MIXED GRILL',
      description: 'Premium charcoal-grilled meats, aromatic spices, and fire-kissed flavour.',
      price: 'AED 285',
      image: '/assets/images/grill.jpg',
    },
    {
      id: '02',
      number: '02',
      name: 'SAFFRON MAJESTY RICE',
      description: 'Fragrant saffron rice layered with slow-cooked tender meat and royal spices.',
      price: 'AED 195',
      image: '/assets/images/rice.jpg',
    },
    {
      id: '03',
      number: '03',
      name: 'THE MAJLIS FEAST',
      description: 'A curated sharing experience inspired by the traditions of Arabian hospitality.',
      price: 'AED 395',
      image: '/assets/images/feast.jpg',
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % dishes.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + dishes.length) % dishes.length);
  };

  // Drag handler logic for swiping
  const handleDragEnd = (_: any, info: any) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold) {
      handlePrev();
    }
  };

  return (
    <section className="relative py-24 md:py-36 bg-charcoal-900 overflow-hidden border-t border-b border-gold-500/10">
      {/* Decorative ambient lighting elements */}
      <div className="absolute w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] -bottom-48 -right-48 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
          <div className="text-left">
            <span className="text-gold-500 text-xs font-semibold tracking-[0.4em] mb-4 block uppercase">
              The Fire
            </span>
            <h2 className="text-serif text-3xl md:text-5xl font-light text-white tracking-[0.03em] uppercase">
              The Fire is the Soul.
            </h2>
            <p className="text-serif text-gold-100/70 text-lg md:text-xl font-light italic mt-3">
              "Slow flames. Bold flavours. Unforgettable evenings."
            </p>
          </div>
          
          {/* Custom Controls */}
          <div className="flex space-x-4 mt-8 md:mt-0 select-none">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 transition-all duration-300 cursor-pointer"
              aria-label="Previous signature dish"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 transition-all duration-300 cursor-pointer"
              aria-label="Next signature dish"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Drag Slider Container */}
        <div className="relative overflow-visible select-none" ref={carouselRef}>
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            className="flex cursor-grab active:cursor-grabbing w-full gap-8 transition-transform duration-500"
            style={{
              transform: `translateX(calc(-${activeIndex * 100}% - ${activeIndex * 2}rem))`
            }}
          >
            {dishes.map((dish, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.div
                  key={dish.id}
                  className="min-w-full md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] transition-all duration-700 flex-shrink-0"
                  animate={{
                    opacity: isActive ? 1 : 0.4,
                    scale: isActive ? 1 : 0.95,
                  }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                >
                  <div className="relative group overflow-hidden bg-charcoal-950 border border-gold-500/10 p-6 md:p-8 flex flex-col h-full border-gold-glow">
                    {/* Number Overlay */}
                    <div className="absolute top-4 right-6 text-serif text-5xl font-light text-gold-500/15 tracking-widest font-semibold group-hover:text-gold-500/30 transition-colors duration-500">
                      {dish.number}
                    </div>

                    {/* Image */}
                    <div className="overflow-hidden aspect-[4/3] relative mb-8 border border-gold-500/10">
                      <motion.div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${dish.image}')` }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 1.2 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Dish details */}
                    <div className="flex-grow text-left">
                      <div className="flex items-baseline justify-between mb-4">
                        <h3 className="text-serif text-xl md:text-2xl font-medium tracking-wide text-white group-hover:text-gold-500 transition-colors duration-300">
                          {dish.name}
                        </h3>
                        <span className="text-serif text-gold-500 font-semibold tracking-wide ml-4">
                          {dish.price}
                        </span>
                      </div>
                      <p className="text-sm text-gold-200/60 leading-relaxed font-light">
                        {dish.description}
                      </p>
                    </div>

                    {/* Gold accents line decoration */}
                    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mt-8 group-hover:via-gold-500 transition-all duration-700"></div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center items-center space-x-2 mt-12">
          {dishes.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-1.5 transition-all duration-500 cursor-pointer ${
                index === activeIndex ? 'w-8 bg-gold-500' : 'w-2 bg-gold-500/20'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
