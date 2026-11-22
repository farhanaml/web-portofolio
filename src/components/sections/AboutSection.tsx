import { profile } from "@/data/profile";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GridPattern from "@/components/ui/GridPattern";

export default function AboutSection() {
  return (
    <section
      className="relative w-full bg-surface-container-low/60 dark:bg-[#16181b] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors py-space-xl lg:py-space-2xl overflow-hidden"
      id="about"
    >
      {/* Magic UI GridPattern for subtle architectural data-engineering texture */}
      <GridPattern
        width={32}
        height={32}
        className="absolute inset-0 stroke-[#535662]/10 dark:stroke-neutral-700/20 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        {/* Section Header */}
        <ScrollReveal fade threshold={0.1}>
          <div className="space-y-space-xs mb-space-lg">
            <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
              01 / IDENTITY
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
              ABOUT ME
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400">
              Rasa ingin tahu mendorong pembelajaran. Pengalaman praktis mendorong pertumbuhan.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left: Narrative & Academic Highlights */}
          <div className="lg:col-span-7 space-y-space-md">
            <ScrollReveal delay={1} threshold={0.1}>
              <p className="font-body-lg text-xs sm:text-sm text-[#222426] dark:text-[#f0f1f0] leading-relaxed">
                Di balik setiap deretan angka dan baris kode, selalu ada cerita yang menunggu untuk diterjemahkan menjadi keputusan bermakna. Sebagai lulusan S1 Teknik Informatika Universitas Muhammadiyah Malang, saya menaruh minat mendalam pada dunia Data Analytics, Data Science, dan Machine Learning. Melalui berbagai pengalaman project-based internship dan proyek end-to-end—mulai dari merapikan data mentah, melakukan exploratory data analysis (EDA), feature engineering, hingga membangun dan mengevaluasi model prediktif, saya terbiasa mengubah kerumitan data menjadi insight yang jernih. Dengan bekal Python, SQL, Pandas, dan Scikit-learn, Excel, dan tools lainya, saya siap menjembatani data mentah menuju rekomendasi strategis yang berdampak nyata.
              </p>
            </ScrollReveal>

            {/* 3 Metric Pills */}
            <ScrollReveal delay={2} threshold={0.1}>
              <div className="pt-space-xs grid grid-cols-3 gap-space-sm">
                <div className="p-space-sm bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] rounded-lg shadow-sm card-hover">
                  <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 block mb-1">
                    DEGREE
                  </span>
                  <span className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-semibold block">
                    {profile.degreeLabel}
                  </span>
                  <span className="font-label text-[11px] text-[#535662] dark:text-neutral-400 block mt-0.5">
                    {profile.degreeGpa}
                  </span>
                </div>
                <div className="p-space-sm bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] rounded-lg shadow-sm card-hover">
                  <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 block mb-1">
                    CREDITS
                  </span>
                  <span className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-semibold block">
                    {profile.creditsLabel}
                  </span>
                  <span className="font-label text-[11px] text-[#535662] dark:text-neutral-400 block mt-0.5">
                    Completed
                  </span>
                </div>
                <div className="p-space-sm bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] rounded-lg shadow-sm card-hover">
                  <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 block mb-1">
                    FOCUS
                  </span>
                  <span className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-semibold block">
                    Data &amp; AI
                  </span>
                  <span className="font-label text-[11px] text-[#535662] dark:text-neutral-400 block mt-0.5">
                    {profile.focusArea}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Profile Pass Card — Non-misleading academic profile representation */}
            <ScrollReveal delay={3} threshold={0.1}>
              <div className="p-space-md bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm relative overflow-hidden flex flex-col sm:flex-row items-center gap-space-md card-hover">
                <div className="relative shrink-0">
                  <div className="w-24 h-32 sm:w-28 sm:h-36 rounded-lg overflow-hidden border-2 border-white dark:border-[#26292e] shadow-md relative bg-surface-container">
                    <img
                      src={profile.passPhotoUrl}
                      alt="Achmal Farhan Ashidiqy - Portrait Photo"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-[#2d62d5] text-white font-label text-[9px] uppercase tracking-wider font-semibold shadow-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[11px]">badge</span>
                    <span>PROFILE</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-space-xs text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#9daa9b]/25 dark:bg-[#9daa9b]/20 text-[#3d4a3e] dark:text-[#c4cec2] font-label text-[10px] uppercase tracking-wider font-semibold border border-[#9daa9b]/30">
                      {profile.classOf}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-sm sm:text-base text-[#222426] dark:text-[#f0f1f0] font-bold tracking-tight">
                      {profile.name} {profile.surname}
                    </h3>
                    <p className="font-body-sm text-xs text-[#535662] dark:text-neutral-400 mt-0.5 leading-snug">
                      Teknik Informatika • Universitas Muhammadiyah Malang
                    </p>
                  </div>
                  <div className="pt-space-xs flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-[#f1f2ef] dark:bg-[#202328] font-label text-[10px] uppercase tracking-wider text-[#535662] dark:text-neutral-300">
                      {profile.degreeLabel}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#f1f2ef] dark:bg-[#202328] font-label text-[10px] uppercase tracking-wider text-[#535662] dark:text-neutral-300">
                      {profile.degreeGpa}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: 3 Editorial Highlight Cards */}
          <div className="lg:col-span-5 space-y-space-sm">
            {profile.highlights.map((h, i) => (
              <ScrollReveal key={i} delay={(i + 1) as 1 | 2 | 3} threshold={0.1}>
                <div className="p-space-md bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm space-y-space-xs hover:border-[#2d62d5]/40 transition-all card-hover">
                  <div className="flex items-center gap-space-xs text-[#2d62d5] dark:text-[#6d94f5]">
                    <span className="material-symbols-outlined text-[20px]">{h.icon}</span>
                    <h3 className="font-headline-sm text-sm sm:text-base uppercase text-[#222426] dark:text-[#f0f1f0] font-bold">
                      {h.title}
                    </h3>
                  </div>
                  <p className="font-body-sm text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed">
                    {h.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
