import { useState } from 'react';
import { Sparkles, Key, ArrowRight, X, CheckCircle, Loader2 } from 'lucide-react';

interface JudgeDemoModalProps {
  open: boolean;
  onClose: () => void;
  onEnterDemo: () => void;
}

export function JudgeDemoModal({ open, onClose, onEnterDemo }: JudgeDemoModalProps) {
  const [mode, setMode] = useState<'choose' | 'custom-key'>('choose');
  const [customKey, setCustomKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!open) return null;

  const handleUseDefault = () => {
    // Default key already loaded from .env — just skip to wallet
    onEnterDemo();
  };

  const handleSubmitCustomKey = async () => {
    if (!customKey.trim() || customKey.length < 10) {
      setError('Please enter a valid API key');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/set-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: customKey.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => onEnterDemo(), 800);
      } else {
        setError(data.error || 'Failed to set API key');
      }
    } catch {
      setError('Connection error. Is the dev server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-[480px] rounded-3xl border border-white/20 bg-gradient-to-b from-[#1a1a2e] to-[#0d0d1a] p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button onClick={onClose} className="absolute right-4 top-4 text-white/40 hover:text-white transition-colors">
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-amber-400/15 mb-3">
            <Sparkles className="h-7 w-7 text-amber-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Judge Demo Mode</h2>
          <p className="text-sm text-white/50 mt-1">
            Skip authentication • Pre-loaded test citizen • Full AI features
          </p>
        </div>

        {mode === 'choose' && (
          <div className="space-y-3">
            {/* Option 1: Use default key */}
            <button
              onClick={handleUseDefault}
              className="w-full flex items-center gap-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5 text-left transition-all hover:bg-emerald-400/20 hover:border-emerald-400/50 group"
            >
              <div className="flex items-center justify-center size-12 rounded-xl bg-emerald-400/20 shrink-0">
                <CheckCircle className="h-6 w-6 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-[16px] font-semibold text-white">Use Pre-loaded AI Key</p>
                <p className="text-[13px] text-white/50 mt-0.5">Gemini AI ready — powered by Google</p>
              </div>
              <ArrowRight className="h-5 w-5 text-white/30 group-hover:text-emerald-400 transition-colors" />
            </button>

            {/* Option 2: Enter own key */}
            <button
              onClick={() => setMode('custom-key')}
              className="w-full flex items-center gap-4 rounded-2xl border border-sky-400/30 bg-sky-400/10 p-5 text-left transition-all hover:bg-sky-400/20 hover:border-sky-400/50 group"
            >
              <div className="flex items-center justify-center size-12 rounded-xl bg-sky-400/20 shrink-0">
                <Key className="h-6 w-6 text-sky-400" />
              </div>
              <div className="flex-1">
                <p className="text-[16px] font-semibold text-white">Enter Your Own API Key</p>
                <p className="text-[13px] text-white/50 mt-0.5">Use your own Google Gemini key to test</p>
              </div>
              <ArrowRight className="h-5 w-5 text-white/30 group-hover:text-sky-400 transition-colors" />
            </button>

            {/* Info */}
            <div className="rounded-xl bg-white/5 p-4 mt-4">
              <p className="text-[12px] text-white/40 leading-relaxed">
                <strong className="text-white/60">Test citizen:</strong> Siti Aminah binti Yusof — B40, Student (UiTM), Single Parent, Regional (Sabah). 
                All 10 AI features are active. API key never leaves the server.
              </p>
            </div>
          </div>
        )}

        {mode === 'custom-key' && (
          <div className="space-y-4">
            <button onClick={() => setMode('choose')} className="text-sm text-white/40 hover:text-white/70 transition-colors">
              ← Back to options
            </button>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Google Gemini API Key</label>
              <input
                type="password"
                value={customKey}
                onChange={(e) => { setCustomKey(e.target.value); setError(''); }}
                placeholder="AIza... or sk-proj-..."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/30"
                onKeyDown={(e) => e.key === 'Enter' && handleSubmitCustomKey()}
              />
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>

            <button
              onClick={handleSubmitCustomKey}
              disabled={loading || success}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 text-white font-semibold transition-all hover:bg-sky-400 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : success ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Key Set — Entering Demo...
                </>
              ) : (
                <>
                  Set Key & Enter Demo
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <p className="text-[12px] text-white/30 text-center">
              Your key is used server-side only and is never stored.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
