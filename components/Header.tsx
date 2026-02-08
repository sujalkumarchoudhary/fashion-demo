
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Heritage', id: 'heritage' },
    { name: 'Process', id: 'process' },
    { name: 'Collections', id: 'collections' }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
      className={`fixed top-0 z-[60] w-full transition-all duration-700 py-6 px-6 lg:px-20 ${
        scrolled 
          ? 'bg-background-dark/95 backdrop-blur-xl border-b border-white/5 py-4' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between">
        <motion.div 
          className="flex items-center gap-4 cursor-pointer group"
          whileHover={{ scale: 1.02 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="size-8 text-gold transition-transform duration-500 group-hover:rotate-180">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-[0.3em] uppercase text-white">
            Aurelius <span className="text-gold">&</span> Co.
          </h1>
        </motion.div>

        <nav className="hidden lg:flex items-center gap-16">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              whileHover={{ y: -2 }}
              className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/60 hover:text-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => scrollToSection(e, 'inquiry')}
            className="hidden sm:block bg-primary hover:bg-primary/90 text-white px-8 py-3.5 rounded-sm text-[10px] font-bold tracking-[0.3em] uppercase transition-all shadow-xl"
          >
            Consultation
          </motion.button>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white flex flex-col gap-1.5"
            aria-label="Toggle Menu"
          >
            <div className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-4 h-0.5 bg-white self-end transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background-dark border-t border-white/5 mt-4 py-10 overflow-hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-lg font-bold tracking-[0.3em] uppercase text-white hover:text-gold"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={(e) => scrollToSection(e, 'inquiry')}
                className="bg-primary text-white px-8 py-4 rounded-sm text-sm font-bold tracking-[0.2em] uppercase"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
