import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, DollarSign, Wrench, CheckCircle } from 'lucide-react';

const floatingCards = [
  { icon: Clock, label: 'Fast Closing', sub: 'As quick as 7 days', color: '#22C55E' },
  { icon: DollarSign, label: 'Cash In Hand', sub: 'No bank delays', color: '#E11D2E' },
  { icon: Wrench, label: 'No Repairs', sub: 'We buy as-is', color: '#22C55E' },
  { icon: CheckCircle, label: 'Any Condition', sub: 'All situations', color: '#E11D2E' },
];

const Hero: React.FC = () => {
  const handleAnchor = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero section">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury modern house exterior at dusk"
          width={1920}
          height={1080}
          className="w-full h-full object-cover object-center"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/60 to-[#0B0B0B]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/40" />
        {/* Red glow accent */}
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#E11D2E]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#22C55E]/8 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="text-xs font-sans font-medium text-white/80 tracking-widest uppercase">KCMO's #1 Cash Home Buyer</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#F5F5F5] leading-[1.05] tracking-tight mb-6"
          >
            WE BUY{' '}
            <span className="relative">
              <span className="text-[#E11D2E]">PROPERTY</span>
            </span>
            <br />
            <span className="text-[#F5F5F5]">CASH OFFER</span>
            <br />
            <span className="text-white/40 text-4xl md:text-5xl lg:text-6xl">AS EASE</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-sans text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
          >
            Sell your property fast in KCMO with no repairs, no commissions, and fast closings. 
            Take U There Service LLC makes it simple, fair, and stress-free.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 mb-20"
          >
            <button
              onClick={() => handleAnchor('#contact')}
              className="group inline-flex items-center justify-center gap-2 bg-[#E11D2E] hover:bg-[#c41525] text-white font-sans font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#E11D2E]/40"
            >
              Get Cash Offer
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button
              onClick={() => handleAnchor('#how-it-works')}
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 text-white font-sans font-semibold text-base px-8 py-4 rounded-full transition-all duration-300"
            >
              Learn More
            </button>
          </motion.div>

          {/* Floating Glass Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {floatingCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.08 }}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${card.color}20`, border: `1px solid ${card.color}30` }}
                >
                  <card.icon className="w-4 h-4" style={{ color: card.color }} />
                </div>
                <p className="font-sans font-semibold text-[#F5F5F5] text-sm mb-0.5">{card.label}</p>
                <p className="font-sans text-white/40 text-xs">{card.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs font-sans tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;