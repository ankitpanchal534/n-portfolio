import { useEffect } from 'react';
import { X, ArrowUpRight, Layers, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in relative w-full max-w-xl h-full overflow-y-auto bg-[var(--bg-elevated)] border-l border-[var(--line-strong)] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--line)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                {project.code}
              </span>
              <span className="text-[var(--ink-faint)]">·</span>
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                {project.domain}
              </span>
              {project.badge && (
                <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-mono-tech text-[10.5px] font-medium">
                  {project.badge}
                </span>
              )}
            </div>
            <h3 id="drawer-title" className="mt-2 text-2xl font-bold text-[var(--ink)] tracking-tight">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Signature */}
        <div className="mt-6 px-4 py-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] font-mono-tech text-xs text-[var(--accent-2)] overflow-x-auto">
          {project.signature}
        </div>

        {/* Summary */}
        <div className="mt-6">
          <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-faint)] mb-2">
            Overview
          </h4>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Architecture Pipeline */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-[var(--accent)]" />
            <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-faint)]">
              System Pipeline
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.pipeline.map((node, idx) => (
              <div
                key={node.step}
                className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface)]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-2-soft)] text-[var(--accent-2)] font-semibold">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-[var(--ink)]">{node.step}</span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Highlights */}
        <div className="mt-8">
          <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-faint)] mb-3">
            Engineering Highlights
          </h4>
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink-muted)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-2)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mt-8">
          <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-faint)] mb-3">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] font-mono-tech text-xs text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-10 pt-6 border-t border-[var(--line)] flex items-center justify-between gap-4">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
          >
            Open {project.linkLabel}
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            Close [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
