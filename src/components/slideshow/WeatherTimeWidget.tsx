"use client";

import { useState, useEffect } from "react";
import { useWeather } from "@/hooks/useWeather";
import type { TemperatureUnit } from "@/types/settings";

interface WeatherTimeWidgetProps {
  showTime: boolean;
  showWeather: boolean;
  temperatureUnit: TemperatureUnit;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function convertTemp(celsius: number, unit: TemperatureUnit): string {
  if (unit === "fahrenheit") {
    return `${Math.round(celsius * 9 / 5 + 32)}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function WeatherTimeWidget({
  showTime,
  showWeather,
  temperatureUnit,
}: WeatherTimeWidgetProps) {
  const [time, setTime] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const { weather, permissionDenied } = useWeather();

  useEffect(() => {
    setMounted(true);
    setTime(formatTime(new Date()));
    const timer = setInterval(() => setTime(formatTime(new Date())), 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!showTime && !showWeather) return null;

  const hasWeather = showWeather && weather && !permissionDenied;

  return (
    <div className="absolute bottom-4 right-4 z-10">
      <div className="widget-backdrop rounded-2xl px-4 py-3">
        {showTime && mounted && (
          <div className="text-2xl font-light tabular-nums text-white">
            {time}
          </div>
        )}
        {hasWeather && (
          <div className="mt-1 flex items-center gap-2">
            <span className="text-lg">{weather.icon}</span>
            <span className="text-sm font-medium text-white/90">
              {convertTemp(weather.temperature, temperatureUnit)}
            </span>
            <span className="text-xs text-white/50">
              {weather.description}
            </span>
          </div>
        )}
        {hasWeather && weather.locationName && (
          <div className="mt-0.5 text-xs text-white/40">
            {weather.locationName}
          </div>
        )}
      </div>
    </div>
  );
}
