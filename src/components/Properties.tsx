import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Tag } from 'lucide-react';

const properties = [
  {
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    alt: 'Modern suburban home with green lawn',
    label: 'Sold Fast',
    labelColor: '#22C55E',
    address: 'Midtown, KCMO',
    type: 'Single Family',
    days: '5 Days',
  },
  {
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    alt: 'Contemporary two-story house with garage',
    label: 'Cash Deal',
    labelColor: '#E11D2E',
    address: 'Brookside, KCMO',
    type: 'Investment',
    days: '7 Days',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    alt: 'Luxury modern home with pool',
    label: 'Investment Opportunity',
    labelColor: '#22C55E',
    address: 'Waldo, KCMO',
    type: 'Multi-Family',
    days: '10 Days',
  },
];

const Properties: React.FC = () => (
  <section id="properties" className="py-24 bg-[#111111] relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_#22C55E06_0%,_transparent_70%)]" />

    <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#E11D2E] mb-4">Portfolio</span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
          Recent Acquisitions
        </h2>
        <p className="font-sans text-white/50 text-lg max-w-xl mx-auto">
          Properties we've purchased across the Kansas City metro — fast, fair, and hassle-free.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {properties.map((p, i) => (
          <motion.div
            key={p.address}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="group relative bg-white/[0.03] border border-white/8 hover:border-white/15 rounded-3xl overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={p.image}
                alt={p.alt}
                width={800}
                height={600}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent" />
              {/* Label badge */}
              <div
                className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold text-white backdrop-blur-md"
                style={{ backgroundColor: `${p.labelColor}30`, border: `1px solid ${p.labelColor}50` }}
              >
                <Tag className="w-3 h-3" style={{ color: p.labelColor }} />
                {p.label}
              </div>
              {/* Days badge */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 text-xs font-sans font-medium text-white/80">
                Closed in {p.days}
              </div>
            </div>

            {/* Info */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-white/40" />
                <span className="font-sans text-sm text-white/60">{p.address}</span>
              </div>
              <p className="font-serif text-lg font-bold text-[#F5F5F5]">{p.type} Home</p>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="font-sans text-xs text-white/40 uppercase tracking-wider">Cash Purchase</span>
                <span
                  className="font-sans text-xs font-semibold"
                  style={{ color: p.labelColor }}
                >
                  {p.label}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Properties;