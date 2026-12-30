"use client";

import * as React from "react";
import Image from "next/image";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedFeatureCardProps
  extends Omit<HTMLMotionProps<"div">, "title"> {
  /** Sequence number, e.g., "01" */
  index?: string;
  /** Category label */
  category?: string;
  /** Feature title */
  tag: string;
  /** Feature description */
  title: React.ReactNode;
  /** Local image path */
  imageSrc: string;
  /** Optional object-position class for balanced cropping */
  imagePosition?: string;
  /** Subtle forest-green or neutral tone */
  color?: "forest" | "emerald" | "neutral";
}

const badgeStyles: Record<"forest" | "emerald" | "neutral", string> = {
  forest: "bg-[#EFF4F2] text-[#005450] border-[#DCE6E1]",
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  neutral: "bg-[#F8F7F4] text-[#004D49] border-[#E5E3DC]",
};

const AnimatedFeatureCard = React.forwardRef<
  HTMLDivElement,
  AnimatedFeatureCardProps
>(
  (
    {
      className,
      index,
      category,
      tag,
      title,
      imageSrc,
      imagePosition = "object-center",
      color = "forest",
      ...props
    },
    ref
  ) => {
    return (
      <motion.article
        ref={ref}
        className={cn(
          "group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#DCE6E1] bg-white shadow-xs transition-all duration-200 hover:border-[#005450]/35 hover:shadow-md",
          className
        )}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        {...props}
      >
        <div className="p-3 pb-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFF4F2] border border-[#E5E3DC]/70">
            <Image
              src={imageSrc}
              alt={tag}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                "object-cover transition-transform duration-300 group-hover:scale-105",
                imagePosition
              )}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center text-center gap-2 p-4 sm:p-5 min-w-0">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {index && (
              <span className="text-[11px] font-bold tabular-nums text-[#005450]/70">
                {index}
              </span>
            )}
            <span
              className={cn(
                "inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider",
                badgeStyles[color]
              )}
            >
              {category || tag}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#004D49] leading-snug break-words">
            {tag}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-words">
            {title}
          </p>
        </div>
      </motion.article>
    );
  }
);
AnimatedFeatureCard.displayName = "AnimatedFeatureCard";

export { AnimatedFeatureCard };
