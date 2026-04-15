import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, Bot, Loader2, Sparkles, HelpCircle, DollarSign, RefreshCw, ShieldCheck, FileText } from 'lucide-react';
import { chat } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

const WELCOME_MESSAGE = `Assalamualaikum & Welcome! 👋 I'm **HakKu AI**, your personal eligibility assistant.

I'm here to help you understand and maximize your government benefits. Here's what I can do:

🔍 **Explain Your Tokens** — What does "B40", "Student", or "Regional" mean for you?

💰 **Benefit Amounts** — How much can you get from PTPTN, FlySiswa, Bantuan Sara Hidup, etc.

📋 **Find Services** — Discover government programs you already qualify for

🔄 **Renewal Guidance** — How to maintain your B40 status, student eligibility, etc.

🏥 **Healthcare & Crisis** — PeKa B40, MySalam, flood relief (BWI, JKM, NADMA)

📊 **Application Help** — Status of your applications, missed benefits, next steps

🔒 Your data is **100% private** — I only see your anonymous eligibility tokens, never your IC or personal details.

**Try asking me something below!** 👇`;

const QUICK_ACTIONS = [
  { icon: HelpCircle, label: 'What am I eligible for?', query: 'What government services and benefits am I eligible for based on my tokens?' },
  { icon: DollarSign, label: 'How much PTPTN?', query: 'How much PTPTN loan/scholarship can I get as a student?' },
  { icon: RefreshCw, label: 'Renew my B40', query: 'How do I renew or maintain my B40 household eligibility status?' },
  { icon: ShieldCheck, label: 'Explain my tokens', query: 'Explain each of my eligibility tokens — what do they mean and how were they verified?' },
  { icon: FileText, label: 'FlySiswa benefit', query: 'What is the FlySiswa travel benefit and how much discount do I get?' },
  { icon: Sparkles, label: 'Missed benefits?', query: 'Are there any government benefits I might be missing or haven\'t applied for yet?' },
];

function formatMessage(text: string): JSX.Element {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/**
 * Full-screen AI Chatbot overlay.
 * Citizens can ask questions about benefits, eligibility, tokens.
 * Uses only anonymized SET token data — never PII.
 */
export function AIAssistantPanel({ isOpen = false, onClose }: { isOpen?: boolean; onClose?: () => void }) {
  const { session, language } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  async function handleSend(overrideMsg?: string) {
    const userMsg = (overrideMsg || input).trim();
    if (!userMsg || isLoading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const res = await chat(userMsg, session.tokens, language);
      setMessages(prev => [...prev, { role: 'ai', text: res.response }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'ai',
        text: 'I\'m sorry, I\'m having trouble connecting right now. Your eligibility tokens are still secure and verified. Please try again or proceed with the available services.',
      }]);
    } finally {
      setIsLoading(false);
    }
  }

  if (!isOpen) return null;

  const overlay = (
    <div style={{ position: 'fixed', inset: 0, zIndex: 99999, display: 'flex', flexDirection: 'column' }}>
      {/* Full-screen background — matches app gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0a1628 0%, #0d2137 30%, #0a2a3c 60%, #091e2f 100%)' }} />

      {/* Content container */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', width: '100%', maxWidth: '800px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(251,191,36,0.3)' }}>
              <Bot style={{ width: '26px', height: '26px', color: '#1e3a5f' }} />
            </div>
            <div>
              <p style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', margin: 0, fontFamily: 'Arial, sans-serif', letterSpacing: '-0.3px' }}>HakKu AI Assistant</p>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '2px 0 0 0', fontFamily: 'Arial, sans-serif' }}>Powered by Google Gemini • Zero-Trust Privacy</p>
            </div>
          </div>
          <button
            onClick={() => onClose?.()}
            style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          >
            <X style={{ width: '22px', height: '22px', color: '#ffffff' }} />
          </button>
        </div>

        {/* Messages area */}
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '10px' }}>
              {msg.role === 'ai' && (
                <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                  <Bot style={{ width: '20px', height: '20px', color: '#1e3a5f' }} />
                </div>
              )}
              <div
                style={{
                  maxWidth: '75%',
                  borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                  padding: '14px 18px',
                  fontSize: '15px',
                  lineHeight: '1.65',
                  fontFamily: 'Arial, sans-serif',
                  whiteSpace: 'pre-line',
                  ...(msg.role === 'user'
                    ? { background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', color: '#1a1a2e', fontWeight: 500 }
                    : { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: '#e8edf5' }
                  ),
                }}
              >
                {formatMessage(msg.text)}
              </div>
            </div>
          ))}
          {isLoading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Bot style={{ width: '20px', height: '20px', color: '#1e3a5f' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '20px 20px 20px 4px', padding: '14px 18px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Loader2 style={{ width: '18px', height: '18px', color: '#fbbf24', animation: 'spin 1s linear infinite' }} />
                <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', fontFamily: 'Arial, sans-serif' }}>Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick action chips */}
        <div style={{ padding: '0 28px 12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {QUICK_ACTIONS.map(qa => (
            <button
              key={qa.label}
              onClick={() => handleSend(qa.query)}
              disabled={isLoading}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 14px', borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)',
                color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontFamily: 'Arial, sans-serif',
                cursor: isLoading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', opacity: isLoading ? 0.4 : 1,
              }}
              onMouseEnter={e => { if (!isLoading) { e.currentTarget.style.background = 'rgba(251,191,36,0.15)'; e.currentTarget.style.borderColor = 'rgba(251,191,36,0.4)'; e.currentTarget.style.color = '#fbbf24'; } }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
            >
              <qa.icon style={{ width: '14px', height: '14px' }} />
              {qa.label}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div style={{ padding: '16px 28px 24px', borderTop: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)' }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything about your eligibility & benefits..."
              style={{ flex: 1, background: 'transparent', fontSize: '16px', color: '#ffffff', border: 'none', outline: 'none', fontFamily: 'Arial, sans-serif', caretColor: '#fbbf24' }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: (!input.trim() || isLoading) ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: (!input.trim() || isLoading) ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                opacity: (!input.trim() || isLoading) ? 0.4 : 1,
              }}
            >
              <Send style={{ width: '20px', height: '20px', color: (!input.trim() || isLoading) ? 'rgba(255,255,255,0.4)' : '#1e3a5f' }} />
            </button>
          </div>
          <p style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '10px', fontFamily: 'Arial, sans-serif' }}>
            🔒 Privacy: Only anonymous eligibility tokens are shared. No IC, name, or address is ever sent.
          </p>
        </div>
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
}
