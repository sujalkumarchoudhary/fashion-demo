
import React from 'react';
import { motion } from 'framer-motion';

const Heritage: React.FC = () => {
  return (
    <section className="py-32 lg:py-60 bg-white dark:bg-background-dark overflow-hidden" id="heritage">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm group shadow-2xl">
              <img
                alt="Master craftsmanship"
                className="h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJoIZsCP3UMnKN8hTVI0AkRNbouRopDaatKyblB3UslfSwYGAZSBpbZWOFgl0qr6oTPA5ZzG6B8VyCyxVRDQpThdiXHvDbbJq4Shrk2dpp8oSB7KAZKDFBwi5WO4t1QFHA0iGT6WsoB0Q8YlZKs6zy274WyGxQGN3fq8_9nWP7gBUW5bngQ7eQxi-xYFGwTnQvPThTimF7PGCoaLdxTqJTWkHCOXyP9lvV8TxKwRF4JLVWFyWOkojMYbrfW2JrQfm2YrxqzewJdP0"
              />
            </div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0, x: 40 }}
              whileInView={{ scale: 1, opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="absolute -bottom-10 -right-10 bg-gold p-12 hidden xl:block shadow-2xl z-20"
            >
              <p className="text-white text-4xl italic font-display leading-tight">"A legacy woven <br/> into every fiber."</p>
            </motion.div>
          </motion.div>

          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-gold uppercase tracking-[0.5em] text-xs font-bold">Our Heritage</h3>
              <h2 className="text-5xl md:text-7xl font-display leading-tight">A Century of <br/> Unrivaled Mastery</h2>
              <div className="w-20 h-1 bg-primary/20" />
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-light"
            >
              Established in 1924, Aurelius & Co. has stood as a bastion of sartorial excellence on Savile Row. We don't just make suits; we engineer confidence through a meticulous process that has remained unchanged for generations.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-12">
              {[
                { icon: 'architecture', title: 'Bespoke Blueprint', text: 'Each pattern is hand-drafted specifically for your unique posture.' },
                { icon: 'diamond', title: 'Rare Textiles', text: 'Access to exclusive cloth runs from Scabal, Loro Piana, and Dormeuil.' }
              ].map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + (idx * 0.2) }}
                  className="space-y-4 group cursor-default"
                >
                  <span className="material-symbols-outlined text-primary text-5xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:text-gold">
                    {feature.icon}
                  </span>
                  <h4 className="text-xl font-bold uppercase tracking-wider">{feature.title}</h4>
                  <p className="text-base text-slate-500 font-light leading-relaxed">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
