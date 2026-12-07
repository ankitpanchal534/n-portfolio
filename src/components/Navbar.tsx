import { useState, useEffect } from 'react';
import { Sun, Moon, FileText, Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useReveal';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const SECTION_IDS = ['about', 'experience', 'projects', 'skills', 'credentials', 'contact'];

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#credentials', id: 'credentials', label: 'Credentials' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeId, progress } = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[var(--bg)]/88 backdrop-blur-lg border-[var(--line)] shadow-xs'
          : 'bg-[var(--bg)]/70 backdrop-blur-sm border-transparent'
      }`}
    >
      {/* Top reading progress hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Nandita Panchal Home"
        >
          <span className="w-8 h-8 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono-tech text-xs font-semibold flex items-center justify-center tracking-tight group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors">
            NP
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[var(--ink)] leading-none">
              Nandita Panchal
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--ink-faint)] mt-1 leading-none hidden sm:inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-2)] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-2)]" />
              </span>
              Software Engineer @ Wipro · AI &amp; Backend
            </span>
          </div>
        </a>

        {/* Desktop Nav with Active Scroll-Spy */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border border-[var(--line)] bg-[var(--surface)]/75" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1 rounded-full text-xs font-mono-tech transition-all ${
                  isActive
                    ? 'bg-[var(--ink)] text-[var(--bg)] font-medium shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-mono-tech font-medium text-[var(--ink)] transition-all hover:-translate-y-px cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
            Resume
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="w-9 h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--ink)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--line)] bg-[var(--bg-elevated)] px-5 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-mono-tech transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-mono-tech font-medium cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            View / Print Resume
          </button>
        </div>
      )}
    </header>
  );
}
