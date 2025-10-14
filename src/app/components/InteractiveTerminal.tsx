"use client";

import { useState, useEffect } from "react";
import TypingAnimation from "./TypingAnimation";

const commands = [
  "whoami",
  "cat /etc/passwd | grep madhav",
  "ps aux | grep hack",
  "netstat -tulpn | grep :80",
  "history | tail -10",
  "ls -la /home/madhav/projects/",
  "curl -s https://api.github.com/users/HackWidMaddy",
  "nmap -sS localhost",
  "python3 -c 'import this'",
  "echo 'Access Granted'",
];

export default function InteractiveTerminal() {
  const [currentCommand, setCurrentCommand] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCommand(prev => (prev + 1) % commands.length);
      setIsTyping(true);
    }, 3000);

    return () => clearInterval(interval);
  }, []);


  return (
    <div className="bg-black/40 rounded-lg border border-white/10 p-4 font-mono text-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-white/70">madhav@cyberops:~$</span>
      </div>
      
      <div className="text-green-400">
        {isTyping ? (
          <TypingAnimation 
            text={commands[currentCommand]} 
            speed={100}
            className="text-green-400"
          />
        ) : (
          <span className="text-green-400">{commands[currentCommand]}</span>
        )}
      </div>
      
      {!isTyping && (
        <div className="mt-2 text-white/70">
          {currentCommand === 0 && "madhav"}
          {currentCommand === 1 && "madhav:x:1000:1000:Madhav Shah:/home/madhav:/bin/bash"}
          {currentCommand === 2 && "madhav 1234 0.1 0.0 12345 ? S 10:30 0:00 /usr/bin/hack"}
          {currentCommand === 3 && "tcp 0 0 0.0.0.0:80 0.0.0.0:* LISTEN"}
          {currentCommand === 4 && "history | tail -10"}
          {currentCommand === 5 && "total 8\ndrwxr-xr-x 2 madhav madhav 4096 Jan 15 10:30 .\ndrwxr-xr-x 3 madhav madhav 4096 Jan 15 10:30 .."}
          {currentCommand === 6 && '{"login":"HackWidMaddy","id":123456,"name":"Madhav Shah"}'}
          {currentCommand === 7 && "Starting Nmap 7.94\nNmap scan report for localhost"}
          {currentCommand === 8 && "The Zen of Python, by Tim Peters..."}
          {currentCommand === 9 && "Access Granted"}
        </div>
      )}
    </div>
  );
}
