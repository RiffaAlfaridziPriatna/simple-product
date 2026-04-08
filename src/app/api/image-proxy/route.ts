import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const sourceUrl = request.nextUrl.searchParams.get("url");
  if (!sourceUrl) {
    return NextResponse.json({ message: "Missing image url" }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(sourceUrl);
  } catch {
    return NextResponse.json({ message: "Invalid image url" }, { status: 400 });
  }
  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return NextResponse.json(
      { message: "Unsupported protocol" },
      { status: 400 }
    );
  }

  const imageResponse = await fetch(parsedUrl.toString());
  if (!imageResponse.ok) {
    return NextResponse.json(
      { message: "Failed to load image" },
      { status: imageResponse.status }
    );
  }

  const contentType = imageResponse.headers.get("content-type") ?? "image/png";
  const imageBuffer = await imageResponse.arrayBuffer();
  return new NextResponse(imageBuffer, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
