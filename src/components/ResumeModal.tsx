import { useEffect } from 'react';
import { X, Printer } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCES,
  PROJECTS,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  EDUCATION,
  SKILL_PILLARS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Nandita Panchal Resume"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#161614] border border-black/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between px-6 py-3.5 bg-[#f6f3ec] border-b border-black/10">
          <span className="font-mono-tech text-xs font-medium text-[#55534c]">
            Nandita_Panchal_Resume.pdf · ATS-Ready View
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#161614] text-white text-xs font-mono-tech font-medium hover:bg-[#c2512a] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="w-8 h-8 rounded-lg border border-black/15 bg-white flex items-center justify-center text-[#55534c] hover:text-[#161614] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Paper */}
        <div id="printable-resume" className="p-7 sm:p-10 space-y-6 text-sm leading-relaxed">
          {/* Header */}
          <div className="border-b border-black/15 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#161614]">{PROFILE.name}</h2>
            <p className="text-sm font-medium text-[#c2512a] mt-0.5">{PROFILE.roleHeadline}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#55534c] font-mono-tech">
              <span>{PROFILE.location}</span>
              <span>{PROFILE.email}</span>
              <span>{PROFILE.phone}</span>
              <span>github.com/nanditapanchal</span>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#161614] border-b border-black/10 pb-1 mb-3">
              Experience
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={`${exp.company}-${exp.period}`}>
                  <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#161614]">
                    <span>
                      {exp.role} — {exp.company} ({exp.location})
                    </span>
                    <span className="font-mono-tech text-xs font-normal text-[#55534c]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc list-inside space-y-1 text-xs text-[#3b3a35]">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#161614] border-b border-black/10 pb-1 mb-3">
              Selected Projects
            </h3>
            <div className="space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-[#161614]">{proj.title}</span>
                    <span className="font-mono-tech text-[11px] text-[#55534c]">
                      {proj.stack.join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#3b3a35] mt-0.5">{proj.highlights[0]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#161614] border-b border-black/10 pb-1 mb-2.5">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs text-[#3b3a35]">
              {SKILL_PILLARS.map((pillar) => (
                <p key={pillar.title}>
                  <strong className="text-[#161614]">{pillar.title}:</strong> {pillar.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#161614] border-b border-black/10 pb-1 mb-2.5">
                Education
              </h3>
              <div className="space-y-2 text-xs">
                {EDUCATION.map((edu) => (
                  <div key={edu.school}>
                    <div className="font-semibold text-[#161614]">{edu.school}</div>
                    <div className="text-[#3b3a35]">
                      {edu.degree} · <span className="font-medium">{edu.score}</span> ({edu.years})
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#161614] border-b border-black/10 pb-1 mb-2.5">
                Certifications &amp; Achievements
              </h3>
              <ul className="space-y-1.5 text-xs text-[#3b3a35]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    <strong className="text-[#161614]">{c.issuer}:</strong> {c.title}
                  </li>
                ))}
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.title}>
                    <strong className="text-[#161614]">{a.metric}:</strong> {a.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
