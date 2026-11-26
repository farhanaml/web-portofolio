"use client";

import { useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export const DirectionAwareHover = ({
  imageUrl,
  imageAlt = "image",
  children,
  childrenClassName,
  imageClassName,
  className,
}: {
  imageUrl: string;
  imageAlt?: string;
  children?: React.ReactNode | string;
  childrenClassName?: string;
  imageClassName?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [direction, setDirection] = useState<
    "top" | "bottom" | "left" | "right" | string
  >("left");

  const handleMouseEnter = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (!ref.current || shouldReduceMotion) return;

    const dir = getDirection(event, ref.current);
    switch (dir) {
      case 0:
        setDirection("top");
        break;
      case 1:
        setDirection("right");
        break;
      case 2:
        setDirection("bottom");
        break;
      case 3:
        setDirection("left");
        break;
      default:
        setDirection("left");
        break;
    }
  };

  const getDirection = (
    ev: React.MouseEvent<HTMLDivElement, MouseEvent>,
    obj: HTMLElement
  ) => {
    const { width: w, height: h, left, top } = obj.getBoundingClientRect();
    const x = ev.clientX - left - (w / 2) * (w > h ? h / w : 1);
    const y = ev.clientY - top - (h / 2) * (h > w ? w / h : 1);
    const d = Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4;
    return d;
  };

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      ref={ref}
      className={cn(
        "bg-transparent rounded-3xl overflow-hidden group/card relative touch-pan-y",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.div
          className="relative h-full w-full"
          initial="initial"
          whileHover={shouldReduceMotion ? "initial" : direction}
          exit="exit"
        >
          <motion.div className="group-hover/card:block hidden absolute inset-0 w-full h-full bg-black/15 dark:bg-black/25 z-10 transition duration-300 pointer-events-none" />
          <motion.div
            variants={variants}
            className="h-full w-full relative bg-transparent"
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
          >
            <img
              alt={imageAlt}
              className={cn(
                "h-full w-full object-cover scale-[1.06]",
                imageClassName
              )}
              width={960}
              height={1280}
              src={imageUrl}
            />
          </motion.div>
          {children && (
            <motion.div
              variants={textVariants}
              transition={{
                duration: 0.35,
                ease: "easeOut",
              }}
              className={cn(
                "text-white absolute bottom-4 left-4 z-40 pointer-events-none",
                childrenClassName
              )}
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

const variants = {
  initial: {
    x: 0,
    y: 0,
  },
  exit: {
    x: 0,
    y: 0,
  },
  top: {
    y: 12,
  },
  bottom: {
    y: -12,
  },
  left: {
    x: 12,
  },
  right: {
    x: -12,
  },
};

const textVariants = {
  initial: {
    y: 0,
    x: 0,
    opacity: 0,
  },
  exit: {
    y: 0,
    x: 0,
    opacity: 0,
  },
  top: {
    y: -8,
    opacity: 1,
  },
  bottom: {
    y: 2,
    opacity: 1,
  },
  left: {
    x: -2,
    opacity: 1,
  },
  right: {
    x: 8,
    opacity: 1,
  },
};
