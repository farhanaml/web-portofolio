import { profile } from "@/data/profile";
import { CV_PATH } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Spotlight from "@/components/ui/Spotlight";
import SocialConnect from "@/components/ui/SocialConnect";

export default function HeroSection() {
  return (
    <section
      className="relative w-full pt-space-lg lg:pt-space-2xl pb-0 overflow-hidden dot-pattern"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-end">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col space-y-space-md pb-space-xl lg:pb-space-2xl z-10">
            {/* Greeting & Availability Badge */}
            <ScrollReveal fade threshold={0.05}>
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-on-surface-variant dark:text-neutral-400 font-semibold">
                  HELLO, I&apos;M
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9daa9b]/25 dark:bg-[#9daa9b]/20 text-[#3d4a3e] dark:text-[#c4cec2] font-label text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#9daa9b]/30">
                  <span className="w-2 h-2 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5] animate-ping" />
                  <span className="w-1.5 h-1.5 -ml-2.5 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5]" />
                  FRESH GRADUATE • OPEN TO INTERNSHIP & FULL-TIME ROLES
                </span>
              </div>
            </ScrollReveal>

            {/* Name & Title with Refined Typography Scale */}
            <ScrollReveal delay={1} threshold={0.05}>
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
            </ScrollReveal>

            {/* Bio Narrative */}
            <ScrollReveal delay={2} threshold={0.05}>
              <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-300 max-w-xl leading-relaxed">
                {profile.bio}{" "}
                <span className="text-[#535662] dark:text-neutral-400">{profile.bioExtended}</span>
              </p>
            </ScrollReveal>

            {/* Metadata Pills */}
            <ScrollReveal delay={3} threshold={0.05}>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {/* <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#535662] dark:text-neutral-300 font-label text-[11px] uppercase tracking-wider shadow-sm">
                  {profile.degreeLabel} ({profile.degreeGpa})
                </span> */}
                <span className="text-[#e2e4e0] dark:text-[#26292e]">•</span>
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#535662] dark:text-neutral-300 font-label text-[11px] uppercase tracking-wider shadow-sm">
                  {profile.university}
                </span>
                <span className="text-[#e2e4e0] dark:text-[#26292e]">•</span>
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#535662] dark:text-neutral-300 font-label text-[11px] uppercase tracking-wider shadow-sm">
                  {profile.location}
                </span>
              </div>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal delay={4} threshold={0.05}>
              <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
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
            </ScrollReveal>

            {/* Social Connection Row with Recognized Brand Icons & Email Copy */}
            <ScrollReveal delay={5} threshold={0.05}>
              <div className="flex items-center gap-space-md pt-space-sm">
                <span className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant dark:text-neutral-400 font-semibold">
                  CONNECT
                </span>
                <div className="h-px w-8 bg-[#e2e4e0] dark:bg-[#26292e]" />
                <SocialConnect />
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Right Column (Editorial Portrait Composition with Real Yudisium Photo) */}
          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] flex items-end justify-center">
              {/* Ambient radial glow behind portrait for photographic depth */}
              <div className="absolute bottom-12 w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] rounded-full bg-[#9daa9b]/25 dark:bg-[#2d62d5]/15 pointer-events-none blur-2xl" />
              <div className="absolute bottom-16 w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-tr from-[#9daa9b]/30 to-[#2d62d5]/20 dark:from-[#2d62d5]/20 dark:to-transparent pointer-events-none blur-lg" />

              {/* Ultra-thin geometric orbital arcs */}
              <div className="absolute bottom-10 sm:bottom-14 w-[330px] h-[330px] sm:w-[380px] sm:h-[380px] rounded-full border border-[#2d62d5]/25 dark:border-[#6d94f5]/25 pointer-events-none" />
              <div className="absolute bottom-4 sm:bottom-8 w-[370px] h-[370px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-[#9daa9b]/35 dark:border-[#9daa9b]/25 pointer-events-none" />

              {/* Floating royal blue micro-nodes */}
              <span className="absolute top-10 left-4 w-2 h-2 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5] shadow-[0_0_8px_rgba(45,98,213,0.5)] z-20" />
              <span className="absolute top-24 right-2 w-1.5 h-1.5 rounded-full bg-[#2d62d5] dark:bg-[#6d94f5] opacity-70 z-20" />
              <span className="absolute bottom-32 left-0 w-2 h-2 rounded-full bg-[#9daa9b] z-20" />

              {/* Floating metadata badge: AVAILABLE */}
              <div className="absolute top-8 right-2 sm:-right-2 z-30 px-3 py-1 rounded-full bg-white/95 dark:bg-[#1a1d21]/95 backdrop-blur-md border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-label text-[10px] uppercase tracking-widest text-[#222426] dark:text-[#f0f1f0] font-semibold">
                  AVAILABLE FOR HIRE
                </span>
              </div>

              {/* Floating metadata badge: LOCATION */}
              <div className="absolute bottom-24 left-1 sm:-left-4 z-30 px-3 py-1 rounded-full bg-white/95 dark:bg-[#1a1d21]/95 backdrop-blur-md border border-[#e2e4e0] dark:border-[#26292e] shadow-sm flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[13px] text-[#2d62d5] dark:text-[#6d94f5]">
                  pin_drop
                </span>
                <span className="font-label text-[10px] uppercase tracking-wider text-[#535662] dark:text-neutral-300 font-medium">
                  {profile.basedIn}
                </span>
              </div>

              {/* Owner's Actual Yudisium Portrait with Seamless Masked Edge Dissolve */}
              <div className="relative z-10 w-full overflow-hidden flex items-end justify-center pt-6">
                <img
                  className="w-[90%] sm:w-[94%] h-auto max-h-[500px] object-cover object-[center_18%] drop-shadow-md portrait-blend-mask"
                  alt="Achmal Farhan Ashidiqy — Bachelor of Informatics Graduation Portrait"
                  src={profile.avatarUrl}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
