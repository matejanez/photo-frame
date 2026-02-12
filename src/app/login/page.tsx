import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { SignInButton } from "@/components/auth/SignInButton";

export default async function LoginPage() {
  const session = await auth();
  if (session) redirect("/folders");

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
