
import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section className="py-32 lg:py-52 bg-slate-50 dark:bg-slate-900/20" id="process">
      <div className="mx-auto max-w-[1200px] px-6 text-center mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h3 className="text-gold uppercase tracking-[0.6em] text-xs font-bold">The Craft</h3>
          <h2 className="text-5xl md:text-8xl font-display italic">The Sartorial Journey</h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light text-lg">Four refined stages from the first measurement to the final fitting.</p>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.33, 1, 0.68, 1] }}
              whileHover={{ y: -15 }}
              className="group relative p-12 bg-white dark:bg-background-dark border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
              
              <div className="flex justify-between items-start mb-12">
                <span className="material-symbols-outlined text-primary text-6xl group-hover:text-gold transition-colors duration-500">
                  {step.icon}
                </span>
                <span className="text-7xl font-display italic text-slate-100 dark:text-slate-800/40 group-hover:text-gold/10 transition-colors">
                  {step.number}
                </span>
              </div>
              
              <h4 className="text-2xl font-bold mb-6 uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-500">
                {step.title}
              </h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light text-lg">
                {step.description}
              </p>

              <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-xs uppercase tracking-widest font-bold text-gold flex items-center gap-2">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
