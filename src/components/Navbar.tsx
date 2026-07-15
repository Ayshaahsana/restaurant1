import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onReserveClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReserveClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active link detection
      const sections = ['menu', 'story', 'experience', 'gallery', 'contact'];
      let currentSection = 'hero';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'MENU', href: '#menu', sectionId: 'menu' },
    { name: 'OUR STORY', href: '#story', sectionId: 'story' },
    { name: 'EXPERIENCE', href: '#experience', sectionId: 'experience' },
    { name: 'GALLERY', href: '#gallery', sectionId: 'gallery' },
    { name: 'CONTACT', href: '#contact', sectionId: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'glassmorphism py-4 shadow-xl'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex flex-col text-left group"
          >
            <span className="text-serif text-xl md:text-2xl font-semibold tracking-[0.25em] text-white group-hover:text-gold-500 transition-colors duration-300">
              NOOR AFSHAN
            </span>
            <span className="text-[8px] md:text-[10px] tracking-[0.55em] text-gold-500 font-medium -mt-1 group-hover:text-white transition-colors duration-300">
              WHERE HERITAGE MEETS FIRE
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-xs tracking-[0.25em] font-medium transition-all duration-300 hover-gold-line py-1 ${
                  activeSection === link.sectionId
                    ? 'text-gold-500 font-bold'
                    : 'text-gold-100 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Reserve Table Button (Desktop) */}
          <div className="hidden lg:block">
            <button
              onClick={onReserveClick}
              className="relative px-6 py-2.5 bg-transparent border border-gold-500/40 text-gold-500 text-xs font-semibold tracking-[0.2em] hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-500 cursor-pointer overflow-hidden group border-gold-glow"
            >
              <span className="relative z-10">RESERVE YOUR TABLE</span>
              <span className="absolute inset-0 bg-gold-500 transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 -z-0"></span>
            </button>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gold-100 hover:text-gold-500 transition-colors duration-300 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-charcoal-950/98 backdrop-blur-2xl flex flex-col justify-center items-center lg:hidden"
          >
            {/* Ambient Background Decorative Glow */}
            <div className="absolute w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[100px] top-1/4 left-1/4"></div>
            <div className="absolute w-[200px] h-[200px] bg-gold-500/5 rounded-full blur-[80px] bottom-1/4 right-1/4"></div>

            <div className="flex flex-col items-center space-y-8 text-center z-10 px-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.5, ease: 'easeOut' }}
                  className={`text-lg md:text-2xl tracking-[0.3em] font-serif transition-colors duration-300 ${
                    activeSection === link.sectionId ? 'text-gold-500' : 'text-gold-100 hover:text-gold-500'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onReserveClick();
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.1, duration: 0.5, ease: 'easeOut' }}
                className="mt-6 px-8 py-3.5 bg-gold-500 text-charcoal-950 text-xs font-semibold tracking-[0.25em] hover:bg-white hover:shadow-[0_0_20px_rgba(197,168,128,0.4)] transition-all duration-300 cursor-pointer"
              >
                RESERVE YOUR TABLE
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
