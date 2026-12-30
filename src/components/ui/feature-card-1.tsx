"use client";

import * as React from "react";
import Image from "next/image";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedFeatureCardProps
  extends Omit<HTMLMotionProps<"div">, "title"> {
  /** Optional numerical index */
  index?: string;
  /** The tag or category label */
  tag: string;
  /** The main title or description */
  title: React.ReactNode;
  /** The URL for the central image */
  imageSrc: string;
  /** The color variant which determines the gradient and tag color */
  color: "orange" | "purple" | "blue";
}

const colorVariants = {
  orange: {
    "--feature-color": "hsl(35, 91%, 45%)",
    "--feature-color-light": "hsl(41, 100%, 85%)",
    "--feature-color-dark": "hsl(35, 95%, 94%)",
  },
  purple: {
    "--feature-color": "hsl(262, 85%, 52%)",
    "--feature-color-light": "hsl(261, 100%, 87%)",
    "--feature-color-dark": "hsl(264, 100%, 95%)",
  },
  blue: {
    "--feature-color": "hsl(177, 100%, 22%)",
    "--feature-color-light": "hsl(166, 45%, 82%)",
    "--feature-color-dark": "hsl(166, 45%, 94%)",
  },
};

const AnimatedFeatureCard = React.forwardRef<
  HTMLDivElement,
  AnimatedFeatureCardProps
>(({ className, index, tag, title, imageSrc, color, ...props }, ref) => {
  const cardStyle = colorVariants[color] as React.CSSProperties;

  return (
    <motion.div
      ref={ref}
      style={cardStyle}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-xl border border-[#E5E3DC] bg-white shadow-xs transition-shadow hover:shadow-md",
        className
      )}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      {...props}
    >
      {/* Clean Image Frame (no floating pills overlaid on top) */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFF4F2] border border-[#E5E3DC]/60">
          <Image
            src={imageSrc}
            alt={tag}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Content Below Image */}
      <div className="flex flex-1 flex-col items-center text-center gap-2.5 p-5">
        <div className="flex items-center justify-center gap-2">
          {index && (
            <span className="text-xs font-bold tabular-nums text-[#005450]/70">
              {index}
            </span>
          )}
          <span
            className="inline-block rounded-md px-2.5 py-0.5 text-[11px] font-bold tracking-wider"
            style={{
              backgroundColor: "var(--feature-color-dark)",
              color: "var(--feature-color)",
            }}
          >
            {tag}
          </span>
        </div>
        <p className="text-sm font-semibold text-[#004D49] leading-snug">
          {title}
        </p>
      </div>
    </motion.div>
  );
});
AnimatedFeatureCard.displayName = "AnimatedFeatureCard";

export { AnimatedFeatureCard };
