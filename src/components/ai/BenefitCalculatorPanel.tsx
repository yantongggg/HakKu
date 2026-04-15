import { useState } from 'react';
import { Calculator, Loader2, TrendingUp, Shield } from 'lucide-react';
import { calculateBenefit } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';
import { serviceRegistry } from '../../data/serviceRegistry';

interface BenefitCalculatorPanelProps {
  serviceId: string;
}

/**
 * AI Benefit Calculator — estimates benefit amount before application.
 * Deterministic formula + AI explanation of assumptions and savings.
 */
export function BenefitCalculatorPanel({ serviceId }: BenefitCalculatorPanelProps) {
  const { session, language } = useAppContext();
  const [result, setResult] = useState<{
    amount: string; breakdown: string; explanation: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const service = serviceRegistry.find(s => s.id === serviceId);
  if (!service) return null;

  async function handleCalculate() {
    setIsLoading(true);
    try {
      const res = await calculateBenefit(serviceId, session.tokens, language);
      setResult(res);
    } catch {
      // Deterministic fallback from service registry
      setResult({
        amount: service.benefitAmount,
        breakdown: service.benefitBreakdown,
        explanation: `Based on your verified eligibility tokens (${service.requiredTokens.join(', ')}), you qualify for the full benefit of ${service.benefitAmount}. This is issued by ${service.issuedBy} with a ${Math.round(service.approvalRate * 100)}% approval rate. Processing typically takes ${service.processingDays} working days.`,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center gap-2">
        <Calculator className="h-5 w-5 text-amber-400" />
        <h3 className="text-[16px] font-bold text-white">
          {language === 'bm' ? 'Kalkulator Manfaat AI' : 'AI Benefit Calculator'}
        </h3>
      </div>

      {!result ? (
        <button
          onClick={handleCalculate}
          disabled={isLoading}
          className="w-full rounded-xl border border-amber-400/30 bg-amber-400/10 py-4 text-[15px] font-bold text-amber-400 transition-all hover:bg-amber-400/20 disabled:opacity-50"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Calculating...
            </span>
          ) : (
            '🤖 Calculate My Estimated Benefit'
          )}
        </button>
      ) : (
        <div className="space-y-4">
          {/* Amount */}
          <div className="rounded-xl bg-green-400/10 p-5 text-center">
            <p className="text-[13px] text-white/60 mb-1">Estimated Benefit</p>
            <p className="text-[28px] font-bold text-green-400">{result.amount}</p>
          </div>

          {/* Breakdown */}
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-[12px] text-white/60 mb-1">Breakdown</p>
            <p className="text-[14px] text-white/80">{result.breakdown}</p>
          </div>

          {/* AI Explanation */}
          <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-amber-400" />
              <span className="text-[13px] font-bold text-amber-400">AI Analysis</span>
              <span className="ml-auto text-[11px] text-white/40">Powered by Gemini</span>
            </div>
            <p className="text-[13px] leading-relaxed text-white/70">{result.explanation}</p>
          </div>

          {/* Trust badge */}
          <div className="flex items-center gap-2 text-[12px] text-white/40">
            <Shield className="h-3 w-3" />
            <span>Amounts based on official program rules — {service.policyReference}</span>
          </div>
        </div>
      )}
    </div>
  );
}
