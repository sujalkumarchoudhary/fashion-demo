
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COLLECTIONS } from '../constants';

const Collections: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Executive', 'Formal', 'Casual'];

  const filteredItems = filter === 'All' 
    ? COLLECTIONS 
    : COLLECTIONS.filter(item => item.category === filter);

  const scrollToInquiry = () => {
    const element = document.getElementById('inquiry');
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
    <section className="py-32 lg:py-60" id="collections">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="flex flex-col lg:flex-row justify-between items-baseline mb-24 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h3 className="text-gold uppercase tracking-[0.5em] text-xs mb-6 font-bold">Curated Styles</h3>
            <h2 className="text-5xl md:text-8xl font-display leading-[0.9]">The Winter <br/> <span className="italic">Portfolio</span></h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-10 border-b border-slate-100 dark:border-slate-800/50 pb-4 w-full lg:w-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-bold tracking-[0.3em] uppercase transition-all relative pb-2 ${
                  filter === cat ? 'text-primary' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
                {filter === cat && (
                  <motion.div
                    layoutId="collection-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group cursor-pointer"
                onClick={scrollToInquiry}
              >
                <div className="aspect-[3/4] overflow-hidden mb-10 rounded-sm relative shadow-2xl bg-slate-100 dark:bg-slate-900">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                    className="h-full w-full"
                  >
                    <img
                      alt={item.title}
                      className="h-full w-full object-cover transition-all duration-1000 group-hover:brightness-110"
                      src={item.image}
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 p-10 flex flex-col justify-end">
                    <p className="text-white text-sm font-light leading-relaxed mb-4 max-w-xs transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                      Hand-tailored using traditional methods passed down through master artisans.
                    </p>
                    <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase">Inquire Now</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-display italic group-hover:text-gold transition-colors duration-300">{item.title}</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-[0.3em] font-bold">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Collections;
