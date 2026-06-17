import React from 'react';
import { Zap, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Top CTA band */}
      <div className="border-b border-slate-800 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to compress smarter?
          </h2>
          <p className="text-slate-400 text-base max-w-md mx-auto">
            Free, instant, and 100% private. No account needed.
          </p>
          <a
            href="#tool"
            className="inline-flex items-center gap-2 btn-primary px-8 py-3.5 rounded-2xl text-base font-bold relative z-10 shadow-lg shadow-blue-900"
          >
            <Zap size={18} fill="white" />
            Start Compressing Free
          </a>
        </div>
      </div>

      {/* Main footer body */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md">
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <span className="font-black text-lg">SmartCompress</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Compress images to an exact file size — entirely in your browser.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Quick Links</h4>
          <nav className="space-y-2">
            {[
              { label: 'Compress Image', href: '#tool' },
              { label: 'Features', href: '#features' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm text-slate-400 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Contact</h4>
          <div className="space-y-2">
            <p className="text-white font-semibold text-sm">Piyush Gahlot</p>
            <a
              href="mailto:piyushgahlot234@gmail.com"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200"
            >
              <Mail size={14} />
              piyushgahlot234@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 px-6 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} SmartCompress · Built by{' '}
            <span className="text-slate-300 font-semibold">Piyush Gahlot</span>
          </p>

          {/* ✅ MANDATORY: Built for Digital Heroes button */}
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
      </div>
    </footer>
  );
}
