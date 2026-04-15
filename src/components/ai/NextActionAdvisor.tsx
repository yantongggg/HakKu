import { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { getNextAction } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';
import { serviceRegistry } from '../../data/serviceRegistry';

interface NextActionAdvisorProps {
  completedServiceId: string;
  onNavigate?: (serviceId: string) => void;
}

/**
 * "What's Next For Me?" AI Advisor — shown on SuccessScreen after activation.
 * Recommends the next best service using Gemini grounded on official program rules.
 */
export function NextActionAdvisor({ completedServiceId, onNavigate }: NextActionAdvisorProps) {
  const { session, language } = useAppContext();
  const [recommendation, setRecommendation] = useState<{
    recommendation: string; serviceId: string; reason: string; benefit: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await getNextAction(completedServiceId, session.tokens, session.activatedServices, language);
        if (!cancelled) setRecommendation(res);
      } catch {
        // Deterministic fallback
        const eligible = serviceRegistry.filter(s =>
          s.requiredTokens.every(t => session.tokens.includes(t)) &&
          s.id !== completedServiceId &&
          !session.activatedServices.includes(s.id)
        );
        const next = eligible.sort((a, b) => b.urgencyWeight - a.urgencyWeight)[0];
        if (next && !cancelled) {
          setRecommendation({
            recommendation: `Based on your eligibility, you should apply for ${next.title} next.`,
            serviceId: next.id,
            reason: `You already have the required tokens (${next.requiredTokens.join(', ')}). This has a ${Math.round(next.approvalRate * 100)}% approval rate.`,
            benefit: next.benefitAmount,
          });
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [completedServiceId, session.tokens, session.activatedServices, language]);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6">
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
          <span className="text-[14px] text-white/60">AI is finding your next best action...</span>
        </div>
      </div>
    );
  }

  if (!recommendation) return null;

  const service = serviceRegistry.find(s => s.id === recommendation.serviceId);

  return (
    <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 to-amber-600/5 p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-amber-400" />
        <h3 className="text-[16px] font-bold text-amber-400">
          {language === 'bm' ? 'Disyorkan oleh AI' : 'AI Recommended Next'}
        </h3>
      </div>

      <p className="mb-3 text-[15px] leading-relaxed text-white/90">{recommendation.recommendation}</p>

      <div className="mb-4 rounded-xl bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] text-white/60">Estimated Benefit</p>
            <p className="text-[18px] font-bold text-green-400">{recommendation.benefit}</p>
          </div>
          {service && (
            <div className="rounded-lg bg-amber-400/20 px-3 py-1">
              <span className="text-[13px] text-amber-400">{service.category}</span>
            </div>
          )}
        </div>
      </div>

      <p className="mb-4 text-[13px] text-white/60">{recommendation.reason}</p>

      {onNavigate && recommendation.serviceId && (
        <button
          onClick={() => onNavigate(recommendation.serviceId)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-3 text-[15px] font-bold text-blue-900 transition-all hover:bg-amber-300"
        >
          Apply for {service?.title || 'this service'}
          <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
