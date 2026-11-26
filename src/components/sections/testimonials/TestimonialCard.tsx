import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { TestimonialVideo } from "@/components/sections/testimonials/TestimonialVideo";
import type { Testimonial } from "@/types/sections";

const AVATAR_COLORS = ["bg-blue-500", "bg-rose-500", "bg-teal-500", "bg-amber-500"];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TestimonialCard({
  quote,
  author,
  role,
  rating,
  imageUrl,
  videoUrl,
  index = 0,
}: Testimonial & { index?: number }) {
  return (
    <figure className="relative flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
      {videoUrl ? (
        <TestimonialVideo
          src={videoUrl}
          poster={imageUrl}
          title={`${author}'s review`}
        />
      ) : (
        <Quote
          className="absolute top-5 right-5 size-8 text-secondary"
          aria-hidden="true"
        />
      )}
      <div
        className="flex gap-0.5 text-brand-navy"
        role="img"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-current" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="text-sm leading-relaxed text-foreground/80">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={author}
            loading="lazy"
            className="size-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white",
              AVATAR_COLORS[index % AVATAR_COLORS.length]
            )}
          >
            {getInitials(author)}
          </span>
        )}
        <div>
          <p className="text-sm font-bold text-brand-navy">{author}</p>
          {role ? (
            <p className="text-xs text-muted-foreground">{role}</p>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}
