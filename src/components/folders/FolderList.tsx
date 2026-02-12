"use client";

import { useState, useEffect } from "react";
import type { DriveFolder } from "@/types/drive";
import { FolderCard } from "./FolderCard";

interface FolderListProps {
  selectedFolderId: string | null;
  onSelect: (folder: DriveFolder) => void;
}

export function FolderList({ selectedFolderId, onSelect }: FolderListProps) {
  const [folders, setFolders] = useState<DriveFolder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"my" | "shared">("my");

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`/api/drive/folders?type=${tab}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load folders");
        return res.json();
      })
      .then((data) => setFolders(data.folders))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tab]);

  return (
    <div>
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setTab("my")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            tab === "my"
              ? "bg-white/20 text-white"
              : "text-white/60 hover:text-white"
          }`}
        >
          My Folders
        </button>
        <button
          onClick={() => setTab("shared")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            tab === "shared"
              ? "bg-white/20 text-white"
              : "text-white/60 hover:text-white"
          }`}
        >
          Shared with Me
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-500/10 p-4 text-center text-red-400">
          {error}
        </div>
      )}

      {!loading && !error && folders.length === 0 && (
        <div className="py-12 text-center text-white/40">
          No folders found
        </div>
      )}

      {!loading && !error && folders.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {folders.map((folder) => (
            <FolderCard
              key={folder.id}
              folder={folder}
              selected={folder.id === selectedFolderId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
