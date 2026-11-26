"use client";

import { useState } from "react";
import { certifications } from "@/data/certifications";
import { BlurFade } from "@/components/ui/blur-fade";
import GridPattern from "@/components/ui/GridPattern";

export default function CertificationsSection() {
  const [currentPage, setCurrentPage] = useState<0 | 1>(0);

  const page1Certs = certifications.slice(0, 6);
  const page2Certs = certifications.slice(6, 12);

  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-[#f7f7f5] dark:bg-[#111315] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden"
      id="certifications"
    >
      {/* About-matching Magic UI GridPattern */}
      <GridPattern
        width={32}
        height={32}
        className="absolute inset-0 stroke-[#535662]/10 dark:stroke-neutral-700/20 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        {/* Section Header */}
        <BlurFade inView={true} duration={0.45} blur="6px" offset={8}>
          <div className="space-y-space-xs mb-space-lg">
            <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
              07 / CREDENTIALS &amp; ACHIEVEMENTS
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              CERTIFICATIONS, TRAINING &amp; ACHIEVEMENTS
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Rangkuman kompetensi profesional, pelatihan terstruktur, pencapaian akademik, dan publikasi ilmiah.
            </p>
          </div>
        </BlurFade>

        {/* Carousel Container */}
        <BlurFade inView={true} duration={0.45} delay={0.06} blur="6px" offset={8}>
          <div className="relative w-full" id="cert-carousel-wrapper">
            {/* Header Controls */}
            <div className="flex items-center justify-between mb-space-md">
              <div className="flex items-center gap-2">
                <span className="font-label text-xs uppercase tracking-widest text-[#535662] dark:text-neutral-400">
                  Showing
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] font-label text-xs text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
                  Page {currentPage + 1} of 2
                </span>
                <span className="font-label text-xs text-[#535662] dark:text-neutral-400">
                  ({certifications.length} Total Verified Items)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous Certifications Page"
                  disabled={currentPage === 0}
                  onClick={() => setCurrentPage(0)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg border border-[#e2e4e0] dark:border-[#26292e] bg-white dark:bg-[#1a1d21] transition-all active:scale-95 ${
                    currentPage === 0
                      ? "text-[#535662] dark:text-neutral-400 opacity-50 cursor-not-allowed"
                      : "text-on-surface dark:text-[#f0f1f0] hover:text-[#2d62d5] dark:hover:text-[#6d94f5] hover:border-[#2d62d5]/40 cursor-pointer shadow-sm"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </button>
                <button
                  type="button"
                  aria-label="Next Certifications Page"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg border border-[#e2e4e0] dark:border-[#26292e] bg-white dark:bg-[#1a1d21] transition-all active:scale-95 ${
                    currentPage === 1
                      ? "text-[#535662] dark:text-neutral-400 opacity-50 cursor-not-allowed"
                      : "text-on-surface dark:text-[#f0f1f0] hover:text-[#2d62d5] dark:hover:text-[#6d94f5] hover:border-[#2d62d5]/40 cursor-pointer shadow-sm"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Carousel Track */}
            <div className="relative overflow-hidden w-full">
              <div
                className="flex w-[200%] transition-transform duration-500 ease-in-out"
                style={{
                  transform: currentPage === 0 ? "translateX(0%)" : "translateX(-50%)",
                }}
              >
                {/* Page 1 (6 Cards) */}
                <div className="w-1/2 pr-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {page1Certs.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-space-md bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex flex-col justify-between card-hover transition-all"
                    >
                      <div className="space-y-space-xs">
                        <div className="flex items-start justify-between mb-space-xs">
                          <div className="w-9 h-9 rounded-lg bg-[#f1f2ef] dark:bg-[#22252a] flex items-center justify-center text-[#2d62d5] dark:text-[#6d94f5] shadow-sm shrink-0">
                            <span className="material-symbols-outlined text-[20px]">
                              {cert.icon}
                            </span>
                          </div>
                          <div className="flex flex-col items-end text-right">
                            <span className="font-label text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-[#9daa9b]/20 text-[#3d4a3e] dark:text-[#c4cec2] border border-[#9daa9b]/30 mb-0.5">
                              {cert.category}
                            </span>
                            <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400">
                              {cert.date}
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-[10px] sm:text-[11px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block">
                          {cert.issuer}
                        </span>
                        <h3 className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-semibold">
                          {cert.title}
                        </h3>
                        <p className="font-body-sm text-xs text-[#535662] dark:text-neutral-400 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                      <div className="pt-space-md space-y-space-xs border-t border-[#e2e4e0]/40 dark:border-[#26292e]/40 mt-space-sm">
                        {cert.credentialUrl && cert.credentialUrl !== "#" ? (
                          <a
                            className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider text-[#2d62d5] dark:text-[#6d94f5] hover:underline font-semibold"
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>View Certificate</span>
                            <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider text-[#535662] dark:text-neutral-400 font-semibold">
                            <span>Institutional Achievement</span>
                            <span className="material-symbols-outlined text-[14px]">verified</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Page 2 (4 Cards) */}
                <div className="w-1/2 pl-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {page2Certs.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-space-md bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex flex-col justify-between card-hover transition-all"
                    >
                      <div className="space-y-space-xs">
                        <div className="flex items-start justify-between mb-space-xs">
                          <div className="w-9 h-9 rounded-lg bg-[#f1f2ef] dark:bg-[#22252a] flex items-center justify-center text-[#2d62d5] dark:text-[#6d94f5] shadow-sm shrink-0">
                            <span className="material-symbols-outlined text-[20px]">
                              {cert.icon}
                            </span>
                          </div>
                          <div className="flex flex-col items-end text-right">
                            <span className="font-label text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-[#9daa9b]/20 text-[#3d4a3e] dark:text-[#c4cec2] border border-[#9daa9b]/30 mb-0.5">
                              {cert.category}
                            </span>
                            <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400">
                              {cert.date}
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-[10px] sm:text-[11px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block">
                          {cert.issuer}
                        </span>
                        <h3 className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-semibold">
                          {cert.title}
                        </h3>
                        <p className="font-body-sm text-xs text-[#535662] dark:text-neutral-400 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                      <div className="pt-space-md space-y-space-xs border-t border-[#e2e4e0]/40 dark:border-[#26292e]/40 mt-space-sm">
                        {cert.credentialUrl && cert.credentialUrl !== "#" ? (
                          <a
                            className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider text-[#2d62d5] dark:text-[#6d94f5] hover:underline font-semibold"
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>Verify Credential</span>
                            <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider text-[#535662] dark:text-neutral-400 font-semibold">
                            <span>Institutional Achievement</span>
                            <span className="material-symbols-outlined text-[14px]">verified</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
