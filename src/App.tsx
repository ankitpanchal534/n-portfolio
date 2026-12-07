import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Check,
  Container,
  Copy,
  Database,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Phone,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COURSEWORK,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_PILLARS,
  type ProjectDomain,
  type ProjectItem,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SectionHeader } from './components/SectionHeader';
import { ProjectVisual } from './components/ProjectVisual';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeModal } from './components/ResumeModal';
import { useReveal } from './hooks/useReveal';

const DOMAINS: ProjectDomain[] = ['All', 'Full-Stack AI', 'ML & Vision', 'Backend & APIs'];

const DOMAIN_ICONS = [Terminal, Server, BrainCircuit, BarChart3, Database, Container];

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('np-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [activeDomain, setActiveDomain] = useState<ProjectDomain>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('np-theme', theme);
  }, [theme]);

  const filteredProjects =
    activeDomain === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.domain === activeDomain);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen paper-grain">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* 01 / ABOUT */}
        <section id="about" className="py-16 md:py-24 border-b border-[var(--line)]">
          <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader
              index="01 / ABOUT"
              title="From exploratory notebooks to production endpoints."
              subtitle="Overview & Snapshot"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] text-[var(--ink-muted)] leading-relaxed">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'text-[var(--ink)] font-medium' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                {PROFILE.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group p-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] transition-all duration-200"
                  >
                    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--accent)]">
                      {stat.value}
                    </div>
                    <div className="mt-2 text-xs sm:text-sm font-semibold text-[var(--ink)] leading-snug">
                      {stat.label}
                    </div>
                    <div className="mt-1 font-mono-tech text-[11px] text-[var(--ink-faint)]">
                      {stat.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 02 / EXPERIENCE */}
        <section id="experience" className="py-16 md:py-24 border-b border-[var(--line)]">
          <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader
              index="02 / EXPERIENCE"
              title="Engineering roles & backend delivery."
              subtitle="2025 — Present"
            />

            <div className="relative space-y-6 md:pl-8 md:before:content-[''] md:before:absolute md:before:left-[7px] md:before:top-4 md:before:bottom-4 md:before:w-px md:before:bg-[var(--line-strong)]">
              {EXPERIENCES.map((exp, idx) => {
                const isCurrent = idx === 0;
                return (
                  <article
                    key={`${exp.company}-${exp.period}`}
                    className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-card)] transition-all duration-200"
                  >
                    {/* Timeline node */}
                    <span
                      className={`hidden md:flex absolute -left-8 top-8 w-4 h-4 rounded-full items-center justify-center border-2 ${
                        isCurrent
                          ? 'bg-[var(--accent)] border-[var(--bg)] shadow-[0_0_0_4px_var(--accent-soft)]'
                          : 'bg-[var(--surface)] border-[var(--accent-2)]'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                      {/* Left Rail */}
                      <div className="md:col-span-4">
                        <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium">
                          <span className="text-[var(--accent)]">{exp.period}</span>
                          <span className="text-[var(--ink-faint)]">·</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10.5px] ${
                              isCurrent
                                ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                                : 'bg-[var(--surface-alt)] text-[var(--ink-muted)]'
                            }`}
                          >
                            {exp.duration}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-xl font-bold text-[var(--ink)] tracking-tight">
                          {exp.company}
                        </h3>
                        <p className="font-mono-tech text-xs text-[var(--ink-faint)] mt-1">
                          {exp.location}
                        </p>
                      </div>

                      {/* Right Content */}
                      <div className="md:col-span-8">
                        <div className="text-lg font-semibold text-[var(--ink)]">{exp.role}</div>
                        <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)]">
                          {exp.summary}
                        </p>

                        <ul className="mt-4 space-y-2.5">
                          {exp.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[var(--ink-muted)] leading-relaxed"
                            >
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap gap-2">
                          {exp.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--bg-elevated)] font-mono-tech text-[11.5px] text-[var(--ink-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* 03 / PROJECTS */}
        <section id="projects" className="py-16 md:py-24 border-b border-[var(--line)]">
          <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <div className="flex items-center gap-4">
                  <span className="font-mono-tech text-xs font-medium tracking-widest uppercase text-[var(--accent)]">
                    03 / SELECTED PROJECTS
                  </span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
                  Shipped AI models &amp; full-stack services.
                </h2>
              </div>

              {/* Filter Tabs */}
              <div
                className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] self-start shadow-xs"
                role="tablist"
                aria-label="Filter projects by domain"
              >
                {DOMAINS.map((domain) => {
                  const isActive = activeDomain === domain;
                  return (
                    <button
                      key={domain}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDomain(domain)}
                      className={`px-3.5 py-1.5 rounded-lg font-mono-tech text-xs transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[var(--ink)] text-[var(--bg)] font-medium shadow-xs'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {domain}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {filteredProjects.map((project, index) => {
                const isFeaturedRow = activeDomain === 'All' && index < 2;
                return (
                  <article
                    key={project.id}
                    className={`group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[var(--line-strong)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
                      isFeaturedRow ? 'lg:col-span-3' : 'lg:col-span-2'
                    }`}
                  >
                    <div>
                      {/* Top Meta Row */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                          {project.code} · {project.domain}
                        </span>
                        {project.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-mono-tech text-[11px] font-medium">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Bespoke Domain Visual */}
                      <ProjectVisual projectId={project.id} />

                      <h3 className="mt-5 text-xl font-bold text-[var(--ink)] tracking-tight group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md border border-[var(--line)] bg-[var(--bg-elevated)] font-mono-tech text-[11px] text-[var(--ink-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Mini Pipeline Strip */}
                      <div className="mt-4 p-3 rounded-xl bg-[var(--surface-alt)]/75 border border-[var(--line)]">
                        <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-faint)] uppercase tracking-wider mb-1.5">
                          <Layers className="w-3 h-3 text-[var(--accent-2)]" />
                          Architecture Flow
                        </div>
                        <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono-tech text-[var(--ink)]">
                          {project.pipeline.map((node, stepIdx) => (
                            <span key={node.step} className="inline-flex items-center gap-1">
                              <span className="px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--line)]">
                                {node.step}
                              </span>
                              {stepIdx < project.pipeline.length - 1 && (
                                <span className="text-[var(--ink-faint)]">→</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-6 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-mono-tech font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        Inspect Architecture →
                      </button>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-xs font-mono-tech text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        {project.linkLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* 04 / TECHNICAL CAPABILITIES */}
        <section id="skills" className="py-16 md:py-24 border-b border-[var(--line)]">
          <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader
              index="04 / CAPABILITIES"
              title="Technical skills across backend, ML & data."
              subtitle="6 Technical Domains"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_PILLARS.map((pillar, idx) => {
                const Icon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="group relative p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] transition-all duration-200 overflow-hidden"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--accent-2)]">
                        DOMAIN {pillar.index}
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[var(--bg-elevated)] border border-[var(--line)] flex items-center justify-center text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-[var(--ink)]">{pillar.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
                      {pillar.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {pillar.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] font-mono-tech text-[11.5px] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* 05 / CREDENTIALS & EDUCATION */}
        <section id="credentials" className="py-16 md:py-24 border-b border-[var(--line)]">
          <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader
              index="05 / CREDENTIALS & EDUCATION"
              title="Certifications, milestones & academic record."
              subtitle="Verified Record"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Certifications + Achievements */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-faint)] mb-4">
                    <Award className="w-4 h-4 text-[var(--accent)]" />
                    Certifications
                  </div>
                  <div className="divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5">
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.title} className="py-4 flex items-start justify-between gap-4">
                        <div>
                          <div className="font-semibold text-sm sm:text-base text-[var(--ink)]">
                            {cert.title}
                          </div>
                          <div className="mt-0.5 font-mono-tech text-xs text-[var(--accent-2)]">
                            {cert.issuer} · {cert.date}
                          </div>
                          <p className="mt-1 text-xs text-[var(--ink-muted)]">{cert.details}</p>
                        </div>
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--line-strong)] bg-[var(--bg-elevated)] font-mono-tech text-[11px] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] shrink-0 transition-colors"
                        >
                          Verify
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-faint)] mb-4">
                    <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                    Highlights &amp; Recognition
                  </div>
                  <div className="space-y-3">
                    {ACHIEVEMENTS.map((item) => (
                      <div
                        key={item.title}
                        className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] flex items-start gap-4 hover:border-[var(--line-strong)] transition-colors"
                      >
                        <span className="px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-mono-tech text-[11px] font-semibold shrink-0">
                          {item.metric}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[var(--ink)]">{item.title}</div>
                          <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                            {item.context}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education + Coursework */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-faint)] mb-4">
                    <GraduationCap className="w-4 h-4 text-[var(--accent-2)]" />
                    Academic Background
                  </div>
                  <div className="divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5">
                    {EDUCATION.map((edu) => (
                      <div key={edu.school} className="py-4 flex items-start justify-between gap-4">
                        <div>
                          <div className="font-semibold text-sm sm:text-base text-[var(--ink)]">
                            {edu.school}
                          </div>
                          <div className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">
                            {edu.degree}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                            {edu.score}
                          </div>
                          <div className="font-mono-tech text-[11px] text-[var(--ink-faint)] mt-0.5">
                            {edu.years}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
                  <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-faint)] mb-3">
                    Relevant Coursework
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {COURSEWORK.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] font-mono-tech text-xs text-[var(--ink-muted)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 06 / CONTACT */}
        <section id="contact" className="py-16 md:py-24">
          <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-[var(--surface)] p-8 sm:p-12 md:p-14 shadow-[var(--shadow-card)]">
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--glow-1)] blur-2xl"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="font-mono-tech text-xs font-medium tracking-widest uppercase text-[var(--accent)]">
                    06 / CONTACT
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ink)] leading-tight">
                    Let&apos;s build something{' '}
                    <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                      with data.
                    </span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[var(--ink-muted)] max-w-lg">
                    {PROFILE.availability}. Reach out for engineering collaborations, AI/ML
                    initiatives, or backend roles — I reply promptly.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3">
                  <div className="flex flex-wrap sm:flex-nowrap gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Email Nandita
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-xs font-mono-tech text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                      {PROFILE.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                      Printable Resume
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--line)] text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors"
                    >
                      LinkedIn
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--line)] text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors"
                    >
                      GitHub
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-[var(--ink-faint)]">
          <span>Nandita Panchal · {PROFILE.location}</span>
          <div className="flex items-center gap-5">
            <span>© 2026 Software Engineering &amp; AI Portfolio</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            >
              Top
              <ArrowUp className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
