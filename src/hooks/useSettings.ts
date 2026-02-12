"use client";

import { useState, useEffect, useCallback } from "react";
import type { SlideshowSettings } from "@/types/settings";
import { DEFAULT_SETTINGS } from "@/types/settings";

const STORAGE_KEY = "photo-frame-settings";

export function useSettings() {
  const [settings, setSettingsState] = useState<SlideshowSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettingsState({ ...DEFAULT_SETTINGS, ...parsed });
      }
    } catch {
      // ignore parse errors
    }
    setLoaded(true);
  }, []);

  const setSettings = useCallback(
    (update: Partial<SlideshowSettings>) => {
      setSettingsState((prev) => {
        const next = { ...prev, ...update };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    },
    []
  );

  return { settings, setSettings, loaded };
}
