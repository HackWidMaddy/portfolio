"use client";

import { useEffect, useState } from "react";

const loadingMessages = [
  "INITIALIZING NEURAL INTERFACE...",
  "LOADING CYBERPUNK PROTOCOLS...",
  "ESTABLISHING SECURE CONNECTION...",
  "SCANNING FOR VULNERABILITIES...",
  "BREACHING MAINFRAME...",
  "EXECUTING PAYLOAD...",
  "SYSTEM COMPROMISED...",
  "ACCESS GRANTED...",
  "WELCOME TO THE MATRIX..."
];

export default function CyberpunkLoader() {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setIsComplete(true);
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % loadingMessages.length);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  if (isComplete) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(rgba(57, 255, 20, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57, 255, 20, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
        
        {/* Scanning Lines */}
        <div className="absolute inset-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-30"
              style={{
                top: `${20 + i * 20}%`,
                animation: `scan-line 3s linear infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* ASCII Logo */}
        <div className="font-mono text-green-400 text-2xl sm:text-4xl mb-8 neon-pulse">
          HACKWIDMADDY
        </div>

        {/* Loading Message */}
        <div className="font-mono text-green-400 text-sm sm:text-lg mb-6 terminal-blink">
          {loadingMessages[currentMessage]}
        </div>

        {/* Progress Bar */}
        <div className="w-80 max-w-full mx-auto">
          <div className="bg-black/50 border border-green-400/50 rounded-lg p-4">
            {/* Progress Bar Container */}
            <div className="bg-black/30 rounded-full h-4 border border-green-400/30 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded-full transition-all duration-300 relative"
                style={{ width: `${progress}%` }}
              >
                {/* Animated Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
              </div>
            </div>
            
            {/* Progress Text */}
            <div className="flex justify-between items-center mt-2 text-xs font-mono text-green-400">
              <span>PROGRESS</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>
        </div>

        {/* Binary Rain */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-green-400/10 font-mono text-xs"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            >
              {Array.from({ length: 15 }).map((_, j) => (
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
    </div>
  );
}
