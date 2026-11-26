import { research } from "@/data/research";
import { BlurFade } from "@/components/ui/blur-fade";
import CardSpotlight from "@/components/ui/CardSpotlight";
import Spotlight from "@/components/ui/Spotlight";

export default function ResearchSection() {
  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-[#f7f7f5] dark:bg-[#111315] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden dot-pattern"
      id="research"
    >
      {/* Expertise/Hero-matching Aceternity UI Spotlight for dark mode */}
      <Spotlight
        className="-top-40 left-0 md:left-40 md:-top-20 hidden dark:block"
        fill="#6d94f5"
      />

      {/* Seamless gradient overlay fading dot pattern into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f7f7f5] dark:to-[#111315] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        <BlurFade inView={true} duration={0.45} blur="6px" offset={8}>
          <div className="space-y-space-xs mb-space-lg">
            <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
              04 / PUBLICATIONS &amp; THESIS
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              RESEARCH &amp; SCIENTIFIC PUBLICATIONS
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Kontribusi riset akademik di bidang Natural Language Processing dan Analisis Sentimen Bahasa Indonesia.
            </p>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
          {research.map((item, idx) => (
            <BlurFade
              key={item.id}
              inView={true}
              duration={0.45}
              delay={0.06 * (idx + 1)}
              blur="6px"
              offset={8}
            >
              <CardSpotlight className="p-space-lg sm:p-space-xl card-hover flex flex-col justify-between h-full shadow-sm hover:shadow-md">
                <div className="space-y-space-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border ${
                        item.badgeColor === "sage"
                          ? "bg-[#9daa9b]/30 dark:bg-[#9daa9b]/25 text-[#3d4a3e] dark:text-[#c4cec2] border-[#9daa9b]/35"
                          : "bg-[#dae1ff] dark:bg-[#2d62d5]/30 text-[#2d62d5] dark:text-[#6d94f5] border-[#2d62d5]/20"
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        item.badgeColor === "sage"
                          ? "text-[#9daa9b]"
                          : "text-[#2d62d5] dark:text-[#6d94f5]"
                      }`}
                    >
                      {item.badgeColor === "sage" ? "school" : "verified"}
                    </span>
                  </div>

                  <h3 className="font-headline-md text-base sm:text-lg text-[#222426] dark:text-[#f0f1f0] font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-label text-xs text-[#2d62d5] dark:text-[#6d94f5] font-semibold uppercase tracking-wider">
                    {item.journal}
                  </p>
                  <p className="font-body-sm text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed">
                    {item.abstract}
                  </p>

                  {/* Benchmark panel */}
                  <div className="p-2.5 bg-[#f7f7f5] dark:bg-[#202328] rounded-lg border border-[#e2e4e0] dark:border-[#26292e]">
                    <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block mb-0.5 font-semibold">
                      {item.benchmarks.title}
                    </span>
                    <span className="font-headline-sm text-sm sm:text-base text-[#2d62d5] dark:text-[#6d94f5] font-bold block">
                      {item.benchmarks.metrics}
                    </span>
                    <span className="font-body-sm text-xs text-[#535662] dark:text-neutral-400">
                      {item.benchmarks.details}
                    </span>
                  </div>
                </div>

                {/* Footer row */}
                <div className="pt-space-md border-t border-[#e2e4e0]/60 dark:border-[#26292e]/60 flex items-center justify-between mt-space-md">
                  {item.url && item.url !== "#" ? (
                    <a
                      className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-wider font-semibold text-[#2d62d5] dark:text-[#6d94f5] hover:underline"
                      href={item.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span>{item.linkText}</span>
                      <span className="material-symbols-outlined text-[15px]">north_east</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-wider font-semibold text-[#535662] dark:text-neutral-400">
                      <span>{item.linkText}</span>
                      <span className="material-symbols-outlined text-[15px]">article</span>
                    </span>
                  )}
                  <span className="font-label text-[11px] text-[#535662] dark:text-neutral-400">
                    {item.statusLabel}
                  </span>
                </div>
              </CardSpotlight>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
