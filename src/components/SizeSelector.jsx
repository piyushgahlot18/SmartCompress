import React from 'react';

const PRESETS = [50, 100, 200, 500];

export default function SizeSelector({ targetKB, onTargetChange }) {
  const handlePreset = (kb) => onTargetChange(kb);

  const handleCustom = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val > 0) onTargetChange(val);
    else if (e.target.value === '') onTargetChange('');
  };

  return (
    <div className="space-y-5">
      {/* Preset buttons */}
      <div>
        <p className="text-sm font-semibold text-slate-600 mb-3">Quick Presets</p>
        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map((kb) => {
            const isActive = targetKB === kb;
            return (
              <button
                key={kb}
                id={`preset-${kb}kb`}
                onClick={() => handlePreset(kb)}
                className={`
                  py-3 rounded-xl font-bold text-sm transition-all duration-200 border-2
                  ${isActive
                    ? 'bg-gradient-to-br from-blue-600 to-violet-600 border-transparent text-white shadow-lg shadow-blue-200 scale-105'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50'
                  }
                `}
              >
                {kb} KB
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom input */}
      <div>
        <label
          htmlFor="custom-size-input"
          className="block text-sm font-semibold text-slate-600 mb-2"
        >
          Custom Size (KB)
        </label>
        <div className="relative flex items-center">
          <input
            id="custom-size-input"
            type="number"
            min={1}
            max={50000}
            placeholder="e.g. 150"
            value={PRESETS.includes(targetKB) ? '' : (targetKB || '')}
            onChange={handleCustom}
            className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-semibold
              placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100
              transition-all duration-200 pr-16"
          />
          <span className="absolute right-4 text-slate-400 font-semibold text-sm select-none">KB</span>
        </div>
        <p className="mt-1.5 text-xs text-slate-400">
          Enter any value between 1 KB and 50,000 KB
        </p>
      </div>
    </div>
  );
}
