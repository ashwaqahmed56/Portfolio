import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { LottieIcon } from './LottieIcon';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 backdrop-blur-md ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-nav)]'
          : 'border-b border-transparent bg-[var(--bg-nav-top)]'
      }`}
    >
      <div className="layout-container flex h-16 items-center justify-between gap-4">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="inline-flex items-center font-display text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent-text)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
        >
          <span>{PROFILE.name}</span>
        </a>

        {/* Zone 2: Desktop navigation links with active scroll-spy indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:gap-9 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600] ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#E10600]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full bg-[#E10600] transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switch + Primary CTA + Lottie Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={toggleTheme}
            data-testid="theme-toggle"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative grid h-9 w-[68px] shrink-0 cursor-pointer grid-cols-2 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-inset)] p-[3px] transition-colors duration-200 hover:border-[var(--border-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-[3px] left-[3px] h-7 w-[30px] rounded-full shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isDark
                  ? 'translate-x-[30px] bg-[#2E2E2E] ring-1 ring-white/15'
                  : 'translate-x-0 bg-[#FFFFFF] ring-1 ring-black/10'
              }`}
            />
            <span className="relative z-10 flex items-center justify-center">
              <Sun
                className={`h-3.5 w-3.5 transition-colors duration-200 ${
                  !isDark
                    ? 'text-[#2A2A2A]'
                    : 'text-[var(--text-faint)]'
                }`}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </span>
            <span className="relative z-10 flex items-center justify-center">
              <Moon
                className={`h-3.5 w-3.5 transition-colors duration-200 ${
                  isDark
                    ? 'text-[#EBEBEB]'
                    : 'text-[var(--text-faint)]'
                }`}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </span>
          </button>

          <a
            href="#contact"
            className="hidden h-9 items-center rounded-lg bg-[#E10600] px-4 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#BA0500] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600] md:inline-flex"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] md:hidden"
          >
            <LottieIcon
              name="menu-toggle"
              tone="primary"
              targetFrame={mobileOpen ? 30 : 0}
              speed={1.6}
              className="h-5 w-5"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-5 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--bg-selected)] text-[var(--accent-text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-inset)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#E10600]"
                      />
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-[#E10600] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BA0500]"
              >
                Get in Touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
