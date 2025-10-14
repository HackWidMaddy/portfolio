"use client";

import { useEffect, useState } from "react";

interface SkillBarProps {
  skill: string;
  percentage: number;
  delay?: number;
}

export default function AnimatedSkillBar({ skill, percentage, delay = 0 }: SkillBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentPercentage, setCurrentPercentage] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const increment = percentage / (duration / 16);
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= percentage) {
          current = percentage;
          clearInterval(interval);
        }
        setCurrentPercentage(current);
      }, 16);

      return () => clearInterval(interval);
    }
  }, [isVisible, percentage]);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/90 font-mono text-sm">{skill}</span>
        <span className="text-green-400 font-mono text-sm">
          {Math.round(currentPercentage)}%
        </span>
      </div>
      <div className="w-full bg-black/30 rounded-full h-2 border border-white/10">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-green-400 to-cyan-400 transition-all duration-300 ease-out relative overflow-hidden"
          style={{ width: `${currentPercentage}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
}
