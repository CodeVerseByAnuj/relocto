import { z } from "zod";
import { optionalText } from "@/lib/schemas/location";
import { isMediaUrl, isValidVideoUrl } from "@/lib/media";

const trimmed = z.string().trim();

export const testimonialSchema = z.object({
  quote: trimmed.min(1, "Review text is required"),
  author: trimmed.min(1, "Customer name is required"),
  role: trimmed.default(""),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  imageUrl: optionalText.refine((v) => v === null || isMediaUrl(v), {
    message: "Upload the photo instead of pasting a link",
  }),
  videoUrl: optionalText.refine((v) => v === null || isValidVideoUrl(v), {
    message: "Upload a video or paste a YouTube link",
  }),
  published: z.boolean().default(true),
});

export const testimonialsSchema = z.object({
  testimonials: z.array(testimonialSchema).max(100),
});

export type TestimonialInput = z.infer<typeof testimonialSchema>;
