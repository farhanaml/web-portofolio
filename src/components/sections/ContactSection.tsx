"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { CV_PATH } from "@/lib/constants";
import { BlurFade } from "@/components/ui/blur-fade";
import GridPattern from "@/components/ui/GridPattern";
import SocialConnect from "@/components/ui/SocialConnect";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Client-side validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setStatusMessage("Mohon lengkapi semua kolom yang bertanda bintang (*).");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("error");
      setStatusMessage("Format alamat email tidak valid. Mohon periksa kembali.");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    // Elegant fallback when Access Key is not configured
    if (!accessKey || accessKey.trim() === "" || accessKey === "your_access_key_here") {
      setStatus("error");
      setStatusMessage(
        "Email submission is temporarily unavailable. Please contact me directly at achmalfarhan@gmail.com."
      );
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Inquiry from ${formData.name}`,
          message: formData.message.trim(),
          from_name: "Portfolio Contact Form (Farhan)",
          botcheck: false,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setStatusMessage(
          "Thank you! Your inquiry has been sent successfully. I will get back to you shortly."
        );
        // Clear fields on confirmed success
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
        setStatusMessage(
          result.message || "Failed to submit message through the email service. Please try direct email."
        );
      }
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network connection issue while communicating with the submission service. Please contact me via direct email."
      );
    }
  };

  return (
    <section
      className="relative w-full py-space-xl lg:py-space-2xl bg-[#f7f7f5] dark:bg-[#111315] border-t border-[#e2e4e0] dark:border-[#26292e] transition-colors overflow-hidden"
      id="contact"
    >
      {/* About-matching Magic UI GridPattern */}
      <GridPattern
        width={32}
        height={32}
        className="absolute inset-0 stroke-[#535662]/10 dark:stroke-neutral-700/20 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Contact Left Column */}
          <div className="lg:col-span-5 space-y-space-md">
            <BlurFade inView={true} duration={0.45} blur="6px" offset={8}>
              <div className="space-y-space-xs">
                <span className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-[#2d62d5] dark:text-[#6d94f5] font-semibold">
                  GET IN TOUCH
                </span>
                <h2 className="font-headline-lg text-2xl sm:text-3xl uppercase text-[#222426] dark:text-[#f0f1f0] leading-tight font-bold">
                  LET&apos;S CREATE SOMETHING MEANINGFUL.
                </h2>
                <p className="font-body-md text-xs sm:text-sm text-[#535662] dark:text-neutral-400 leading-relaxed">
                  Memiliki peluang kerja sama, project data science, atau tawaran profesional? Mari berdiskusi.
                </p>
              </div>
            </BlurFade>

            <BlurFade inView={true} duration={0.45} delay={0.06} blur="6px" offset={8}>
              <div className="p-space-lg bg-white dark:bg-[#1a1d21] rounded-xl border border-[#e2e4e0] dark:border-[#26292e] space-y-space-md shadow-sm card-hover">
                {/* Direct Email */}
                <div className="flex items-start gap-space-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#f1f2ef] dark:bg-[#22252a] flex items-center justify-center text-[#2d62d5] dark:text-[#6d94f5] shrink-0">
                    <span className="material-symbols-outlined text-[18px]">mail</span>
                  </div>
                  <div>
                    <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block">
                      DIRECT EMAIL
                    </span>
                    <a
                      className="font-body-md text-xs sm:text-sm text-[#222426] dark:text-[#f0f1f0] hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors font-medium"
                      href={`mailto:${profile.email}`}
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-space-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#f1f2ef] dark:bg-[#22252a] flex items-center justify-center text-[#2d62d5] dark:text-[#6d94f5] shrink-0">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                  </div>
                  <div>
                    <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block">
                      LOCATION
                    </span>
                    <span className="font-body-md text-xs sm:text-sm text-[#222426] dark:text-[#f0f1f0] font-medium block">
                      Tulungagung, Jawa Timur, Indonesia
                    </span>
                    <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400 uppercase tracking-wide">
                      Open to Remote &amp; On-Site Opportunities
                    </span>
                  </div>
                </div>

                {/* Profiles & Connect */}
                <div className="flex items-start gap-space-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#f1f2ef] dark:bg-[#22252a] flex items-center justify-center text-[#2d62d5] dark:text-[#6d94f5] shrink-0">
                    <span className="material-symbols-outlined text-[18px]">hub</span>
                  </div>
                  <div>
                    <span className="font-label text-[10px] text-[#535662] dark:text-neutral-400 uppercase tracking-wider block">
                      CONNECT &amp; SOCIAL
                    </span>
                    <div className="pt-1.5">
                      <SocialConnect />
                    </div>
                  </div>
                </div>
              </div>
            </BlurFade>

            {/* Download CV CTA */}
            <BlurFade inView={true} duration={0.45} delay={0.12} blur="6px" offset={8}>
              <a
                className="inline-flex items-center justify-center gap-space-xs w-full py-2.5 rounded-lg bg-white dark:bg-[#1a1d21] hover:bg-neutral-100 dark:hover:bg-[#22252a] active:scale-[0.98] border border-[#e2e4e0] dark:border-[#26292e] text-[#222426] dark:text-[#f0f1f0] font-label text-xs uppercase tracking-wider transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
                href={CV_PATH}
                download="Achmal-Farhan-Ashidiqy-CV.pdf"
              >
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span>DOWNLOAD MY CV</span>
              </a>
            </BlurFade>
          </div>

          {/* Contact Right Column (Web3Forms Real Email Delivery) */}
          <div className="lg:col-span-7">
            <BlurFade inView={true} duration={0.45} delay={0.08} blur="6px" offset={8}>
              <div className="bg-white dark:bg-[#1a1d21] p-space-lg sm:p-space-xl rounded-xl border border-[#e2e4e0] dark:border-[#26292e] shadow-sm card-hover">
                <form className="space-y-space-md" id="contact-form" onSubmit={handleSubmit}>
                  {/* Honeypot for spam protection */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                    <div className="space-y-space-xs">
                      <label
                        className="block font-label text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 font-semibold"
                        htmlFor="contact-name"
                      >
                        Your Name *
                      </label>
                      <input
                        className="w-full px-space-md py-2.5 rounded-lg bg-[#f7f7f5] dark:bg-[#202328] border border-[#e2e4e0] dark:border-[#26292e] text-[#222426] dark:text-[#f0f1f0] placeholder:text-neutral-400 font-body-sm text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#2d62d5] dark:focus:ring-[#6d94f5] transition-all"
                        id="contact-name"
                        placeholder="e.g. Jane Doe"
                        required
                        disabled={status === "loading"}
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-space-xs">
                      <label
                        className="block font-label text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 font-semibold"
                        htmlFor="contact-email"
                      >
                        Your Email *
                      </label>
                      <input
                        className="w-full px-space-md py-2.5 rounded-lg bg-[#f7f7f5] dark:bg-[#202328] border border-[#e2e4e0] dark:border-[#26292e] text-[#222426] dark:text-[#f0f1f0] placeholder:text-neutral-400 font-body-sm text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#2d62d5] dark:focus:ring-[#6d94f5] transition-all"
                        id="contact-email"
                        placeholder="jane@example.com"
                        required
                        disabled={status === "loading"}
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-space-xs">
                    <label
                      className="block font-label text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 font-semibold"
                      htmlFor="contact-subject"
                    >
                      Subject / Opportunity
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-[#f7f7f5] dark:bg-[#202328] border border-[#e2e4e0] dark:border-[#26292e] text-[#222426] dark:text-[#f0f1f0] placeholder:text-neutral-400 font-body-sm text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#2d62d5] dark:focus:ring-[#6d94f5] transition-all"
                      id="contact-subject"
                      placeholder="e.g. Data Scientist / ML Collaboration"
                      disabled={status === "loading"}
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div className="space-y-space-xs">
                    <label
                      className="block font-label text-[11px] uppercase tracking-wider text-[#535662] dark:text-neutral-400 font-semibold"
                      htmlFor="contact-message"
                    >
                      Message *
                    </label>
                    <textarea
                      className="w-full px-space-md py-2.5 rounded-lg bg-[#f7f7f5] dark:bg-[#202328] border border-[#e2e4e0] dark:border-[#26292e] text-[#222426] dark:text-[#f0f1f0] placeholder:text-neutral-400 font-body-sm text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#2d62d5] dark:focus:ring-[#6d94f5] transition-all resize-none"
                      id="contact-message"
                      placeholder="Tell me about your team, challenge, or project..."
                      required
                      disabled={status === "loading"}
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {/* Inline Status Feedback */}
                  {status === "success" && (
                    <div
                      className="p-space-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 rounded-lg text-xs sm:text-sm border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-2.5 transition-all"
                      role="alert"
                    >
                      <span className="material-symbols-outlined text-[20px] text-emerald-600 dark:text-emerald-400 shrink-0">
                        check_circle
                      </span>
                      <p className="leading-relaxed">{statusMessage}</p>
                    </div>
                  )}

                  {status === "error" && (
                    <div
                      className="p-space-md bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 rounded-lg text-xs sm:text-sm border border-amber-200 dark:border-amber-800/60 flex items-start gap-2.5 transition-all"
                      role="alert"
                    >
                      <span className="material-symbols-outlined text-[20px] text-amber-600 dark:text-amber-400 shrink-0">
                        info
                      </span>
                      <div className="space-y-1">
                        <p className="leading-relaxed">{statusMessage}</p>
                        <div className="flex items-center gap-2 pt-1">
                          <a
                            href={`mailto:${profile.email}`}
                            className="inline-flex items-center gap-1 font-semibold text-amber-800 dark:text-amber-300 underline text-xs"
                          >
                            <span>Send direct email to {profile.email}</span>
                            <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    className="inline-flex items-center justify-center gap-space-xs w-full py-3 rounded-lg bg-[#2d62d5] hover:bg-[#1c50be] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed dark:bg-[#2d62d5] dark:hover:bg-[#3f73e5] text-white font-label text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5]"
                    type="submit"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>SENDING INQUIRY...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT INQUIRY</span>
                        <span className="material-symbols-outlined text-[16px]">send</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
