"use client";

import { useRouter } from "next/navigation";
import { useSettings } from "@/hooks/useSettings";
import { SettingsForm } from "@/components/settings/SettingsForm";
import { SignOutButton } from "@/components/auth/SignOutButton";

export default function SettingsPage() {
  const router = useRouter();
  const { settings, setSettings, loaded } = useSettings();

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <SignOutButton />
        </div>

        {settings.folderName && (
          <div className="mb-6 flex items-center justify-between rounded-xl bg-white/5 p-4">
            <div>
              <p className="text-xs text-white/40">Selected folder</p>
              <p className="text-sm font-medium text-white">
                {settings.folderName}
              </p>
            </div>
            <button
              onClick={() => router.push("/folders")}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Change
            </button>
          </div>
        )}

        {!settings.folderId && (
          <div className="mb-6 rounded-xl bg-yellow-500/10 p-4 text-center text-sm text-yellow-400">
            No folder selected.{" "}
            <button
              onClick={() => router.push("/folders")}
              className="underline hover:no-underline"
            >
              Select a folder
            </button>{" "}
            first.
          </div>
        )}

        <SettingsForm settings={settings} onChange={setSettings} />

        <div className="mt-8 flex gap-3">
          <button
            onClick={() => router.push("/folders")}
            className="flex-1 rounded-xl bg-white/10 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20"
          >
            Change Folder
          </button>
          <button
            onClick={() => router.push("/slideshow")}
            disabled={!settings.folderId}
            className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-30"
          >
            Start Slideshow
          </button>
        </div>
      </div>
    </div>
  );
}
