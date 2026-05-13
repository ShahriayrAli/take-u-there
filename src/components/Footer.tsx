import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Home } from 'lucide-react';

const Footer: React.FC = () => {
  const handleAnchor = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080808] border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#E11D2E06_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 flex-shrink-0">
                <div className="absolute inset-0 bg-[#E11D2E] rounded-lg rotate-12" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Home className="w-5 h-5 text-white relative z-10" />
                </div>
                <div className="absolute -bottom-0.5 left-0 right-0 h-1 bg-[#22C55E] rounded-full" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-[#F5F5F5] text-base font-bold tracking-wide">Take U There</span>
                <span className="text-[10px] text-[#22C55E] font-sans font-medium tracking-[0.2em] uppercase">Service LLC</span>
              </div>
            </div>
            <p className="font-sans text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Kansas City's trusted cash home buyer. We make selling your property simple, fast, and stress-free — no repairs, no fees, no delays.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <Icon className="w-4 h-4 text-white/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-white/40 uppercase tracking-[0.2em] mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'Benefits', href: '#benefits' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'FAQs', href: '#faqs' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleAnchor(link.href)}
                    className="font-sans text-sm text-white/50 hover:text-[#F5F5F5] transition-colors duration-200 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E11D2E] group-hover:w-full transition-all duration-300" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-white/40 uppercase tracking-[0.2em] mb-5">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:8164339141" className="flex items-start gap-3 group">
                  <Phone className="w-4 h-4 text-[#E11D2E] mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-sm text-white/50 group-hover:text-[#F5F5F5] transition-colors duration-200">(816) 433-9141</span>
                </a>
              </li>
              <li>
                <a href="mailto:takeuthereservice@gmail.com" className="flex items-start gap-3 group">
                  <Mail className="w-4 h-4 text-[#22C55E] mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-sm text-white/50 group-hover:text-[#F5F5F5] transition-colors duration-200 break-all">takeuthereservice@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E11D2E] mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-sm text-white/50">Kansas City, MO 64110</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/30">
            © 2026 Take U There Service LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="font-sans text-xs text-white/30 hover:text-white/60 transition-colors duration-200">Privacy Policy</Link>
            <Link to="/terms" className="font-sans text-xs text-white/30 hover:text-white/60 transition-colors duration-200">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;