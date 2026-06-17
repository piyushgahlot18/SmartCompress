import React, { useState, useCallback } from 'react';
import { Zap, AlertCircle } from 'lucide-react';
import UploadZone from './UploadZone';
import SizeSelector from './SizeSelector';
import ProgressBar from './ProgressBar';
import ResultsPanel from './ResultsPanel';
import { compressToTargetSize, getImageDimensions } from '../utils/compression';

export default function CompressionTool() {
  const [file, setFile] = useState(null);
  const [targetKB, setTargetKB] = useState(100);
  const [progress, setProgress] = useState(0);
  const [compressing, setCompressing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [origDimensions, setOrigDimensions] = useState(null);
  const [compDimensions, setCompDimensions] = useState(null);

  const handleFileSelected = useCallback(async (f) => {
    setFile(f);
    setResult(null);
    setError('');
    setProgress(0);
    const dims = await getImageDimensions(f);
    setOrigDimensions(dims);
  }, []);

  const handleClear = () => {
    setFile(null);
    setResult(null);
    setError('');
    setProgress(0);
    setOrigDimensions(null);
    setCompDimensions(null);
  };

  const handleCompress = async () => {
    if (!file) return;
    if (!targetKB || targetKB <= 0) {
      setError('Please enter a valid target size greater than 0 KB.');
      return;
    }

    setCompressing(true);
    setResult(null);
    setError('');
    setProgress(0);

    try {
      const { blob, objectUrl, filename } = await compressToTargetSize(
        file,
        targetKB,
        (p) => setProgress(p),
      );

      // Check final size against target with 10% tolerance
      const tolerance = targetKB * 0.10;
      const resultKB = blob.size / 1024;
      if (resultKB > targetKB + tolerance) {
        setError(
          `Unable to compress to ${targetKB} KB — minimum achievable size is ~${resultKB.toFixed(0)} KB. ` +
          `Try a larger target size.`,
        );
        setCompressing(false);
        return;
      }

      const dims = await getImageDimensions(blob);
      setCompDimensions(dims);

      setResult({ blob, objectUrl, filename });
    } catch (err) {
      setError(`Compression failed: ${err.message}`);
    } finally {
      setCompressing(false);
    }
  };

  const canCompress = !!file && !!targetKB && targetKB > 0 && !compressing;

  return (
    <section id="tool" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-blue-100">
            Compression Tool
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Compress Your Image
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
            Upload an image, pick your target size, and download the result instantly.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-100 p-8 sm:p-10 space-y-8">

          {/* Step 1: Upload */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-black">1</div>
              <h3 className="font-bold text-slate-800 text-base">Upload Image</h3>
            </div>
            <UploadZone
              onFileSelected={handleFileSelected}
              selectedFile={file}
              onClear={handleClear}
            />
          </div>

          {/* Divider */}
          <div className="border-t border-slate-100" />

          {/* Step 2: Target size */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-black">2</div>
              <h3 className="font-bold text-slate-800 text-base">Select Target Size</h3>
            </div>
            <SizeSelector targetKB={targetKB} onTargetChange={setTargetKB} />
          </div>

          {/* Divider */}
          <div className="border-t border-slate-100" />

          {/* Step 3: Compress */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-black">3</div>
              <h3 className="font-bold text-slate-800 text-base">Compress</h3>
            </div>

            <button
              id="compress-btn"
              onClick={handleCompress}
              disabled={!canCompress}
              className={`
                w-full py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition-all duration-200
                ${canCompress
                  ? 'btn-primary relative z-10 shadow-lg shadow-blue-200'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }
              `}
            >
              <Zap size={20} fill={canCompress ? 'white' : 'currentColor'} />
              Compress Image
              {targetKB ? ` to ${targetKB} KB` : ''}
            </button>

            {!file && (
              <p className="mt-2 text-center text-sm text-slate-400">
                Upload an image to get started
              </p>
            )}
          </div>

          {/* Progress */}
          {compressing && (
            <div className="border-t border-slate-100 pt-6">
              <ProgressBar progress={progress} />
            </div>
          )}

          {/* Error */}
          {error && !compressing && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl px-5 py-4">
              <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-600 text-sm font-medium leading-relaxed">{error}</p>
            </div>
          )}

          {/* Results */}
          {result && !compressing && (
            <div className="border-t border-slate-100 pt-6">
              <ResultsPanel
                originalFile={file}
                compressedBlob={result.blob}
                compressedUrl={result.objectUrl}
                filename={result.filename}
                originalDimensions={origDimensions}
                compressedDimensions={compDimensions}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
