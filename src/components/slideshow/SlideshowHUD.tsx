"use client";

interface SlideshowHUDProps {
  filename?: string;
  currentIndex: number;
  total: number;
  visible: boolean;
}

export function SlideshowHUD({
  filename,
  currentIndex,
  total,
  visible,
}: SlideshowHUDProps) {
  if (!filename) return null;

  return (
    <div
      className={`absolute left-4 top-4 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="widget-backdrop rounded-lg px-3 py-2">
        <p className="text-xs text-white/80">{filename}</p>
        <p className="text-xs text-white/50">
          {currentIndex + 1} / {total}
        </p>
      </div>
    </div>
  );
}
