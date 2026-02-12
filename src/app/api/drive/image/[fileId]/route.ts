import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getImageStream, getImageMetadata } from "@/lib/google-drive";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> }
) {
  const session = await auth();
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { fileId } = await params;

  try {
    // Get metadata for content-type
    const metadata = await getImageMetadata(session.accessToken, fileId);
    const contentType = metadata.mimeType ?? "image/jpeg";

    // Get image stream
    const { stream } = await getImageStream(session.accessToken, fileId);

    // Stream the response with caching headers
    return new NextResponse(stream as unknown as BodyInit, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
        "CDN-Cache-Control": "public, max-age=86400",
      },
    });
  } catch (error: unknown) {
    console.error("Error streaming image:", error);
    const message =
      error instanceof Error ? error.message : "Failed to stream image";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
