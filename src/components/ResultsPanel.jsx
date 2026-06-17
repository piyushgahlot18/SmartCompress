import React from 'react';
import { Download, CheckCircle2, TrendingDown, Ruler } from 'lucide-react';
import { formatBytes, compressionPercent } from '../utils/compression';

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className={`flex items-center gap-3 bg-white rounded-xl p-4 border ${accent || 'border-slate-200'} shadow-sm`}>
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${accent ? 'bg-green-50' : 'bg-slate-50'}`}>
        <Icon size={18} className={accent ? 'text-green-600' : 'text-slate-500'} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className={`font-bold text-sm truncate ${accent ? 'text-green-700' : 'text-slate-800'}`}>{value}</p>
      </div>
    </div>
  );
}

export default function ResultsPanel({
  originalFile,
  compressedBlob,
  compressedUrl,
  filename,
  originalDimensions,
  compressedDimensions,
}) {
  const reduction = compressionPercent(originalFile.size, compressedBlob.size);
  const isSmaller = compressedBlob.size < originalFile.size;

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = compressedUrl;
    a.download = filename;
    a.click();
  };

  return (
    <div className="space-y-6 fade-in-up">
      {/* Success badge */}
      <div className="flex items-center gap-2.5 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
        <CheckCircle2 size={20} className="text-green-600 flex-shrink-0" />
        <p className="text-green-700 font-semibold text-sm">
          Compression complete! Your image is ready to download.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={Download} label="Original Size" value={formatBytes(originalFile.size)} />
        <StatCard icon={CheckCircle2} label="Compressed Size" value={formatBytes(compressedBlob.size)} accent="border-green-200" />
        <StatCard
          icon={TrendingDown}
          label="Compression"
          value={isSmaller ? `-${reduction}%` : 'Already optimal'}
          accent={isSmaller ? 'border-green-200' : ''}
        />
        <StatCard icon={Ruler} label="Dimensions" value={`${compressedDimensions?.width || '—'} × ${compressedDimensions?.height || '—'}`} />
      </div>

      {/* Before / After preview */}
      <div>
        <h3 className="text-sm font-semibold text-slate-600 mb-3">Before / After Preview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Original */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
            <div className="bg-slate-100 px-3 py-2 flex items-center gap-2 border-b border-slate-200">
              <div className="w-2 h-2 rounded-full bg-orange-400" />
              <span className="text-xs font-semibold text-slate-600">Original</span>
              <span className="ml-auto text-xs text-slate-400 font-medium">
                {formatBytes(originalFile.size)}
              </span>
            </div>
            <img
              src={URL.createObjectURL(originalFile)}
              alt="Original"
              className="w-full max-h-52 object-contain"
            />
          </div>

          {/* Compressed */}
          <div className="rounded-2xl overflow-hidden border border-green-200 bg-green-50">
            <div className="bg-green-100 px-3 py-2 flex items-center gap-2 border-b border-green-200">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-xs font-semibold text-green-700">Compressed</span>
              <span className="ml-auto text-xs text-green-600 font-medium">
                {formatBytes(compressedBlob.size)}
              </span>
            </div>
            <img
              src={compressedUrl}
              alt="Compressed"
              className="w-full max-h-52 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Download button */}
      <button
        id="download-btn"
        onClick={handleDownload}
        className="btn-primary w-full py-4 rounded-2xl text-base font-bold relative z-10 shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
      >
        <Download size={20} />
        Download Compressed Image
      </button>

      <p className="text-center text-xs text-slate-400">
        File will be saved as <span className="font-semibold text-slate-600">{filename}</span>
      </p>
    </div>
  );
}
