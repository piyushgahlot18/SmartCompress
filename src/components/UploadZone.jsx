import React, { useState, useRef, useCallback } from 'react';
import { Upload, ImageIcon, X, AlertCircle } from 'lucide-react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ACCEPTED_EXT = '.jpg,.jpeg,.png,.webp';

export default function UploadZone({ onFileSelected, selectedFile, onClear }) {
  const [dragging, setDragging] = useState(false);
  const [dragError, setDragError] = useState('');
  const inputRef = useRef(null);

  const validateFile = (file) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Unsupported format. Please upload JPG, PNG, or WebP.';
    }
    return null;
  };

  const handleFile = useCallback(
    (file) => {
      const error = validateFile(file);
      if (error) {
        setDragError(error);
        setTimeout(() => setDragError(''), 3000);
        return;
      }
      setDragError('');
      onFileSelected(file);
    },
    [onFileSelected],
  );

  const onDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const onDragLeave = () => setDragging(false);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  if (selectedFile) {
    return (
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-inner">
        <img
          src={URL.createObjectURL(selectedFile)}
          alt="Original preview"
          className="w-full max-h-64 object-contain bg-checkered"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
          <div>
            <p className="text-white font-semibold text-sm truncate max-w-56">{selectedFile.name}</p>
            <p className="text-white/75 text-xs mt-0.5">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <button
            onClick={onClear}
            className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-red-500/80 hover:border-red-500 transition-all duration-200"
            aria-label="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload image"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`
          relative cursor-pointer rounded-2xl border-2 border-dashed p-12
          flex flex-col items-center justify-center gap-4 text-center
          transition-all duration-300 group
          ${dragging
            ? 'border-blue-500 bg-blue-50 upload-active scale-[1.01]'
            : 'border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50'
          }
        `}
      >
        <div
          className={`
            w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
            ${dragging ? 'bg-blue-500 shadow-lg shadow-blue-200' : 'bg-white border border-slate-200 group-hover:border-blue-200 group-hover:bg-blue-50'}
          `}
        >
          {dragging ? (
            <ImageIcon size={28} className="text-white" />
          ) : (
            <Upload size={28} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
          )}
        </div>

        <div>
          <p className="font-bold text-slate-700 text-base">
            {dragging ? 'Drop your image here' : 'Drag & drop your image'}
          </p>
          <p className="text-slate-400 text-sm mt-1">
            or <span className="text-blue-600 font-semibold underline underline-offset-2">browse files</span>
          </p>
          <p className="text-slate-400 text-xs mt-3">Supports JPG, JPEG, PNG, WebP</p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_EXT}
          onChange={onInputChange}
          className="hidden"
          id="file-input"
        />
      </div>

      {dragError && (
        <div className="mt-3 flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">
          <AlertCircle size={16} className="flex-shrink-0" />
          {dragError}
        </div>
      )}
    </div>
  );
}
