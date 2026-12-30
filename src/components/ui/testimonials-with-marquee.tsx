import { cn } from "@/lib/utils";
import {
  TestimonialCard,
  type TestimonialAuthor,
} from "@/components/ui/testimonial-card";

interface TestimonialsSectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  testimonials: Array<{
    author: TestimonialAuthor;
    text: string;
    href?: string;
  }>;
  className?: string;
}

export function TestimonialsSection({
  eyebrow,
  title,
  description,
  testimonials,
  className,
}: TestimonialsSectionProps) {
  return (
    <section
      className={cn(
        "text-foreground py-6 sm:py-10 px-0 overflow-x-clip",
        className
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:gap-10 min-w-0">
        <div className="flex flex-col items-center gap-2.5 px-4 min-w-0">
          {eyebrow && (
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#005450]">
              {eyebrow}
            </p>
          )}
          <h2 className="max-w-[720px] text-[clamp(1.375rem,1.1rem+1.3vw,1.875rem)] font-medium leading-tight text-[#004D49]">
            {title}
          </h2>
          <p className="max-w-[600px] text-sm text-slate-600 sm:text-base">
            {description}
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden motion-reduce:overflow-visible">
          <div className="group flex w-full overflow-hidden p-2 [--gap:1.25rem] [gap:var(--gap)] flex-row [--duration:38s] motion-reduce:overflow-visible motion-reduce:px-4">
            <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:shrink motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
              {testimonials.map((testimonial, i) => (
                <TestimonialCard key={`a-${i}`} {...testimonial} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused] motion-reduce:hidden"
            >
              {testimonials.map((testimonial, i) => (
                <TestimonialCard key={`b-${i}`} {...testimonial} />
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#F8F7F4] to-transparent sm:block motion-reduce:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-[#F8F7F4] to-transparent sm:block motion-reduce:hidden" />
        </div>
      </div>
    </section>
  );
}
