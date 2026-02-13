"use client";

import { useState, useEffect, useCallback } from "react";

function isWithinSchedule(startTime: string, endTime: string): boolean {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [startH, startM] = startTime.split(":").map(Number);
  const [endH, endM] = endTime.split(":").map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  if (startMinutes <= endMinutes) {
    // Normal range: e.g., 08:00 - 20:00
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  } else {
    // Overnight range: e.g., 20:00 - 08:00
    return currentMinutes >= startMinutes || currentMinutes < endMinutes;
  }
}

export function useSchedule(
  enabled: boolean,
  startTime: string,
  endTime: string
): { isActive: boolean } {
  const check = useCallback(() => {
    if (!enabled) return true;
    return isWithinSchedule(startTime, endTime);
  }, [enabled, startTime, endTime]);

  const [isActive, setIsActive] = useState(check);

  useEffect(() => {
    setIsActive(check());

    const interval = setInterval(() => {
      setIsActive(check());
    }, 30_000);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        setIsActive(check());
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [check]);

  return { isActive };
}
