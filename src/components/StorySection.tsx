import React from 'react';
import { motion } from 'framer-motion';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="relative py-24 md:py-36 bg-charcoal-950 overflow-hidden">
      {/* Decorative ambient lighting elements */}
      <div className="absolute w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[120px] top-1/4 -left-48"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image with clip-path/reveal animations */}
          <div className="lg:col-span-6 relative group">
            {/* Elegant outer border */}
            <div className="absolute -inset-3 border border-gold-500/20 pointer-events-none group-hover:border-gold-500/40 transition-colors duration-500 z-0"></div>
            
            <div className="overflow-hidden relative z-10 aspect-[4/3] md:aspect-[1.3] bg-charcoal-900 border-gold-glow">
              <motion.div
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('/assets/images/chef.jpg')` }}
              />
              {/* Soft overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 to-transparent"></div>
            </div>
            
            {/* Small floating info box */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute -bottom-6 -right-6 bg-charcoal-900 border border-gold-500/30 px-6 py-4 shadow-2xl z-20 hidden sm:block"
            >
              <p className="text-[10px] tracking-[0.4em] text-gold-500 font-bold uppercase mb-1">DUBAI · EST. 2020</p>
              <p className="text-serif text-white text-sm font-medium tracking-wide">NOOR AFSHAN RESTAURANT</p>
            </motion.div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold-500 text-xs font-semibold tracking-[0.4em] mb-4 block uppercase">
                Our Narrative
              </span>
              
              <h2 className="text-serif text-3xl md:text-5xl font-light text-white tracking-[0.03em] leading-tight mb-8 uppercase">
                Rooted in Heritage. <br />
                <span className="italic font-normal text-gold-gradient font-serif">Crafted for Today.</span>
              </h2>

              <div className="w-16 h-[1px] bg-gold-500 mb-8"></div>

              <p className="text-serif text-lg md:text-xl text-gold-100/90 leading-relaxed font-light mb-6 italic">
                "From the warmth of the majlis to the energy of Dubai, Noor Afshan Restaurant brings together timeless flavours, open-fire cooking, and a modern expression of hospitality."
              </p>

              <p className="text-sm text-gold-200/70 leading-relaxed font-light mb-10 max-w-xl">
                We believe that fire is more than a cooking method—it is a storyteller. Every ember carries the legacy of trade winds, spice routes, and gathering spots of old. In our open kitchen, we honor these histories, elevating them into sensory culinary voyages designed for Dubai's discerning palate.
              </p>

              <div className="flex items-center space-x-8">
                <div>
                  <h4 className="text-serif text-2xl font-semibold text-white tracking-wide">2020</h4>
                  <p className="text-[10px] tracking-[0.2em] text-gold-500 uppercase font-medium">Established</p>
                </div>
                <div className="h-8 w-[1px] bg-gold-500/30"></div>
                <div>
                  <h4 className="text-serif text-2xl font-semibold text-white tracking-wide">100%</h4>
                  <p className="text-[10px] tracking-[0.2em] text-gold-500 uppercase font-medium">Oak & Charcoal</p>
                </div>
                <div className="h-8 w-[1px] bg-gold-500/30"></div>
                <div>
                  <h4 className="text-serif text-2xl font-semibold text-white tracking-wide">Award</h4>
                  <p className="text-[10px] tracking-[0.2em] text-gold-500 uppercase font-medium">Fine Dining Concept</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
