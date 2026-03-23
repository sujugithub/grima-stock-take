import { useRef, useState, useCallback } from 'react';

interface UseScannerResult {
  isScanning: boolean;
  lastBarcode: string | null;
  error: string | null;
  startScanning: (videoEl: HTMLVideoElement, onDetect: (barcode: string) => void) => Promise<void>;
  stopScanning: () => void;
}

export function useScanner(): UseScannerResult {
  const [isScanning, setIsScanning] = useState(false);
  const [lastBarcode, setLastBarcode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopScanning = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  }, []);

  const startScanning = useCallback(async (
    videoEl: HTMLVideoElement,
    onDetect: (barcode: string) => void,
  ) => {
    setError(null);

    // Check BarcodeDetector support
    if (!('BarcodeDetector' in window)) {
      setError('Barcode scanning not supported on this browser. Use Chrome on Android.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      videoEl.srcObject = stream;
      await videoEl.play();
      setIsScanning(true);

      // @ts-expect-error BarcodeDetector not in TS lib yet
      const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'qr_code'] });

      let lastDetected = '';
      let lastDetectedAt = 0;

      const scan = async () => {
        if (!streamRef.current) return;
        try {
          const barcodes = await detector.detect(videoEl);
          if (barcodes.length > 0) {
            const code = barcodes[0].rawValue as string;
            const now = Date.now();
            // debounce: same barcode within 2 seconds = ignore
            if (code !== lastDetected || now - lastDetectedAt > 2000) {
              lastDetected = code;
              lastDetectedAt = now;
              setLastBarcode(code);
              onDetect(code);
            }
          }
        } catch {
          // ignore frame errors
        }
        rafRef.current = requestAnimationFrame(scan);
      };

      rafRef.current = requestAnimationFrame(scan);
    } catch {
      setError('Camera access denied. Please allow camera permissions.');
      setIsScanning(false);
    }
  }, []);

  return { isScanning, lastBarcode, error, startScanning, stopScanning };
}
