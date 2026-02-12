import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { listFolders } from "@/lib/google-drive";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const type =
    (request.nextUrl.searchParams.get("type") as "my" | "shared") ?? "my";

  try {
    const folders = await listFolders(session.accessToken, type);
    return NextResponse.json({ folders });
  } catch (error: unknown) {
    console.error("Error listing folders:", error);
    const message =
      error instanceof Error ? error.message : "Failed to list folders";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
