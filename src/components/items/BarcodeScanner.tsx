import { useRef, useEffect } from 'react';
import { useScanner } from '../../hooks/useScanner';

interface BarcodeScannerProps {
  onDetect: (barcode: string) => void;
  onClose: () => void;
}

export function BarcodeScanner({ onDetect, onClose }: BarcodeScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isScanning, error, startScanning, stopScanning } = useScanner();

  useEffect(() => {
    if (videoRef.current) {
      startScanning(videoRef.current, (barcode) => {
        stopScanning();
        onDetect(barcode);
        onClose();
      });
    }
    return () => stopScanning();
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4">
        <h2 className="text-white font-semibold text-lg">Scan Barcode</h2>
        <button
          onClick={() => { stopScanning(); onClose(); }}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20 text-white text-lg touch-manipulation"
        >
          ✕
        </button>
      </div>

      {/* Viewfinder */}
      <div className="flex-1 relative flex items-center justify-center">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
        />

        {/* Overlay frame */}
        <div className="relative z-10 w-64 h-40">
          {/* Corner brackets */}
          {['top-0 left-0 border-t-4 border-l-4', 'top-0 right-0 border-t-4 border-r-4',
            'bottom-0 left-0 border-b-4 border-l-4', 'bottom-0 right-0 border-b-4 border-r-4'
          ].map((cls, i) => (
            <div key={i} className={`absolute w-8 h-8 border-emerald-400 rounded-sm ${cls}`} />
          ))}

          {/* Scan line animation */}
          {isScanning && (
            <div className="absolute inset-x-0 h-0.5 bg-emerald-400 animate-scan" />
          )}
        </div>

        <p className="absolute bottom-8 text-white/70 text-sm text-center px-8">
          Point camera at barcode
        </p>
      </div>

      {/* Error state */}
      {error && (
        <div className="absolute inset-x-4 top-24 bg-red-500 text-white rounded-2xl p-4 text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
}
