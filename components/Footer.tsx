
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <footer className="bg-background-dark border-t border-white/10 py-32 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2 space-y-10">
            <div 
              className="flex items-center gap-4 cursor-pointer group w-fit"
              onClick={scrollToTop}
            >
              <div className="size-8 text-gold transition-transform duration-500 group-hover:rotate-180">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold tracking-[0.2em] uppercase text-white">Aurelius & Co.</h2>
            </div>
            <p className="text-white/40 max-w-sm font-light leading-loose text-lg">
              Redefining the standard of masculine elegance through unwavering commitment to the craft of bespoke tailoring.
            </p>
          </div>
          
          <div>
            <h4 className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-10">Studio</h4>
            <ul className="space-y-5 text-white/60 text-base font-light">
              <li>12 Savile Row</li>
              <li>Mayfair, London</li>
              <li>W1S 3PQ</li>
              <li className="pt-6 font-medium text-white/80">
                <a href="tel:+442071234567" className="hover:text-gold transition-colors">+44 (0) 20 7123 4567</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-10">Explore</h4>
            <ul className="space-y-5 text-white/60 text-base font-light">
              <li><a onClick={(e) => scrollToSection(e, 'heritage')} className="hover:text-white transition-colors duration-300 cursor-pointer" href="#heritage">Heritage</a></li>
              <li><a onClick={(e) => scrollToSection(e, 'process')} className="hover:text-white transition-colors duration-300 cursor-pointer" href="#process">Process</a></li>
              <li><a onClick={(e) => scrollToSection(e, 'collections')} className="hover:text-white transition-colors duration-300 cursor-pointer" href="#collections">Collections</a></li>
              <li><a onClick={(e) => scrollToSection(e, 'inquiry')} className="hover:text-gold transition-colors duration-300 cursor-pointer text-gold/80" href="#inquiry">Book Session</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/5 gap-8">
          <p className="text-white/20 text-xs tracking-widest uppercase font-medium">
            © 2024 Aurelius & Co. All Rights Reserved.
          </p>
          
          <motion.button
            whileHover={{ y: -5 }}
            onClick={scrollToTop}
            className="flex items-center gap-3 text-gold/40 hover:text-gold transition-colors text-xs uppercase tracking-widest font-bold"
          >
            Back to top <span className="material-symbols-outlined text-sm">arrow_upward</span>
          </motion.button>

          <div className="flex gap-12 text-white/20 text-xs tracking-widest uppercase font-medium">
            <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
