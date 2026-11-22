"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  fade?: boolean; // fade-only (no translate), good for headings
  threshold?: number;
}

/**
 * Wraps any content in a scroll-triggered reveal animation.
 * Uses CSS classes + IntersectionObserver — no runtime animation library.
 * Respects prefers-reduced-motion automatically via CSS.
 */
export default function ScrollReveal({
  children,
  className,
  delay = 0,
  fade = false,
  threshold = 0.12,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold });

  const delayClass = delay > 0 ? `reveal-delay-${delay}` : "";

  return (
    <div
      ref={ref}
      className={cn(
        fade
          ? isVisible
            ? "reveal-fade-visible"
            : "reveal-fade-hidden"
          : isVisible
          ? "reveal-visible"
          : "reveal-hidden",
        delayClass,
        className
      )}
    >
      {children}
    </div>
  );
}
