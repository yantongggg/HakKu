import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Language } from '../data/translations';

// ──────────────────────────────────────────────────────────────
// Unified App Context — session, language, AI, behavior tracking
// All AI features and screens read from this single source.
// ──────────────────────────────────────────────────────────────

export interface CitizenSession {
  /** Anonymized eligibility tokens the citizen holds */
  tokens: string[];
  /** Services already applied for / activated this session */
  activatedServices: string[];
  /** Application history summary (no PII) */
  applicationHistory: Array<{
    serviceId: string;
    status: 'approved' | 'pending' | 'in-progress';
    date: string;
  }>;
  /** Whether crisis/flood mode is active */
  crisisMode: boolean;
  /** Selected district for crisis context */
  crisisDistrict: string;
}

export interface AIState {
  /** AI-ranked service IDs (ordered by relevance) */
  rankedServices: Array<{ serviceId: string; score: number; reason: string }>;
  /** Cached explanations so we don't re-query */
  explanations: Record<string, string>;
  /** Current streaming text for narration */
  streamingText: string;
  /** Whether any AI call is in progress */
  isLoading: boolean;
  /** Last error */
  error: string | null;
}

export interface BehaviorSignal {
  timestamp: number;
  action: string;
  screen: string;
  metadata?: Record<string, unknown>;
}

interface AppContextValue {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  // Session
  session: CitizenSession;
  setSession: (s: CitizenSession | ((prev: CitizenSession) => CitizenSession)) => void;
  // AI
  ai: AIState;
  setAI: (a: AIState | ((prev: AIState) => AIState)) => void;
  // Behavior tracking
  trackBehavior: (action: string, screen: string, metadata?: Record<string, unknown>) => void;
  behaviorSignals: BehaviorSignal[];
  // Voice
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
}

/**
 * Hardcoded test citizen:
 *   Siti Aminah binti Yusof (fictional)
 *   - B40 household ✓ (single-parent, income < RM2,500)
 *   - Student ✓ (UiTM, Year 2 Diploma)
 *   - Single parent ✓ (1 dependent child)
 *   - Regional ✓ (Sabah)
 */
const defaultSession: CitizenSession = {
  tokens: ['student', 'b40', 'single-parent', 'regional'],
  activatedServices: [],
  applicationHistory: [
    { serviceId: 'str', status: 'approved', date: '10 Mar 2025' },
    { serviceId: 'student-grant', status: 'approved', date: '10 Nov 2025' },
    { serviceId: 'healthcare-benefit', status: 'approved', date: '01 Jan 2025' },
    { serviceId: 'food-assistance', status: 'pending', date: '02 Apr 2026' },
    { serviceId: 'transport-subsidy', status: 'in-progress', date: '08 Apr 2026' },
  ],
  crisisMode: false,
  crisisDistrict: '',
};

const defaultAI: AIState = {
  rankedServices: [],
  explanations: {},
  streamingText: '',
  isLoading: false,
  error: null,
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [session, setSession] = useState<CitizenSession>(defaultSession);
  const [ai, setAI] = useState<AIState>(defaultAI);
  const [behaviorSignals, setBehaviorSignals] = useState<BehaviorSignal[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const trackBehavior = useCallback((action: string, screen: string, metadata?: Record<string, unknown>) => {
    setBehaviorSignals(prev => [
      ...prev,
      { timestamp: Date.now(), action, screen, metadata },
    ]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        language, setLanguage,
        session, setSession,
        ai, setAI,
        trackBehavior, behaviorSignals,
        voiceEnabled, setVoiceEnabled,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside <AppProvider>');
  return ctx;
}

/** Reset session to default (logout) */
export function freshSession(): CitizenSession {
  return { ...defaultSession, activatedServices: [], crisisMode: false, crisisDistrict: '' };
}
