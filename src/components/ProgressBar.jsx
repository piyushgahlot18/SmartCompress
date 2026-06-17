import React from 'react';
import { Loader2 } from 'lucide-react';

export default function ProgressBar({ progress }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Loader2 size={20} className="text-blue-600 animate-spin" />
          <span className="font-bold text-slate-800 text-base">Compressing...</span>
        </div>
        <span className="text-2xl font-black gradient-text tabular-nums">
          {progress}%
        </span>
      </div>

      {/* Track */}
      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full progress-bar-fill transition-all duration-300 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
          }}
        />
      </div>

      <p className="mt-3 text-sm text-slate-500">
        {progress < 20
          ? 'Loading image…'
          : progress < 60
          ? 'Running binary search on quality…'
          : progress < 95
          ? 'Fine-tuning compression…'
          : 'Finalizing output…'}
      </p>
    </div>
  );
}
