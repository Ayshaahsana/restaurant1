import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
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
    <footer id="contact" className="relative bg-[#050505] border-t border-gold-500/10 pt-20 pb-8 overflow-hidden select-none">
      
      {/* Decorative ambient lighting elements */}
      <div className="absolute w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[85px] bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-gold-500/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 text-left flex flex-col justify-between">
            <div>
              <h3 className="text-serif text-2xl md:text-3xl font-semibold tracking-[0.25em] text-white mb-2">
                NOOR AFSHAN
              </h3>
              <p className="text-[10px] tracking-[0.55em] text-gold-500 font-medium mb-6 uppercase">
                WHERE HERITAGE MEETS FIRE
              </p>
              <p className="text-sm text-gold-200/60 leading-relaxed font-light max-w-sm">
                A premium dining experience inspired by the culinary heritage of the Arabian Peninsula, traditional fire cooking, and royal luxury.
              </p>
            </div>
            
            {/* Socials */}
            <div className="flex space-x-6 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-500/10 flex items-center justify-center text-gold-200/80 hover:text-gold-500 hover:border-gold-500 transition-colors duration-300"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-500/10 flex items-center justify-center text-gold-200/80 hover:text-gold-500 hover:border-gold-500 transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-[10px] tracking-[0.3em] font-semibold text-gold-500 uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'Discover Menu', href: '#menu' },
                { name: 'Our Story', href: '#story' },
                { name: 'Experience', href: '#experience' },
                { name: 'Gallery Portfolio', href: '#gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs tracking-wider text-gold-200/70 hover:text-gold-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact Info */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-[10px] tracking-[0.3em] font-semibold text-gold-500 uppercase mb-6">
              The Pavilion
            </h4>
            
            <p className="text-xs text-gold-200/70 leading-relaxed font-light mb-6">
              Sheikh Mohammed bin Rashid Blvd, Downtown Dubai <br />
              <strong>DUBAI · UAE</strong>
            </p>

            <h4 className="text-[10px] tracking-[0.3em] font-semibold text-gold-500 uppercase mb-4">
              Inquiries
            </h4>
            
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="mailto:hello@noorafshan.ae"
                  className="text-gold-200/70 hover:text-gold-500 transition-colors duration-300"
                >
                  hello@noorafshan.ae
                </a>
              </li>
              <li>
                <a
                  href="tel:+971501234567"
                  className="text-gold-200/70 hover:text-gold-500 transition-colors duration-300"
                >
                  +971 50 123 4567
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-[10px] tracking-[0.25em] text-gold-200/40">
            © 2026 NOOR AFSHAN RESTAURANT. ALL RIGHTS RESERVED.
          </p>

          {/* Back to Top */}
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 border border-gold-500/10 flex items-center justify-center text-gold-200 hover:text-gold-500 hover:border-gold-500 transition-colors duration-300 cursor-pointer mt-6 md:mt-0"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>

      {/* Shimmering champagne-gold bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-60"></div>
    </footer>
  );
};
