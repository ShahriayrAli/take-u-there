import React from 'react';
import { motion } from 'framer-motion';
import { Home, Zap, DollarSign, Calendar, Heart, Layers } from 'lucide-react';

const benefits = [
  {
    icon: Home,
    title: 'We Buy As-Is',
    desc: 'No cleaning, no staging, no repairs needed. We purchase your property in its current condition.',
    accent: '#22C55E',
  },
  {
    icon: Zap,
    title: 'Fast Cash Offer',
    desc: 'Receive a fair, no-obligation cash offer within 24 hours of contacting us.',
    accent: '#E11D2E',
  },
  {
    icon: DollarSign,
    title: 'No Realtor Fees',
    desc: 'Zero commissions, zero hidden fees. The offer we make is the amount you receive.',
    accent: '#22C55E',
  },
  {
    icon: Calendar,
    title: 'Close In 7 Days',
    desc: 'We work on your timeline. Close as fast as 7 days or choose a date that works for you.',
    accent: '#E11D2E',
  },
  {
    icon: Heart,
    title: 'Any Situation',
    desc: 'Foreclosure, divorce, inherited property, relocation — we handle all situations with care.',
    accent: '#22C55E',
  },
  {
    icon: Layers,
    title: 'Simple Process',
    desc: 'Three easy steps from first contact to cash in hand. No paperwork headaches.',
    accent: '#E11D2E',
  },
];

const Benefits: React.FC = () => (
  <section id="benefits" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
    {/* Background accents */}
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#22C55E]/5 rounded-full blur-3xl -translate-y-1/2" />
    <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#E11D2E]/5 rounded-full blur-3xl -translate-y-1/2" />

    <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#22C55E] mb-4">Why Choose Us</span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
          The Smarter Way to Sell
        </h2>
        <p className="font-sans text-white/50 text-lg max-w-2xl mx-auto">
          We eliminate every obstacle between you and your cash. No agents, no banks, no delays.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative bg-white/[0.03] backdrop-blur-sm border border-white/8 hover:border-white/15 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden"
          >
            {/* Glow */}
            <div
              className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `${b.accent}15` }}
            />
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: `${b.accent}15`, border: `1px solid ${b.accent}25` }}
            >
              <b.icon className="w-5 h-5" style={{ color: b.accent }} />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#F5F5F5] mb-3">{b.title}</h3>
            <p className="font-sans text-white/50 text-sm leading-relaxed">{b.desc}</p>
            <div
              className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
              style={{ background: `linear-gradient(to right, ${b.accent}60, transparent)` }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;