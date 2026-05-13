import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-2xl bg-[#E11D2E]/15 border border-[#E11D2E]/25 flex items-center justify-center mx-auto mb-8">
          <Home className="w-8 h-8 text-[#E11D2E]" />
        </div>
        <h1 className="font-serif text-6xl font-bold text-[#F5F5F5] mb-4">404</h1>
        <p className="font-sans text-white/50 text-lg mb-8">
          This page doesn't exist. Let's get you back home.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#E11D2E] hover:bg-[#c41525] text-white font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}