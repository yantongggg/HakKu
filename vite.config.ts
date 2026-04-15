
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { spawn } from 'child_process';

// ──────────────────────────────────────────────────────────────
// AI Gateway — Unified AI proxy for all /api/ai/* endpoints
// Supports: Google Gemini (native), OpenAI-compatible (Z.AI, etc.)
// API key never reaches the browser.
// ──────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are HakKu AI, the intelligent assistant embedded in Malaysia's zero-trust eligibility kiosk platform.

CRITICAL RULES:
1. You ONLY receive anonymized Soulbound Eligibility Tokens (SETs). You NEVER see IC numbers, full names, addresses, or personal data.
2. You explain government benefits in simple, warm, professional language suitable for a public kiosk.
3. You support Bahasa Malaysia (BM), English (EN), Chinese Mandarin (ZH), and Tamil (TA). Respond in the language requested.
4. You ground ALL recommendations in official Malaysian government program rules. NEVER fabricate amounts, deadlines, or eligibility criteria.
5. You are proactive — always suggest the NEXT action a citizen should take.
6. You maintain warm, respectful tone appropriate for government services.
7. Keep responses concise (under 200 words) for kiosk readability.
8. When asked about crisis/flood relief, prioritize safety and immediate assistance.
9. Reference actual Malaysian agencies: MOHE, KKM, JKM, DOSM, LHDN, MOT, Prasarana.
10. When asked to return JSON, return ONLY valid JSON. No markdown fences, no extra text.`;

function createAIGatewayPlugin() {
  let API_KEY = '';
  let API_BASE_URL = '';
  let MODEL = 'gemini-2.0-flash';

  /**
   * Unified AI call — auto-detects Gemini vs OpenAI format based on API_BASE_URL.
   * If API_BASE_URL is set → OpenAI-compatible (Z.AI, OpenRouter, etc.)
   * If not → Google Gemini REST API
   */
  async function callAI(userPrompt: string, systemOverride?: string): Promise<string> {
    const systemMsg = systemOverride || SYSTEM_PROMPT;

    if (API_BASE_URL) {
      // ── OpenAI-compatible format (Z.AI, OpenRouter, etc.) ──
      const url = `${API_BASE_URL.replace(/\/+$/, '')}/chat/completions`;
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`,
          },
          body: JSON.stringify({
            model: MODEL,
            messages: [
              { role: 'system', content: systemMsg },
              { role: 'user', content: userPrompt },
            ],
            temperature: 0.7,
            max_tokens: 1024,
          }),
        });
        if (!response.ok) {
          const errText = await response.text().catch(() => '');
          console.error(`[AI Gateway] API error ${response.status}:`, errText);
          throw new Error(`AI API ${response.status}`);
        }
        const data = await response.json();
        return data.choices?.[0]?.message?.content || '';
      } catch (e) {
        console.error('[AI Gateway] OpenAI-compatible call failed:', e);
        return '';
      }
    } else {
      // ── Google Gemini REST format ──
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemMsg }] },
            contents: [{ parts: [{ text: userPrompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
          }),
        });
        if (!response.ok) throw new Error(`Gemini ${response.status}`);
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } catch (e) {
        console.error('[AI Gateway] Gemini call failed:', e);
        return '';
      }
    }
  }

  /** Try to parse JSON from AI response (handles markdown fences, extra text) */
  function tryParseJSON(raw: string): any | null {
    if (!raw) return null;
    // Strip markdown fences
    let cleaned = raw.replace(/```json?\s*/gi, '').replace(/```/g, '').trim();
    // Try direct parse
    try { return JSON.parse(cleaned); } catch {}
    // Try extracting first JSON object/array
    const objMatch = cleaned.match(/\{[\s\S]*\}/);
    if (objMatch) { try { return JSON.parse(objMatch[0]); } catch {} }
    const arrMatch = cleaned.match(/\[[\s\S]*\]/);
    if (arrMatch) { try { return JSON.parse(arrMatch[0]); } catch {} }
    return null;
  }

  function parseBody(req: any): Promise<any> {
    return new Promise((resolve) => {
      let body = '';
      req.on('data', (chunk: any) => { body += chunk.toString(); });
      req.on('end', () => {
        try { resolve(JSON.parse(body)); } catch { resolve({}); }
      });
    });
  }

  function sendJSON(res: any, data: any) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  }

  const langLabel: Record<string, string> = {
    en: 'English', bm: 'Bahasa Malaysia', zh: 'Chinese Mandarin', ta: 'Tamil',
  };

  return {
    name: 'ai-gateway',
    configResolved(config: any) {
      const env = loadEnv('development', config.root, '');
      // Priority: AI_* vars > GEMINI_* vars (backward compatible)
      API_KEY = env.AI_API_KEY || env.GEMINI_API_KEY || process.env.AI_API_KEY || process.env.GEMINI_API_KEY || '';
      API_BASE_URL = env.AI_BASE_URL || process.env.AI_BASE_URL || '';
      MODEL = env.AI_MODEL || env.GEMINI_MODEL || process.env.AI_MODEL || process.env.GEMINI_MODEL || 'gemini-2.0-flash';
      if (!API_KEY) {
        console.warn('[AI Gateway] No AI_API_KEY or GEMINI_API_KEY found — AI endpoints will return error responses.');
      } else {
        const mode = API_BASE_URL ? `OpenAI-compatible (${API_BASE_URL})` : 'Google Gemini';
        console.log(`[AI Gateway] Configured: ${mode}, model: ${MODEL}`);
      }
    },
    configureServer(server: any) {

      // ── /api/ai/set-key — Runtime API key override (Judge Demo) ──
      server.middlewares.use('/api/ai/set-key', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { apiKey } = await parseBody(req);
        if (apiKey && typeof apiKey === 'string' && apiKey.length > 10) {
          API_KEY = apiKey;
          // Keep existing BASE_URL and MODEL — judge key uses same provider
          console.log('[AI Gateway] API key updated via Judge Demo mode');
          sendJSON(res, { success: true });
        } else {
          res.statusCode = 400;
          sendJSON(res, { error: 'Invalid API key' });
        }
      });

      // ── /api/ai/rank-services ────────────────────────────
      server.middlewares.use('/api/ai/rank-services', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { tokens = [], history = [], language = 'en' } = await parseBody(req);
        const prompt = `A citizen has these verified eligibility tokens: ${tokens.join(', ')}.
Their application history: ${JSON.stringify(history)}.
Based on Malaysian government benefit programs, rank the most relevant services they should apply for next.
Consider urgency, benefit amount, approval likelihood, and what they haven't applied for yet.
Respond in ${langLabel[language] || 'English'}.
Return JSON format: { "rankings": [{"serviceId": "...", "score": 0-100, "reason": "..."}], "summary": "..." }
Service IDs available: student-grant, transport-subsidy, healthcare-benefit, senior-care, digital-access, food-assistance, flysiswa, ptptn, jpa, str.
Return ONLY valid JSON, no markdown fences.`;

        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.rankings) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { rankings: [], summary: raw });
        } else {
          res.statusCode = 503;
          sendJSON(res, { error: 'AI service unavailable. Please check your API configuration.' });
        }
      });

      // ── /api/ai/explain-token ────────────────────────────
      server.middlewares.use('/api/ai/explain-token', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { tokenId, language = 'en' } = await parseBody(req);
        const tokenInfo: Record<string, string> = {
          student: 'Student Status token — issued by MOHE, verified through university enrolment records and MyDigital ID. Confirms active enrollment at a recognized institution. Valid until graduation or December 2026.',
          b40: 'B40 Household Eligibility token — issued by DOSM + LHDN, verified through income tax records and national household registry. Confirms household income in bottom 40% bracket. Valid 18 July 2025 – 17 July 2026.',
          regional: 'Regional Eligibility token — issued by JPN, verified through MyKad address records. Confirms registered address in eligible region (Sabah/Sarawak/designated rural area).',
          senior: 'Senior Citizen Status token — issued by JPN + Welfare Department, verified through IC birth date. Confirms citizen aged 60 and above. Permanent validity.',
        };
        const prompt = `Explain this eligibility token to a citizen in simple, reassuring language.
Token type: ${tokenId}
Facts: ${tokenInfo[tokenId] || 'Government-verified eligibility token.'}
Explain: what it means, how it was verified, why it matters for accessing services.
Respond in ${langLabel[language] || 'English'}.
Keep it under 100 words.`;
        const result = await callAI(prompt);
        sendJSON(res, { explanation: result || `Your ${tokenId} token has been cryptographically verified. Please check AI configuration if this seems limited.` });
      });

      // ── /api/ai/calculate-benefit ────────────────────────
      server.middlewares.use('/api/ai/calculate-benefit', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { serviceId, tokens = [], language = 'en' } = await parseBody(req);
        const benefitData: Record<string, { amount: string; breakdown: string }> = {
          'student-grant': { amount: 'RM 300.00', breakdown: 'One-off grant for undergraduate students from B40 households. Credited to linked bank account within 14 working days.' },
          'transport-subsidy': { amount: 'RM 50/month', breakdown: 'My50 unlimited travel pass for Prasarana services (LRT, MRT, Monorail, RapidKL buses). 50% KTM Komuter concession.' },
          'healthcare-benefit': { amount: 'RM 75/year', breakdown: 'Annual allocation for registered private clinics under Skim Perubatan Madani. Covers consultation, medication, lab tests.' },
          'digital-access': { amount: 'RM 600 (device) + Free WiFi', breakdown: 'Subsidized laptop/tablet and JENDELA WiFi access for B40 students.' },
          'food-assistance': { amount: 'RM 100/month', breakdown: 'Monthly food voucher through Agro Madani program at participating stores.' },
          'flysiswa': { amount: 'RM 300 (flight subsidy)', breakdown: 'Domestic flight subsidy for students from East Malaysia studying in Peninsular Malaysia.' },
          'ptptn': { amount: 'Up to 100% exemption', breakdown: 'First-class honours graduates: full loan exemption. Second-class upper: 50%. B40 deferment available.' },
          'jpa': { amount: 'Full scholarship', breakdown: 'JPA scholarship covering tuition, living allowance, and placement for top-performing B40 students.' },
          'str': { amount: 'RM 200/month', breakdown: 'Sumbangan Tunai Rahmah monthly cash transfer for eligible B40 households.' },
        };
        const data = benefitData[serviceId] || { amount: 'Varies', breakdown: 'Contact the issuing agency for details.' };
        const prompt = `A citizen with tokens [${tokens.join(', ')}] wants to know their estimated benefit for "${serviceId}".
Official data: ${data.amount} — ${data.breakdown}
Provide a brief, encouraging explanation of this benefit and any tips to maximize it.
Respond in ${langLabel[language] || 'English'}.
Return JSON: { "amount": "...", "breakdown": "...", "explanation": "..." }
Return ONLY valid JSON, no markdown.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.amount) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { ...data, explanation: raw });
        } else {
          sendJSON(res, { ...data, explanation: `You qualify for ${data.amount}. ${data.breakdown}` });
        }
      });

      // ── /api/ai/narrate-activation ───────────────────────
      server.middlewares.use('/api/ai/narrate-activation', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { serviceId, language = 'en' } = await parseBody(req);
        const prompt = `Generate a brief, reassuring narration for activating the "${serviceId}" government benefit service.
The narration should have exactly 4 steps, each one sentence.
Step 1: Verifying eligibility tokens
Step 2: Connecting to government system
Step 3: Submitting application securely
Step 4: Confirmation and reference number
Make it warm and reassuring. Respond in ${langLabel[language] || 'English'}.
Return JSON: { "narration": ["step1 text", "step2 text", "step3 text", "step4 text"] }
Return ONLY valid JSON, no markdown.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.narration?.length) {
          sendJSON(res, parsed);
        } else {
          sendJSON(res, {
            narration: raw ? raw.split('\n').filter((l: string) => l.trim()).slice(0, 4) : [
              'Verifying your eligibility tokens...',
              'Connecting to government system...',
              'Submitting your application securely...',
              'Application confirmed!',
            ],
          });
        }
      });

      // ── /api/ai/next-action ──────────────────────────────
      server.middlewares.use('/api/ai/next-action', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { completedServiceId, tokens = [], activatedServices = [], language = 'en' } = await parseBody(req);
        const prompt = `A citizen just activated "${completedServiceId}". They have tokens: [${tokens.join(', ')}].
Already activated: [${activatedServices.join(', ')}].
What should they do next? Suggest ONE specific service and explain why.
Be encouraging and specific. Respond in ${langLabel[language] || 'English'}.
Return JSON: { "recommendation": "...", "serviceId": "...", "reason": "...", "benefit": "..." }
Return ONLY valid JSON.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.serviceId) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { recommendation: raw, serviceId: '', reason: '', benefit: '' });
        } else {
          res.statusCode = 503;
          sendJSON(res, { error: 'AI service unavailable.' });
        }
      });

      // ── /api/ai/history-insights ─────────────────────────
      server.middlewares.use('/api/ai/history-insights', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { tokens = [], history = [], language = 'en' } = await parseBody(req);
        const prompt = `Analyze this citizen's application history and suggest missed benefits.
Tokens: [${tokens.join(', ')}]. History: ${JSON.stringify(history)}.
Identify benefits they qualify for but haven't applied to. Estimate potential annual savings.
Respond in ${langLabel[language] || 'English'}.
Return JSON: { "insights": "summary text", "missedBenefits": ["benefit1", "benefit2"], "totalSavings": "RM X,XXX" }
Return ONLY valid JSON.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.insights) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { insights: raw, missedBenefits: [], totalSavings: 'N/A' });
        } else {
          res.statusCode = 503;
          sendJSON(res, { error: 'AI service unavailable.' });
        }
      });

      // ── /api/ai/explain-qr-error ─────────────────────────
      server.middlewares.use('/api/ai/explain-qr-error', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { errorType, language = 'en' } = await parseBody(req);
        const prompt = `A citizen encountered a QR code error on the HakKu kiosk.
Error type: ${errorType}
Explain why this happened in simple, non-technical language and give a clear instruction to fix it.
Be reassuring — this is likely an elderly or first-time user.
Respond in ${langLabel[language] || 'English'}.
Return JSON: { "explanation": "...", "suggestion": "..." }
Return ONLY valid JSON.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.explanation) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { explanation: raw, suggestion: 'Please try scanning again or ask a kiosk assistant for help.' });
        } else {
          sendJSON(res, { explanation: 'QR scan issue detected.', suggestion: 'Please generate a fresh QR in your MyDigital ID app and try again.' });
        }
      });

      // ── /api/ai/crisis-relief ────────────────────────────
      server.middlewares.use('/api/ai/crisis-relief', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { district, tokens = [], language = 'en' } = await parseBody(req);
        const prompt = `A citizen in ${district || 'an affected area'} needs flood/disaster relief information.
Their eligibility tokens: [${tokens.join(', ')}].
List the most relevant relief programs from Malaysian agencies (JKM, NADMA, KKM).
Include: BWI flood aid (RM1,000+), JKM emergency cash, evacuation centres (PPS), mobile health clinics, food distribution, home repair fund.
Prioritize immediate safety. Respond in ${langLabel[language] || 'English'}.
Return JSON: { "guidance": "...", "priorityPrograms": ["program1", "program2"], "emergencyContacts": "..." }
Return ONLY valid JSON.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.guidance) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { guidance: raw, priorityPrograms: [], emergencyContacts: 'Emergency: 999 | JKM: 1-800-22-8000' });
        } else {
          sendJSON(res, {
            guidance: 'For immediate danger call 999. For flood relief contact JKM at 1-800-22-8000.',
            priorityPrograms: ['BWI Flood Aid', 'JKM Emergency Cash', 'PPS Evacuation Centre'],
            emergencyContacts: 'Emergency: 999 | JKM: 1-800-22-8000 | NADMA: 03-8064 2400',
          });
        }
      });

      // ── /api/ai/chat ─────────────────────────────────────
      server.middlewares.use('/api/ai/chat', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { message, tokens = [], language = 'en' } = await parseBody(req);
        const prompt = `Citizen question: "${message}"
Their eligibility tokens: [${tokens.join(', ')}].

GROUNDED BENEFIT DATA (use these EXACT amounts when answering):
- Bantuan Sara Hidup (BSH/BPR): RM 2,500/year for B40 household, RM 600 single individual
- Sumbangan Tunai Rahmah (STR): RM 200/month for B40 households
- PTPTN: Loan up to RM 64,000 for degree. First-class honours = 100% exemption, 2nd upper = 50%
- FlySiswa: RM 300 flight subsidy for East Malaysia students studying in Peninsular
- JPA Scholarship: Full tuition + RM 1,500/month living allowance for top B40 students
- Student Grant: RM 300 one-off grant for B40 undergraduate students
- My50 Transport Pass: RM 50/month unlimited Prasarana travel (LRT, MRT, bus)
- KTM Komuter: 50% student concession
- PeKa B40: Free health screening + RM 500/year medical benefit
- MySalam: Free takaful coverage (RM 8,000 critical illness + RM 50/day hospitalization)
- Skim Perubatan Madani: RM 75/year at private clinics
- JENDELA WiFi: Free WiFi for B40 areas
- Student Device Subsidy: RM 600 laptop/tablet for B40 students
- Agro Madani: RM 100/month food voucher
- Menu Rahmah: RM 5 meals at participating restaurants
- JKM Single Parent Aid: RM 350/month for single parents
- Childcare Subsidy (TASKA): RM 180/month for working B40 parents
- Bantuan Wanita Indonesia (BWI) Flood: RM 1,000 immediate + RM 500 repair

Answer with SPECIFIC amounts from the data above. Be helpful, warm, concise.
Respond in ${langLabel[language] || 'English'}.
Keep response under 200 words.`;
        const result = await callAI(prompt);
        if (result) {
          sendJSON(res, { response: result });
        } else {
          sendJSON(res, { response: 'I\'m having trouble connecting to the AI service. Please try again in a moment, or proceed with the available services on screen.' });
        }
      });

      // ── /api/ai/predict-expiry ───────────────────────────
      server.middlewares.use('/api/ai/predict-expiry', async (req: any, res: any) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const { tokens = [], language = 'en' } = await parseBody(req);
        const prompt = `For each of these eligibility tokens, advise when they expire and what the citizen should do.
Tokens: [${tokens.join(', ')}].
Include renewal steps and urgency level (low/medium/high).
Respond in ${langLabel[language] || 'English'}.
Return JSON: { "predictions": [{"tokenId": "...", "urgency": "low|medium|high", "advice": "..."}] }
Return ONLY valid JSON.`;
        const raw = await callAI(prompt);
        const parsed = tryParseJSON(raw);
        if (parsed?.predictions) {
          sendJSON(res, parsed);
        } else if (raw) {
          sendJSON(res, { predictions: [{ tokenId: 'general', urgency: 'medium', advice: raw }] });
        } else {
          res.statusCode = 503;
          sendJSON(res, { error: 'AI service unavailable.' });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    createAIGatewayPlugin(),
    {
      name: 'mykad-runner',
      configureServer(server) {
        server.middlewares.use('/run/read-mykad', async (req, res) => {
          const scriptPath = path.resolve(__dirname, './src/backend/read_mykad.py');
          const pythonCmd = 'python';
          const child = spawn(pythonCmd, [scriptPath, '--json'], {
            cwd: path.resolve(__dirname),
          });
          let out = '';
          let err = '';
          child.stdout.on('data', (d) => (out += d.toString()));
          child.stderr.on('data', (d) => (err += d.toString()));
          child.on('close', (code) => {
            if (code !== 0) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err || 'Failed to run Python script' }));
            } else {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              try {
                JSON.parse(out);
                res.end(out);
              } catch {
                res.end(JSON.stringify({ error: 'Invalid JSON output', raw: out }));
              }
            }
          });
        });

        // New endpoint for QKD Demo (Generate + Verify Token)
        server.middlewares.use('/run/qkd-demo', async (req, res) => {
          const genScript = path.resolve(__dirname, './src/backend/generate-token.js');
          const verScript = path.resolve(__dirname, './src/backend/verify-token.js');
          
          let fullLog = "";
          
          // 1. Run generate-token.js
          const genChild = spawn('node', [genScript], { cwd: path.resolve(__dirname) });
          
          let genOut = "";
          let genErr = "";
          
          genChild.stdout.on('data', (d) => {
             const s = d.toString();
             genOut += s;
             fullLog += s;
          });
          genChild.stderr.on('data', (d) => {
             const s = d.toString();
             genErr += s;
             fullLog += s;
          });
          
          genChild.on('close', (code) => {
            if (code !== 0) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ output: fullLog, error: genErr || 'Generate token failed' }));
              return;
            }
            
            // Extract Token and Key
            // Regex based on generate-token.js output format
            // ...
            // console.log("FINAL GENERATED TOKEN (Copy this for verification):");
            // console.log("==================================================");
            // console.log(obfuscatedToken);
            // ...
            // console.log(`Key: ${SECRET_KEY}`);
            
            const tokenMatch = genOut.match(/FINAL GENERATED TOKEN \(Copy this for verification\):\s*=+\s*([\s\S]*?)\s*=+/);
            const keyMatch = genOut.match(/Key:\s*([a-f0-9]+)/i);
            
            if (!tokenMatch || !keyMatch) {
               fullLog += "\n[ERROR] Could not parse Token or Key from output.\n";
               res.statusCode = 200; 
               res.setHeader('Content-Type', 'application/json');
               res.end(JSON.stringify({ output: fullLog }));
               return;
            }
            
            const token = tokenMatch[1].trim();
            const key = keyMatch[1].trim();
            
            fullLog += "\n\n=== AUTOMATED VERIFICATION ===\n";
            
            // 2. Run verify-token.js
            const verChild = spawn('node', [verScript, token, key], { cwd: path.resolve(__dirname) });
            
            verChild.stdout.on('data', (d) => fullLog += d.toString());
            verChild.stderr.on('data', (d) => fullLog += d.toString());
            
            verChild.on('close', () => {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ output: fullLog }));
            });
          });
        });

        // Endpoint: Generate Steganographic QR Code
        server.middlewares.use('/run/generate-qr', async (req, res) => {
          const scriptPath = path.resolve(__dirname, './src/backend/generate-qr.js');
          const outputPath = path.resolve(__dirname, './qr.png');
          const child = spawn('node', [scriptPath, outputPath], {
            cwd: path.resolve(__dirname),
          });
          let out = '';
          let err = '';
          child.stdout.on('data', (d: Buffer) => (out += d.toString()));
          child.stderr.on('data', (d: Buffer) => (err += d.toString()));
          child.on('close', (code: number) => {
            if (code !== 0) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err || 'QR generation failed', output: out }));
              return;
            }
            // Parse timestamp and tag from output
            const tsMatch = out.match(/timestamp:\s*(\d+)/);
            const tagMatch = out.match(/tag:\s*([a-f0-9]+)/i);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
              success: true,
              output: out,
              timestamp: tsMatch ? tsMatch[1] : null,
              tag: tagMatch ? tagMatch[1] : null,
            }));
          });
        });

        // Endpoint: Serve generated QR image
        server.middlewares.use('/run/qr-image', async (req, res) => {
          const filePath = path.resolve(__dirname, './qr.png');
          const fs = await import('fs');
          if (!fs.existsSync(filePath)) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'QR not generated yet. Call /run/generate-qr first.' }));
            return;
          }
          const data = fs.readFileSync(filePath);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'image/png');
          res.setHeader('Cache-Control', 'no-store');
          res.end(data);
        });
      },
    },
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
        'vaul@1.1.2': 'vaul',
        'sonner@2.0.3': 'sonner',
        'recharts@2.15.2': 'recharts',
        'react-resizable-panels@2.1.7': 'react-resizable-panels',
        'react-hook-form@7.55.0': 'react-hook-form',
        'react-day-picker@8.10.1': 'react-day-picker',
        'next-themes@0.4.6': 'next-themes',
        'lucide-react@0.487.0': 'lucide-react',
        'input-otp@1.4.2': 'input-otp',
        'figma:asset/df2f6be404215777d6a9ff32bce3eee7cf6f3052.png': path.resolve(__dirname, './src/assets/df2f6be404215777d6a9ff32bce3eee7cf6f3052.png'),
        'figma:asset/b31e750f75fab698b65b97888c8e434c1c1b8a3c.png': path.resolve(__dirname, './src/assets/b31e750f75fab698b65b97888c8e434c1c1b8a3c.png'),
        'figma:asset/3936b9e473140f3afbf98f86e902e706ecff89d1.png': path.resolve(__dirname, './src/assets/3936b9e473140f3afbf98f86e902e706ecff89d1.png'),
        'embla-carousel-react@8.6.0': 'embla-carousel-react',
        'cmdk@1.1.1': 'cmdk',
        'class-variance-authority@0.7.1': 'class-variance-authority',
        '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
        '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
        '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
        '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
        '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
        '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
        '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
        '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
        '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
        '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
        '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
        '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
        '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
        '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
        '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
        '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
        '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
        '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
        '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
        '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
        '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
        '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
        '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
        '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
        '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
        '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',
        '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
