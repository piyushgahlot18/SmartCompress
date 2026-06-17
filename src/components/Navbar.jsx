import React from 'react';
import { Zap, ExternalLink } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-md">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-lg text-slate-900 tracking-tight">
            Smart<span className="gradient-text">Compress</span>
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#tool"
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200"
          >
            Compress
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200"
          >
            Features
          </a>
        </div>

        {/* CTA */}
        <a
            id="digital-heroes-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm
              bg-gradient-to-r from-blue-600 to-violet-600
              text-white shadow-lg shadow-blue-900/40
              hover:from-blue-500 hover:to-violet-500
              hover:shadow-xl hover:shadow-blue-900/50
              hover:-translate-y-0.5
              transition-all duration-200
              border border-blue-500/40
            "
          >
            Built for Digital Heroes
            <ExternalLink size={13} />
          </a>
      </div>
    </nav>
  );
}
