import imageCompression from 'browser-image-compression';

/**
 * Get image dimensions from a File or Blob
 */
export function getImageDimensions(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      reject(new Error('Failed to load image'));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

/**
 * Format bytes into a human-readable string (KB / MB)
 */
export function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Calculate compression percentage reduction
 */
export function compressionPercent(original, compressed) {
  return (((original - compressed) / original) * 100).toFixed(1);
}

/**
 * Compress a canvas to Blob at a given quality (0–1) for JPEG / WebP.
 * For PNG we use the browser-image-compression library directly.
 */
function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas toBlob failed'));
      },
      mimeType,
      quality,
    );
  });
}

/**
 * Draw a File/Blob onto a canvas and return the canvas element.
 */
function fileToCanvas(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      resolve(canvas);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to render image onto canvas'));
    };
    img.src = url;
  });
}

/**
 * Binary-search on quality (0.01 – 0.99) to get as close to targetBytes as possible.
 * Attempts up to `maxIterations` rounds.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {string}            mimeType   – 'image/jpeg' | 'image/webp'
 * @param {number}            targetBytes
 * @param {Function}          onProgress  – receives a 0–100 number
 * @returns {Promise<Blob>}
 */
async function binarySearchQuality(canvas, mimeType, targetBytes, onProgress) {
  const MAX_ITER = 20;
  let lo = 0.01;
  let hi = 0.99;
  let bestBlob = null;
  let bestDiff = Infinity;

  for (let i = 0; i < MAX_ITER; i++) {
    const mid = (lo + hi) / 2;
    const blob = await canvasToBlob(canvas, mimeType, mid);
    const diff = Math.abs(blob.size - targetBytes);

    if (diff < bestDiff) {
      bestDiff = diff;
      bestBlob = blob;
    }

    const progress = Math.round(((i + 1) / MAX_ITER) * 85) + 10; // 10–95%
    onProgress(progress);

    if (blob.size <= targetBytes) {
      lo = mid;
    } else {
      hi = mid;
    }

    // Converged
    if (hi - lo < 0.002) break;
  }

  return bestBlob;
}

/**
 * Main compression function.
 *
 * @param {File}     file         – original uploaded image
 * @param {number}   targetKB     – desired output size in kilobytes
 * @param {Function} onProgress   – callback(0–100)
 * @returns {Promise<{ blob: Blob, objectUrl: string, filename: string }>}
 */
export async function compressToTargetSize(file, targetKB, onProgress) {
  const targetBytes = targetKB * 1024;

  // Determine output mime type
  const outputMime =
    file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';

  onProgress(5);

  // If file is already smaller than or equal to target, return as-is (re-encoded)
  if (file.size <= targetBytes) {
    const canvas = await fileToCanvas(file);
    onProgress(50);
    const blob = await canvasToBlob(canvas, outputMime, 0.99);
    onProgress(100);

    if (blob.size <= targetBytes) {
      const filename = buildFilename(file.name, outputMime);
      return { blob, objectUrl: URL.createObjectURL(blob), filename };
    }
  }

  // Render to canvas
  const canvas = await fileToCanvas(file);
  onProgress(10);

  // Run binary search on quality
  const resultBlob = await binarySearchQuality(canvas, outputMime, targetBytes, onProgress);

  // If the best result is still larger than target, attempt dimension downscaling
  let finalBlob = resultBlob;
  if (resultBlob.size > targetBytes * 1.05) {
    // Try progressively smaller dimensions
    let scale = 0.9;
    while (scale >= 0.3) {
      const scaledCanvas = document.createElement('canvas');
      scaledCanvas.width = Math.round(canvas.width * scale);
      scaledCanvas.height = Math.round(canvas.height * scale);
      const ctx = scaledCanvas.getContext('2d');
      ctx.drawImage(canvas, 0, 0, scaledCanvas.width, scaledCanvas.height);

      const blob = await binarySearchQuality(
        scaledCanvas,
        outputMime,
        targetBytes,
        (p) => onProgress(Math.min(95, p)),
      );

      if (blob.size <= targetBytes * 1.05) {
        finalBlob = blob;
        break;
      }
      scale -= 0.1;
    }
  }

  onProgress(100);

  const filename = buildFilename(file.name, outputMime);
  return {
    blob: finalBlob,
    objectUrl: URL.createObjectURL(finalBlob),
    filename,
  };
}

function buildFilename(originalName, outputMime) {
  const ext = outputMime === 'image/webp' ? 'webp' : 'jpg';
  const baseName = originalName.replace(/\.[^.]+$/, '');
  return `${baseName}-compressed.${ext}`;
}
