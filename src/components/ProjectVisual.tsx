interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  switch (projectId) {
    case 'pii-detection':
      return (
        <div className="relative h-28 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden p-3 flex items-center justify-between gap-3">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <span className="w-14 h-2 rounded bg-[var(--line-strong)]" />
              <span className="px-1.5 py-0.5 rounded bg-[var(--ink)] text-[var(--bg)] font-mono-tech text-[9px] tracking-wider">
                [REDACTED: PAN]
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tech text-[9px] tracking-wider">
                MASKED: AADHAAR
              </span>
              <span className="w-16 h-2 rounded bg-[var(--line)]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-20 h-2 rounded bg-[var(--line)]" />
              <span className="px-1.5 py-0.5 rounded bg-[var(--accent-2-soft)] text-[var(--accent-2)] font-mono-tech text-[9px]">
                REGEX MATCH 99%
              </span>
            </div>
          </div>
          <div className="hidden sm:flex flex-col items-end justify-between h-full font-mono-tech text-[9.5px] text-[var(--ink-faint)]">
            <span>TESSERACT OCR</span>
            <span className="text-[var(--accent)] font-semibold">LAYOUT LOCKED</span>
          </div>
        </div>
      );

    case 'image-classifier':
      return (
        <div className="relative h-28 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden p-3 flex items-center justify-between gap-4">
          {/* Mini CNN layer blocks */}
          <div className="flex items-center gap-2">
            {[28, 22, 16, 12].map((size, idx) => (
              <div key={size} className="flex items-center gap-1.5">
                <div
                  style={{ height: `${size * 2}px`, width: `${Math.max(14, size)}px` }}
                  className={`rounded-md border ${
                    idx === 3
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)]'
                      : 'bg-[var(--surface)] border-[var(--line-strong)]'
                  }`}
                />
                {idx < 3 && <span className="text-[var(--ink-faint)] text-[10px]">›</span>}
              </div>
            ))}
          </div>
          <div className="text-right font-mono-tech">
            <div className="text-[10px] text-[var(--ink-faint)]">CIFAR-10 CLASSES</div>
            <div className="text-xs font-semibold text-[var(--accent-2)] mt-0.5">
              10-Class Softmax
            </div>
            <div className="text-[9.5px] text-[var(--ink-muted)] mt-1">PyTorch · Docker</div>
          </div>
        </div>
      );

    case 'job-recommendation':
      return (
        <div className="relative h-28 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono-tech">
            <span className="text-[var(--ink-muted)]">CANDIDATE ↔ ROLE MATCH</span>
            <span className="text-[var(--accent)] font-semibold">100+ CONCURRENT</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[9.5px] w-14 text-[var(--ink-faint)]">Python</span>
              <div className="flex-1 h-1.5 rounded-full bg-[var(--surface-alt)] overflow-hidden">
                <div className="h-full w-[92%] rounded-full bg-[var(--accent)]" />
              </div>
              <span className="font-mono-tech text-[9.5px] text-[var(--ink)]">92%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[9.5px] w-14 text-[var(--ink-faint)]">FastAPI</span>
              <div className="flex-1 h-1.5 rounded-full bg-[var(--surface-alt)] overflow-hidden">
                <div className="h-full w-[86%] rounded-full bg-[var(--accent-2)]" />
              </div>
              <span className="font-mono-tech text-[9.5px] text-[var(--ink)]">86%</span>
            </div>
          </div>
        </div>
      );

    case 'nyc-airbnb':
      return (
        <div className="relative h-28 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono-tech text-[10px]">
            <span className="text-[var(--ink-faint)]">CLASSIFIER OUTPUT</span>
            <span className="text-[var(--accent-2)]">Scikit-learn</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono-tech text-[9.5px]">
            <div className="px-2 py-1.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)]/30 text-[var(--accent)] text-center font-semibold">
              Entire Home
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-muted)] text-center">
              Private Rm
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-muted)] text-center">
              Shared Rm
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative h-28 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden p-3 flex items-center justify-between">
          <div>
            <div className="font-mono-tech text-[10px] text-[var(--ink-faint)]">REGRESSION MODEL</div>
            <div className="mt-1 text-sm font-bold text-[var(--ink)]">Carat · Cut · Clarity</div>
            <div className="font-mono-tech text-[10px] text-[var(--accent-2)] mt-0.5">
              Flask + Docker Inference
            </div>
          </div>
          <svg viewBox="0 0 80 48" className="w-20 h-12 shrink-0" aria-hidden="true">
            <path
              d="M4 42 Q 24 36, 40 24 T 76 6"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="20" cy="34" r="2.5" fill="var(--accent-2)" />
            <circle cx="42" cy="23" r="2.5" fill="var(--accent-2)" />
            <circle cx="64" cy="12" r="2.5" fill="var(--accent-2)" />
          </svg>
        </div>
      );
  }
}
