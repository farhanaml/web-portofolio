import { experience } from "@/data/experience";
import { BlurFade } from "@/components/ui/blur-fade";
import GridPattern from "@/components/ui/GridPattern";

export default function ExperienceSection() {
  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-surface-container-low/60 dark:bg-[#16181b] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden"
      id="experience"
    >
      {/* About-matching Magic UI GridPattern for subtle architectural data-engineering texture */}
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
              03 / CAREER
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              EXPERIENCE &amp; JOURNEY
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Pengalaman langsung dalam layanan kesehatan publik, program magang berbasis proyek di bidang data science, serta administrasi dan pelayanan akademik di lingkungan universitas.
            </p>
          </div>
        </BlurFade>

        {/* Vertical Timeline Experience Cards */}
        <div className="space-y-space-lg relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:-translate-x-1/2 before:h-full before:w-px before:bg-[#e2e4e0] dark:before:bg-[#26292e]">
          {experience.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <BlurFade
                key={item.id}
                inView={true}
                duration={0.45}
                delay={0.05 * ((index % 3) + 1)}
                blur="6px"
                offset={8}
              >
                <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
                  {/* Text Content Column */}
                  <div
                    className={`w-full md:w-5/12 pl-12 md:pl-0 ${
                      isEven ? "order-2 md:order-1" : "order-2 md:order-3"
                    }`}
                  >
                    <div className="p-space-md sm:p-space-lg bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm card-hover transition-all">
                      <div className="flex items-center justify-between mb-space-xs">
                        <span className="px-2 py-0.5 rounded bg-[#dae1ff] dark:bg-[#2d62d5]/30 text-[#2d62d5] dark:text-[#6d94f5] font-label text-[10px] uppercase tracking-wider font-semibold">
                          {item.type}
                        </span>
                        <span className="font-label text-[11px] text-[#535662] dark:text-neutral-400">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-headline-md text-base sm:text-lg text-[#222426] dark:text-[#f0f1f0] font-bold">
                        {item.role}
                      </h3>
                      <p className="font-body-md text-xs sm:text-sm text-[#2d62d5] dark:text-[#6d94f5] font-medium mb-space-xs">
                        {item.company} {item.division ? `— ${item.division}` : ""}
                      </p>
                      <p className="font-body-sm text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed mb-space-sm">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-space-xs">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-[#f1f2ef] dark:bg-[#22252a] text-[#222426] dark:text-neutral-300 font-label text-[10px] sm:text-[11px] uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline Center Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#2d62d5] text-white flex items-center justify-center z-10 shadow-sm border-2 border-white dark:border-[#111315]">
                    <span className="material-symbols-outlined text-[16px]">
                      {index === 0
                        ? "school"
                        : index === 1
                        ? "model_training"
                        : index === 2
                        ? "database"
                        : "local_hospital"}
                    </span>
                  </div>

                  {/* Image Column */}
                  <div
                    className={`hidden md:block md:w-5/12 ${
                      isEven
                        ? "order-3 pl-space-md"
                        : "order-1 text-right pr-space-md"
                    }`}
                  >
                    {item.imageUrl && (
                      <div className="group relative overflow-hidden rounded-xl border border-[#e2e4e0] dark:border-[#26292e] bg-white dark:bg-[#1a1d21] shadow-sm card-hover transition-all text-left">
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt || item.company}
                          className="w-full h-40 object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="p-space-sm flex items-center justify-between bg-white dark:bg-[#1a1d21]">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#f1f2ef] dark:bg-[#202328] border border-[#e2e4e0] dark:border-[#26292e] font-label text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-300 font-medium">
                            {item.imageBadge || item.role}
                          </span>
                          <span className="material-symbols-outlined text-[16px] text-[#2d62d5] dark:text-[#6d94f5]">
                            {index === 0
                              ? "school"
                              : index === 1
                              ? "analytics"
                              : index === 2
                              ? "insights"
                              : "verified"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
