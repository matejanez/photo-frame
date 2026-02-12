"use client";

import { useState, useRef, useEffect } from "react";
import type { FitMode, TransitionType } from "@/types/settings";

interface SlideImageProps {
  src: string;
  alt: string;
  fitMode: FitMode;
  transition: TransitionType;
  active: boolean;
}

export function SlideImage({
  src,
  alt,
  fitMode,
  transition,
  active,
}: SlideImageProps) {
  const [displaySrc, setDisplaySrc] = useState(src);
  const [nextSrc, setNextSrc] = useState<string | null>(null);
  const [nextLoaded, setNextLoaded] = useState(false);
  const prevSrcRef = useRef(src);

  useEffect(() => {
    if (src === prevSrcRef.current) return;

    // New image requested — start loading it while keeping the old one visible
    setNextSrc(src);
    setNextLoaded(false);
    prevSrcRef.current = src;
  }, [src]);

  const handleNextLoaded = () => {
    setNextLoaded(true);
    // Once loaded, swap it to the display layer
    setTimeout(() => {
      setDisplaySrc(nextSrc!);
      setNextSrc(null);
      setNextLoaded(false);
    }, 50);
  };

  const fitClass = fitMode === "contain" ? "object-contain" : "object-cover";

  const transitionDuration =
    transition === "slide" ? "duration-700" : "duration-1000";

  return (
    <div className="absolute inset-0">
      {/* Current/background image — always visible */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={displaySrc}
        alt={alt}
        className={`absolute inset-0 h-full w-full ${fitClass}`}
        draggable={false}
      />

      {/* Next image — fades in on top once loaded */}
      {nextSrc && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={nextSrc}
            alt={alt}
            onLoad={handleNextLoaded}
            className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity ${transitionDuration} ease-in-out ${
              nextLoaded && active ? "opacity-100" : "opacity-0"
            }`}
            draggable={false}
          />
        </>
      )}
    </div>
  );
}
