import { TestimonialCard } from "@/components/sections/testimonials/TestimonialCard";
import { TESTIMONIALS_SECTION } from "@/constants/testimonials";
import { getPublishedTestimonials } from "@/lib/queries/testimonial";

/** Reviews managed at /admin/testimonials; hidden when there are none. */
export async function TestimonialsSection() {
  const testimonials = await getPublishedTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-24 bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          {TESTIMONIALS_SECTION.title}
        </h2>
        <div className="mt-3 flex items-center gap-3">
          <span className="h-0.5 w-8 shrink-0 rounded-full bg-brand-navy-light" />
          <p className="text-sm text-muted-foreground sm:text-base">
            {TESTIMONIALS_SECTION.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} index={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
