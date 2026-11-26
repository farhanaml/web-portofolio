import { expertiseCategories } from "@/data/activities";
import { BlurFade } from "@/components/ui/blur-fade";
import CardSpotlight from "@/components/ui/CardSpotlight";
import Spotlight from "@/components/ui/Spotlight";

export default function ExpertiseSection() {
  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-[#f7f7f5] dark:bg-[#111315] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden dot-pattern"
      id="skills"
    >
      {/* Hero-matching Aceternity UI Spotlight for subtle ethereal ambient depth in dark mode */}
      <Spotlight
        className="-top-40 right-0 md:right-32 md:-top-20 hidden dark:block"
        fill="#6d94f5"
      />

      {/* Seamless gradient overlay fading dot pattern into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f7f7f5] dark:to-[#111315] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        {/* Section Header */}
        <BlurFade inView={true} duration={0.45} blur="6px" offset={8}>
          <div className="space-y-space-xs mb-space-lg">
            <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
              02 / COMPETENCIES
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              TECHNICAL EXPERTISE
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Rangkaian keahlian yang mencakup analisis data, machine learning, pengelolaan basis data, dan pengembangan solusi berbasis teknologi.
            </p>
          </div>
        </BlurFade>

        {/* 2x2 Grid of Category Cards with CardSpotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {expertiseCategories.map((cat, idx) => (
            <BlurFade
              key={cat.id}
              inView={true}
              duration={0.45}
              delay={0.05 * (idx + 1)}
              blur="6px"
              offset={8}
            >
              <CardSpotlight className="p-space-lg sm:p-space-xl card-hover flex flex-col justify-between h-full shadow-sm hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between mb-space-sm">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-[#2d62d5] dark:text-[#6d94f5] text-[20px]">
                        {cat.icon}
                      </span>
                      <h3 className="font-headline-sm text-sm sm:text-base uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="font-label text-xs text-on-surface-variant dark:text-neutral-400">
                      {cat.number}
                    </span>
                  </div>
                  <p className="font-body-sm text-xs sm:text-sm text-[#535662] dark:text-neutral-400 mb-space-md leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 bg-[#f1f2ef] dark:bg-[#22252a] rounded text-[11px] font-semibold uppercase tracking-wider text-[#222426] dark:text-neutral-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardSpotlight>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
