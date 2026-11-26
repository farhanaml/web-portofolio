import { projects } from "@/data/projects";
import { BlurFade } from "@/components/ui/blur-fade";
import CardSpotlight from "@/components/ui/CardSpotlight";
import GridPattern from "@/components/ui/GridPattern";

export default function ProjectsSection() {
  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-[#f7f7f5] dark:bg-[#111315] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden"
      id="projects"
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
              05 / PORTFOLIO
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              SELECTED WORK
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Mengolah ide dan data menjadi solusi yang aplikatif dan bernilai.
            </p>
          </div>
        </BlurFade>

        {/* 3-Column Projects Grid with Aceternity CardSpotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          {projects.map((p, idx) => (
            <BlurFade
              key={p.id}
              inView={true}
              duration={0.45}
              delay={0.05 * (idx + 1)}
              blur="6px"
              offset={8}
            >
              <CardSpotlight className="card-hover flex flex-col justify-between group h-full shadow-sm hover:shadow-md">
                <div>
                  {/* Thumbnail */}
                  <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-[#f1f2ef] dark:bg-[#202328]">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={p.imageAlt}
                      src={p.imageUrl}
                    />
                    <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 dark:bg-[#111315]/95 backdrop-blur font-label text-[10px] uppercase tracking-wider text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
                      {p.categoryBadge}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-space-md sm:p-space-lg space-y-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400">
                        {p.projectNumber}
                      </span>
                      <span className="font-label text-xs text-[#556255] dark:text-neutral-300 font-medium">
                        {p.period}
                      </span>
                    </div>

                    <h3 className="font-headline-md text-base sm:text-lg text-[#222426] dark:text-[#f0f1f0] font-bold group-hover:text-[#2d62d5] dark:group-hover:text-[#6d94f5] transition-colors">
                      {p.title}
                    </h3>

                    <p className="font-body-sm text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed">
                      {p.description}
                    </p>

                    {/* Benchmark Panel */}
                    <div className="p-2.5 bg-[#f7f7f5] dark:bg-[#202328] rounded-lg border border-[#e2e4e0] dark:border-[#26292e] my-space-xs">
                      <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block mb-0.5 font-semibold">
                        {p.benchmark.title}
                      </span>
                      <span className="font-headline-sm text-sm sm:text-base text-[#2d62d5] dark:text-[#6d94f5] font-bold block">
                        {p.benchmark.highlight}
                      </span>
                      <span className="font-body-sm text-xs text-[#535662] dark:text-neutral-400 block mt-0.5">
                        {p.benchmark.details}
                      </span>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#f1f2ef] dark:bg-[#22252a] text-[#222426] dark:text-neutral-200 text-[10px] font-semibold uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-space-md sm:p-space-lg pt-0 flex items-center justify-between mt-auto border-t border-[#e2e4e0]/40 dark:border-[#26292e]/40 pt-space-xs">
                  <a
                    className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider font-semibold text-[#2d62d5] dark:text-[#6d94f5] hover:underline"
                    href={p.detailsUrl || p.repoUrl || p.demoUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>View Details</span>
                    <span className="material-symbols-outlined text-[15px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                      north_east
                    </span>
                  </a>
                  <div className="flex items-center gap-2">
                    {p.repoUrl && (
                      <a
                        aria-label="Repository Link"
                        className="text-[#535662] dark:text-neutral-400 hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors p-1"
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="material-symbols-outlined text-[18px]">code</span>
                      </a>
                    )}
                    {p.demoUrl && (
                      <a
                        aria-label="Project Link / Demo"
                        className="text-[#535662] dark:text-neutral-400 hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors p-1"
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                      </a>
                    )}
                  </div>
                </div>
              </CardSpotlight>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
