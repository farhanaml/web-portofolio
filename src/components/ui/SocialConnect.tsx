"use client";

import { useState } from "react";

export function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.66 1.66 0 0 0 0 3.3m1.39 9.74v-8.37H5.07v8.37h2.78z" />
    </svg>
  );
}

export function EnvelopeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

interface SocialConnectProps {
  variant?: "buttons" | "list";
}

export default function SocialConnect({ variant = "buttons" }: SocialConnectProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const email = "achmalfarhan@gmail.com";

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setCopyStatus("copied");
        setTimeout(() => setCopyStatus("idle"), 2500);
      } else {
        // Fallback for non-secure contexts or legacy browsers
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (successful) {
          setCopyStatus("copied");
          setTimeout(() => setCopyStatus("idle"), 2500);
        } else {
          setCopyStatus("error");
          setTimeout(() => setCopyStatus("idle"), 3000);
        }
      }
    } catch {
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 3000);
    }
  };

  if (variant === "list") {
    return (
      <div className="flex flex-col space-y-space-xs pt-space-xs">
        {/* GitHub link */}
        <a
          className="inline-flex items-center gap-space-xs font-label text-label uppercase tracking-wider text-[#535662] dark:text-neutral-400 hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] rounded"
          href="https://github.com/farhanaml"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit GitHub Profile (opens in new tab)"
        >
          <GithubIcon className="w-4 h-4 text-[#222426] dark:text-[#f0f1f0]" />
          <span>GitHub</span>
        </a>

        {/* LinkedIn link */}
        <a
          className="inline-flex items-center gap-space-xs font-label text-label uppercase tracking-wider text-[#535662] dark:text-neutral-400 hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] rounded"
          href="https://www.linkedin.com/in/achmal-f-79b024355/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit LinkedIn Profile (opens in new tab)"
        >
          <LinkedinIcon className="w-4 h-4 text-[#0077b5]" />
          <span>LinkedIn</span>
        </a>

        {/* Email copy button */}
        <div className="relative">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-space-xs font-label text-label uppercase tracking-wider text-[#535662] dark:text-neutral-400 hover:text-[#2d62d5] dark:hover:text-[#6d94f5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] rounded text-left"
            aria-label={`Copy email address ${email} to clipboard`}
          >
            <EnvelopeIcon className="w-4 h-4 text-[#2d62d5] dark:text-[#6d94f5]" />
            <span>{copyStatus === "copied" ? "Email Copied!" : "Email (Click to copy)"}</span>
          </button>

          {copyStatus === "copied" && (
            <span
              className="absolute left-0 -top-7 px-2.5 py-0.5 rounded bg-[#2d62d5] text-white font-label text-[10px] tracking-wide shadow-md whitespace-nowrap animate-fade-in z-20"
              role="status"
              aria-live="polite"
            >
              Email address copied!
            </span>
          )}
          {copyStatus === "error" && (
            <span
              className="absolute left-0 -top-7 px-2 py-0.5 rounded bg-rose-600 text-white font-label text-[10px] tracking-wide shadow-md whitespace-nowrap animate-fade-in z-20"
              role="alert"
            >
              Copy failed: {email}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Default circular buttons row
  return (
    <div className="relative inline-flex items-center gap-space-xs">
      {/* GitHub Button */}
      <a
        aria-label="Visit GitHub Profile (opens in new tab)"
        className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#222426] dark:text-[#f0f1f0] hover:text-[#2d62d5] dark:hover:text-[#6d94f5] hover:border-[#2d62d5] dark:hover:border-[#6d94f5] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] active:scale-95"
        href="https://github.com/farhanaml"
        rel="noopener noreferrer"
        target="_blank"
      >
        <GithubIcon className="w-4 h-4" />
      </a>

      {/* LinkedIn Button */}
      <a
        aria-label="Visit LinkedIn Profile (opens in new tab)"
        className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#0077b5] dark:text-[#6d94f5] hover:text-[#2d62d5] hover:border-[#2d62d5] dark:hover:border-[#6d94f5] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] active:scale-95"
        href="https://www.linkedin.com/in/achmal-f-79b024355/"
        rel="noopener noreferrer"
        target="_blank"
      >
        <LinkedinIcon className="w-4 h-4" />
      </a>

      {/* Email Copy-to-Clipboard Button */}
      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label={`Copy email address ${email} to clipboard`}
        className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-[#1a1d21] border border-[#e2e4e0] dark:border-[#26292e] text-[#2d62d5] dark:text-[#6d94f5] hover:bg-[#2d62d5]/10 dark:hover:bg-[#6d94f5]/15 hover:border-[#2d62d5] dark:hover:border-[#6d94f5] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d62d5] active:scale-95 cursor-pointer"
      >
        <EnvelopeIcon className="w-4 h-4" />
      </button>

      {/* Floating Confirmation Feedback */}
      {copyStatus === "copied" && (
        <div
          className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#222426] dark:bg-[#f0f1f0] text-white dark:text-[#111315] font-label text-[10px] tracking-wide uppercase font-semibold shadow-md whitespace-nowrap pointer-events-none z-30 flex items-center gap-1"
          role="status"
          aria-live="polite"
        >
          <span className="material-symbols-outlined text-[12px] text-emerald-400 dark:text-emerald-600">check</span>
          <span>Email address copied!</span>
        </div>
      )}

      {copyStatus === "error" && (
        <div
          className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-rose-600 text-white font-label text-[10px] tracking-wide shadow-md whitespace-nowrap pointer-events-none z-30"
          role="alert"
        >
          Copy failed: {email}
        </div>
      )}
    </div>
  );
}
