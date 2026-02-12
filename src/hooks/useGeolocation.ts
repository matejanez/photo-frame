"use client";

import { useState, useEffect } from "react";
import type { GeoLocation } from "@/types/weather";

const STORAGE_KEY = "photo-frame-geolocation";

interface GeolocationState {
  location: GeoLocation | null;
  error: string | null;
  loading: boolean;
  permissionDenied: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    error: null,
    loading: true,
    permissionDenied: false,
  });

  useEffect(() => {
    // Try to load cached location first
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed: GeoLocation = JSON.parse(cached);
        // Use cached location if less than 1 hour old
        if (Date.now() - parsed.timestamp < 3600000) {
          setState({
            location: parsed,
            error: null,
            loading: false,
            permissionDenied: false,
          });
          return;
        }
      }
    } catch {
      // ignore
    }

    if (!navigator.geolocation) {
      setState({
        location: null,
        error: "Geolocation not supported",
        loading: false,
        permissionDenied: false,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const loc: GeoLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: Date.now(),
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
        } catch {
          // ignore
        }
        setState({
          location: loc,
          error: null,
          loading: false,
          permissionDenied: false,
        });
      },
      (err) => {
        setState({
          location: null,
          error: err.message,
          loading: false,
          permissionDenied: err.code === err.PERMISSION_DENIED,
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 600000, // 10 min cache
      }
    );
  }, []);

  return state;
}
