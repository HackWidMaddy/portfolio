"use client";

import { useEffect, useState } from "react";

const asciiArt = `
░▒▓██████████████▓▒░ ░▒▓██████▓▒░░▒▓███████▓▒░░▒▓███████▓▒░░▒▓█▓▒░░▒▓█▓▒░
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓████████▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░░▒▓██████▓▒░
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓███████▓▒░░▒▓███████▓▒░ ░▒▓█▓▒░
`;

const hackerQuotes = [
  "ACCESS GRANTED",
  "INITIALIZING NEURAL LINK",
  "BREACHING MAINFRAME",
  "EXECUTING PAYLOAD",
  "SYSTEM COMPROMISED",
  "ENTERING THE MATRIX",
  "HACKING THE PLANET",
  "CODE IS POETRY",
  "ZERO DAY DETECTED",
  "MISSION ACCOMPLISHED"
];

export default function ASCIIBanner() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentQuote(prev => (prev + 1) % hackerQuotes.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* ASCII Art */}
      <div className={`font-mono text-green-400 text-xs sm:text-sm transition-all duration-2000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <pre className="whitespace-pre text-center leading-tight">
          {asciiArt}
        </pre>
      </div>
      
      {/* Animated Quote */}
      <div className="text-center mt-4">
        <div className="inline-block">
          <span className="font-mono text-green-400 text-lg sm:text-xl neon-pulse">
            {hackerQuotes[currentQuote]}
          </span>
          <span className="terminal-blink text-green-400 ml-2">█</span>
        </div>
      </div>

      {/* Digital Rain Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-green-400/20 font-mono text-xs"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          >
            {Array.from({ length: 10 }).map((_, j) => (
              <div key={j} className="matrix-char" style={{
                '--fall-duration': `${2 + Math.random() * 3}s`,
                '--fall-delay': `${j * 0.1}s`
              } as React.CSSProperties}>
                {Math.random() > 0.5 ? '1' : '0'}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
