"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SignInButton } from "@/components/auth/SignInButton";

export default function LoginPage() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/folders");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
      <div className="mb-12 text-center">
        <h1 className="mb-2 text-4xl font-bold text-white">Photo Frame</h1>
        <p className="text-lg text-white/60">
          Turn your tablet into a digital photo frame
        </p>
      </div>
      <SignInButton />
      <p className="mt-8 max-w-sm text-center text-sm text-white/40">
        Sign in with your Google account to display photos from your Google
        Drive folders.
      </p>
    </div>
  );
}
