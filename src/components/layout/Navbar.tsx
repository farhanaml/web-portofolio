"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { NAV_LINKS, CV_PATH } from "@/lib/constants";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS, "home");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile menu on resize to desktop breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#f7f7f5]/90 dark:bg-[#111315]/90 backdrop-blur-xl border-b border-[#e2e4e0] dark:border-[#26292e] transition-colors">
      <div className="h-16 max-w-7xl mx-auto px-margin-mobile lg:px-margin flex items-center justify-between gap-space-md">
        {/* Logo / Monogram matching Stitch */}
        <Link
          href="#home"
          className="flex items-center gap-space-sm group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] rounded"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded bg-[#e8e8ea] dark:bg-[#202328] text-on-surface dark:text-[#f0f1f0] font-label text-label border border-[#e2e4e0] dark:border-[#26292e] tracking-wider font-bold">
            AFA
          </span>
          <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-on-surface dark:text-[#f0f1f0] font-bold">
            {/* Farhan */}
          </span>
        </Link>

        {/* Desktop Navigation Pill matching Stitch */}
        <nav
          className="hidden md:flex items-center gap-space-xs p-1 rounded-full bg-surface-container-low/80 dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e]"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                data-path={link.id}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-space-md py-1.5 rounded-full transition-all font-label text-label tracking-wide uppercase",
                  isActive
                    ? "bg-white dark:bg-[#26292e] text-[#2d62d5] dark:text-[#6d94f5] font-semibold shadow-sm"
                    : "text-on-surface-variant dark:text-neutral-400 hover:text-on-surface dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Controls: Magic UI Animated Theme Toggler (circle), CV Button & Mobile Menu */}
        <div className="flex items-center gap-space-sm">
          <AnimatedThemeToggler
            variant="circle"
            theme={mounted ? resolvedTheme : "light"}
            onThemeChange={(next) => setTheme(next)}
            id="theme-toggle"
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#e2e4e0] dark:border-[#26292e] bg-white dark:bg-[#1a1d21] text-on-surface-variant dark:text-neutral-300 hover:text-primary dark:hover:text-[#6d94f5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] [&_svg]:w-[18px] [&_svg]:h-[18px]"
          />

          {/* Download CV button matching Stitch */}
          <a
            href={CV_PATH}
            download="Achmal-Farhan-Ashidiqy-CV.pdf"
            className="inline-flex items-center gap-space-xs px-space-md py-2 rounded-lg bg-[#2d62d5] hover:bg-[#1c50be] active:scale-[0.98] dark:bg-[#2d62d5] dark:hover:bg-[#3f73e5] text-white font-label text-label uppercase tracking-wider transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span className="hidden sm:inline">DOWNLOAD CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          {/* Mobile menu toggle button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 flex md:hidden items-center justify-center rounded-lg border border-[#e2e4e0] dark:border-[#26292e] bg-white dark:bg-[#1a1d21] text-on-surface-variant dark:text-neutral-300 hover:text-primary dark:hover:text-[#6d94f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#e2e4e0] dark:border-[#26292e] bg-[#f7f7f5]/98 dark:bg-[#111315]/98 backdrop-blur-xl px-margin-mobile py-space-sm transition-colors">
          <nav
            className="flex flex-col gap-1 p-1.5 rounded-2xl bg-surface-container-low/80 dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e]"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  data-path={link.id}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "px-space-md py-2 rounded-xl transition-all font-label text-label tracking-wide uppercase flex items-center justify-between",
                    isActive
                      ? "bg-white dark:bg-[#26292e] text-[#2d62d5] dark:text-[#6d94f5] font-semibold shadow-sm"
                      : "text-on-surface-variant dark:text-neutral-400 hover:text-on-surface dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
