import { useState } from 'react';
import { ArrowUpRight, ArrowDown, FileText, MapPin, Mail, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

const IMPACT_CALLOUTS = [
  { metric: '40%', label: 'Manual effort reduced via FastAPI' },
  { metric: '30%', label: 'SQL query latency cut at Wipro' },
  { metric: 'SIH 2024', label: 'Selected AI PII Redaction System' },
];

export function Hero({ onOpenResume }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative hero-ambient pt-10 pb-14 md:pt-16 md:pb-20 border-b border-[var(--line)] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface)]/90 shadow-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span className="font-mono-tech text-[11px] tracking-wider uppercase text-[var(--ink-muted)]">
                Software Engineer @ Wipro · Data Science &amp; AI
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-extrabold tracking-tight text-[var(--ink)] leading-[1.03]">
              {PROFILE.name}
              <span className="block mt-1.5 font-serif-editorial italic font-normal text-[var(--accent)] text-[1.1em]">
                {PROFILE.tagline}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-[17px] text-[var(--ink-muted)] max-w-xl leading-relaxed">
              {PROFILE.bio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-all hover:-translate-y-0.5 shadow-sm"
              >
                Explore Selected Work
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[var(--accent)]" />
                Resume
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[var(--line)] bg-[var(--surface)]/60 text-sm font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[var(--line)] bg-[var(--surface)]/60 text-sm font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Metadata strip */}
            <div className="mt-9 pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-mono-tech text-[var(--ink-faint)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                {PROFILE.location}
              </span>

              <div className="inline-flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] text-[10.5px] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[var(--accent-2)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Studio Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[350px] group">
              {/* Architectural corner registration marks */}
              <div
                className="hidden sm:block absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-[var(--accent)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-[var(--accent-2)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />

              <div className="rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] p-3 shadow-[var(--shadow-card)] transition-all duration-300 group-hover:shadow-[var(--shadow-lift)] group-hover:-translate-y-1">
                <div className="relative aspect-[820/1040] rounded-xl overflow-hidden bg-[var(--surface-alt)]">
                  {/* <video
                    src="/assets/avatar.mp4"
                    poster="/assets/avatar-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label="Animated video portrait of Nandita Panchal waving hello"
                    className="w-full h-full object-cover"
                  /> */}
                  <img src="/profile_photo.webp"
                    aria-label="Animated video portrait of Nandita Panchal waving hello"
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between px-3.5 py-2 rounded-xl bg-[var(--bg)]/88 backdrop-blur-md border border-[var(--line)] w-fit">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium text-[var(--ink)]">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent-2)]" />
                      hey, it&apos;s Nandita
                    </span>
                    {/* <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                      Wipro
                    </span> */}
                  </div>
                </div>

                {/* Spec strip below portrait */}
                <div className="mt-3 px-1.5 py-1 flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
                  <span className="text-[var(--ink-faint)]">STACK</span>
                  <span className="text-[var(--ink)] font-medium">Python · FastAPI · NestJS · SQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* High-impact proof strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {IMPACT_CALLOUTS.map((item) => (
            <div
              key={item.label}
              className="px-4 py-3 rounded-xl border border-[var(--line)] bg-[var(--surface)]/80 backdrop-blur-xs flex items-center gap-3.5"
            >
              <span className="font-mono-tech text-sm font-bold px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                {item.metric}
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[var(--ink-muted)] leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
