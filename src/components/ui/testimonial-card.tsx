import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface TestimonialAuthor {
  name: string;
  handle: string;
  avatar?: string;
}

export interface TestimonialCardProps {
  author: TestimonialAuthor;
  text: string;
  href?: string;
  className?: string;
}

export function TestimonialCard({
  author,
  text,
  href,
  className,
}: TestimonialCardProps) {
  const Card = href ? "a" : "div";
  const initials = author.name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  return (
    <Card
      {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "flex flex-col rounded-xl border border-[#E5E3DC]",
        "bg-gradient-to-b from-white to-[#F8F7F4]",
        "p-4 sm:p-6 text-center min-w-0 break-words",
        "hover:border-[#005450]/35 hover:shadow-md",
        "w-[290px] sm:w-[340px] max-w-[calc(100vw-2.5rem)] shrink-0",
        "transition-all duration-300",
        className
      )}
    >
      <div className="flex flex-col items-center gap-2.5 min-w-0">
        <Avatar className="h-11 w-11 shrink-0">
          {author.avatar ? (
            <AvatarImage src={author.avatar} alt={author.name} />
          ) : (
            <AvatarFallback>{initials}</AvatarFallback>
          )}
        </Avatar>
        <div className="flex flex-col items-center min-w-0 max-w-full">
          <h3 className="text-sm sm:text-base font-bold leading-snug text-[#004D49] break-words">
            {author.name}
          </h3>
          <p className="text-xs font-semibold text-[#005450] break-words">
            {author.handle}
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed break-words">
        &ldquo;{text}&rdquo;
      </p>
    </Card>
  );
}
