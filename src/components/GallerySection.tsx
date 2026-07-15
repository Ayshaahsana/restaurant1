import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  category: string;
  span: string; // Tailwind grid row/col span classes
}

export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images: GalleryImage[] = [
    {
      src: '/assets/images/chef.jpg',
      alt: 'Open wood fire cooking with flames and sparks',
      title: 'The Art of Fire',
      category: 'KITCHEN',
      span: 'md:col-span-2 md:row-span-2',
    },
    {
      src: '/assets/images/grill.jpg',
      alt: 'Charcoal grilled mixed meats plated beautifully on obsidian stone',
      title: 'Ember Mixed Grill',
      category: 'SIGNATURES',
      span: 'md:col-span-1 md:row-span-1',
    },
    {
      src: '/assets/images/mezze.jpg',
      alt: 'Premium Arabic mezze sharing array with truffle hummus',
      title: 'Mezze Royale',
      category: 'MAJLIS',
      span: 'md:col-span-1 md:row-span-2',
    },
    {
      src: '/assets/images/rice.jpg',
      alt: 'Fragrant saffron rice layered with tender braised lamb shanks',
      title: 'Saffron Majesty Rice',
      category: 'SIGNATURES',
      span: 'md:col-span-1 md:row-span-1',
    },
    {
      src: '/assets/images/interior.jpg',
      alt: 'Luxury Dubai restaurant interior with gold accents and warm fire pits',
      title: 'The Dining Chamber',
      category: 'INTERIOR',
      span: 'md:col-span-2 md:row-span-1',
    },
    {
      src: '/assets/images/dessert.jpg',
      alt: 'Saffron milk cake decorated with delicate spun sugar and gold leaf',
      title: 'Saffron Milk Cake',
      category: 'DESSERTS',
      span: 'md:col-span-1 md:row-span-1',
    },
    {
      src: '/assets/images/table_setup.jpg',
      alt: 'High-end table setup with gold-rimmed plates and candlelit ambiance',
      title: 'The Royal Table',
      category: 'AMBIANCE',
      span: 'md:col-span-2 md:row-span-1',
    },
    {
      src: '/assets/images/feast.jpg',
      alt: 'Grand Majlis sharing feast on warm candlelit table',
      title: 'The Sharing Feast',
      category: 'SIGNATURES',
      span: 'md:col-span-1 md:row-span-1',
    },
  ];

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % images.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + images.length) % images.length);
    }
  };

  const handleClose = () => {
    setLightboxIndex(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="relative py-24 md:py-36 bg-charcoal-950 overflow-hidden">
      {/* Decorative ambient lighting elements */}
      <div className="absolute w-[450px] h-[450px] bg-gold-500/5 rounded-full blur-[130px] bottom-10 left-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24 flex flex-col items-center">
          <span className="text-gold-500 text-xs font-semibold tracking-[0.4em] mb-4 block uppercase">
            Visual Story
          </span>
          <h2 className="text-serif text-3xl md:text-5xl font-light text-white tracking-[0.03em] uppercase">
            The Gallery
          </h2>
          <div className="w-16 h-[1px] bg-gold-500 mt-6 mb-6"></div>
          <p className="text-sm text-gold-200/60 leading-relaxed font-light">
            A visual campaign showcasing our open charcoal fire, opulent interior, hand-selected seasonal ingredients, and plated crafts.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px] md:auto-rows-[220px] lg:auto-rows-[260px] select-none">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              className={`relative overflow-hidden group cursor-pointer border border-gold-500/10 ${img.span} border-gold-glow`}
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.08, duration: 0.7 }}
            >
              {/* Image */}
              <div className="w-full h-full relative overflow-hidden">
                <motion.div
                  className="w-full h-full bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-108"
                  style={{ backgroundImage: `url('${img.src}')` }}
                />
                
                {/* Hover overlay gradient */}
                <div className="absolute inset-0 bg-charcoal-950/75 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8" />
              </div>

              {/* Hover text block */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end pointer-events-none z-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[9px] tracking-[0.3em] font-semibold text-gold-500 mb-2 uppercase">
                  {img.category}
                </span>
                <h3 className="text-serif text-xl font-medium text-white uppercase tracking-wider">
                  {img.title}
                </h3>
                <div className="w-8 h-[1px] bg-gold-500 mt-3"></div>
              </div>

              {/* Zoom Indicator Icon */}
              <div className="absolute top-4 right-4 text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <Maximize2 size={16} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-charcoal-950/98 backdrop-blur-2xl z-50 flex items-center justify-center select-none"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 text-gold-200 hover:text-gold-500 transition-colors duration-300 w-12 h-12 flex items-center justify-center cursor-pointer z-50"
              aria-label="Close Lightbox"
            >
              <X size={32} />
            </button>

            {/* Left arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-6 text-gold-200 hover:text-gold-500 transition-colors duration-300 w-12 h-12 flex items-center justify-center cursor-pointer z-50 rounded-full border border-gold-500/20 bg-charcoal-900/50 hover:bg-gold-500 hover:text-charcoal-950"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Right arrow */}
            <button
              onClick={handleNext}
              className="absolute right-6 text-gold-200 hover:text-gold-500 transition-colors duration-300 w-12 h-12 flex items-center justify-center cursor-pointer z-50 rounded-full border border-gold-500/20 bg-charcoal-900/50 hover:bg-gold-500 hover:text-charcoal-950"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Active image container */}
            <div className="relative max-w-[85vw] max-h-[80vh] flex flex-col items-center">
              <motion.img
                key={lightboxIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="max-w-full max-h-[72vh] object-contain border border-gold-500/10 shadow-2xl"
              />
              
              {/* Caption */}
              <motion.div
                key={`caption-${lightboxIndex}`}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="mt-6 text-center"
              >
                <span className="text-[9px] tracking-[0.4em] font-semibold text-gold-500 mb-1 block uppercase">
                  {images[lightboxIndex].category}
                </span>
                <h4 className="text-serif text-lg md:text-xl font-light text-white tracking-wide uppercase">
                  {images[lightboxIndex].title}
                </h4>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
