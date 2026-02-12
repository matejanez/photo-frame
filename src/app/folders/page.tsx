"use client";

import { useRouter } from "next/navigation";
import { FolderList } from "@/components/folders/FolderList";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { useSettings } from "@/hooks/useSettings";
import type { DriveFolder } from "@/types/drive";

export default function FoldersPage() {
  const router = useRouter();
  const { settings, setSettings, loaded } = useSettings();

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    );
  }

  const handleSelect = (folder: DriveFolder) => {
    setSettings({ folderId: folder.id, folderName: folder.name });
    router.push("/settings");
  };

  return (
    <div className="min-h-screen bg-black p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Select a Folder</h1>
            <p className="mt-1 text-sm text-white/60">
              Choose a Google Drive folder containing your photos
            </p>
          </div>
          <div className="flex items-center gap-3">
            {settings.folderId && (
              <button
                onClick={() => router.push("/settings")}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Settings
              </button>
            )}
            <SignOutButton />
          </div>
        </div>

        {settings.folderName && (
          <div className="mb-6 rounded-lg bg-blue-500/10 p-3 text-sm text-blue-400">
            Currently selected: <strong>{settings.folderName}</strong>
          </div>
        )}

        <FolderList
          selectedFolderId={settings.folderId}
          onSelect={handleSelect}
        />
      </div>
    </div>
  );
}
