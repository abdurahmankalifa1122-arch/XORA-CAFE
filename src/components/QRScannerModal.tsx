import jsQR from 'jsqr';
import { Camera, QrCode, RefreshCw, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';
import { extractTableFromQrPayload } from '../utils/tableParser';

interface QRScannerModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onTableDetected: (tableNumber: string) => void;
}

const DEMO_TABLES = ['01', '02', '03', '04', '05'];

export function QRScannerModal({
  isOpen,
  language,
  onClose,
  onTableDetected,
}: QRScannerModalProps) {
  const t = TRANSLATIONS[language];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const [cameraState, setCameraState] = useState<'starting' | 'active' | 'error'>('starting');
  const [scanWarning, setScanWarning] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    setCameraState('starting');
    setScanWarning(null);
    stopCamera();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('error');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) {
        stopCamera();
        return;
      }

      video.srcObject = stream;
      video.setAttribute('playsinline', 'true');
      await video.play();
      setCameraState('active');

      const scanFrame = () => {
        const currentVideo = videoRef.current;
        const canvas = canvasRef.current;
        if (!currentVideo || !canvas || currentVideo.readyState !== currentVideo.HAVE_ENOUGH_DATA) {
          rafRef.current = requestAnimationFrame(scanFrame);
          return;
        }

        const width = currentVideo.videoWidth;
        const height = currentVideo.videoHeight;
        if (width > 0 && height > 0) {
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          if (ctx) {
            ctx.drawImage(currentVideo, 0, 0, width, height);
            const imageData = ctx.getImageData(0, 0, width, height);
            const code = jsQR(imageData.data, width, height, {
              inversionAttempts: 'dontInvert',
            });

            if (code && code.data) {
              const detectedTable = extractTableFromQrPayload(code.data);
              if (detectedTable) {
                stopCamera();
                onTableDetected(detectedTable);
                return;
              } else {
                setScanWarning(t.scanner.invalidQr);
              }
            }
          }
        }
        rafRef.current = requestAnimationFrame(scanFrame);
      };

      rafRef.current = requestAnimationFrame(scanFrame);
    } catch {
      setCameraState('error');
    }
  }, [onTableDetected, stopCamera, t.scanner.invalidQr]);

  useEffect(() => {
    if (isOpen) {
      void startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, startCamera, stopCamera]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-scanner-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-[520px] bg-white dark:bg-[#141414] rounded-t-3xl sm:rounded-3xl border border-black/10 dark:border-white/10 overflow-hidden max-h-[92dvh] pb-safe flex flex-col">
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-black/8 dark:border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/12 text-[#FF6B00] flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="qr-scanner-title"
                className="text-sm sm:text-base font-bold text-[#111111] dark:text-white truncate"
              >
                {t.scanner.title}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#666666] dark:text-[#A3A3A3] truncate">
                {t.scanner.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.scanner.close}
            className="w-10 h-10 rounded-xl bg-[#F4F4F4] dark:bg-[#222222] text-[#111111] dark:text-white flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4">
          {/* Camera Viewfinder */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#111111] flex items-center justify-center">
            <video
              ref={videoRef}
              muted
              playsInline
              className={`w-full h-full object-cover ${
                cameraState === 'active' ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <canvas ref={canvasRef} className="hidden" />

            {cameraState === 'starting' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white px-6 text-center">
                <Camera className="w-8 h-8 text-[#FF6B00]" />
                <p className="text-sm font-semibold">{t.scanner.requestingCamera}</p>
              </div>
            )}

            {cameraState === 'error' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white px-6 text-center bg-[#181818]">
                <Camera className="w-9 h-9 text-[#FF6B00]" />
                <div className="space-y-1">
                  <p className="text-sm font-bold leading-snug">{t.scanner.cameraDenied}</p>
                  <p className="text-xs text-white/70 leading-snug">{t.scanner.cameraDeniedHint}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void startCamera()}
                  className="h-10 px-4 rounded-xl bg-[#FF6B00] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.scanner.retryCamera}</span>
                </button>
              </div>
            )}

            {cameraState === 'active' && (
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-3">
                <div className="w-36 h-36 sm:w-48 sm:h-48 relative">
                  <span className="absolute top-0 left-0 w-7 h-7 border-t-4 border-l-4 border-[#FF6B00] rounded-tl-xl" />
                  <span className="absolute top-0 right-0 w-7 h-7 border-t-4 border-r-4 border-[#FF6B00] rounded-tr-xl" />
                  <span className="absolute bottom-0 left-0 w-7 h-7 border-b-4 border-l-4 border-[#FF6B00] rounded-bl-xl" />
                  <span className="absolute bottom-0 right-0 w-7 h-7 border-b-4 border-r-4 border-[#FF6B00] rounded-br-xl" />
                </div>
                <p className="mt-2.5 sm:mt-4 px-3 py-1 rounded-lg bg-black/65 text-white text-[11px] sm:text-xs font-medium text-center">
                  {t.scanner.scanningActive}
                </p>
              </div>
            )}
          </div>

          {scanWarning && (
            <div className="rounded-xl bg-[#FFF8F1] dark:bg-[#241B14] border border-[#FF6B00]/40 px-3.5 py-2.5 text-xs font-medium text-[#111111] dark:text-white">
              {scanWarning}
            </div>
          )}

          {/* Demo Table Selector for Cafe Owner Demonstrations */}
          <div className="rounded-2xl bg-[#FFF8F1] dark:bg-[#1E1E1E] border border-black/6 dark:border-white/10 p-4 space-y-2.5">
            <p className="text-xs font-bold text-[#111111] dark:text-white">
              {t.scanner.demoQuickSelect}
            </p>
            <div className="grid grid-cols-5 gap-2">
              {DEMO_TABLES.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    stopCamera();
                    onTableDetected(num);
                  }}
                  className="h-11 rounded-xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white text-[#111111] dark:text-white text-sm font-extrabold tabular-nums transition-colors"
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
