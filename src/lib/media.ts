export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB, images
export const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // 25 MB, videos

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"] as const;

export type AllowedImageType = (typeof ALLOWED_IMAGE_TYPES)[number];
export type AllowedVideoType = (typeof ALLOWED_VIDEO_TYPES)[number];

export function isAllowedImageType(type: string): type is AllowedImageType {
  return (ALLOWED_IMAGE_TYPES as readonly string[]).includes(type);
}

export function isAllowedVideoType(type: string): type is AllowedVideoType {
  return (ALLOWED_VIDEO_TYPES as readonly string[]).includes(type);
}

export const ALLOWED_IMAGE_ACCEPT = ALLOWED_IMAGE_TYPES.join(",");
export const ALLOWED_VIDEO_ACCEPT = ALLOWED_VIDEO_TYPES.join(",");

/** Media stored in the DB is served from this path prefix. */
export function mediaUrl(id: string): string {
  return `/api/media/${id}`;
}

export function isMediaUrl(value: string): boolean {
  return /^\/api\/media\/[a-z0-9]+$/i.test(value);
}

/** The video id of a YouTube watch, short, embed or Shorts link, else null. */
export function youTubeId(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www\.|m\.)/, "");
  let id: string | null = null;
  if (host === "youtu.be") {
    id = url.pathname.slice(1).split("/")[0];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else {
      const match = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
      id = match?.[1] ?? null;
    }
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/** A testimonial video is either an uploaded file or a YouTube link. */
export function isValidVideoUrl(value: string): boolean {
  return isMediaUrl(value) || youTubeId(value) !== null;
}
