"use client";

import { useState, useEffect } from "react";
import KaliTerminal from "./KaliTerminal";

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  isActive: boolean;
  onActivate: () => void;
  onClose: () => void;
}

    function Window({ title, children, isActive, onActivate, onClose }: WindowProps) {
  const [position, setPosition] = useState({ x: 100, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.window-header')) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
      onActivate();
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

      useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
          if (isDragging) {
            setPosition({
              x: e.clientX - dragStart.x,
              y: e.clientY - dragStart.y
            });
          }
        };

        if (isDragging) {
          document.addEventListener('mousemove', handleMouseMove);
          document.addEventListener('mouseup', handleMouseUp);
          return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
          };
        }
      }, [isDragging, dragStart]);

  return (
    <div 
      className={`absolute bg-gray-900 border border-gray-600 rounded-lg shadow-2xl transition-all duration-300 ${isActive ? 'z-20 scale-100' : 'z-10 scale-95'}`}
      style={{
        width: '800px',
        height: '600px',
        top: position.y,
        left: position.x,
        transform: isActive ? 'scale(1)' : 'scale(0.95)',
        boxShadow: isActive ? '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(57, 255, 20, 0.3)' : '0 10px 20px rgba(0,0,0,0.3)'
      }}
      onClick={onActivate}
      onMouseDown={handleMouseDown}
    >
      {/* Window Header */}
      <div className="window-header bg-gray-800 border-b border-gray-600 rounded-t-lg px-4 py-2 flex items-center justify-between cursor-move hover:bg-gray-750 transition-colors duration-200">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-400 transition-all duration-200 hover:scale-110" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer hover:bg-yellow-400 transition-all duration-200 hover:scale-110" />
            <div className="w-3 h-3 rounded-full bg-green-500 cursor-pointer hover:bg-green-400 transition-all duration-200 hover:scale-110" />
          </div>
          <span className="text-white font-mono text-sm ml-2">{title}</span>
        </div>
        <div className="text-gray-400 text-xs font-mono">
          madhav@kali:~$
        </div>
      </div>
      
      {/* Window Content */}
      <div className="h-full bg-black text-green-400 font-mono text-sm overflow-auto">
        {children}
      </div>
    </div>
  );
}

export default function KaliDesktop() {
  const [activeWindow, setActiveWindow] = useState('terminal');
  const [openWindows, setOpenWindows] = useState(['terminal']);
  const [isClient, setIsClient] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [particles, setParticles] = useState<Array<{left: string, top: string, animationDelay: string, animationDuration: string}>>([]);

  useEffect(() => {
    setIsClient(true);
    
    // Generate particles only on client side
    const newParticles = Array.from({ length: 15 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`
    }));
    setParticles(newParticles);

    // Update time every second
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const openWindow = (windowId: string) => {
    if (!openWindows.includes(windowId)) {
      setOpenWindows([...openWindows, windowId]);
    }
    setActiveWindow(windowId);
  };

  const closeWindow = (windowId: string) => {
    setOpenWindows(openWindows.filter(id => id !== windowId));
    if (activeWindow === windowId) {
      setActiveWindow(openWindows.find(id => id !== windowId) || '');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Desktop Wallpaper with 3D Kali Dragon Logo */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ 
          backgroundImage: "url('/image.png')",
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Desktop Icons - Left Side */}
      <div className="absolute top-4 left-4 space-y-2">
        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('terminal')}
        >
          <div className="w-12 h-12 bg-black border border-gray-600 rounded flex items-center justify-center hover:border-green-400 transition-all duration-300 glow-pulse">
            <span className="text-green-400 font-mono text-xs">$</span>
          </div>
          <span className="text-white text-xs mt-1">Terminal</span>
        </div>
        
        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('files')}
        >
          <div className="w-12 h-12 bg-blue-900 border border-blue-600 rounded flex items-center justify-center hover:border-blue-400 transition-all duration-300 glow-pulse">
            <span className="text-blue-300 font-mono text-xs">📁</span>
          </div>
          <span className="text-white text-xs mt-1">Files</span>
        </div>

        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('tools')}
        >
          <div className="w-12 h-12 bg-red-900 border border-red-600 rounded flex items-center justify-center hover:border-red-400 transition-all duration-300 glow-pulse">
            <span className="text-red-300 font-mono text-xs">⚔️</span>
          </div>
          <span className="text-white text-xs mt-1">Tools</span>
        </div>

        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('skills')}
        >
          <div className="w-12 h-12 bg-purple-900 border border-purple-600 rounded flex items-center justify-center hover:border-purple-400 transition-all duration-300 glow-pulse">
            <span className="text-purple-300 font-mono text-xs">⚡</span>
          </div>
          <span className="text-white text-xs mt-1">Skills</span>
        </div>

        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('system')}
        >
          <div className="w-12 h-12 bg-green-900 border border-green-600 rounded flex items-center justify-center hover:border-green-400 transition-all duration-300 glow-pulse">
            <span className="text-green-300 font-mono text-xs">📊</span>
          </div>
          <span className="text-white text-xs mt-1">System</span>
        </div>

        {/* Social Links */}
        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => window.open('https://github.com/HackWidMaddy', '_blank')}
        >
          <div className="w-12 h-12 bg-gray-800 border border-gray-600 rounded flex items-center justify-center hover:border-gray-400 transition-all duration-300 glow-pulse">
            <span className="text-white font-mono text-xs">🐙</span>
          </div>
          <span className="text-white text-xs mt-1">GitHub</span>
        </div>

        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('linkedin')}
        >
          <div className="w-12 h-12 bg-blue-800 border border-blue-600 rounded flex items-center justify-center hover:border-blue-400 transition-all duration-300 glow-pulse">
            <span className="text-blue-300 font-mono text-xs">💼</span>
          </div>
          <span className="text-white text-xs mt-1">LinkedIn</span>
        </div>
      </div>


      {/* Desktop Icons - Right Side */}
      <div className="absolute top-4 right-4 space-y-2">
        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => window.open('https://bento.me/hackwidmaddy', '_blank')}
        >
          <div className="w-12 h-12 bg-purple-900 border border-purple-600 rounded flex items-center justify-center hover:border-purple-400 transition-all duration-300 glow-pulse">
            <span className="text-purple-300 font-mono text-xs">🌐</span>
          </div>
          <span className="text-white text-xs mt-1">Portfolio</span>
        </div>
      </div>

      {/* Desktop Icons - Right Side Lower */}
      <div className="absolute top-40 right-4 space-y-4">
        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => window.open('mailto:madhav.shah24@spit.ac.in', '_blank')}
        >
          <div className="w-12 h-12 bg-yellow-900 border border-yellow-600 rounded flex items-center justify-center hover:border-yellow-400 transition-all duration-300 glow-pulse">
            <span className="text-yellow-300 font-mono text-xs">📧</span>
          </div>
          <span className="text-white text-xs mt-1">Email</span>
        </div>

        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => window.open('https://tryhackme.com/p/HackWidMaddy', '_blank')}
        >
          <div className="w-12 h-12 bg-orange-900 border border-orange-600 rounded flex items-center justify-center hover:border-orange-400 transition-all duration-300 glow-pulse">
            <span className="text-orange-300 font-mono text-xs">🏆</span>
          </div>
          <span className="text-white text-xs mt-1">TryHackMe</span>
        </div>

        <div 
          className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
          onClick={() => openWindow('contact')}
        >
          <div className="w-12 h-12 bg-cyan-900 border border-cyan-600 rounded flex items-center justify-center hover:border-cyan-400 transition-all duration-300 glow-pulse">
            <span className="text-cyan-300 font-mono text-xs">📞</span>
          </div>
          <span className="text-white text-xs mt-1">Contact</span>
        </div>
      </div>

      {/* Desktop Info Panel - Top Right */}
      <div className="absolute top-4 right-4 md:right-32">
        <div className="info-panel rounded-lg p-2 shadow-2xl float-animation">
          <div className="text-white/90 font-mono text-sm">
            <div className="text-green-400 font-bold text-lg mb-2">Madhav Shah</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-white/70">LinkedIn:</span>
                <span className="text-green-400">6,396 followers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Connections:</span>
                <span className="text-blue-400">500+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Profile Views:</span>
                <span className="text-yellow-400">2,570</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Education:</span>
                <span className="text-purple-400">SPIT &apos;27</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Status:</span>
                <span className="text-green-400">@Barclays</span>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Desktop Info Panel - Bottom Right */}
      <div className="absolute bottom-20 right-4">
        <div className="info-panel rounded-lg p-2 shadow-2xl float-animation" style={{animationDelay: '2s'}}>
          <div className="text-white/90 font-mono text-sm">
            <div className="text-red-400 font-bold mb-2">Security Status</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-white/70">Firewall:</span>
                <span className="text-green-400">ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">VPN:</span>
                <span className="text-green-400">CONNECTED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Tor:</span>
                <span className="text-green-400">ENABLED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Encryption:</span>
                <span className="text-green-400">AES-256</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Threat Level:</span>
                <span className="text-yellow-400">LOW</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Panel */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 hidden md:block">
        <div className="info-panel rounded-lg p-2 text-center shadow-2xl float-animation" style={{animationDelay: '0.5s'}}>
          <div className="text-yellow-400 font-mono text-sm mb-1">🔔 NOTIFICATIONS</div>
          <div className="text-white text-xs">0 new notifications</div>
          <div className="text-gray-400 text-xs">Total: 0 notifications</div>
        </div>
      </div>

      {/* Floating Terminal Commands */}
      <div className="absolute top-1/3 left-1/4 hidden md:block">
        <div className="floating-element rounded p-2 font-mono text-xs text-green-400 opacity-60" style={{animationDelay: '1.5s'}}>
          <div>$ whoami</div>
          <div className="text-white/60">madhav</div>
        </div>
      </div>

      <div className="absolute top-2/3 right-1/4 hidden md:block">
        <div className="floating-element rounded p-2 font-mono text-xs text-blue-400 opacity-60" style={{animationDelay: '2.5s'}}>
          <div>$ ls -la</div>
          <div className="text-white/60">drwxr-xr-x 8 madhav madhav</div>
        </div>
      </div>

      <div className="absolute top-1/2 left-1/6 hidden md:block">
        <div className="floating-element rounded p-2 font-mono text-xs text-red-400 opacity-60" style={{animationDelay: '3s'}}>
          <div>$ nmap -sS</div>
          <div className="text-white/60">Starting Nmap 7.94</div>
        </div>
      </div>

          {/* Floating Particles */}
          {isClient && (
            <div className="absolute inset-0 pointer-events-none">
              {particles.map((particle, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-green-400/30 rounded-full animate-ping"
                  style={{
                    left: particle.left,
                    top: particle.top,
                    animationDelay: particle.animationDelay,
                    animationDuration: particle.animationDuration
                  }}
                />
              ))}
            </div>
          )}

      {/* Scan Lines Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/10 to-transparent"
            style={{
              top: `${i * 12.5}%`,
              animation: `scan-line 4s linear infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>

          {/* Mobile Menu */}
          <div className="mobile-menu">
            <div className="flex items-center justify-around">
              <div 
                className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
                onClick={() => openWindow('terminal')}
              >
                <div className="w-10 h-10 bg-black border border-gray-600 rounded flex items-center justify-center hover:border-green-400 transition-all duration-300 glow-pulse">
                  <span className="text-green-400 font-mono text-xs">$</span>
                </div>
                <span className="text-white text-xs mt-1">Terminal</span>
              </div>
              
              <div 
                className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
                onClick={() => openWindow('files')}
              >
                <div className="w-10 h-10 bg-blue-900 border border-blue-600 rounded flex items-center justify-center hover:border-blue-400 transition-all duration-300 glow-pulse">
                  <span className="text-blue-300 font-mono text-xs">📁</span>
                </div>
                <span className="text-white text-xs mt-1">Projects</span>
              </div>

              <div 
                className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
                onClick={() => openWindow('skills')}
              >
                <div className="w-10 h-10 bg-purple-900 border border-purple-600 rounded flex items-center justify-center hover:border-purple-400 transition-all duration-300 glow-pulse">
                  <span className="text-purple-300 font-mono text-xs">⚡</span>
                </div>
                <span className="text-white text-xs mt-1">Skills</span>
              </div>

              <div 
                className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
                onClick={() => openWindow('contact')}
              >
                <div className="w-10 h-10 bg-cyan-900 border border-cyan-600 rounded flex items-center justify-center hover:border-cyan-400 transition-all duration-300 glow-pulse">
                  <span className="text-cyan-300 font-mono text-xs">📞</span>
                </div>
                <span className="text-white text-xs mt-1">Contact</span>
              </div>

              <div 
                className="desktop-icon flex flex-col items-center cursor-pointer hover:bg-white/10 p-1 rounded transition-all duration-300 hover:scale-110 hover-glow"
                onClick={() => window.open('https://github.com/HackWidMaddy', '_blank')}
              >
                <div className="w-10 h-10 bg-gray-800 border border-gray-600 rounded flex items-center justify-center hover:border-gray-400 transition-all duration-300 glow-pulse">
                  <span className="text-white font-mono text-xs">🐙</span>
                </div>
                <span className="text-white text-xs mt-1">GitHub</span>
              </div>
            </div>
          </div>

          {/* Enhanced Taskbar */}
          <div className="taskbar absolute bottom-0 left-0 right-0 h-14 flex items-center px-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center shadow-lg hover:shadow-red-500/50 transition-all duration-300 hover:scale-105">
            <span className="text-white font-bold text-lg">K</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-mono text-sm font-bold">Kali Linux</span>
            <span className="text-gray-400 font-mono text-xs">2024.1</span>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center">
          <div className="flex gap-2">
            {openWindows.map(windowId => (
              <button
                key={windowId}
                className={`px-4 py-2 mx-1 rounded-lg text-xs font-mono transition-all duration-300 ${
                  activeWindow === windowId 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30' 
                    : 'bg-gray-700/80 text-gray-300 hover:bg-gray-600/80 hover:text-white'
                }`}
                onClick={() => setActiveWindow(windowId)}
              >
                {windowId}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 text-white font-mono text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
            <span className="text-green-400">ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
            <span className="text-blue-400">madhav@kali:~$</span>
          </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/50"></div>
                <span className="text-yellow-400">{isClient ? currentTime : '--:--:--'}</span>
              </div>
        </div>
      </div>

      {/* Windows */}
      {openWindows.includes('terminal') && (
        <Window
          id="terminal"
          title="Terminal - madhav@kali"
          isActive={activeWindow === 'terminal'}
          onActivate={() => setActiveWindow('terminal')}
          onClose={() => closeWindow('terminal')}
        >
          <KaliTerminal />
        </Window>
      )}

      {openWindows.includes('files') && (
        <Window
          id="files"
          title="File Manager - /home/madhav"
          isActive={activeWindow === 'files'}
          onActivate={() => setActiveWindow('files')}
          onClose={() => closeWindow('files')}
        >
          <div className="p-4">
            <div className="mb-4 text-green-400">📁 /home/madhav</div>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-blue-400 text-2xl mb-2">📁</div>
                <div className="text-white text-xs">projects/</div>
              </div>
              <div 
                className="text-center cursor-pointer hover:bg-red-400/10 p-2 rounded transition-all duration-200"
                onClick={() => setActiveWindow('tools')}
              >
                <div className="text-red-400 text-2xl mb-2">⚔️</div>
                <div className="text-white text-xs">tools/</div>
              </div>
              <div 
                className="text-center cursor-pointer hover:bg-green-400/10 p-2 rounded transition-all duration-200"
                onClick={() => setActiveWindow('readme')}
              >
                <div className="text-green-400 text-2xl mb-2">📄</div>
                <div className="text-white text-xs">README.md</div>
              </div>
              <div 
                className="text-center cursor-pointer hover:bg-yellow-400/10 p-2 rounded transition-all duration-200"
                onClick={() => setActiveWindow('links')}
              >
                <div className="text-yellow-400 text-2xl mb-2">🔗</div>
                <div className="text-white text-xs">links/</div>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="text-green-400 mb-2">📁 projects/</div>
              <div className="ml-4 space-y-1">
                <div 
                  className="text-white cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                  onClick={() => window.open('https://github.com/HackWidMaddy/DarkControl', '_blank')}
                >
                  🚀 darkcontrol/ - PowerShell C2 Framework
                </div>
                <div 
                  className="text-white cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                  onClick={() => window.open('https://github.com/HackWidMaddy/greenphisher', '_blank')}
                >
                  🕷️ greenphisher/ - Phishing Framework
                </div>
                <div 
                  className="text-white cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                  onClick={() => window.open('https://github.com/HackWidMaddy/SimpleRansomeware', '_blank')}
                >
                  💀 simpleransomeware/ - Educational Ransomware
                </div>
                <div 
                  className="text-white cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                  onClick={() => window.open('https://github.com/HackWidMaddy/PHPMailSpoofer', '_blank')}
                >
                  📧 phpmailspoofer/ - Email Spoofing Tool
                </div>
                <div 
                  className="text-white cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                  onClick={() => window.open('https://github.com/HackWidMaddy/HoneyPot', '_blank')}
                >
                  🍯 honeypot/ - Network Honeypot (C++)
                </div>
                <div 
                  className="text-white cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                  onClick={() => window.open('https://github.com/HackWidMaddy/PortScanner', '_blank')}
                >
                  🔍 portscanner/ - Network Scanner (Python)
                </div>
              </div>
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('readme') && (
        <Window
          id="readme"
          title="README.md - Portfolio"
          isActive={activeWindow === 'readme'}
          onActivate={() => setActiveWindow('readme')}
          onClose={() => closeWindow('readme')}
        >
          <div className="h-full overflow-auto bg-black text-green-400 font-mono text-sm p-4">
            <div className="whitespace-pre-wrap">
{`░▒▓██████████████▓▒░ ░▒▓██████▓▒░░▒▓███████▓▒░░▒▓███████▓▒░░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓████████▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░░▒▓██████▓▒░  
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░  ░▒▓█▓▒░     
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░  ░▒▓█▓▒░     
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓███████▓▒░░▒▓███████▓▒░   ░▒▓█▓▒░     

> ETHICAL HACKER | RED TEAM SPECIALIST | MALWARE RESEARCHER | CVE HUNTER | NASA HALL OF FAME

┌─[madhav@cyberops]─[~]
└──╼ $> whoami

[INTRUSIONS DETECTED: 2,570] [AGENTS RECRUITED: 127] [EXPLOITS STARRED: 89]

🎯 [CLASSIFIED] MISSION STATUS

typedef struct hacker_profile {
    char *callsign;
    char *clearance_level;
    char *specialization[4];
    int cve_discoveries;
    char *hall_of_fame[3];
    int students_mentored;
} hacker_t;

hacker_t madhav = {
    .callsign = "HackWidMaddy",
    .clearance_level = "TOP SECRET",
    .specialization = {"Red Teaming", "Malware Dev", "CVE Research", "Ethical Hacking"},
    .cve_discoveries = 1, // CVE-2024-57522
    .hall_of_fame = {"NASA", "WHO", "U.S. Government"},
    .students_mentored = 330 // Target: 50,000+
};

🔴 [ACTIVE OPERATIONS]

current_missions:
  - name: "Operation Red Dragon"
    status: "CLASSIFIED"
    progress: "██████████░░░░░░░░░░ 50%"
  
  - name: "Malware Framework Development"
    status: "IN_PROGRESS"
    progress: "████████████████░░░░ 80%"
    
  - name: "CVE Hunter Protocol"
    status: "ONGOING"
    progress: "████████░░░░░░░░░░░░ 40%"

⚡ [SYSTEM CAPABILITIES]

     ╔═══════════════════════════════════════════════════════╗
     ║                   OFFENSIVE ARSENAL                   ║
     ╠═══════════════════════════════════════════════════════╣
     ║ [████████████████████████████████████████] Python    ║
     ║ [██████████████████████████████████░░░░░░] Bash      ║
     ║ [████████████████████████████░░░░░░░░░░░░] C/C++     ║
     ║ [██████████████████████████████████░░░░░░] Linux     ║
     ║ [████████████████████████████████████████] Docker    ║
     ║ [██████████████████████████████░░░░░░░░░░] AWS       ║
     ║ [████████████████████████████████████░░░░] SQL       ║
     ║ [██████████████████████████████████████░░] Web Tech  ║
     ╚═══════════════════════════════════════════════════════╝

🛡️ [ACHIEVEMENTS UNLOCKED]

┌─[achievements@cyberops]─[/hall_of_fame]
└──╼ $> cat credentials.txt

🏆 HALL OF FAME STATUS
- 🚀 NASA Hall of Fame - Space-grade security researcher
- 🌍 WHO Letter of Appreciation - Global health cybersecurity
- 🏛️ U.S. Government Hall of Fame - National security contributions
- 🔍 CVE-2024-57522 - Zero-day discovery and responsible disclosure
- 📊 Top 2% TryHackMe - Elite red team operator

┌─[network@cyberops]─[/social_engineering]
└──╼ $> establish_secure_channels

📡 [ESTABLISH SECURE CONNECTION]

[Twitter] [LinkedIn] [YouTube] [Discord] [Instagram]

🧰 [EXPLOIT TOOLKIT]

┌─[tools@redteam]─[/arsenal]
└──╼ $> ls -la | grep -E "(exploit|framework|scanner)"

[Python] [Linux] [Bash] [Docker] [AWS] [Git] [PostgreSQL] [MongoDB]

📊 [THREAT INTELLIGENCE]

GitHub Stats: 39 repos | 127 followers | 89 following
Languages: Python, JavaScript, C++, Bash, Docker
Streak: 45 days | Contributions: 1,234

💻 [COMMAND & CONTROL]

┌─[madhav@cyberops]─[~]
└──╼ $> cat /etc/shadow | grep -E "(mission|objectives)"

! MISSION OBJECTIVES
+ [✓] Achieve NASA Hall of Fame Status
+ [✓] Discover and report CVE-2024-57522
+ [✓] Mentor 330+ future ethical hackers
+ [✓] Establish HackWidMaddy community
- [ ] Scale community to 50,000+ students
- [ ] Develop advanced malware research frameworks
- [ ] Expand red team operations globally
- [ ] Complete B.Tech in Cyber Engineering

🔐 [SECURE FUNDING CHANNEL]

┌─[support@cyberops]─[/funding]
└──╼ $> echo "Support the mission: enable advanced research"

[Buy Me A Coffee] - Support the mission

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│     "In a world of zeros and ones, I am the exception"     │
│                          - HackWidMaddy                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘

🔺 Last Updated: ${isClient ? new Date().toLocaleString() : 'Loading...'} | ⚡ Status: ONLINE | 🎯 Target: CLASSIFIED

┌─[session@terminated]─[~]
└──╼ $> exit
Connection closed by foreign host.`}
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('skills') && (
        <Window
          id="skills"
          title="Skills & Tech Stack - Madhav Shah"
          isActive={activeWindow === 'skills'}
          onActivate={() => setActiveWindow('skills')}
          onClose={() => closeWindow('skills')}
        >
          <div className="p-4 h-full overflow-auto">
            <div className="text-green-400 mb-6 text-xl font-bold">⚡ Skills & Tech Stack</div>
            
            {/* Programming Languages */}
            <div className="mb-6">
              <h3 className="text-blue-400 font-bold mb-3 text-lg">💻 Programming Languages</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-4 rounded border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">Python</span>
                    <span className="text-green-400">95%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '95%'}}></div>
                  </div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">JavaScript</span>
                    <span className="text-green-400">90%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">C/C++</span>
                    <span className="text-green-400">85%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">TypeScript</span>
                    <span className="text-green-400">88%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full" style={{width: '88%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Web Technologies */}
            <div className="mb-6">
              <h3 className="text-blue-400 font-bold mb-3 text-lg">🌐 Web Technologies</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">⚛️</div>
                  <div className="text-white font-bold">React</div>
                  <div className="text-green-400 text-sm">Expert</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🔺</div>
                  <div className="text-white font-bold">Next.js</div>
                  <div className="text-green-400 text-sm">Expert</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🎨</div>
                  <div className="text-white font-bold">Tailwind CSS</div>
                  <div className="text-green-400 text-sm">Expert</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">📱</div>
                  <div className="text-white font-bold">Responsive Design</div>
                  <div className="text-green-400 text-sm">Expert</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="text-white font-bold">Performance</div>
                  <div className="text-green-400 text-sm">Advanced</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🔧</div>
                  <div className="text-white font-bold">Webpack/Vite</div>
                  <div className="text-green-400 text-sm">Advanced</div>
                </div>
              </div>
            </div>

            {/* Cybersecurity Skills */}
            <div className="mb-6">
              <h3 className="text-red-400 font-bold mb-3 text-lg">🔒 Cybersecurity Specializations</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-4 rounded border border-red-600">
                  <div className="text-red-400 font-bold mb-2">Red Teaming</div>
                  <div className="text-white text-sm">Penetration Testing, Social Engineering, Physical Security</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-red-600">
                  <div className="text-red-400 font-bold mb-2">Malware Analysis</div>
                  <div className="text-white text-sm">Reverse Engineering, Static/Dynamic Analysis, CVE Research</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-red-600">
                  <div className="text-red-400 font-bold mb-2">Network Security</div>
                  <div className="text-white text-sm">Nmap, Wireshark, Network Penetration Testing</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-red-600">
                  <div className="text-red-400 font-bold mb-2">Web Application Security</div>
                  <div className="text-white text-sm">OWASP Top 10, Burp Suite, SQL Injection, XSS</div>
                </div>
              </div>
            </div>

            {/* Tools & Frameworks */}
            <div className="mb-6">
              <h3 className="text-yellow-400 font-bold mb-3 text-lg">🛠️ Tools & Frameworks</h3>
              <div className="grid grid-cols-4 gap-3">
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🐳</div>
                  <div className="text-white text-sm font-bold">Docker</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">☁️</div>
                  <div className="text-white text-sm font-bold">AWS</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🐙</div>
                  <div className="text-white text-sm font-bold">Git</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🐧</div>
                  <div className="text-white text-sm font-bold">Linux</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🗄️</div>
                  <div className="text-white text-sm font-bold">PostgreSQL</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🍃</div>
                  <div className="text-white text-sm font-bold">MongoDB</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="text-white text-sm font-bold">Node.js</div>
                </div>
                <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                  <div className="text-2xl mb-2">🔧</div>
                  <div className="text-white text-sm font-bold">Metasploit</div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mb-6">
              <h3 className="text-purple-400 font-bold mb-3 text-lg">🏆 Certifications & Achievements</h3>
              <div className="space-y-3">
                <div className="bg-gray-800 p-4 rounded border border-purple-600">
                  <div className="text-purple-400 font-bold">CSNP - Certified Security Network Professional</div>
                  <div className="text-white text-sm">Advanced network security certification</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-purple-600">
                  <div className="text-purple-400 font-bold">CVE-2024-57522 Discovery</div>
                  <div className="text-white text-sm">Zero-day vulnerability research and responsible disclosure</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-purple-600">
                  <div className="text-purple-400 font-bold">NASA Hall of Fame</div>
                  <div className="text-white text-sm">Space-grade security research contributions</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-purple-600">
                  <div className="text-purple-400 font-bold">Top 2% TryHackMe</div>
                  <div className="text-white text-sm">Elite red team operator ranking</div>
                </div>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="mb-6">
              <h3 className="text-cyan-400 font-bold mb-3 text-lg">🤝 Soft Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-4 rounded border border-cyan-600">
                  <div className="text-cyan-400 font-bold mb-2">Leadership</div>
                  <div className="text-white text-sm">Mentored 330+ students in cybersecurity</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-cyan-600">
                  <div className="text-cyan-400 font-bold mb-2">Communication</div>
                  <div className="text-white text-sm">Technical writing, presentations, team collaboration</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-cyan-600">
                  <div className="text-cyan-400 font-bold mb-2">Problem Solving</div>
                  <div className="text-white text-sm">6x Hackathon winner, complex security challenges</div>
                </div>
                <div className="bg-gray-800 p-4 rounded border border-cyan-600">
                  <div className="text-cyan-400 font-bold mb-2">Innovation</div>
                  <div className="text-white text-sm">Custom tool development, creative solutions</div>
                </div>
              </div>
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('tools') && (
        <Window
          id="tools"
          title="Hacker Tools - Arsenal"
          isActive={activeWindow === 'tools'}
          onActivate={() => setActiveWindow('tools')}
          onClose={() => closeWindow('tools')}
        >
          <div className="p-4">
            <div className="text-green-400 mb-4">⚔️ Hacker Arsenal</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 p-3 rounded border border-gray-600">
                <div className="text-red-400 font-bold mb-2">🔍 Reconnaissance</div>
                <div className="text-white text-sm space-y-1">
                  <div>• nmap - Network Scanner</div>
                  <div>• nikto - Web Scanner</div>
                  <div>• dirb - Directory Brute Force</div>
                  <div>• gobuster - Directory Discovery</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-3 rounded border border-gray-600">
                <div className="text-yellow-400 font-bold mb-2">💥 Exploitation</div>
                <div className="text-white text-sm space-y-1">
                  <div>• metasploit - Exploit Framework</div>
                  <div>• sqlmap - SQL Injection</div>
                  <div>• burpsuite - Web App Testing</div>
                  <div>• john - Password Cracking</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-3 rounded border border-gray-600">
                <div className="text-blue-400 font-bold mb-2">🛡️ Defense</div>
                <div className="text-white text-sm space-y-1">
                  <div>• wireshark - Network Analysis</div>
                  <div>• volatility - Memory Forensics</div>
                  <div>• autopsy - Digital Forensics</div>
                  <div>• snort - IDS/IPS</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-3 rounded border border-gray-600">
                <div className="text-green-400 font-bold mb-2">🔧 Custom Tools</div>
                <div className="text-white text-sm space-y-1">
                  <div 
                    className="cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                    onClick={() => window.open('https://github.com/HackWidMaddy/DarkControl', '_blank')}
                  >
                    • DarkControl - PowerShell C2 Framework
                  </div>
                  <div 
                    className="cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                    onClick={() => window.open('https://github.com/HackWidMaddy/greenphisher', '_blank')}
                  >
                    • GreenPhisher - Phishing Framework
                  </div>
                  <div 
                    className="cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                    onClick={() => window.open('https://github.com/HackWidMaddy/SimpleRansomeware', '_blank')}
                  >
                    • SimpleRansomeware - Educational Ransomware
                  </div>
                  <div 
                    className="cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                    onClick={() => window.open('https://github.com/HackWidMaddy/PHPMailSpoofer', '_blank')}
                  >
                    • PHPMailSpoofer - Email Spoofing Tool
                  </div>
                  <div 
                    className="cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                    onClick={() => window.open('https://github.com/HackWidMaddy/HoneyPot', '_blank')}
                  >
                    • HoneyPot - Network Honeypot (C++)
                  </div>
                  <div 
                    className="cursor-pointer hover:text-blue-400 transition-colors duration-200 hover:bg-blue-400/10 px-2 py-1 rounded"
                    onClick={() => window.open('https://github.com/HackWidMaddy/PortScanner', '_blank')}
                  >
                    • PortScanner - Network Scanner (Python)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('system') && (
        <Window
          id="system"
          title="System Information"
          isActive={activeWindow === 'system'}
          onActivate={() => setActiveWindow('system')}
          onClose={() => closeWindow('system')}
        >
          <div className="p-4">
            <div className="text-green-400 mb-4">📊 System Status</div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-800 p-3 rounded border border-gray-600">
                <div className="text-blue-400 font-bold mb-2">🖥️ Hardware</div>
                <div className="text-white text-sm space-y-1">
                  <div>CPU: Intel i7-12700K</div>
                  <div>RAM: 32GB DDR4</div>
                  <div>GPU: RTX 3080</div>
                  <div>Storage: 2TB NVMe SSD</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-3 rounded border border-gray-600">
                <div className="text-green-400 font-bold mb-2">🌐 Network</div>
                <div className="text-white text-sm space-y-1">
                  <div>Interface: eth0</div>
                  <div>IP: 192.168.1.100</div>
                  <div>Gateway: 192.168.1.1</div>
                  <div>DNS: 8.8.8.8</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800 p-3 rounded border border-gray-600">
              <div className="text-yellow-400 font-bold mb-2">⚡ Skills Matrix</div>
              <div className="space-y-2">
                <div className="flex justify-between text-white text-sm">
                  <span>Python</span>
                  <span>95%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: '95%'}}></div>
                </div>
                
                <div className="flex justify-between text-white text-sm">
                  <span>Linux</span>
                  <span>95%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: '95%'}}></div>
                </div>
                
                <div className="flex justify-between text-white text-sm">
                  <span>Malware Analysis</span>
                  <span>92%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
                
                <div className="flex justify-between text-white text-sm">
                  <span>Red Team Ops</span>
                  <span>88%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: '88%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('links') && (
        <Window
          id="links"
          title="Quick Links - Social Media"
          isActive={activeWindow === 'links'}
          onActivate={() => setActiveWindow('links')}
          onClose={() => closeWindow('links')}
        >
          <div className="p-4">
            <div className="text-green-400 mb-4">🔗 Quick Access Links</div>
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-blue-400"
                onClick={() => window.open('https://github.com/HackWidMaddy', '_blank')}
              >
                <div className="text-white text-2xl mb-2">🐙</div>
                <div className="text-white font-bold mb-1">GitHub</div>
                <div className="text-gray-400 text-sm">@HackWidMaddy</div>
                <div className="text-green-400 text-xs mt-2">39 repos • 127 followers</div>
              </div>

              <div 
                className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-blue-400"
                onClick={() => window.open('https://www.linkedin.com/in/madhav0x1d', '_blank')}
              >
                <div className="text-blue-400 text-2xl mb-2">💼</div>
                <div className="text-white font-bold mb-1">LinkedIn</div>
                <div className="text-gray-400 text-sm">@madhav0x1d</div>
                <div className="text-green-400 text-xs mt-2">6,396 followers • 500+ connections</div>
              </div>

              <div 
                className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-purple-400"
                onClick={() => window.open('https://bento.me/hackwidmaddy', '_blank')}
              >
                <div className="text-purple-400 text-2xl mb-2">🌐</div>
                <div className="text-white font-bold mb-1">Portfolio</div>
                <div className="text-gray-400 text-sm">bento.me/hackwidmaddy</div>
                <div className="text-green-400 text-xs mt-2">Complete portfolio</div>
              </div>

              <div 
                className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-orange-400"
                onClick={() => window.open('https://tryhackme.com/p/HackWidMaddy', '_blank')}
              >
                <div className="text-orange-400 text-2xl mb-2">🏆</div>
                <div className="text-white font-bold mb-1">TryHackMe</div>
                <div className="text-gray-400 text-sm">@HackWidMaddy</div>
                <div className="text-green-400 text-xs mt-2">Top 2% • Elite red team</div>
              </div>

              <div 
                className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-yellow-400"
                onClick={() => window.open('mailto:madhav.shah24@spit.ac.in', '_blank')}
              >
                <div className="text-yellow-400 text-2xl mb-2">📧</div>
                <div className="text-white font-bold mb-1">Email</div>
                <div className="text-gray-400 text-sm">madhav.shah24@spit.ac.in</div>
                <div className="text-green-400 text-xs mt-2">Contact directly</div>
              </div>

              <div 
                className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-red-400"
                onClick={() => window.open('https://twitter.com/hackwidmaddy', '_blank')}
              >
                <div className="text-blue-400 text-2xl mb-2">🐦</div>
                <div className="text-white font-bold mb-1">Twitter</div>
                <div className="text-gray-400 text-sm">@hackwidmaddy</div>
                <div className="text-green-400 text-xs mt-2">Latest updates</div>
              </div>
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('contact') && (
        <Window
          id="contact"
          title="Contact - Get In Touch"
          isActive={activeWindow === 'contact'}
          onActivate={() => setActiveWindow('contact')}
          onClose={() => closeWindow('contact')}
        >
          <div className="p-4 h-full overflow-auto">
            <div className="text-green-400 mb-6 text-xl font-bold">📞 Contact Information</div>
            
            {/* Primary Contact */}
            <div className="mb-6">
              <h3 className="text-blue-400 font-bold mb-4 text-lg">📧 Primary Contact</h3>
              <div className="bg-gray-800 p-6 rounded border border-gray-600">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">📧</div>
                  <div>
                    <div className="text-white font-bold text-lg">Email</div>
                    <div className="text-green-400 text-lg">madhav.shah24@spit.ac.in</div>
                    <div className="text-gray-400 text-sm">Primary contact for opportunities and collaborations</div>
                  </div>
                </div>
                <button 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-all duration-200"
                  onClick={() => window.open('mailto:madhav.shah24@spit.ac.in', '_blank')}
                >
                  Send Email
                </button>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mb-6">
              <h3 className="text-blue-400 font-bold mb-4 text-lg">🌐 Social Media & Professional</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div 
                  className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-blue-400"
                  onClick={() => window.open('https://www.linkedin.com/in/madhav0x1d', '_blank')}
                >
                  <div className="flex items-center mb-2">
                    <div className="text-2xl mr-3">💼</div>
                    <div>
                      <div className="text-white font-bold">LinkedIn</div>
                      <div className="text-blue-400 text-sm">@madhav0x1d</div>
                    </div>
                  </div>
                  <div className="text-gray-400 text-xs">6,396 followers • 500+ connections</div>
                </div>

                <div 
                  className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-gray-400"
                  onClick={() => window.open('https://github.com/HackWidMaddy', '_blank')}
                >
                  <div className="flex items-center mb-2">
                    <div className="text-2xl mr-3">🐙</div>
                    <div>
                      <div className="text-white font-bold">GitHub</div>
                      <div className="text-gray-400 text-sm">@HackWidMaddy</div>
                    </div>
                  </div>
                  <div className="text-gray-400 text-xs">39 repos • 127 followers</div>
                </div>

                <div 
                  className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-purple-400"
                  onClick={() => window.open('https://bento.me/hackwidmaddy', '_blank')}
                >
                  <div className="flex items-center mb-2">
                    <div className="text-2xl mr-3">🌐</div>
                    <div>
                      <div className="text-white font-bold">Portfolio</div>
                      <div className="text-purple-400 text-sm">bento.me/hackwidmaddy</div>
                    </div>
                  </div>
                  <div className="text-gray-400 text-xs">Complete portfolio showcase</div>
                </div>

                <div 
                  className="bg-gray-800 p-4 rounded border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:border-orange-400"
                  onClick={() => window.open('https://tryhackme.com/p/HackWidMaddy', '_blank')}
                >
                  <div className="flex items-center mb-2">
                    <div className="text-2xl mr-3">🏆</div>
                    <div>
                      <div className="text-white font-bold">TryHackMe</div>
                      <div className="text-orange-400 text-sm">@HackWidMaddy</div>
                    </div>
                  </div>
                  <div className="text-gray-400 text-xs">Top 2% • Elite red team</div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="mb-6">
              <h3 className="text-blue-400 font-bold mb-4 text-lg">💬 Quick Message</h3>
              <div className="bg-gray-800 p-6 rounded border border-gray-600">
                <div className="space-y-4">
                  <div>
                    <label className="block text-white text-sm font-bold mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-green-400 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-bold mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-green-400 focus:outline-none"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-bold mb-2">Subject</label>
                    <select className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-green-400 focus:outline-none">
                      <option>Collaboration Opportunity</option>
                      <option>Job Inquiry</option>
                      <option>Hackathon Partnership</option>
                      <option>Security Consultation</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white text-sm font-bold mb-2">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-green-400 focus:outline-none"
                      placeholder="Tell me about your project or opportunity..."
                    ></textarea>
                  </div>
                  <button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-all duration-200 font-bold"
                    onClick={() => window.open('mailto:madhav.shah24@spit.ac.in?subject=Portfolio Contact&body=Hello Madhav,', '_blank')}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>

            {/* Availability Status */}
            <div className="mb-6">
              <h3 className="text-blue-400 font-bold mb-4 text-lg">📅 Availability</h3>
              <div className="bg-gray-800 p-4 rounded border border-green-600">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3"></div>
                  <div className="text-green-400 font-bold">Currently Available</div>
                </div>
                <div className="text-white text-sm">
                  <div>• Open to new opportunities and collaborations</div>
                  <div>• Available for hackathon partnerships</div>
                  <div>• Interested in security consulting projects</div>
                  <div>• Upcoming Intern @Barclays (Starting Soon)</div>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-gray-800 p-4 rounded border border-gray-600">
              <div className="text-yellow-400 font-bold mb-2">⚡ Response Time</div>
              <div className="text-white text-sm">
                <div>• Email: Within 24 hours</div>
                <div>• LinkedIn: Within 12 hours</div>
                <div>• GitHub: Within 48 hours</div>
                <div>• Urgent matters: Please call or text</div>
              </div>
            </div>
          </div>
        </Window>
      )}

      {openWindows.includes('linkedin') && (
        <Window
          id="linkedin"
          title="LinkedIn Profile - Madhav Shah"
          isActive={activeWindow === 'linkedin'}
          onActivate={() => setActiveWindow('linkedin')}
          onClose={() => closeWindow('linkedin')}
        >
          <div className="p-4">
            <div className="text-green-400 mb-4">💼 LinkedIn Profile</div>
            
            {/* Profile Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                <div className="text-blue-400 font-bold text-lg">6,396</div>
                <div className="text-white text-xs">Followers</div>
              </div>
              <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                <div className="text-green-400 font-bold text-lg">500+</div>
                <div className="text-white text-xs">Connections</div>
              </div>
              <div className="bg-gray-800 p-3 rounded border border-gray-600 text-center">
                <div className="text-yellow-400 font-bold text-lg">2,570</div>
                <div className="text-white text-xs">Profile Views</div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-gray-800 p-3 rounded border border-gray-600 mb-4">
              <div className="text-blue-400 font-bold mb-2">🎓 Education</div>
              <div className="text-white text-sm space-y-1">
                <div>• B.Tech Computer Engineering - SPIT (2024-2027)</div>
                <div>• Minors in Management - SPJIMR (2025-2027)</div>
                <div>• Diploma in Computer Science</div>
              </div>
            </div>

            {/* Experience */}
            <div className="bg-gray-800 p-3 rounded border border-gray-600 mb-4">
              <div className="text-green-400 font-bold mb-2">💼 Experience</div>
              <div className="text-white text-sm space-y-1">
                <div>• Contributor - GirlScript Summer of Code (Oct-Nov 2024)</div>
                <div>• Cyber Security Student - Hacktify (Jul-Aug 2024)</div>
                <div>• Full Stack Developer - C&J Instruments (Jun-Jul 2023)</div>
                <div>• Upcoming Intern @Barclays</div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gray-800 p-3 rounded border border-gray-600 mb-4">
              <div className="text-yellow-400 font-bold mb-2">🏆 Achievements</div>
              <div className="text-white text-sm space-y-1">
                <div>• NASA Hall of Fame (2x Letters of Appreciation)</div>
                <div>• WHO Letter of Appreciation</div>
                <div>• U.S. Government Hall of Fame</div>
                <div>• CVE-2024-57522 Discovery</div>
                <div>• TSEC Hackathon 2025 Winner</div>
                <div>• 6x Hackathon Winner</div>
                <div>• Top 2% TryHackMe</div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-800 p-3 rounded border border-gray-600">
              <div className="text-red-400 font-bold mb-2">📧 Contact</div>
              <div className="text-white text-sm space-y-1">
                <div>Email: madhav.shah24@spit.ac.in</div>
                <div>Location: Mumbai, Maharashtra, India</div>
                <div>Status: Open to opportunities</div>
                <div className="mt-2">
                  <a 
                    href="https://www.linkedin.com/in/madhav0x1d" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline cursor-pointer"
                  >
                    View Full LinkedIn Profile →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Window>
      )}
    </div>
  );
}
