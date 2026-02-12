"use client";

import type { DriveFolder } from "@/types/drive";

interface FolderCardProps {
  folder: DriveFolder;
  selected: boolean;
  onSelect: (folder: DriveFolder) => void;
}

export function FolderCard({ folder, selected, onSelect }: FolderCardProps) {
  return (
    <button
      onClick={() => onSelect(folder)}
      className={`group relative flex flex-col rounded-xl border-2 p-4 text-left transition-all ${
        selected
          ? "border-blue-500 bg-blue-500/10"
          : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
      }`}
    >
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10">
        <svg
          className="h-6 w-6 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"
          />
        </svg>
      </div>
      <h3 className="truncate text-sm font-medium text-white">
        {folder.name}
      </h3>
      <p className="mt-1 text-xs text-white/40">
        {new Date(folder.modifiedTime).toLocaleDateString()}
      </p>
      {selected && (
        <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500">
          <svg
            className="h-4 w-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
      )}
    </button>
  );
}
