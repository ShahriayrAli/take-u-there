import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus T.',
    location: 'Kansas City, MO',
    initials: 'MT',
    rating: 5,
    text: 'I was facing foreclosure and didn\'t know what to do. Take U There Service reached out, gave me a fair cash offer, and we closed in 6 days. Eusi was professional, honest, and genuinely cared about my situation.',
    color: '#E11D2E',
  },
  {
    name: 'Sandra L.',
    location: 'Independence, MO',
    initials: 'SL',
    rating: 5,
    text: 'Inherited my mother\'s house and had no idea how to sell it. The process was so simple — no repairs, no showings, no stress. Got a fair price and closed on my schedule. Highly recommend!',
    color: '#22C55E',
  },
  {
    name: 'David R.',
    location: 'Overland Park, KS',
    initials: 'DR',
    rating: 5,
    text: 'Needed to relocate for work quickly. Traditional listing would have taken months. Take U There gave me a cash offer in 24 hours and we closed in 8 days. Absolutely seamless experience.',
    color: '#E11D2E',
  },
  {
    name: 'Patricia M.',
    location: 'Lee\'s Summit, MO',
    initials: 'PM',
    rating: 5,
    text: 'Going through a divorce made selling our home complicated. Eusi handled everything with professionalism and sensitivity. Fair offer, fast close, zero drama. Couldn\'t ask for more.',
    color: '#22C55E',
  },
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#E11D2E06_0%,_transparent_60%)]" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#22C55E] mb-4">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
            What Homeowners Say
          </h2>
          <p className="font-sans text-white/50 text-lg max-w-xl mx-auto">
            Real stories from real people we've helped across the Kansas City area.
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-10 md:p-14 relative overflow-hidden"
              style={{ boxShadow: `0 0 60px ${testimonials[current].color}10` }}
            >
              {/* Glow */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
                style={{ background: testimonials[current].color }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#E11D2E] text-[#E11D2E]" />
                ))}
              </div>

              <blockquote className="font-serif text-xl md:text-2xl text-[#F5F5F5] leading-relaxed mb-8 relative z-10">
                "{testimonials[current].text}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-white text-sm flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${testimonials[current].color}60, ${testimonials[current].color}30)`, border: `1px solid ${testimonials[current].color}40` }}
                >
                  {testimonials[current].initials}
                </div>
                <div>
                  <p className="font-sans font-semibold text-[#F5F5F5]">{testimonials[current].name}</p>
                  <p className="font-sans text-sm text-white/40">{testimonials[current].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-[#E11D2E]' : 'w-4 bg-white/20'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-200 hover:scale-105"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-white/70" />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full bg-[#E11D2E]/20 hover:bg-[#E11D2E]/30 border border-[#E11D2E]/30 flex items-center justify-center transition-all duration-200 hover:scale-105"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-[#E11D2E]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;