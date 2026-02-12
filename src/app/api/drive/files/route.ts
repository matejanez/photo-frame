import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { listImages } from "@/lib/google-drive";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const folderId = request.nextUrl.searchParams.get("folderId");
  if (!folderId) {
    return NextResponse.json(
      { error: "folderId is required" },
      { status: 400 }
    );
  }

  const pageToken =
    request.nextUrl.searchParams.get("pageToken") ?? undefined;

  try {
    const result = await listImages(session.accessToken, folderId, pageToken);
    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("Error listing images:", error);
    const message =
      error instanceof Error ? error.message : "Failed to list images";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
