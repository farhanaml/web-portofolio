import { profile } from "@/data/profile";
import { CV_PATH } from "@/lib/constants";
import { BlurFade } from "@/components/ui/blur-fade";
import { DirectionAwareHover } from "@/components/ui/direction-aware-hover";
import Spotlight from "@/components/ui/Spotlight";
import SocialConnect from "@/components/ui/SocialConnect";

export default function HeroSection() {
  return (
    <section
      className="relative w-full pt-space-lg lg:pt-space-2xl pb-space-xl lg:pb-space-2xl overflow-hidden dot-pattern"
      id="home"
    >
      {/* Aceternity UI Spotlight for subtle ethereal ambient depth in dark mode */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 hidden dark:block"
        fill="#6d94f5"
      />

      {/* Seamless gradient overlay fading dot pattern into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f7f7f5] dark:to-[#111315] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col space-y-space-md z-10">
            {/* 1. Greeting & Availability Badge */}
            <BlurFade duration={0.45} delay={0} blur="6px" offset={6}>
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-on-surface-variant dark:text-neutral-400 font-semibold">
                  HELLO, I&apos;M
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9daa9b]/25 dark:bg-[#9daa9b]/20 text-[#3d4a3e] dark:text-[#c4cec2] font-label text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#9daa9b]/30">
                  <span className="w-2 h-2 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5] animate-ping" />
                  <span className="w-1.5 h-1.5 -ml-2.5 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5]" />
                  GRADUATE CANDIDATE • OPEN TO OPPORTUNITIES
                </span>
              </div>
            </BlurFade>

            {/* 2. Name & Title */}
            <BlurFade duration={0.45} delay={0.07} blur="6px" offset={8}>
              <div className="space-y-1">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-[#222426] dark:text-[#f0f1f0] tracking-tight uppercase leading-[1.1] font-bold">
                  {profile.name}
                  <br />
                  <span className="text-[#2d62d5] dark:text-[#6d94f5]">{profile.surname}</span>
                </h1>
                <p className="font-label text-xs sm:text-sm tracking-widest uppercase text-[#535662] dark:text-neutral-400 font-semibold pt-1">
                  {profile.headlineRole}
                </p>
              </div>
            </BlurFade>

            {/* 3. Bio Narrative & Metadata Pills */}
            <BlurFade duration={0.45} delay={0.14} blur="6px" offset={8}>
              <div className="space-y-space-md">
                <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-300 max-w-xl leading-relaxed">
                  {profile.bio}{" "}
                  <span className="text-[#535662] dark:text-neutral-400">{profile.bioExtended}</span>
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#535662] dark:text-neutral-300 font-label text-[11px] uppercase tracking-wider shadow-sm">
                    {profile.degreeLabel} ({profile.degreeGpa})
                  </span>
                  <span className="text-[#e2e4e0] dark:text-[#26292e]">•</span>
                  <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#535662] dark:text-neutral-300 font-label text-[11px] uppercase tracking-wider shadow-sm">
                    {profile.university}
                  </span>
                  <span className="text-[#e2e4e0] dark:text-[#26292e]">•</span>
                  <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#535662] dark:text-neutral-300 font-label text-[11px] uppercase tracking-wider shadow-sm">
                    {profile.location}
                  </span>
                </div>
              </div>
            </BlurFade>

            {/* 4. CTA Buttons & Social Connection Row */}
            <BlurFade duration={0.45} delay={0.21} blur="6px" offset={8}>
              <div className="space-y-space-md pt-space-xs">
                <div className="flex flex-wrap items-center gap-space-sm">
                  <a
                    className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-lg bg-[#2d62d5] hover:bg-[#1c50be] active:scale-[0.98] dark:bg-[#2d62d5] dark:hover:bg-[#3f73e5] text-white font-label text-xs uppercase tracking-wider transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
                    href="#projects"
                  >
                    <span>EXPLORE MY WORK</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                  <a
                    className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-lg bg-white dark:bg-[#1a1d21] hover:bg-neutral-100 dark:hover:bg-[#22252a] active:scale-[0.98] text-[#222426] dark:text-[#f0f1f0] border border-[#e2e4e0] dark:border-[#26292e] font-label text-xs uppercase tracking-wider transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
                    href={CV_PATH}
                    download="Achmal-Farhan-Ashidiqy-CV.pdf"
                  >
                    <span className="material-symbols-outlined text-[16px]">description</span>
                    <span>DOWNLOAD MY CV</span>
                  </a>
                </div>

                <div className="flex items-center gap-space-md pt-space-xs">
                  <span className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant dark:text-neutral-400 font-semibold">
                    CONNECT
                  </span>
                  <div className="h-px w-8 bg-[#e2e4e0] dark:bg-[#26292e]" />
                  <SocialConnect />
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Hero Right Column (Rounded Portrait Aligned with Upper Hero Intro + DirectionAwareHover) */}
          <div className="lg:col-span-5 relative flex items-start justify-center lg:justify-end">
            <BlurFade duration={0.55} delay={0.12} blur="6px" offset={8} className="w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[360px] flex items-center justify-center">
                {/* Ambient radial glow behind portrait */}
                <div className="absolute inset-4 rounded-full bg-[#9daa9b]/20 dark:bg-[#2d62d5]/15 pointer-events-none blur-2xl" />

                {/* Subtle geometric orbital arc */}
                <div className="hidden sm:block absolute -inset-3 rounded-[2.25rem] border border-[#2d62d5]/15 dark:border-[#6d94f5]/20 pointer-events-none" />
                <div className="hidden sm:block absolute -inset-6 rounded-[2.75rem] border border-dashed border-[#9daa9b]/30 dark:border-[#9daa9b]/20 pointer-events-none" />

                {/* Floating metadata badge: AVAILABLE */}
                <div className="absolute top-3 right-2 sm:-right-3 z-30 px-3 py-1 rounded-full bg-white/95 dark:bg-[#1a1d21]/95 backdrop-blur-md border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex items-center gap-1.5 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-label text-[10px] uppercase tracking-widest text-[#222426] dark:text-[#f0f1f0] font-semibold">
                    AVAILABLE FOR HIRE
                  </span>
                </div>

                {/* Floating metadata badge: LOCATION */}
                <div className="absolute bottom-4 left-2 sm:-left-4 z-30 px-3 py-1 rounded-full bg-white/95 dark:bg-[#1a1d21]/95 backdrop-blur-md border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex items-center gap-1.5 pointer-events-none">
                  <span className="material-symbols-outlined text-[13px] text-[#2d62d5] dark:text-[#6d94f5]">
                    pin_drop
                  </span>
                  <span className="font-label text-[10px] uppercase tracking-wider text-[#535662] dark:text-neutral-300 font-medium">
                    {profile.basedIn}
                  </span>
                </div>

                {/* Rounded Portrait with Aceternity DirectionAwareHover */}
                <DirectionAwareHover
                  imageUrl={profile.avatarUrl}
                  imageAlt="Achmal Farhan Ashidiqy — Bachelor of Informatics Graduation Portrait"
                  className="w-[280px] sm:w-[340px] lg:w-[360px] h-[360px] sm:h-[430px] lg:h-[460px] rounded-3xl border border-[#e2e4e0] dark:border-[#26292e] bg-[#f1f2ef] dark:bg-[#16181b] shadow-md z-10"
                  imageClassName="object-cover object-[center_18%] dark:portrait-blend-mask"
                />
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
