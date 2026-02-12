"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSettings } from "@/hooks/useSettings";

export default function HomePage() {
  const { status } = useSession();
  const router = useRouter();
  const { settings, loaded } = useSettings();

  useEffect(() => {
    if (status === "loading" || !loaded) return;

    if (status === "unauthenticated") {
      router.replace("/login");
    } else if (settings.folderId) {
      router.replace("/slideshow");
    } else {
      router.replace("/folders");
    }
  }, [status, loaded, settings.folderId, router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
    </div>
  );
}
