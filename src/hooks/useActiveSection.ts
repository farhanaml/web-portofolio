"use client";

import { useState, useEffect } from "react";

/**
 * Returns the id of the section currently visible in the viewport.
 * Uses offsetTop - 120 matching Stitch's navigation highlight algorithm.
 *
 * @param sectionIds - array of section element ids to observe
 * @param defaultSection - initial active section (defaults to 'home')
 */
export function useActiveSection(
  sectionIds: readonly string[] | string[],
  defaultSection: string = "home"
): string {
  const [activeSection, setActiveSection] = useState<string>(defaultSection);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // If scrolled to the bottom of the page, highlight the last section (contact)
      if (scrollY + windowHeight >= documentHeight - 50) {
        if (sectionIds.length > 0) {
          setActiveSection(sectionIds[sectionIds.length - 1]);
          return;
        }
      }

      // If at top of the page, default to home
      if (scrollY < 80) {
        setActiveSection(defaultSection);
        return;
      }

      // Match Stitch offsetTop - 120 algorithm
      let currentSection = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const sectionTop = el.offsetTop - 130;
        const sectionHeight = el.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          currentSection = id;
          break;
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run on initial mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, defaultSection]);

  return activeSection;
}
