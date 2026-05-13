import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Terms() {
  return (
    <div className="bg-[#0B0B0B] min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-[#F5F5F5] font-sans text-sm mb-10 transition-colors duration-200">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-6">Terms of Service</h1>
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 text-center py-24">
            <p className="font-sans text-white/40 text-base">Coming soon</p>
            <p className="font-sans text-white/25 text-sm mt-2">Use Meku to generate content for this page</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}