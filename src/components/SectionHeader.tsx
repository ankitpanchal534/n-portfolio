interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-center gap-4">
        <span className="font-mono-tech text-xs font-medium tracking-widest uppercase text-[var(--accent)]">
          {index}
        </span>
        <span className="h-px flex-1 bg-[var(--line)]" aria-hidden="true" />
        {subtitle && (
          <span className="hidden sm:inline font-mono-tech text-xs text-[var(--ink-faint)]">
            {subtitle}
          </span>
        )}
      </div>
      <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
        {title}
      </h2>
    </div>
  );
}
