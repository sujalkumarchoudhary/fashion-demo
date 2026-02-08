
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InquiryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formFields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Arthur Morgan' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'arthur@bespoke.com' },
  ];

  return (
    <section className="py-32 lg:py-60 bg-background-dark relative text-white overflow-hidden" id="inquiry">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="h-full w-full bg-[radial-gradient(#C5A059_0.5px,transparent_0.5px)] [background-size:60px_60px] opacity-10"></div>
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-primary/20 blur-[150px] rounded-full"
        />
      </div>
      
      <div className="mx-auto max-w-[1000px] px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-9xl font-display mb-10 leading-[0.9]"
          >
            The Luxury of <br/> <span className="italic text-gold">Customization</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-white/40 text-xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            Your sartorial journey begins with a conversation. Please share your details, and a member of our team will coordinate your private appointment.
          </motion.p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/5 border border-gold/10 p-20 text-center rounded-sm backdrop-blur-xl"
            >
              <motion.div
                initial={{ rotate: -45, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl"
              >
                <span className="material-symbols-outlined text-white text-5xl">check</span>
              </motion.div>
              <h3 className="text-4xl font-display italic mb-6">Awaiting Your Presence</h3>
              <p className="text-white/50 mb-10 font-light text-lg max-w-md mx-auto">
                Your request has been prioritized. Expect a contact from our master concierge within one business cycle.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-gold uppercase tracking-[0.4em] font-bold text-xs hover:text-white transition-colors"
              >
                Create New Request
              </button>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit} 
              className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
            >
              {formFields.map((field) => (
                <div key={field.name} className="space-y-4 group">
                  <label className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors duration-300 ${activeField === field.name ? 'text-gold' : 'text-white/30'}`}>
                    {field.label}
                  </label>
                  <div className="relative">
                    <input
                      required
                      onFocus={() => setActiveField(field.name)}
                      onBlur={() => setActiveField(null)}
                      className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold focus:ring-0 transition-all py-5 px-0 outline-none placeholder:text-white/5 text-xl font-light"
                      placeholder={field.placeholder}
                      type={field.type}
                    />
                    <motion.div 
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: activeField === field.name ? 1 : 0 }}
                      className="absolute bottom-0 left-0 right-0 h-px bg-gold origin-left"
                    />
                  </div>
                </div>
              ))}
              
              <div className="space-y-4 md:col-span-2 group">
                <label className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors duration-300 ${activeField === 'interest' ? 'text-gold' : 'text-white/30'}`}>
                  Primary Interest
                </label>
                <div className="relative">
                  <select 
                    onFocus={() => setActiveField('interest')}
                    onBlur={() => setActiveField(null)}
                    className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold focus:ring-0 transition-all py-5 px-0 outline-none text-white/40 text-xl font-light appearance-none"
                  >
                    <option className="bg-background-dark">Wedding & Formal Attire</option>
                    <option className="bg-background-dark">Executive Bespoke Suits</option>
                    <option className="bg-background-dark">Premium Casualwear</option>
                    <option className="bg-background-dark">Hand-finished Overcoats</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none">expand_more</span>
                </div>
              </div>

              <div className="space-y-4 md:col-span-2 group">
                <label className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors duration-300 ${activeField === 'message' ? 'text-gold' : 'text-white/30'}`}>
                  Personal Requirements
                </label>
                <textarea
                  onFocus={() => setActiveField('message')}
                  onBlur={() => setActiveField(null)}
                  className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold focus:ring-0 transition-all py-5 px-0 outline-none placeholder:text-white/5 text-xl font-light resize-none h-32"
                  placeholder="Share any specific stylistic preferences or upcoming events..."
                ></textarea>
              </div>

              <div className="md:col-span-2 pt-16">
                <motion.button
                  whileHover={{ scale: 1.01, backgroundColor: '#fff', color: '#0B0E14' }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full bg-gold text-white font-bold py-8 rounded-sm uppercase tracking-[0.5em] text-xs shadow-2xl transition-all duration-500"
                >
                  Send Consultation Request
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default InquiryForm;
