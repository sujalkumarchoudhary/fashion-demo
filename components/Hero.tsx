
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.33, 1, 0.68, 1] },
    },
  };

  const scrollToSection = (id: string) => {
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
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="h-full w-full"
        >
          <img
            alt="Tailor at work"
            className="h-full w-full object-cover object-center"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA87gWeOd-z2HfL1UCeGyrwEuaVCFRIxIppR4NVAyFmaPWcWC7Nu6_jqOEpVpfgMelSQ1wrFAouw1LQiDorP76F_MlwUaRu9mOleWb5sWT3G6MfM2h34ovQLPoDsq6cGpJY1GYXYYF-fnqyuRGFbSFVrWuVfOipYA4XGsVaZwaoRhOkKSQY5YuT1T5HcemfT4dCQDVG4OgWRHtGaSd3CPnYEYHvDn_yarkliHGkJ9gI4OU9Nq8ZFf4U2MaeZnIo-jYCk8x7T7zsHI"
          />
        </motion.div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-5xl"
      >
        <motion.span
          variants={itemVariants}
          className="text-gold uppercase tracking-[0.6em] text-xs sm:text-sm mb-6 block font-bold"
        >
          Est. 1924 — Savile Row Tradition
        </motion.span>

        <div className="overflow-hidden mb-6">
          <motion.h2
            variants={itemVariants}
            className="text-white text-5xl md:text-8xl lg:text-9xl font-display italic leading-[1.1]"
          >
            The Art of the <br /> 
            <span className="text-gold not-italic font-bold">Perfect Fit</span>
          </motion.h2>
        </div>

        <motion.p
          variants={itemVariants}
          className="text-white/70 text-base md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Experience the pinnacle of bespoke tailoring, where centuries of heritage meet modern elegance in every hand-stitched seam.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: '#C5A059', color: '#fff' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('process')}
            className="bg-white text-background-dark px-10 py-5 rounded-sm font-bold tracking-widest uppercase text-xs transition-colors shadow-2xl"
          >
            Begin Your Journey
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('collections')}
            className="border border-white/30 text-white backdrop-blur-sm px-10 py-5 rounded-sm font-bold tracking-widest uppercase text-xs transition-all"
          >
            View Lookbook
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollToSection('heritage')}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold">Discover</span>
        <span className="material-symbols-outlined text-white/30 text-3xl font-thin">expand_more</span>
      </motion.div>
    </section>
  );
};

export default Hero;
