import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How fast can I sell my house?',
    a: 'We can close in as little as 7 days from your first contact. If you need more time, we work on your schedule — you choose the closing date.',
  },
  {
    q: 'Do I need to make repairs before selling?',
    a: 'Absolutely not. We buy houses in any condition — damaged, outdated, or in need of major repairs. You don\'t spend a single dollar fixing anything.',
  },
  {
    q: 'Are there any commissions or fees?',
    a: 'Zero. No realtor commissions, no closing costs, no hidden fees. The cash offer we present is exactly what you receive at closing.',
  },
  {
    q: 'What types of properties do you buy?',
    a: 'We purchase single-family homes, multi-family properties, condos, townhouses, and vacant land across the Kansas City metro area.',
  },
  {
    q: 'Can I sell an inherited property?',
    a: 'Yes. We specialize in inherited properties and work with estate attorneys to ensure a smooth, legally compliant transaction for all parties involved.',
  },
  {
    q: 'What if I\'m behind on mortgage payments?',
    a: 'We can help. We work with homeowners facing foreclosure, late payments, and financial hardship. Contact us immediately — the sooner we talk, the more options you have.',
  },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#E11D2E] mb-4">FAQ</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
            Common Questions
          </h2>
          <p className="font-sans text-white/50 text-lg max-w-xl mx-auto">
            Everything you need to know about selling your home for cash.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`bg-white/[0.03] border rounded-2xl overflow-hidden transition-all duration-300 ${open === i ? 'border-white/15' : 'border-white/6 hover:border-white/12'}`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left group"
                aria-expanded={open === i}
              >
                <span className="font-sans font-semibold text-[#F5F5F5] text-base pr-4 group-hover:text-white transition-colors duration-200">
                  {faq.q}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open === i ? 'bg-[#E11D2E]/20 border border-[#E11D2E]/40' : 'bg-white/5 border border-white/10'}`}
                >
                  {open === i
                    ? <Minus className="w-4 h-4 text-[#E11D2E]" />
                    : <Plus className="w-4 h-4 text-white/60" />
                  }
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6">
                      <div className="h-px bg-white/5 mb-4" />
                      <p className="font-sans text-white/60 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;