"use client";

import { useState, useEffect } from "react";

export default function KaliLoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing Kali Linux...");
  const [isComplete, setIsComplete] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [matrixElements, setMatrixElements] = useState<Array<{
    left: string;
    top: string;
    animationDelay: string;
    animationDuration: string;
    char: string;
  }>>([]);
  const [binaryElements, setBinaryElements] = useState<Array<{
    left: string;
    top: string;
    animationDelay: string;
    animationDuration: string;
    char: string;
  }>>([]);

  const loadingMessages = [
    "Loading Linux kernel 6.1.0-kali9-amd64...",
    "Mounting /dev/sda1 on /boot...",
    "Starting systemd-udevd...",
    "Loading kernel modules...",
    "Starting NetworkManager...",
    "Starting SSH service...",
    "Loading penetration testing tools...",
    "Initializing Metasploit framework...",
    "Starting Xfce desktop environment...",
    "Loading user profile: madhav...",
    "Establishing secure connections...",
    "Kali Linux ready for operation..."
  ];

  useEffect(() => {
    // Set client-side flag
    setIsClient(true);

    // Generate matrix elements only on client side
    const matrix = Array.from({ length: 100 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 3}s`,
      char: String.fromCharCode(0x30A0 + Math.random() * 96)
    }));
    setMatrixElements(matrix);

    // Generate binary elements only on client side
    const binary = Array.from({ length: 30 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${3 + Math.random() * 2}s`,
      char: Math.random() > 0.5 ? '1' : '0'
    }));
    setBinaryElements(binary);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsComplete(true);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    const textInterval = setInterval(() => {
      setLoadingText(prev => {
        const currentIndex = loadingMessages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        return loadingMessages[nextIndex];
      });
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
      {/* Matrix-style background */}
      <div className="absolute inset-0 overflow-hidden">
        {isClient && matrixElements.map((element, i) => (
          <div
            key={i}
            className="absolute text-green-400/10 font-mono text-xs"
            style={{
              left: element.left,
              top: element.top,
              animationDelay: element.animationDelay,
              animationDuration: element.animationDuration,
              animation: 'matrix-rain linear infinite'
            }}
          >
            {element.char}
          </div>
        ))}
      </div>

      {/* Binary Rain */}
      <div className="absolute inset-0 overflow-hidden">
        {isClient && binaryElements.map((element, i) => (
          <div
            key={`binary-${i}`}
            className="absolute text-green-400/20 font-mono text-sm"
            style={{
              left: element.left,
              top: element.top,
              animationDelay: element.animationDelay,
              animationDuration: element.animationDuration,
              animation: 'matrix-rain linear infinite'
            }}
          >
            {element.char}
          </div>
        ))}
      </div>

      {/* Kali Linux Logo */}
      <div className="relative z-10 mb-8">
        <div className="text-center">
          <div className="text-6xl md:text-8xl font-bold text-red-500 mb-4 animate-pulse relative">
            <span className="glitch-text">K</span>
            <span className="glitch-text glitch-text-1">K</span>
            <span className="glitch-text glitch-text-2">K</span>
          </div>
          <div className="text-green-400 font-mono text-lg md:text-xl animate-fadeIn">
            Kali Linux 2024.1
          </div>
          <div className="text-gray-400 font-mono text-sm">
            Penetration Testing Distribution
          </div>
          <div className="text-yellow-400 font-mono text-xs mt-2">
            madhav@kali:~$ whoami
          </div>
        </div>
      </div>

      {/* Loading Progress */}
      <div className="relative z-10 w-80 md:w-96 mb-8">
        <div className="bg-gray-800 rounded-full h-3 overflow-hidden border border-gray-600">
          <div 
            className="h-full bg-gradient-to-r from-red-500 via-orange-500 to-green-500 transition-all duration-200 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>
        <div className="text-center mt-2">
          <span className="text-green-400 font-mono text-sm">{progress}%</span>
        </div>
      </div>

      {/* Loading Text */}
      <div className="relative z-10 text-center mb-8">
        <div className="text-green-400 font-mono text-sm md:text-base mb-2">
          {loadingText}
        </div>
        <div className="flex items-center justify-center space-x-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>

      {/* System Info */}
      <div className="relative z-10 text-center">
        <div className="text-gray-400 font-mono text-xs space-y-1">
          <div>madhav@kali:~$ systemctl status kali-desktop</div>
          <div className="text-green-400">● kali-desktop.service - Kali Linux Desktop Environment</div>
          <div className="text-green-400">   Active: active (running) since {isClient ? new Date().toLocaleString() : 'Loading...'}</div>
          <div className="text-green-400">   Loaded: loaded (/etc/systemd/system/kali-desktop.service)</div>
          <div className="text-green-400">   Process: 1234 ExecStart=/usr/bin/startxfce4</div>
          <div className="text-green-400">   Memory: 256.7M</div>
          <div className="text-green-400">   CGroup: /system.slice/kali-desktop.service</div>
          <div className="text-white">Jan 15 10:30:15 kali systemd[1]: Started Kali Linux Desktop Environment.</div>
        </div>
      </div>

      {/* Scan Lines Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/20 to-transparent"
            style={{
              top: `${i * 16.66}%`,
              animation: `scan-line 3s linear infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>

      {/* Completion Animation */}
      {isComplete && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
          <div className="text-center animate-fadeIn">
            <div className="text-green-400 text-2xl font-mono mb-4">
              ✓ System Ready
            </div>
            <div className="text-white font-mono text-sm">
              Welcome to Madhav Shah&apos;s Portfolio
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
