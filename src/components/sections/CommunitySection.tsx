import { activities } from "@/data/activities";
import { BlurFade } from "@/components/ui/blur-fade";
import Spotlight from "@/components/ui/Spotlight";

export default function CommunitySection() {
  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-surface-container-low/60 dark:bg-[#16181b] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden dot-pattern"
      id="community"
    >
      {/* Expertise/Hero-matching Aceternity UI Spotlight for dark mode */}
      <Spotlight
        className="-top-40 left-0 md:left-40 md:-top-20 hidden dark:block"
        fill="#6d94f5"
      />

      {/* Seamless gradient overlay fading dot pattern into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f1f2ef]/80 dark:to-[#16181b] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        {/* Section Header */}
        <BlurFade inView={true} duration={0.45} blur="6px" offset={8}>
          <div className="space-y-space-xs mb-space-lg">
            <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
              08 / COMMUNITY &amp; ACTIVITIES
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              BEYOND THE SCREEN
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Terus belajar, berkontribusi, dan berkembang melalui berbagai pengalaman.
            </p>
          </div>
        </BlurFade>

        {/* Asymmetrical Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {activities.map((act, idx) => (
            <div key={act.id} className="md:col-span-4">
              <BlurFade
                inView={true}
                duration={0.45}
                delay={0.05 * (idx + 1)}
                blur="6px"
                offset={8}
                className="h-full"
              >
                <div className="bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] overflow-hidden shadow-sm card-hover transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-surface-container">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        alt={act.imageAlt}
                        src={act.imageUrl}
                      />
                      <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 dark:bg-[#111315]/95 backdrop-blur font-label text-[11px] text-[#222426] dark:text-[#f0f1f0] font-medium shadow-sm">
                        {act.locationTag}
                      </div>
                    </div>

                    <div className="p-space-md sm:p-space-lg space-y-space-xs">
                      <span className="font-label text-xs text-[#2d62d5] dark:text-[#6d94f5] uppercase tracking-wider font-semibold">
                        {act.category}
                      </span>
                      <h3 className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-bold">
                        {act.title}
                      </h3>
                      <p className="font-body-sm text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed">
                        {act.description}
                      </p>
                    </div>
                  </div>
                </div>
              </BlurFade>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
