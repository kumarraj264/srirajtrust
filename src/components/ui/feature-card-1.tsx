"use client";

import * as React from "react";
import Image from "next/image";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedFeatureCardProps
  extends Omit<HTMLMotionProps<"div">, "title"> {
  /** The numerical index to display, e.g., "001" */
  index: string;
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
        "relative flex h-[360px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-xs",
        className
      )}
      whileHover="hover"
      initial="initial"
      variants={{
        initial: { y: 0 },
        hover: {
          y: -8,
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        },
      }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      {...props}
    >
      {/* Background Gradient */}
      <div
        className="absolute inset-0 z-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, var(--feature-color-light) 0%, transparent 70%)",
        }}
      />

      {/* Index Number */}
      <div className="absolute top-5 left-5 z-10 font-mono text-base font-bold text-muted-foreground">
        {index}
      </div>

      {/* Main Image */}
      <motion.div
        className="absolute inset-x-6 top-12 bottom-36 z-10 flex items-center justify-center"
        variants={{
          initial: { scale: 1, y: 0 },
          hover: { scale: 1.08, y: -6 },
        }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/60 shadow-sm">
          <Image
            src={imageSrc}
            alt={tag}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-20 rounded-xl border border-border bg-background/90 p-4 backdrop-blur-sm">
        <span
          className="mb-2 inline-block rounded-full px-3 py-1 text-[11px] font-bold tracking-wide"
          style={{
            backgroundColor: "var(--feature-color-dark)",
            color: "var(--feature-color)",
          }}
        >
          {tag}
        </span>
        <p className="text-sm font-semibold text-card-foreground leading-snug">
          {title}
        </p>
      </div>
    </motion.div>
  );
});
AnimatedFeatureCard.displayName = "AnimatedFeatureCard";

export { AnimatedFeatureCard };
