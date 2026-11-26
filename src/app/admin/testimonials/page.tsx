import { requireAdmin } from "@/lib/auth";
import { getAllTestimonials } from "@/lib/queries/testimonial";
import { TestimonialsEditor } from "@/components/admin/TestimonialsEditor";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  await requireAdmin();
  const testimonials = await getAllTestimonials();

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900">Testimonials</h1>
      <p className="mt-1 mb-6 text-sm text-slate-500">
        Customer reviews in the &ldquo;What Our Happy Clients Say&rdquo; section
        on the home page and on about pages that show testimonials. Each review
        can have a photo, a video, or both. Use the arrows to change the order.
      </p>
      <TestimonialsEditor
        initial={testimonials.map((t) => ({
          quote: t.quote,
          author: t.author,
          role: t.role,
          rating: t.rating,
          imageUrl: t.imageUrl ?? "",
          videoUrl: t.videoUrl ?? "",
          published: t.published,
        }))}
      />
    </div>
  );
}
