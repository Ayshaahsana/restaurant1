import React from 'react';
import { motion } from 'framer-motion';

interface ExperienceBlock {
  num: string;
  title: string;
  description: string;
}

export const ExperienceSection: React.FC = () => {
  const blocks: ExperienceBlock[] = [
    {
      num: '01',
      title: 'THE FIRE',
      description: 'Live fire cooking over ancient hardwoods. We control the flames, the smoke, and the intensity to coax deep, caramelised flavors and locked-in moisture from every cut.',
    },
    {
      num: '02',
      title: 'THE MAJLIS',
      description: 'Hospitality inspired by the warmth of Arabian gathering spaces. An environment crafted for absolute comfort, generous portions, sharing, and authentic storytelling.',
    },
    {
      num: '03',
      title: 'THE MOMENT',
      description: 'Designed for celebrations, intimate conversations, and unforgettable evenings. Against a backdrop of flickering flames, soft music, and exquisite champagne tones.',
    },
  ];

  return (
    <section id="experience" className="relative py-24 md:py-36 bg-charcoal-900 overflow-hidden border-t border-b border-gold-500/10">
      {/* Decorative ambient lighting elements */}
      <div className="absolute w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[120px] top-10 -right-20"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-left mb-16 md:mb-24">
          <span className="text-gold-500 text-xs font-semibold tracking-[0.4em] mb-4 block uppercase">
            Curated Hospitality
          </span>
          <h2 className="text-serif text-3xl md:text-5xl font-light text-white tracking-[0.03em] uppercase">
            Not Just Dining. <br />
            <span className="italic font-normal text-gold-gradient font-serif">An Experience.</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-500 mt-6"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Editorial Image Block */}
          <div className="lg:col-span-6 relative order-last lg:order-first">
            <div className="absolute -inset-4 border border-gold-500/15 pointer-events-none z-0"></div>
            
            <div className="overflow-hidden aspect-[16/10] lg:aspect-[4/5] bg-charcoal-950 border-gold-glow relative z-10">
              <motion.div
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.8, ease: 'easeOut' }}
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('/assets/images/interior.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/20 to-transparent"></div>
              
              {/* Overlay quote card */}
              <div className="absolute bottom-6 left-6 right-6 bg-charcoal-950/90 border border-gold-500/20 p-6 backdrop-blur-md">
                <p className="text-serif text-sm md:text-base italic text-gold-100/90 leading-relaxed">
                  "The ambient flames cast a beautiful golden glow over the tables, making it the most cinematic room in Dubai."
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: The 3 Experience Blocks */}
          <div className="lg:col-span-6 space-y-12">
            {blocks.map((block, idx) => (
              <motion.div
                key={block.num}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: idx * 0.15, duration: 0.8, ease: 'easeOut' }}
                className="flex items-start group"
              >
                {/* Number column */}
                <div className="text-serif text-2xl md:text-3xl font-light text-gold-500/40 tracking-wider mr-6 md:mr-8 border-b border-gold-500/20 pb-1 group-hover:text-gold-500 transition-colors duration-300">
                  {block.num}
                </div>
                
                {/* Text column */}
                <div className="text-left flex-grow">
                  <h3 className="text-serif text-xl font-medium tracking-widest text-white group-hover:text-gold-500 transition-colors duration-300 mb-3 uppercase">
                    {block.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gold-200/60 leading-relaxed font-light">
                    {block.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
