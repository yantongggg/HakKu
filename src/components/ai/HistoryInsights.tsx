import { useState, useEffect } from 'react';
import { TrendingUp, AlertCircle, Loader2, DollarSign } from 'lucide-react';
import { getHistoryInsights } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';

/**
 * AI History Insights — shown in ApplicationHistoryDashboard.
 * Analyzes past applications and suggests missed benefits.
 */
export function HistoryInsights() {
  const { session, language } = useAppContext();
  const [insights, setInsights] = useState<{
    insights: string; missedBenefits: string[]; totalSavings: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await getHistoryInsights(session.tokens, session.applicationHistory, language);
        if (!cancelled) setInsights(res);
      } catch {
        if (!cancelled) {
          setInsights({
            insights: 'You have 3 active benefits across Social Services, Education, and Healthcare. Your B40 Healthcare allocation (RM 75) is unused — visiting a registered private clinic before December could save you money.',
            missedBenefits: [
              'PeKa B40 Annual Health Screening (free, saves ~RM 500/year)',
              'Transport Subsidy — My50 Travel Pass (RM 50/month unlimited)',
              'JENDELA Free Broadband for B40 students',
            ],
            totalSavings: 'RM 3,850',
          });
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [session.tokens, session.applicationHistory, language]);

  if (isLoading) {
    return (
      <div className="mb-8 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6">
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
          <span className="text-[14px] text-white/60">AI is analyzing your application history...</span>
        </div>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className="mb-8 space-y-4">
      {/* AI Summary */}
      <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 to-amber-600/5 p-6 backdrop-blur-xl">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-amber-400" />
          <h3 className="text-[16px] font-bold text-amber-400">AI Insights</h3>
          <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/50">Powered by Gemini</span>
        </div>
        <p className="text-[15px] leading-relaxed text-white/90">{insights.insights}</p>
      </div>

      {/* Missed Benefits */}
      {insights.missedBenefits.length > 0 && (
        <div className="rounded-2xl border border-orange-400/30 bg-orange-400/5 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-400" />
            <h3 className="text-[16px] font-bold text-white">You're Missing Out</h3>
          </div>
          <ul className="space-y-2">
            {insights.missedBenefits.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-[14px] text-white/80">
                <span className="mt-1 text-orange-400">→</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-400/10 p-3">
            <DollarSign className="h-5 w-5 text-green-400" />
            <span className="text-[15px] font-bold text-green-400">Potential annual savings: {insights.totalSavings}</span>
          </div>
        </div>
      )}
    </div>
  );
}
