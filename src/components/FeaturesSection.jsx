import React from 'react';
import { Target, Shield, Zap, Sparkles } from 'lucide-react';

const features = [
  {
    id: 'feature-exact-size',
    icon: Target,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
    border: 'border-blue-100',
    title: 'Exact Size Compression',
    description:
      'Specify any target file size in KB and SmartCompress will intelligently adjust quality to get as close as possible — no guesswork.',
  },
  {
    id: 'feature-privacy',
    icon: Shield,
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50',
    border: 'border-violet-100',
    title: 'Privacy First',
    description:
      'All image processing happens entirely in your browser. Your files never leave your device — no server uploads, no data retention.',
  },
  {
    id: 'feature-fast',
    icon: Zap,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
    border: 'border-amber-100',
    title: 'Fast Processing',
    description:
      'No round-trips to a server means near-instant results. Compress images in seconds using your device\'s native browser capabilities.',
  },
  {
    id: 'feature-quality',
    icon: Sparkles,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
    border: 'border-emerald-100',
    title: 'Maximum Quality',
    description:
      'Our binary search algorithm finds the highest quality setting that fits your target size, so you always get the sharpest possible result.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-violet-50 text-violet-700 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-violet-100">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Why SmartCompress?
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
            Built for developers, designers, and digital professionals who need precise control over image file sizes.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div
              key={feat.id}
              id={feat.id}
              className={`feature-card bg-white rounded-2xl p-7 border ${feat.border} shadow-sm`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feat.iconBg} flex items-center justify-center mb-5`}>
                <feat.icon size={24} className={feat.iconColor} />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">{feat.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>

        {/* How it works strip */}
        <div className="mt-16 bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sm:p-10">
          <h3 className="text-2xl font-black text-slate-900 mb-8 text-center">How It Works</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload',
                desc: 'Drop your JPG, PNG, or WebP image into the upload zone.',
              },
              {
                step: '02',
                title: 'Set Target',
                desc: 'Choose a preset (50–500 KB) or enter a custom target size.',
              },
              {
                step: '03',
                title: 'Download',
                desc: 'Click Compress and instantly download your optimised image.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-black shadow-md">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-base mb-1">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
