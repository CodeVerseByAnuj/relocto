"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { youTubeId } from "@/lib/media";

interface TestimonialVideoProps {
  src: string;
  /** Cover image for an uploaded video. */
  poster: string | null;
  title: string;
}

/**
 * An uploaded video plays in a native player. A YouTube video shows its
 * thumbnail first and loads the YouTube player only when clicked, so the page
 * doesn't download YouTube's scripts for every review.
 */
export function TestimonialVideo({ src, poster, title }: TestimonialVideoProps) {
  const [playing, setPlaying] = useState(false);
  const ytId = youTubeId(src);

  if (!ytId) {
    return (
      <video
        src={src}
        poster={poster ?? undefined}
        controls
        playsInline
        preload="metadata"
        className="aspect-video w-full rounded-xl bg-black object-cover"
      />
    );
  }

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full rounded-xl"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-black"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="size-full object-cover opacity-90 transition group-hover:opacity-100"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-lg transition group-hover:scale-105">
          <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
