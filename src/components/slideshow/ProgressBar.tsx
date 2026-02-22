"use client";

import { useEffect, useState } from "react";

interface ProgressBarProps {
  duration: number; // seconds
  playing: boolean;
  currentIndex: number;
  visible: boolean;
}

export function ProgressBar({
  duration,
  playing,
  currentIndex,
  visible,
}: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
  }, [currentIndex]);

  useEffect(() => {
    if (!playing) return;

    const interval = 50; // ms
    const step = (interval / (duration * 1000)) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [playing, duration, currentIndex]);

  return (
    <div
      className={`absolute bottom-0 left-0 right-0 z-[60] h-0.5 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className="progress-bar h-full bg-white/40"
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  );
}
