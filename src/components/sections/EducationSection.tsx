"use client";

import { useState } from "react";
import { education } from "@/data/education";
import { BlurFade } from "@/components/ui/blur-fade";
import Spotlight from "@/components/ui/Spotlight";

const ITEMS_PER_PAGE = 3;

export default function EducationSection() {
  const [honorPage, setHonorPage] = useState(0);

  const totalHonors = education.honorsList.length;
  const totalPages = Math.max(1, Math.ceil(totalHonors / ITEMS_PER_PAGE));
  const startIndex = honorPage * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalHonors);
  const currentHonors = education.honorsList.slice(startIndex, endIndex);

  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-surface-container-low/60 dark:bg-[#16181b] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden dot-pattern"
      id="education"
    >
      {/* Expertise/Hero-matching Aceternity UI Spotlight for dark mode */}
      <Spotlight
        className="-top-40 right-0 md:right-32 md:-top-20 hidden dark:block"
        fill="#6d94f5"
      />

      {/* Seamless gradient overlay fading dot pattern into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f1f2ef]/80 dark:to-[#16181b] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        <BlurFade inView={true} duration={0.45} blur="6px" offset={8}>
          <div className="space-y-space-xs mb-space-lg">
            <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
              06 / ACADEMIA
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              EDUCATION &amp; ACHIEVEMENTS
            </h2>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Main Degree Card */}
          <div className="lg:col-span-8">
            <BlurFade inView={true} duration={0.45} delay={0.06} blur="6px" offset={8}>
              <div className="p-space-lg sm:p-space-xl bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm space-y-space-md card-hover">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
                  <div>
                    <span className="font-label text-xs uppercase tracking-wider text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
                      {education.degree}
                    </span>
                    <h3 className="font-headline-md text-lg sm:text-xl text-[#222426] dark:text-[#f0f1f0] font-bold mt-0.5">
                      {education.institution}
                    </h3>
                  </div>
                  <span className="px-space-sm py-1 rounded bg-[#f1f2ef] dark:bg-[#22252a] font-label text-xs text-[#535662] dark:text-neutral-300 w-fit">
                    {education.period}
                  </span>
                </div>

                {/* 3 Academic Metrics */}
                <div className="grid grid-cols-3 gap-space-sm py-space-xs">
                  <div className="p-space-sm bg-[#f7f7f5] dark:bg-[#202328] rounded-lg border border-[#e2e4e0] dark:border-[#26292e] text-center shadow-sm">
                    <span className="font-label text-[10px] sm:text-[11px] text-[#535662] dark:text-neutral-400 block mb-1 uppercase tracking-wider">
                      CUMULATIVE GPA
                    </span>
                    <span className="font-headline-md text-base sm:text-lg text-[#2d62d5] dark:text-[#6d94f5] font-bold">
                      {education.gpa}
                    </span>
                  </div>
                  <div className="p-space-sm bg-[#f7f7f5] dark:bg-[#202328] rounded-lg border border-[#e2e4e0] dark:border-[#26292e] text-center shadow-sm">
                    <span className="font-label text-[10px] sm:text-[11px] text-[#535662] dark:text-neutral-400 block mb-1 uppercase tracking-wider">
                      TOTAL CREDITS
                    </span>
                    <span className="font-headline-md text-base sm:text-lg text-[#2d62d5] dark:text-[#6d94f5] font-bold">
                      {education.credits}
                    </span>
                  </div>
                  <div className="p-space-sm bg-[#f7f7f5] dark:bg-[#202328] rounded-lg border border-[#e2e4e0] dark:border-[#26292e] text-center shadow-sm">
                    <span className="font-label text-[10px] sm:text-[11px] text-[#535662] dark:text-neutral-400 block mb-1 uppercase tracking-wider">
                      GRADUATION PREDICATE
                    </span>
                    <span className="font-headline-sm text-xs sm:text-sm text-[#2d62d5] dark:text-[#6d94f5] font-bold block truncate">
                      {education.honors}
                    </span>
                  </div>
                </div>

                <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed">
                  {education.description}
                </p>

                {/* Coursework Tags */}
                <div className="space-y-space-xs pt-space-xs">
                  <span className="font-label text-[11px] uppercase tracking-wider text-[#222426] dark:text-[#f0f1f0] font-bold block">
                    CORE COURSEWORK &amp; RESEARCH CONCENTRATION
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {education.coursework.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 bg-[#f1f2ef] dark:bg-[#22252a] rounded text-[11px] font-medium uppercase tracking-wider text-[#222426] dark:text-neutral-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Honors & Awards Carousel Column (Max 3 items, 2-page pagination) */}
          <div className="lg:col-span-4">
            <BlurFade inView={true} duration={0.45} delay={0.12} blur="6px" offset={8}>
              <div className="p-space-lg bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex flex-col justify-between card-hover min-h-[380px]">
                <div>
                  <div className="flex items-center justify-between mb-space-sm">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-[#2d62d5] dark:text-[#6d94f5] text-[18px]">
                        workspace_premium
                      </span>
                      <h3 className="font-headline-sm text-sm uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
                        HONORS &amp; AWARDS
                      </h3>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        aria-label="Previous Honors Page"
                        disabled={honorPage === 0}
                        onClick={() => setHonorPage((p) => Math.max(0, p - 1))}
                        className={`w-7 h-7 flex items-center justify-center rounded border border-[#e2e4e0] dark:border-[#26292e] transition-all active:scale-95 ${
                          honorPage === 0
                            ? "opacity-40 cursor-not-allowed bg-[#f7f7f5] dark:bg-[#202328]"
                            : "cursor-pointer bg-white dark:bg-[#1a1d21] shadow-sm text-on-surface dark:text-[#f0f1f0] hover:text-[#2d62d5] dark:hover:text-[#6d94f5]"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                      </button>
                      <button
                        aria-label="Next Honors Page"
                        disabled={honorPage >= totalPages - 1}
                        onClick={() => setHonorPage((p) => Math.min(totalPages - 1, p + 1))}
                        className={`w-7 h-7 flex items-center justify-center rounded border border-[#e2e4e0] dark:border-[#26292e] transition-all active:scale-95 ${
                          honorPage >= totalPages - 1
                            ? "opacity-40 cursor-not-allowed bg-[#f7f7f5] dark:bg-[#202328]"
                            : "cursor-pointer bg-white dark:bg-[#1a1d21] shadow-sm text-on-surface dark:text-[#f0f1f0] hover:text-[#2d62d5] dark:hover:text-[#6d94f5]"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                      </button>
                    </div>
                  </div>

                  {/* Honors List: Exactly current page items */}
                  <div className="space-y-space-xs transition-opacity duration-300">
                    {currentHonors.map((h) => (
                      <div
                        key={h.id}
                        className="p-space-sm bg-[#f7f7f5] dark:bg-[#202328] rounded-lg border border-[#e2e4e0] dark:border-[#26292e] transition-all"
                      >
                        <div className="flex items-center justify-between font-label text-[10px] text-[#535662] dark:text-neutral-400 mb-0.5">
                          <span className="text-[#2d62d5] dark:text-[#6d94f5] font-semibold uppercase tracking-wider">
                            {h.category}
                          </span>
                          <span>{h.date}</span>
                        </div>
                        <h4 className="font-body-md text-xs sm:text-sm text-[#222426] dark:text-[#f0f1f0] font-semibold">
                          {h.title}
                        </h4>
                        <p className="font-body-sm text-[12px] text-[#535662] dark:text-neutral-400 mt-0.5 leading-snug">
                          {h.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pagination status & dots */}
                <div className="flex items-center justify-between pt-space-xs mt-space-sm border-t border-[#e2e4e0] dark:border-[#26292e]">
                  <span className="font-label text-[11px] text-[#535662] dark:text-neutral-400">
                    {startIndex + 1 === endIndex
                      ? `Showing ${startIndex + 1} of ${totalHonors} Honors`
                      : `Showing ${startIndex + 1}–${endIndex} of ${totalHonors} Honors`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setHonorPage(idx)}
                        aria-label={`View Page ${idx + 1} Honors`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          honorPage === idx
                            ? "w-5 bg-[#2d62d5] dark:bg-[#6d94f5]"
                            : "w-1.5 bg-[#e2e4e0] dark:bg-[#26292e] hover:bg-[#9daa9b]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
