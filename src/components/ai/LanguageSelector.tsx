import { useAppContext } from '../../contexts/AppProvider';
import { languageNames, type Language } from '../../data/translations';

/**
 * Language selector — allows citizens to switch between EN, BM, ZH, TA.
 * Compact horizontal radio-button style. Used in WelcomeScreen header.
 */
export function LanguageSelector() {
  const { language, setLanguage } = useAppContext();
  const langs = Object.entries(languageNames) as [Language, string][];

  return (
    <div className="flex items-center gap-2">
      {langs.map(([code, name]) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
            language === code
              ? 'bg-amber-400 text-blue-900 shadow-lg'
              : 'border border-white/20 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
