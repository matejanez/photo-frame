import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  // If authenticated, check if there's a selected folder via a client redirect
  // (We can't read localStorage on the server, so redirect to a client page)
  redirect("/folders");
}
