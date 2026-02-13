"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { useSlideshow } from "@/hooks/useSlideshow";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { useIdleHide } from "@/hooks/useIdleHide";
import { useSettings } from "@/hooks/useSettings";
import { useWakeLock } from "@/hooks/useWakeLock";
import { useFullscreen } from "@/hooks/useFullscreen";
import { useSchedule } from "@/hooks/useSchedule";
import { SlideImage } from "./SlideImage";
import { SlideshowControls } from "./SlideshowControls";
import { SlideshowHUD } from "./SlideshowHUD";
import { WeatherTimeWidget } from "./WeatherTimeWidget";
import { ProgressBar } from "./ProgressBar";

export function SlideshowEngine() {
  const { settings, loaded } = useSettings();
  const { isActive: scheduleActive } = useSchedule(
    settings.scheduleEnabled,
    settings.scheduleStart,
    settings.scheduleEnd
  );
  const slideshow = useSlideshow(settings, scheduleActive);
  const { visible } = useIdleHide(4000);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Kiosk features
  useWakeLock();
  const { toggle: toggleFullscreen } = useFullscreen();

  // Stabilize imageIds array to prevent unnecessary re-renders
  const imageIds = useMemo(
    () => slideshow.images.map((img) => img.id),
    [slideshow.images]
  );
  const preloader = useImagePreloader(imageIds, slideshow.currentIndex);

  const currentImage = slideshow.images[slideshow.currentIndex];

  // Touch handling for swipe
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStartRef.current) return;

      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      // Minimum swipe distance
      if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;

      if (dx > 0) {
        slideshow.prev();
      } else {
        slideshow.next();
      }
    },
    [slideshow]
  );

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ":
          slideshow.next();
          break;
        case "ArrowLeft":
          slideshow.prev();
          break;
        case "p":
          slideshow.togglePlay();
          break;
        case "f":
          toggleFullscreen();
          break;
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [slideshow, toggleFullscreen]);

  // Show spinner while settings load from localStorage or images are fetching
  if (!loaded || slideshow.loading) {
    return (
      <div className="slideshow-container flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white" />
          <p className="text-sm text-white/60">Loading photos...</p>
        </div>
      </div>
    );
  }

  if (slideshow.error) {
    return (
      <div className="slideshow-container flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4 text-red-400">{slideshow.error}</p>
          <button
            onClick={slideshow.refresh}
            className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (slideshow.images.length === 0) {
    return (
      <div className="slideshow-container flex items-center justify-center">
        <div className="text-center">
          <p className="mb-2 text-white/60">No photos found in this folder</p>
          <p className="text-sm text-white/40">
            Add images to your Google Drive folder and refresh
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`slideshow-container ${!visible ? "cursor-idle" : ""}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Schedule black overlay */}
      {!scheduleActive && (
        <div className="absolute inset-0 z-50 bg-black" />
      )}

      {/* Current image */}
      {preloader.currentUrl && (
        <SlideImage
          src={preloader.currentUrl}
          alt={currentImage?.name ?? ""}
          fitMode={settings.fitMode}
          transition={settings.transition}
          active={true}
        />
      )}

      {/* HUD overlay */}
      {settings.showFilename && currentImage && (
        <SlideshowHUD
          filename={currentImage.name}
          currentIndex={slideshow.currentIndex}
          total={slideshow.images.length}
          visible={visible}
        />
      )}

      {/* Weather & time widget */}
      {(settings.showTimeWidget || settings.showWeatherWidget) && (
        <WeatherTimeWidget
          showTime={settings.showTimeWidget}
          showWeather={settings.showWeatherWidget}
          temperatureUnit={settings.temperatureUnit}
        />
      )}

      {/* Controls */}
      <SlideshowControls
        playing={slideshow.playing}
        onTogglePlay={slideshow.togglePlay}
        onPrev={slideshow.prev}
        onNext={slideshow.next}
        onFullscreen={toggleFullscreen}
        visible={visible}
      />

      {/* Progress bar */}
      <ProgressBar
        duration={settings.slideDuration}
        playing={slideshow.playing}
        currentIndex={slideshow.currentIndex}
        visible={visible}
      />
    </div>
  );
}
