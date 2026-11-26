import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { TestimonialInput } from "@/lib/schemas/testimonial";
import type { Testimonial } from "@/types/sections";

/** Every review, in display order, for the admin editor. */
export function getAllTestimonials() {
  return prisma.testimonial.findMany({ orderBy: { order: "asc" } });
}

/** Published reviews for the site; [] if the database is unreachable. */
export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  try {
    return await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      select: {
        quote: true,
        author: true,
        role: true,
        rating: true,
        imageUrl: true,
        videoUrl: true,
      },
    });
  } catch {
    return [];
  }
}

/** Replace the whole list; its order becomes the display order. */
export async function saveTestimonials(testimonials: TestimonialInput[]) {
  await prisma.$transaction([
    prisma.testimonial.deleteMany(),
    prisma.testimonial.createMany({
      data: testimonials.map((t, order) => ({ ...t, order })),
    }),
  ]);
  // The section is on the home page and on about pages.
  revalidatePath("/", "layout");
}
