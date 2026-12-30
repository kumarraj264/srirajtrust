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
        "text-foreground py-6 sm:py-10 px-0",
        className
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:gap-10">
        <div className="flex flex-col items-center gap-2.5 px-4">
          {eyebrow && (
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#005450]">
              {eyebrow}
            </p>
          )}
          <h2 className="max-w-[720px] text-2xl font-medium leading-tight text-[#004D49] sm:text-3xl">
            {title}
          </h2>
          <p className="max-w-[600px] text-sm text-slate-600 sm:text-base">
            {description}
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex w-full overflow-hidden p-2 [--gap:1.25rem] [gap:var(--gap)] flex-row [--duration:38s]">
            <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]">
              {testimonials.map((testimonial, i) => (
                <TestimonialCard key={`a-${i}`} {...testimonial} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]"
            >
              {testimonials.map((testimonial, i) => (
                <TestimonialCard key={`b-${i}`} {...testimonial} />
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#F8F7F4] to-transparent sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-[#F8F7F4] to-transparent sm:block" />
        </div>
      </div>
    </section>
  );
}
