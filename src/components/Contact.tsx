import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  address: z.string().min(5, 'Enter your property address'),
  email: z.string().email('Enter a valid email address'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const Contact: React.FC = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('Your cash offer request has been submitted! We\'ll contact you within 24 hours.');
    reset();
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      {/* Red-black gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#E11D2E18_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#22C55E08_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#E11D2E] mb-4">Get Started</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F5] mb-4">
            GET YOUR CASH OFFER TODAY
          </h2>
          <p className="font-sans text-white/50 text-lg max-w-xl mx-auto">
            Fill out the form below and we'll get back to you with a fair, no-obligation cash offer within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex items-start gap-4 hover:border-white/15 transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-[#E11D2E]/15 border border-[#E11D2E]/25 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#E11D2E]" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/40 uppercase tracking-wider mb-1">Call Us</p>
                <a href="tel:8164339141" className="font-serif text-lg font-bold text-[#F5F5F5] hover:text-[#E11D2E] transition-colors duration-200">
                  (816) 433-9141
                </a>
              </div>
            </div>

            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex items-start gap-4 hover:border-white/15 transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/25 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#22C55E]" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/40 uppercase tracking-wider mb-1">Email Us</p>
                <a href="mailto:takeuthereservice@gmail.com" className="font-serif text-base font-bold text-[#F5F5F5] hover:text-[#22C55E] transition-colors duration-200 break-all">
                  takeuthereservice@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex items-start gap-4 hover:border-white/15 transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-[#E11D2E]/15 border border-[#E11D2E]/25 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#E11D2E]" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/40 uppercase tracking-wider mb-1">Location</p>
                <p className="font-serif text-lg font-bold text-[#F5F5F5]">Kansas City, MO 64110</p>
                <p className="font-sans text-sm text-white/40 mt-1">Serving the entire KCMO metro</p>
              </div>
            </div>

            {/* Trust note */}
            <div className="bg-gradient-to-br from-[#22C55E]/10 to-transparent border border-[#22C55E]/20 rounded-2xl p-6">
              <p className="font-sans text-sm text-white/70 leading-relaxed">
                <span className="text-[#22C55E] font-semibold">100% Free & No Obligation.</span> Submitting this form does not commit you to anything. We'll present an offer — you decide.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-sans text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register('name')}
                    placeholder="John Smith"
                    className="w-full bg-white/5 border border-white/10 focus:border-[#E11D2E]/50 focus:ring-2 focus:ring-[#E11D2E]/20 rounded-xl px-4 py-3.5 font-sans text-sm text-[#F5F5F5] placeholder-white/25 outline-none transition-all duration-200"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-[#E11D2E]">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block font-sans text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="(816) 000-0000"
                    className="w-full bg-white/5 border border-white/10 focus:border-[#E11D2E]/50 focus:ring-2 focus:ring-[#E11D2E]/20 rounded-xl px-4 py-3.5 font-sans text-sm text-[#F5F5F5] placeholder-white/25 outline-none transition-all duration-200"
                  />
                  {errors.phone && <p className="mt-1.5 text-xs text-[#E11D2E]">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block font-sans text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
                  Property Address *
                </label>
                <input
                  id="address"
                  type="text"
                  {...register('address')}
                  placeholder="123 Main St, Kansas City, MO"
                  className="w-full bg-white/5 border border-white/10 focus:border-[#E11D2E]/50 focus:ring-2 focus:ring-[#E11D2E]/20 rounded-xl px-4 py-3.5 font-sans text-sm text-[#F5F5F5] placeholder-white/25 outline-none transition-all duration-200"
                />
                {errors.address && <p className="mt-1.5 text-xs text-[#E11D2E]">{errors.address.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block font-sans text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 focus:border-[#E11D2E]/50 focus:ring-2 focus:ring-[#E11D2E]/20 rounded-xl px-4 py-3.5 font-sans text-sm text-[#F5F5F5] placeholder-white/25 outline-none transition-all duration-200"
                />
                {errors.email && <p className="mt-1.5 text-xs text-[#E11D2E]">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block font-sans text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  {...register('message')}
                  rows={4}
                  placeholder="Tell us about your property or situation..."
                  className="w-full bg-white/5 border border-white/10 focus:border-[#E11D2E]/50 focus:ring-2 focus:ring-[#E11D2E]/20 rounded-xl px-4 py-3.5 font-sans text-sm text-[#F5F5F5] placeholder-white/25 outline-none transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full flex items-center justify-center gap-2 bg-[#E11D2E] hover:bg-[#c41525] disabled:opacity-60 disabled:cursor-not-allowed text-white font-sans font-bold text-base px-8 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#E11D2E]/30"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Cash Offer'}
                {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;