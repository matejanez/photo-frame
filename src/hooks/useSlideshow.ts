"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { DriveImage } from "@/types/drive";
import type { SlideshowSettings } from "@/types/settings";
import { sortImages } from "@/lib/image-sort";

interface SlideshowState {
  images: DriveImage[];
  currentIndex: number;
  playing: boolean;
  loading: boolean;
  error: string | null;
}

export function useSlideshow(settings: SlideshowSettings, scheduleActive = true) {
  const [state, setState] = useState<SlideshowState>({
    images: [],
    currentIndex: 0,
    playing: true,
    loading: true,
    error: null,
  });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refreshTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchImages = useCallback(async () => {
    if (!settings.folderId) return;

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      let allFiles: DriveImage[] = [];
      let pageToken: string | undefined;

      do {
        const url = new URL("/api/drive/files", window.location.origin);
        url.searchParams.set("folderId", settings.folderId);
        if (pageToken) url.searchParams.set("pageToken", pageToken);

        const res = await fetch(url.toString());
        if (!res.ok) throw new Error("Failed to fetch images");

        const data = await res.json();
        allFiles = allFiles.concat(data.files);
        pageToken = data.nextPageToken;
      } while (pageToken);

      const sorted = sortImages(allFiles as DriveImage[], settings.displayOrder);

      setState((prev) => ({
        ...prev,
        images: sorted,
        currentIndex: 0,
        loading: false,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : "Failed to load images",
      }));
    }
  }, [settings.folderId, settings.displayOrder]);

  // Initial load
  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  // Periodic refresh
  useEffect(() => {
    if (settings.refreshInterval === 0) return;

    refreshTimerRef.current = setInterval(
      fetchImages,
      settings.refreshInterval * 60 * 1000
    );

    return () => {
      if (refreshTimerRef.current) clearInterval(refreshTimerRef.current);
    };
  }, [settings.refreshInterval, fetchImages]);

  // Auto-advance timer
  useEffect(() => {
    if (!state.playing || state.images.length <= 1 || !scheduleActive) return;

    timerRef.current = setTimeout(() => {
      setState((prev) => ({
        ...prev,
        currentIndex: (prev.currentIndex + 1) % prev.images.length,
      }));
    }, settings.slideDuration * 1000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state.playing, state.currentIndex, state.images.length, settings.slideDuration, scheduleActive]);

  const next = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length,
    }));
  }, []);

  const prev = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentIndex:
        (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
    }));
  }, []);

  const togglePlay = useCallback(() => {
    setState((prev) => ({ ...prev, playing: !prev.playing }));
  }, []);

  return {
    ...state,
    next,
    prev,
    togglePlay,
    refresh: fetchImages,
  };
}
