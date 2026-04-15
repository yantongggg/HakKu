import { useState, useEffect } from 'react';

interface StreamingTextProps {
  lines: string[];
  speed?: number;
  onComplete?: () => void;
  className?: string;
}

/**
 * Typewriter-style streaming text component.
 * Displays lines one by one with a character-by-character reveal effect.
 * Used for ProcessingScreen narration and AI explanations.
 */
export function StreamingText({ lines, speed = 30, onComplete, className = '' }: StreamingTextProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      onComplete?.();
      return;
    }

    const currentLine = lines[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      const timer = setTimeout(() => {
        setCurrentCharIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else {
      // Line complete, add to displayed and move to next
      setDisplayedLines(prev => [...prev, currentLine]);
      setCurrentLineIndex(prev => prev + 1);
      setCurrentCharIndex(0);
    }
  }, [currentLineIndex, currentCharIndex, lines, speed, onComplete]);

  const currentLine = lines[currentLineIndex] || '';
  const partialLine = currentLine.slice(0, currentCharIndex);

  return (
    <div className={`space-y-3 ${className}`}>
      {displayedLines.map((line, i) => (
        <div key={i} className="flex items-start gap-3 rounded-xl bg-white/5 p-4 animate-in fade-in duration-300">
          <span className="mt-0.5 text-green-400">✓</span>
          <span className="text-white/90 text-[15px]">{line}</span>
        </div>
      ))}
      {currentLineIndex < lines.length && (
        <div className="flex items-start gap-3 rounded-xl bg-white/5 p-4 border border-amber-400/30">
          <span className="mt-0.5 animate-pulse text-amber-400">●</span>
          <span className="text-white/90 text-[15px]">
            {partialLine}
            <span className="animate-pulse text-amber-400">|</span>
          </span>
        </div>
      )}
    </div>
  );
}
