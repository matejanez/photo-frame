import { WEATHER_CODES } from "@/types/weather";
import type { WeatherData } from "@/types/weather";

export async function fetchWeather(
  latitude: number,
  longitude: number
): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch weather");

  const data = await res.json();
  const current = data.current;
  const weatherCode = current.weather_code as number;
  const weatherInfo = WEATHER_CODES[weatherCode] ?? {
    description: "Unknown",
    icon: "🌡️",
  };

  return {
    temperature: current.temperature_2m,
    weatherCode,
    description: weatherInfo.description,
    icon: weatherInfo.icon,
    locationName: data.timezone?.split("/").pop()?.replace(/_/g, " "),
    lastUpdated: Date.now(),
  };
}
