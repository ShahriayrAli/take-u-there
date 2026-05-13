import React from 'react';
import { motion } from 'framer-motion';
import { Phone, FileText, Eye, Banknote } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Phone,
    title: 'Contact Us',
    desc: 'Reach out by phone, email, or fill out our quick form. Tell us about your property — no obligation.',
    color: '#E11D2E',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Get Cash Offer',
    desc: 'We analyze your property and present a fair, all-cash offer within 24 hours. No lowballing.',
    color: '#22C55E',
  },
  {
    number: '03',
    icon: Eye,
    title: 'Review Offer',
    desc: 'Take your time reviewing. Ask questions. We are transparent about every detail of the deal.',
    color: '#E11D2E',
  },
  {
    number: '04',
    icon: Banknote,
    title: 'Close & Get Paid',
    desc: 'Sign at a trusted title company and receive your cash. As fast as 7 days from first contact.',
    color: '#22C55E',
  },
];

const HowItWorks: React.FC = () => (
  <section id="how-it-works" className="py-24 bg-[#111111] relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#E11D2E08_0%,_transparent_70%)]" />

    <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-20"
      >
        <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#E11D2E] mb-4">The Process</span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
          How It Works
        </h2>
        <p className="font-sans text-white/50 text-lg max-w-xl mx-auto">
          Four simple steps from your first call to cash in your hands.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Connector line desktop */}
        <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#E11D2E]/30 via-[#22C55E]/30 to-[#E11D2E]/30" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Step circle */}
              <div className="relative mb-8">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110 relative z-10"
                  style={{
                    borderColor: step.color,
                    backgroundColor: `${step.color}15`,
                    boxShadow: `0 0 30px ${step.color}25`,
                  }}
                >
                  <step.icon className="w-6 h-6" style={{ color: step.color }} />
                </div>
                <div
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-sans font-bold text-white"
                  style={{ backgroundColor: step.color }}
                >
                  {step.number}
                </div>
              </div>

              {/* Card */}
              <div className="bg-white/[0.03] backdrop-blur-sm border border-white/8 hover:border-white/15 rounded-2xl p-6 w-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <h3 className="font-serif text-lg font-bold text-[#F5F5F5] mb-3">{step.title}</h3>
                <p className="font-sans text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorks;