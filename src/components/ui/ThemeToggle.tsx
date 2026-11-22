"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Before hydration, default to light theme (sun icon) to match default appearance and avoid hydration mismatch
  const isDark = mounted ? resolvedTheme === "dark" : false;

  return (
    <button
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#e2e4e0] dark:border-[#26292e] bg-white dark:bg-[#1a1d21] text-on-surface-variant dark:text-neutral-300 hover:text-primary dark:hover:text-[#6d94f5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
      id="theme-toggle"
      type="button"
      onClick={toggleTheme}
    >
      {isDark ? (
        <span className="material-symbols-outlined text-[20px]">
          dark_mode
        </span>
      ) : (
        <span className="material-symbols-outlined text-[20px]">
          light_mode
        </span>
      )}
    </button>
  );
}
