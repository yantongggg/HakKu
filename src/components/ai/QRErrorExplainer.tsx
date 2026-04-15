import { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { explainQRError } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';

interface QRErrorExplainerProps {
  errorType: 'invalid' | 'expired' | 'error';
  rawMessage?: string;
}

const fallbackMessages: Record<string, { explanation: string; suggestion: string }> = {
  invalid: {
    explanation: 'The QR code could not be verified. This may happen if the QR code was captured from a screen (screenshot), printed from an unauthorized source, or altered in any way.',
    suggestion: 'Please open your MyDigital ID app fresh and generate a new QR code. Make sure to scan directly from your phone screen, not from a saved image.',
  },
  expired: {
    explanation: 'Your QR code has expired. For security, MyDigital ID QR codes are only valid for 60 seconds to prevent replay attacks.',
    suggestion: 'Open your MyDigital ID app and tap "Show QR" to generate a fresh code. Scan it within 60 seconds. If this keeps happening, check that your phone\'s time is set to automatic.',
  },
  error: {
    explanation: 'The camera could not read the QR code clearly. This can happen due to low lighting, camera obstruction, or screen glare.',
    suggestion: 'Try adjusting the angle and distance. Hold your phone about 15cm from the scanner. If the camera seems blocked, please ask a kiosk assistant for help.',
  },
};

/**
 * AI-powered QR Error Explainer — replaces cryptic error codes with friendly guidance.
 */
export function QRErrorExplainer({ errorType, rawMessage }: QRErrorExplainerProps) {
  const { language } = useAppContext();
  const [result, setResult] = useState(fallbackMessages[errorType] || fallbackMessages.error);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await explainQRError(errorType, language);
        if (!cancelled) setResult(res);
      } catch {
        // Already using fallback
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [errorType, language]);

  return (
    <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5 mt-4">
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400">
          <span className="text-[12px]">🤖</span>
        </div>
        <span className="text-[14px] font-bold text-amber-400">HakKu AI Help</span>
        {isLoading && <Loader2 className="ml-auto h-4 w-4 animate-spin text-amber-400" />}
      </div>
      <p className="mb-3 text-[14px] leading-relaxed text-white/90">
        {result.explanation}
      </p>
      <div className="rounded-xl bg-green-400/10 p-4">
        <p className="text-[13px] font-bold text-green-400 mb-1">💡 What to do:</p>
        <p className="text-[13px] text-white/80">{result.suggestion}</p>
      </div>
    </div>
  );
}
