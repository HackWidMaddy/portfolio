"use client";

import { useState, useEffect } from "react";
import KaliDesktop from "./components/KaliDesktop";
import KaliLoadingScreen from "./components/KaliLoadingScreen";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000); // 4 seconds loading time

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <KaliLoadingScreen />;
  }

  return <KaliDesktop />;
}

