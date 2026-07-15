import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuItem {
  name: string;
  price: number;
  description: string;
  tag?: string;
}

interface MenuData {
  [category: string]: MenuItem[];
}

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('SIGNATURE');

  const menuCategories = ['SIGNATURE', 'GRILL', 'MAJLIS', 'DESSERTS', 'BEVERAGES'];

  const menuData: MenuData = {
    SIGNATURE: [
      {
        name: 'Ember Royal Mixed Grill',
        price: 285,
        description: 'Tender beef tenderloin, saffron chicken kebab, and spiced lamb chops, slow-roasted over oak coal fires.',
        tag: 'Chef Signature'
      },
      {
        name: 'Saffron Majesty Rice',
        price: 195,
        description: 'Premium aged basmati layered with slow-braised Australian lamb shanks, rose water, and pure Iranian saffron.',
        tag: 'Royal Recipe'
      },
      {
        name: 'The Majlis Feast',
        price: 395,
        description: 'A curated sharing board of fire-kissed specialties, hot mezze, house flatbreads, and aromatic herb sauces.',
        tag: 'Shared Experience'
      }
    ],
    GRILL: [
      {
        name: 'Charcoal Lamb Chops',
        price: 225,
        description: 'New Zealand lamb cutlets marinated in black lemon, cardamom, and toasted coriander, char-broiled to perfection.',
      },
      {
        name: 'Fire-Grilled Chicken',
        price: 145,
        description: 'Free-range baby chicken marinated in fresh garlic toum, sumac, and wild thyme, roasted over open birch fire.',
      },
      {
        name: 'Ember Prawns',
        price: 175,
        description: 'Gulf jumbo prawns brushed with red pepper paste, preserved lemon oil, and toasted cumin fire-charred.',
        tag: 'Locally Sourced'
      }
    ],
    MAJLIS: [
      {
        name: 'Classic Hummus',
        price: 45,
        description: 'Velvety organic chickpeas whipped with premium sesame tahini, cold-pressed olive oil, and fresh lemon.',
      },
      {
        name: 'Truffle Hummus',
        price: 65,
        description: 'Our house classic hummus infused with Italian black truffle oil and topped with shaved summer truffles.',
      },
      {
        name: 'Mezze Royale',
        price: 125,
        description: 'An elegant selection of cold and hot mezze including truffle hummus, mutabbal, tabbouleh, and fresh pastries.',
        tag: 'Great for Sharing'
      }
    ],
    DESSERTS: [
      {
        name: 'Saffron Milk Cake',
        price: 55,
        description: 'Delicate sponge soaked in saffron-infused triple milk, topped with spun sugar and edible gold leaf.',
      },
      {
        name: 'Date & Caramel Fondant',
        price: 65,
        description: 'Warm molten cake made with premium local Khalas dates, served with cardamom vanilla bean gelato.',
        tag: 'House Special'
      },
      {
        name: 'Majlis Baklava',
        price: 45,
        description: 'Layers of crispy handmade filo pastry filled with roasted Aleppo pistachios, orange blossom syrup.',
      }
    ],
    BEVERAGES: [
      {
        name: 'Saffron Lassi',
        price: 35,
        description: 'Chilled creamy yogurt blended with premium saffron strands, organic honey, and crushed pistachios.',
      },
      {
        name: 'Rose & Mint Cooler',
        price: 32,
        description: 'A refreshing infusion of organic Damask rose petals, fresh garden mint, and sparkling soda.',
      },
      {
        name: 'Arabic Coffee Ceremony',
        price: 75,
        description: 'Traditional slow-brewed light roast coffee beans infused with cardamom and saffron, served with premium dates.',
        tag: 'Cultural Heritage'
      }
    ]
  };

  return (
    <section id="menu" className="relative py-24 md:py-36 bg-charcoal-950 overflow-hidden">
      {/* Background Graphic Decor */}
      <div className="absolute w-[450px] h-[450px] bg-gold-500/5 rounded-full blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24 flex flex-col items-center">
          <span className="text-gold-500 text-xs font-semibold tracking-[0.4em] mb-4 block uppercase">
            Culinary Offerings
          </span>
          <h2 className="text-serif text-3xl md:text-5xl font-light text-white tracking-[0.03em] uppercase">
            Discover The Menu
          </h2>
          <div className="w-16 h-[1px] bg-gold-500 mt-6 mb-6"></div>
          <p className="text-sm text-gold-200/60 leading-relaxed font-light">
            A celebration of ancestral woodfire culinary arts, reinterpreted with contemporary luxury and local Arabian ingredients.
          </p>
        </div>

        {/* Categories Navbar */}
        <div className="flex justify-center border-b border-gold-500/10 mb-16 overflow-x-auto no-scrollbar py-2">
          <div className="flex space-x-8 md:space-x-16 px-4">
            {menuCategories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="relative pb-4 text-xs md:text-sm font-semibold tracking-[0.25em] transition-colors duration-300 cursor-pointer focus:outline-none"
                >
                  <span className={isActive ? 'text-gold-500' : 'text-gold-200/60 hover:text-white'}>
                    {category}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeMenuLine"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-500"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid Items */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12"
            >
              {menuData[activeCategory].map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col group text-left justify-between border-b border-gold-500/5 pb-8 relative"
                >
                  {/* Item main row */}
                  <div>
                    <div className="flex justify-between items-baseline mb-3">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-serif text-lg md:text-xl font-medium tracking-wide text-white group-hover:text-gold-500 transition-colors duration-300">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <span className="text-[8px] tracking-wider text-charcoal-950 font-bold bg-gold-500 px-2 py-0.5 uppercase">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <span className="text-serif text-gold-500 font-semibold tracking-wide ml-4">
                        AED {item.price}
                      </span>
                    </div>
                    {/* Item Description */}
                    <p className="text-xs md:text-sm text-gold-200/60 leading-relaxed font-light pr-8">
                      {item.description}
                    </p>
                  </div>

                  {/* Elegant decorative element on hover */}
                  <div className="absolute left-0 bottom-0 w-0 h-[1px] bg-gradient-to-r from-gold-500/50 to-transparent group-hover:w-full transition-all duration-700"></div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Menu Note */}
        <div className="mt-16 md:mt-24 text-center">
          <p className="text-[10px] tracking-[0.3em] text-gold-500 uppercase">
            * All prices are in UAE Dirhams and inclusive of 5% VAT and 7% municipality fees.
          </p>
        </div>

      </div>
    </section>
  );
};
