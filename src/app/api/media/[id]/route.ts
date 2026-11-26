import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const CACHE = "public, max-age=31536000, immutable";

/**
 * Serve an uploaded image or video by id. IDs are unique per upload, so cache
 * hard. Byte-range requests are answered with 206, which browsers (Safari in
 * particular) need to play and seek videos.
 */
export async function GET(request: Request, { params }: RouteContext) {
  const { id } = await params;

  const asset = await prisma.mediaAsset.findUnique({
    where: { id },
    select: { data: true, mimeType: true },
  });

  if (!asset) {
    return new Response("Not found", { status: 404 });
  }

  const body = new Uint8Array(asset.data);
  const total = body.byteLength;
  const headers = {
    "Content-Type": asset.mimeType,
    "Accept-Ranges": "bytes",
    "Cache-Control": CACHE,
  };

  const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
  if (range && (range[1] || range[2])) {
    let start: number;
    let end: number;
    if (range[1]) {
      start = Number(range[1]);
      end = range[2] ? Math.min(Number(range[2]), total - 1) : total - 1;
    } else {
      // "bytes=-N": the last N bytes.
      start = Math.max(total - Number(range[2]), 0);
      end = total - 1;
    }
    if (start > end || start >= total) {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${total}` },
      });
    }
    const chunk = body.subarray(start, end + 1);
    return new Response(chunk, {
      status: 206,
      headers: {
        ...headers,
        "Content-Length": String(chunk.byteLength),
        "Content-Range": `bytes ${start}-${end}/${total}`,
      },
    });
  }

  return new Response(body, {
    headers: { ...headers, "Content-Length": String(total) },
  });
}
