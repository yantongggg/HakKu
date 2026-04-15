import { useState } from 'react';
import { HelpCircle, Loader2, X, Shield } from 'lucide-react';
import { explainToken } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';
import { tokenRegistry } from '../../data/serviceRegistry';

interface ExplainTokenPanelProps {
  tokenId: string;
  onClose: () => void;
}

/**
 * "Explain This Token" AI panel — overlay that explains why a citizen has a token.
 * Uses Gemini grounded on official issuer data. Only anonymized context sent.
 */
export function ExplainTokenPanel({ tokenId, onClose }: ExplainTokenPanelProps) {
  const { language } = useAppContext();
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const token = tokenRegistry[tokenId];
  if (!token) return null;

  async function handleExplain() {
    if (hasLoaded) return;
    setIsLoading(true);
    try {
      const res = await explainToken(tokenId, language);
      setExplanation(res.explanation);
    } catch {
      // Deterministic fallback
      setExplanation(
        `Your ${token.name} was verified through ${token.verificationSources.join(', ')}. ` +
        `This token was issued by ${token.issuer} and confirms that ${token.description.toLowerCase()} ` +
        `It is valid ${token.validityPeriod}. This is a Soulbound Eligibility Token (SET) — it cannot be transferred, ` +
        `copied, or forged. Only the issuing government agency can revoke or renew it.`
      );
    } finally {
      setIsLoading(false);
      setHasLoaded(true);
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-black/90 p-8 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/20">
              <HelpCircle className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-white">{token.name}</h3>
              <p className="text-[13px] text-white/60">Issued by {token.issuer}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-white/60 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Token facts */}
        <div className="mb-6 space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[12px] text-white/60 mb-1">Verification Sources</p>
            <ul className="space-y-1">
              {token.verificationSources.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-[14px] text-white/80">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[12px] text-white/60 mb-1">Valid</p>
            <p className="text-[14px] text-white">{token.validityPeriod}</p>
          </div>
        </div>

        {/* AI Explanation */}
        {!hasLoaded ? (
          <button
            onClick={handleExplain}
            disabled={isLoading}
            className="w-full rounded-xl bg-amber-400 py-3 text-[15px] font-bold text-blue-900 transition-all hover:bg-amber-300 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> AI is explaining...
              </span>
            ) : (
              '🤖 Ask AI to Explain This Token'
            )}
          </button>
        ) : (
          <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-[14px]">🤖</span>
              <span className="text-[13px] font-bold text-amber-400">AI Explanation</span>
              <span className="ml-auto text-[11px] text-white/40">Powered by Gemini</span>
            </div>
            <p className="text-[14px] leading-relaxed text-white/90">{explanation}</p>
          </div>
        )}

        {/* Security note */}
        <div className="mt-4 flex items-center gap-2 text-[12px] text-white/40">
          <Shield className="h-3 w-3" />
          <span>Soulbound Token — Non-transferable, government-verified</span>
        </div>
      </div>
    </div>
  );
}
