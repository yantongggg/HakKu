import type { LoginMethod } from '../App';
import { useAppContext } from '../contexts/AppProvider';
import { useState } from 'react';
import { JudgeDemoModal } from './JudgeDemoModal';

// HakKu Logo — Shield with person, heart, leaves, sparkles + wordmark
function HakKuLogo({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield outline */}
      <path d="M30 18C30 18 55 8 62 8C69 8 94 18 94 18V65C94 65 82 90 62 102C42 90 30 65 30 65V18Z" 
            stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      
      {/* Person head */}
      <circle cx="62" cy="32" r="7" stroke="white" strokeWidth="2" fill="none"/>
      
      {/* Heart / diamond shape */}
      <path d="M55 55C55 55 54 48 58 46C60 45 62 47 62 47C62 47 64 45 66 46C70 48 69 55 69 55L62 68L55 55Z" 
            stroke="white" strokeWidth="2" strokeLinejoin="round" fill="none"/>
      
      {/* Left leaf branch */}
      <path d="M38 72C38 72 44 62 50 58" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <path d="M42 64C42 64 38 60 40 55" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M45 59C45 59 40 58 39 53" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M48 55C48 55 44 52 44 48" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      
      {/* Right leaf branch */}
      <path d="M86 72C86 72 80 62 74 58" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <path d="M82 64C82 64 86 60 84 55" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M79 59C79 59 84 58 85 53" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M76 55C76 55 80 52 80 48" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      
      {/* Sparkle stars — upper right of shield */}
      {/* Large sparkle */}
      <path d="M92 12L93.5 8L95 12L99 13.5L95 15L93.5 19L92 15L88 13.5Z" fill="white"/>
      {/* Medium sparkle */}
      <path d="M100 5L101 2.5L102 5L104.5 6L102 7L101 9.5L100 7L97.5 6Z" fill="white"/>
      {/* Small sparkle */}
      <path d="M104 14L104.8 12L105.6 14L107.5 14.8L105.6 15.6L104.8 17.5L104 15.6L102 14.8Z" fill="white"/>
      
      {/* "HakKu" wordmark */}
      <text x="125" y="75" fontFamily="system-ui, -apple-system, sans-serif" fontSize="52" fontWeight="800" fill="white" letterSpacing="-1">
        HakKu
      </text>
    </svg>
  );
}

interface WelcomeScreenProps {
  onLoginStart: (method: LoginMethod) => void;
  onNavigate?: (screen: Screen) => void;
}

// QR Code Icon - Simplified and Bold
function QRIcon() {
  return (
    <div className="h-[56px] overflow-clip relative shrink-0 w-[56px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 56">
        {/* Top-left corner square */}
        <rect x="4" y="4" width="20" height="20" stroke="#FDB022" strokeWidth="6" fill="none" rx="2" />
        <rect x="10" y="10" width="8" height="8" fill="#FDB022" rx="1" />
        
        {/* Top-right corner square */}
        <rect x="32" y="4" width="20" height="20" stroke="#FDB022" strokeWidth="6" fill="none" rx="2" />
        <rect x="38" y="10" width="8" height="8" fill="#FDB022" rx="1" />
        
        {/* Bottom-left corner square */}
        <rect x="4" y="32" width="20" height="20" stroke="#FDB022" strokeWidth="6" fill="none" rx="2" />
        <rect x="10" y="38" width="8" height="8" fill="#FDB022" rx="1" />
        
        {/* Bottom-right simplified dots */}
        <rect x="34" y="34" width="7" height="7" fill="#FDB022" rx="1" />
        <rect x="45" y="34" width="7" height="7" fill="#FDB022" rx="1" />
        <rect x="34" y="45" width="7" height="7" fill="#FDB022" rx="1" />
        <rect x="45" y="45" width="7" height="7" fill="#FDB022" rx="1" />
      </svg>
    </div>
  );
}

// Card Icon (MyKad) - Simplified and Bold
function CardIcon() {
  return (
    <div className="h-[56px] overflow-clip relative shrink-0 w-[56px] bg-[rgba(255,234,176,0)]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 56">
        {/* Card outline - bold and rounded */}
        <rect x="6" y="14" width="44" height="28" stroke="#FDB022" strokeWidth="6" fill="none" rx="4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Chip representation */}
        <rect x="12" y="22" width="10" height="8" fill="#FDB022" rx="1.5" />
        {/* Card stripe */}
        <line x1="6" y1="26" x2="50" y2="26" stroke="#FDB022" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// Lock Icon (Powered by) - Pixel Perfect
function LockIcon() {
  return (
    <div className="h-[18px] overflow-clip relative shrink-0 w-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        {/* Lock body */}
        <rect x="4" y="8" width="10" height="7" stroke="white" strokeWidth="1.5" fill="none" rx="1.5" strokeOpacity="0.65" />
        {/* Lock shackle */}
        <path d="M6 8V5.5C6 3.567 7.343 2 9 2C10.657 2 12 3.567 12 5.5V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65" />
        {/* Lock dot */}
        <circle cx="9" cy="11.5" r="1" fill="white" fillOpacity="0.65" />
      </svg>
    </div>
  );
}

export function WelcomeScreen({ onLoginStart, onNavigate }: WelcomeScreenProps) {
  const { setSession } = useAppContext();
  const [showDemoModal, setShowDemoModal] = useState(false);

  const handleEnterDemo = () => {
    setShowDemoModal(false);
    // Skip auth, go straight to eligibility wallet with pre-loaded test citizen
    onNavigate?.('eligibility-wallet');
  };

  return (
    <>
    <div className="flex flex-col items-center justify-between min-h-screen w-full px-12 py-8" data-name="WelcomeScreen">
      {/* Top spacer */}
      <div />

      {/* Center Content */}
      <div className="flex flex-col items-center gap-6 w-full max-w-[920px] -mt-4">
        {/* Logo — double-click for Judge Demo */}
        <div className="cursor-pointer" onDoubleClick={() => setShowDemoModal(true)}>
          <HakKuLogo className="h-[80px] w-auto" />
        </div>

        {/* Tagline */}
        <p className="text-[15px] font-semibold text-white/70 tracking-wide">
          Stop applying. Start receiving.
        </p>

        {/* Main Glass Card */}
        <div className="w-full rounded-[24px] border border-white/15 bg-black/30 backdrop-blur-sm shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] p-10 pt-12 pb-12 flex flex-col items-center gap-8">
          {/* Welcome Heading */}
          <div className="text-center">
            <h1 className="text-[38px] font-black text-white leading-tight">Welcome to HakKu</h1>
            <p className="text-[17px] text-white/60 mt-2">Access public services securely using your national ID</p>
          </div>

          {/* Login Buttons */}
          <div className="grid grid-cols-2 gap-8 w-full max-w-[780px]">
            {/* Insert MyKad */}
            <button
              onClick={() => onLoginStart('mykad')}
              className="bg-white/10 border border-white/15 rounded-2xl p-8 flex flex-col items-center gap-5 transition-all duration-300 hover:scale-[1.03] hover:bg-white/15 hover:border-white/25 cursor-pointer group"
            >
              <div className="bg-white rounded-full size-[80px] flex items-center justify-center shadow-lg group-hover:shadow-amber-400/20">
                <CardIcon />
              </div>
              <div className="text-center">
                <p className="text-[24px] font-bold text-white mb-1">Insert MyKad</p>
                <p className="text-[15px] text-sky-200/80">Insert MyKad into kiosk</p>
              </div>
            </button>

            {/* Scan QR */}
            <button
              onClick={() => onLoginStart('qr')}
              className="bg-white/10 border border-white/15 rounded-2xl p-8 flex flex-col items-center gap-5 transition-all duration-300 hover:scale-[1.03] hover:bg-white/15 hover:border-white/25 cursor-pointer group"
            >
              <div className="bg-white rounded-full size-[80px] flex items-center justify-center shadow-lg group-hover:shadow-amber-400/20">
                <QRIcon />
              </div>
              <div className="text-center">
                <p className="text-[24px] font-bold text-white mb-1">Scan MyDigital ID QR</p>
                <p className="text-[15px] text-sky-200/80">Open MyDigital ID app and scan</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar — Powered by */}
      <div className="w-full flex items-center justify-center mt-4">
        <div className="flex items-center gap-2">
          <LockIcon />
          <p className="text-[13px] text-white/50">Powered by MyDigital ID</p>
        </div>
      </div>
    </div>

    <JudgeDemoModal open={showDemoModal} onClose={() => setShowDemoModal(false)} onEnterDemo={handleEnterDemo} />
    </>
  );
}