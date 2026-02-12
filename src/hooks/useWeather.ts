"use client";

import { useState, useEffect, useCallback } from "react";
import type { WeatherData } from "@/types/weather";
import { useGeolocation } from "./useGeolocation";
import { fetchWeather } from "@/lib/weather";

const STORAGE_KEY = "photo-frame-weather";
const REFRESH_INTERVAL = 30 * 60 * 1000; // 30 minutes

export function useWeather() {
  const { location, permissionDenied } = useGeolocation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = useCallback(async () => {
    if (!location) return;

    // Check cache first
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed: WeatherData = JSON.parse(cached);
        if (Date.now() - parsed.lastUpdated < REFRESH_INTERVAL) {
          setWeather(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }

    try {
      const data = await fetchWeather(location.latitude, location.longitude);
      setWeather(data);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        // ignore
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Weather fetch failed");
    }
  }, [location]);

  // Initial load
  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  // Periodic refresh
  useEffect(() => {
    if (!location) return;

    const timer = setInterval(loadWeather, REFRESH_INTERVAL);
    return () => clearInterval(timer);
  }, [location, loadWeather]);

  return { weather, error, permissionDenied };
}
