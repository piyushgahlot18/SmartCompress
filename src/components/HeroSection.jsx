import React from 'react';
import { ArrowDown, Zap, Shield, Cpu } from 'lucide-react';

const stats = [
  { value: '100%', label: 'Browser-Based' },
  { value: '0 KB', label: 'Data Uploaded' },
  { value: 'Any', label: 'Target Size' },
];

export default function HeroSection() {
  const scrollToTool = () => {
    document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-gradient min-h-screen flex flex-col items-center justify-center pt-16 px-6 pb-20 relative">
      {/* Floating badge */}
      <div className="fade-in-up mb-8 inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-sm font-medium text-blue-700">100% Free · No Sign-up Required</span>
      </div>

      {/* Heading */}
      <h1 className="fade-in-up fade-in-up-delay-1 text-center text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-slate-900 max-w-4xl leading-[1.08]">
        Compress Images to{' '}
        <span className="gradient-text">Exact Size</span>
      </h1>

      {/* Subheading */}
      <p className="fade-in-up fade-in-up-delay-2 mt-6 text-center text-lg sm:text-xl text-slate-500 max-w-2xl font-medium leading-relaxed">
        Compress images to an exact file size while preserving maximum quality.
        All processing happens directly in your browser — no uploads, no servers, 100% private.
      </p>

      {/* CTA buttons */}
      <div className="fade-in-up fade-in-up-delay-3 mt-10 flex flex-col sm:flex-row gap-4 items-center">
        <button
          onClick={scrollToTool}
          className="btn-primary px-8 py-4 rounded-2xl text-base font-bold relative z-10 shadow-lg shadow-blue-200"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Zap size={18} fill="white" />
            Start Compressing
          </span>
        </button>
        <button
          onClick={scrollToTool}
          className="px-8 py-4 rounded-2xl text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all duration-200 shadow-sm"
        >
          See How It Works
        </button>
      </div>

      {/* Stats row */}
      <div className="fade-in-up fade-in-up-delay-4 mt-16 grid grid-cols-3 gap-8 sm:gap-16">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-2xl sm:text-3xl font-black gradient-text">{stat.value}</div>
            <div className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll arrow */}
      <button
        onClick={scrollToTool}
        aria-label="Scroll to tool"
        className="bounce-arrow absolute bottom-10 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-300 transition-colors duration-200"
      >
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
