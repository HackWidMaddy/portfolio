"use client";

import { useEffect } from "react";

interface HolographicTerminalProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function HolographicTerminal({ title, children, className }: HolographicTerminalProps) {
  useEffect(() => {
    // Component mounted
  }, []);

  return (
    <div className={`relative group ${className}`}>
      {/* Holographic Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-cyan-400 to-green-400 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse" />
      
      {/* Main Terminal */}
      <div className="relative bg-black/80 backdrop-blur-sm rounded-xl border border-green-400/50 shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 border-b border-green-400/30 px-4 py-3 bg-gradient-to-r from-black/50 to-green-900/20">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
          </div>
          <span className="ml-2 font-mono text-green-400 text-sm">{title}</span>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
            <span className="text-xs text-green-400 font-mono">ONLINE</span>
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-4 font-mono text-sm text-white/90 relative">
          {/* Holographic Scan Lines */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/10 to-transparent"
                style={{
                  top: `${i * 5}%`,
                  animation: `scan-line 2s linear infinite`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10">
            {children}
          </div>

          {/* Data Stream Effect */}
          <div className="absolute inset-0 pointer-events-none data-stream" />
        </div>

        {/* Terminal Footer */}
        <div className="border-t border-green-400/30 px-4 py-2 bg-gradient-to-r from-green-900/20 to-black/50">
          <div className="flex items-center justify-between text-xs font-mono text-green-400/70">
            <span>madhav@cyberops:~$</span>
            <span className="terminal-blink">█</span>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400/30 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
