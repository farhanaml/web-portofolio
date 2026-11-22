import { FOOTER_NAV_LINKS } from "@/lib/constants";
import SocialConnect from "@/components/ui/SocialConnect";

export default function Footer() {
  return (
    <footer className="w-full bg-[#f1f2ef] dark:bg-[#141619] border-t border-[#e2e4e0] dark:border-[#26292e] py-space-2xl transition-colors">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter pb-space-xl border-b border-[#e2e4e0] dark:border-[#26292e]">
          {/* Identity Column */}
          <div className="md:col-span-6 space-y-space-sm">
            <div className="flex items-center gap-space-sm">
              <span className="flex items-center justify-center w-8 h-8 rounded bg-[#e8e8ea] dark:bg-[#202328] text-on-surface dark:text-[#f0f1f0] font-label text-label border border-[#e2e4e0] dark:border-[#26292e] tracking-wider font-bold">
                AFA
              </span>
              <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-[#222426] dark:text-[#f0f1f0] font-bold">
                ACHMAL FARHAN ASHIDIQY
              </span>
            </div>
            <p className="font-label text-label text-[#535662] dark:text-neutral-400 uppercase tracking-wider">
              Informatics | Data Science
            </p>
            <p className="font-body-sm text-body-sm text-[#535662] dark:text-neutral-400 max-w-sm pt-space-xs leading-relaxed">
              Engineering rigorous machine learning models and high-performance analytical systems with an editorial design sensibility.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-space-sm">
            <span className="font-label text-label uppercase tracking-widest text-[#535662] dark:text-neutral-400">
              Navigation
            </span>
            <nav className="flex flex-col space-y-space-xs pt-space-xs" aria-label="Footer Navigation">
              {FOOTER_NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-label text-label uppercase tracking-wider text-[#535662] dark:text-neutral-400 hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect Column — Verified URLs with Brand Icons & Clipboard Copy */}
          <div className="md:col-span-3 space-y-space-sm">
            <span className="font-label text-label uppercase tracking-widest text-[#535662] dark:text-neutral-400">
              Connect
            </span>
            <SocialConnect variant="list" />
          </div>
        </div>

        {/* Copyright and signature */}
        <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <span className="font-label text-label text-[#535662] dark:text-neutral-400">
            © 2026 Achmal Farhan Ashidiqy. All rights reserved.
          </span>
          <span className="font-label text-label text-[#535662] dark:text-neutral-400">
            Crafted with Precision &amp; Rigor
          </span>
        </div>
      </div>
    </footer>
  );
}
