import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onReserveClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onReserveClick }) => {
  const handleDiscoverClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const menuElement = document.getElementById('menu');
    if (menuElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = menuElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as any, // Custom cubic bezier for luxury deceleration
      },
    },
  };

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal-950">
      {/* Background Image Container with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.4 }}
          transition={{ duration: 3.5, ease: 'easeOut' }}
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/images/hero.jpg')` }}
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-transparent to-charcoal-950/80 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center select-none">
        {/* DUBAI - UAE Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="flex items-center space-x-3 mb-6"
        >
          <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] md:text-xs tracking-[0.6em] font-semibold text-gold-400">
            DUBAI · UAE
          </span>
          <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse"></span>
        </motion.div>

        {/* Main Heading & Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Animated Gold Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ delay: 0.4, duration: 1.2, ease: 'easeInOut' }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mb-8"
          />

          <motion.h1
            variants={itemVariants}
            className="text-serif text-4xl md:text-7xl lg:text-8xl font-light text-white tracking-[0.05em] leading-[1.1] mb-8 text-gold-gradient uppercase"
          >
            Where Heritage <br />
            <span className="font-semibold italic font-serif">Meets Fire.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-serif text-lg md:text-2xl text-gold-100/85 tracking-[0.1em] font-light max-w-2xl mb-12 italic leading-relaxed"
          >
            "An elevated dining experience inspired by tradition, crafted for Dubai."
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto"
          >
            <button
              onClick={handleDiscoverClick}
              className="px-8 py-4 bg-transparent border border-gold-500 text-gold-500 text-xs font-semibold tracking-[0.25em] hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-500 cursor-pointer overflow-hidden relative group border-gold-glow uppercase"
            >
              <span className="relative z-10">Discover The Menu</span>
              <span className="absolute inset-0 bg-gold-500 transform scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100 -z-0"></span>
            </button>

            <button
              onClick={onReserveClick}
              className="px-8 py-4 bg-gold-500 text-charcoal-950 text-xs font-semibold tracking-[0.25em] hover:bg-white hover:shadow-[0_0_30px_rgba(197,168,128,0.3)] transition-all duration-500 cursor-pointer uppercase border border-gold-500"
            >
              Reserve Your Table
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
        onClick={(e) => {
          e.preventDefault();
          const nextElement = document.getElementById('story');
          if (nextElement) {
            nextElement.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        <span className="text-[9px] tracking-[0.4em] font-medium text-gold-500 mb-3 uppercase">
          Scroll to Explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold-500 to-transparent relative overflow-hidden">
          <motion.div
            animate={{
              y: [0, 48, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 left-0 w-full h-4 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};
