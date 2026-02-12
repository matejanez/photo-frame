"use client";

import { useState, useEffect, useRef } from "react";

interface PreloaderState {
  currentUrl: string | null;
  nextUrl: string | null;
}

export function useImagePreloader(imageIds: string[], currentIndex: number) {
  const [state, setState] = useState<PreloaderState>({
    currentUrl: null,
    nextUrl: null,
  });
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (imageIds.length === 0) return;

    const currentId = imageIds[currentIndex];
    const nextIndex = (currentIndex + 1) % imageIds.length;
    const nextId = imageIds[nextIndex];

    const currentUrl = `/api/drive/image/${currentId}`;
    const nextUrl = `/api/drive/image/${nextId}`;

    // Set URL immediately so the <img> tag starts loading right away
    setState({ currentUrl, nextUrl });

    // Preload next image in background
    if (nextId !== currentId && !preloadedRef.current.has(nextId)) {
      const img = new Image();
      img.src = nextUrl;
      img.onload = () => preloadedRef.current.add(nextId);
    }

    // Trim preloaded set to prevent memory growth
    if (preloadedRef.current.size > 10) {
      const first = preloadedRef.current.values().next().value!;
      preloadedRef.current.delete(first);
    }
  }, [imageIds, currentIndex]);

  return state;
}
