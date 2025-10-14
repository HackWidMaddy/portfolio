"use client";

import { useEffect, useState } from "react";

interface LocationData {
  ip: string;
  city: string;
  region: string;
  country: string;
  timezone: string;
  isp: string;
}

export default function IPLocation() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        setLocation({
          ip: data.ip,
          city: data.city,
          region: data.region,
          country: data.country_name,
          timezone: data.timezone,
          isp: data.org,
        });
      } catch (error) {
        console.error("Failed to fetch location:", error);
        setLocation({
          ip: "127.0.0.1",
          city: "Localhost",
          region: "Unknown",
          country: "Unknown",
          timezone: "UTC",
          isp: "Local Network",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-white/70">
        <div className="animate-pulse">🔍</div>
        <span className="animate-pulse">Detecting...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm text-white/70">
      <span className="text-green-400">🌐</span>
      <span className="font-mono">
        Hello from {location?.city}, {location?.country} | IP: {location?.ip}
      </span>
    </div>
  );
}
