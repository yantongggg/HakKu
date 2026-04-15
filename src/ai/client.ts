// ──────────────────────────────────────────────────────────────
// AI Client — Frontend wrapper for /api/ai/* backend endpoints
// Every function sends ONLY anonymized data. No PII ever leaves.
// ──────────────────────────────────────────────────────────────

async function post<T = any>(endpoint: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`/api/ai/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`AI endpoint error: ${res.status}`);
  return res.json();
}

// ─── Discovery Agent ───────────────────────────────────────

export interface RankedService {
  serviceId: string;
  score: number;
  reason: string;
}

export async function rankServices(
  tokens: string[],
  history: Array<{ serviceId: string; status: string }>,
  language: string,
): Promise<{ rankings: RankedService[]; summary: string }> {
  return post('rank-services', { tokens, history, language });
}

// ─── Token Explanation Agent ───────────────────────────────

export async function explainToken(
  tokenId: string,
  language: string,
): Promise<{ explanation: string }> {
  return post('explain-token', { tokenId, language });
}

// ─── Benefit Calculator Agent ──────────────────────────────

export async function calculateBenefit(
  serviceId: string,
  tokens: string[],
  language: string,
): Promise<{ amount: string; breakdown: string; explanation: string }> {
  return post('calculate-benefit', { serviceId, tokens, language });
}

// ─── Activation Narration Agent ────────────────────────────

export async function narrateActivation(
  serviceId: string,
  language: string,
): Promise<{ narration: string[] }> {
  return post('narrate-activation', { serviceId, language });
}

// ─── Next Action Advisor ───────────────────────────────────

export async function getNextAction(
  completedServiceId: string,
  tokens: string[],
  activatedServices: string[],
  language: string,
): Promise<{ recommendation: string; serviceId: string; reason: string; benefit: string }> {
  return post('next-action', { completedServiceId, tokens, activatedServices, language });
}

// ─── Application History Insights ──────────────────────────

export async function getHistoryInsights(
  tokens: string[],
  history: Array<{ serviceId: string; status: string; date: string }>,
  language: string,
): Promise<{ insights: string; missedBenefits: string[]; totalSavings: string }> {
  return post('history-insights', { tokens, history, language });
}

// ─── QR Error Explainer ────────────────────────────────────

export async function explainQRError(
  errorType: string,
  language: string,
): Promise<{ explanation: string; suggestion: string }> {
  return post('explain-qr-error', { errorType, language });
}

// ─── Crisis Relief Agent ───────────────────────────────────

export async function getCrisisRelief(
  district: string,
  tokens: string[],
  language: string,
): Promise<{ guidance: string; priorityPrograms: string[]; emergencyContacts: string }> {
  return post('crisis-relief', { district, tokens, language });
}

// ─── General Chat Agent ────────────────────────────────────

export async function chat(
  message: string,
  tokens: string[],
  language: string,
): Promise<{ response: string }> {
  return post('chat', { message, tokens, language });
}

// ─── SET Expiry Predictor ──────────────────────────────────

export async function predictExpiry(
  tokens: string[],
  language: string,
): Promise<{ predictions: Array<{ tokenId: string; urgency: string; advice: string }> }> {
  return post('predict-expiry', { tokens, language });
}
