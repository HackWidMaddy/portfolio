"use client";

import { useState, useEffect, useRef } from "react";

const commands = {
  "whoami": "madhav",
  "pwd": "/home/madhav/cyberops",
  "ls": "darkcontrol/  evilroom/  findmyangel/  nanohack/  projects/",
  "cat /etc/passwd | grep madhav": "madhav:x:1000:1000:Madhav Shah:/home/madhav:/bin/bash",
  "ps aux | grep hack": "madhav 1234 0.1 0.0 12345 ? S 10:30 0:00 /usr/bin/hack",
  "netstat -tulpn | grep :80": "tcp 0 0 0.0.0.0:80 0.0.0.0:* LISTEN",
  "history | tail -5": "1001  whoami\n1002  ls -la\n1003  cat /etc/passwd\n1004  ps aux\n1005  netstat -tulpn",
  "curl -s https://api.github.com/users/HackWidMaddy": '{"login":"HackWidMaddy","id":123456,"name":"Madhav Shah","public_repos":39}',
  "nmap -sS localhost": "Starting Nmap 7.94\nNmap scan report for localhost\nPORT STATE SERVICE\n22/tcp open ssh\n80/tcp open http",
  "python3 -c 'import this'": "The Zen of Python, by Tim Peters...",
  "echo 'Access Granted'": "Access Granted",
  "help": "Available commands: whoami, pwd, ls, cat, ps, netstat, history, curl, nmap, python3, echo, help, clear",
  "clear": "clear"
};

export default function InteractiveCommandPrompt() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<Array<{command: string, output: string}>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const executeCommand = (cmd: string) => {
    if (cmd.trim() === "") return;
    
    setIsTyping(true);
    const output = commands[cmd as keyof typeof commands] || `Command not found: ${cmd}`;
    
    setTimeout(() => {
      setHistory(prev => [...prev, { command: cmd, output }]);
      setIsTyping(false);
      setCommand("");
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (command === "clear") {
        setHistory([]);
        setCommand("");
      } else {
        executeCommand(command);
      }
    }
  };

  const handleHistoryNavigation = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const lastCommand = history[history.length - 1]?.command;
      if (lastCommand) {
        setCommand(lastCommand);
      }
    }
  };

  return (
    <div className="bg-black/90 rounded-lg border border-green-400/50 p-4 font-mono text-sm h-96 overflow-hidden">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 mb-4 border-b border-green-400/30 pb-2">
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-green-400">Interactive Terminal</span>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
          <span className="text-xs text-green-400">LIVE</span>
        </div>
      </div>

      {/* Command History */}
      <div className="h-64 overflow-y-auto mb-4 space-y-2">
        {history.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="text-green-400">
              <span className="text-white/70">madhav@cyberops:~$</span> {item.command}
            </div>
            <div className="text-white/80 whitespace-pre-wrap">{item.output}</div>
          </div>
        ))}
        
        {isTyping && (
          <div className="text-green-400">
            <span className="text-white/70">madhav@cyberops:~$</span> {command}
            <span className="terminal-blink text-green-400 ml-1">█</span>
          </div>
        )}
      </div>

      {/* Command Input */}
      <div className="flex items-center gap-2">
        <span className="text-green-400">madhav@cyberops:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyDown={(e) => {
            handleKeyPress(e);
            handleHistoryNavigation(e);
          }}
          className="flex-1 bg-transparent text-white outline-none"
          placeholder="Type a command..."
          autoComplete="off"
        />
        <span className="terminal-blink text-green-400">█</span>
      </div>

      {/* Help Text */}
          <div className="mt-2 text-xs text-white/50">
            Type &apos;help&apos; for available commands | Use ↑/↓ for command history
          </div>
    </div>
  );
}
