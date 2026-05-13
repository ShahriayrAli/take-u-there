import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, Shield } from 'lucide-react';

const metrics = [
  { icon: TrendingUp, value: '200+', label: 'Fast Closings', color: '#22C55E' },
  { icon: Award, value: '100%', label: 'Fair Offers', color: '#E11D2E' },
  { icon: Shield, value: '0', label: 'Hidden Fees', color: '#22C55E' },
];

const About: React.FC = () => (
  <section id="about" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
              alt="Luxury modern home with architectural design"
              width={800}
              height={1000}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent" />
          </div>

          {/* Floating metric cards */}
          <div className="absolute -right-6 top-12 bg-[#111]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/25 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#22C55E]" />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#F5F5F5]">200+</p>
                <p className="font-sans text-xs text-white/50">Homes Purchased</p>
              </div>
            </div>
          </div>

          <div className="absolute -left-6 bottom-16 bg-[#111]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E11D2E]/15 border border-[#E11D2E]/25 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#E11D2E]" />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#F5F5F5]">7 Days</p>
                <p className="font-sans text-xs text-white/50">Average Close Time</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#22C55E] mb-4">About Us</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-6 leading-tight">
            We Help Homeowners Sell{' '}
            <span className="text-[#E11D2E]">Quickly</span> &{' '}
            <span className="text-[#22C55E]">Stress-Free</span>
          </h2>
          <p className="font-sans text-white/60 text-base leading-relaxed mb-6">
            At Take U There Service LLC, we understand that selling a home can be one of the most stressful experiences in life. That's why we've built a process that puts you first — no agents, no banks, no waiting.
          </p>
          <p className="font-sans text-white/60 text-base leading-relaxed mb-10">
            Whether you're facing foreclosure, dealing with an inherited property, going through a divorce, or simply need to move fast — we are here to help. We buy houses in any condition, in any situation, across the Kansas City metro area.
          </p>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 text-center"
              >
                <m.icon className="w-5 h-5 mx-auto mb-2" style={{ color: m.color }} />
                <p className="font-serif text-2xl font-bold text-[#F5F5F5]">{m.value}</p>
                <p className="font-sans text-xs text-white/40 mt-1">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Owner signature */}
          <div className="flex items-center gap-4 bg-white/[0.03] border border-white/8 rounded-2xl p-5">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E11D2E]/30 to-[#22C55E]/20 border border-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-serif text-xl font-bold text-[#F5F5F5]">EJ</span>
            </div>
            <div>
              <p className="font-serif text-lg font-bold text-[#F5F5F5]">Eusi Juka</p>
              <p className="font-sans text-sm text-white/50">Owner, Take U There Service LLC</p>
              <p className="font-sans text-xs text-[#22C55E] mt-1">Kansas City, MO 64110</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;