import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { buildGmailComposeUrl, buildWhatsAppUrl } from '../utils/portfolioLogic';
import { KineticFieldCanvas } from './KineticFieldCanvas';
import { LottieIcon, type LottieIconName } from './LottieIcon';
import { MagneticWrapper, TiltSurface } from './MotionPrimitives';

interface StudioPillar {
  id: string;
  label: string;
  headline: string;
  summary: string;
  lottieName: LottieIconName;
}

const STUDIO_PILLARS: StudioPillar[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    headline: 'Python · TypeScript · REST',
    summary:
      'Dynamic interfaces paired with reliable Python backends and WebSocket/REST APIs.',
    lottieName: 'hero-fullstack',
  },
  {
    id: 'ai',
    label: 'AI Workflows',
    headline: 'Agentic Coding · Prompting · Automation',
    summary:
      'AI-agentic coding workflows, automated debugging, and practical ML web deployment.',
    lottieName: 'hero-ai',
  },
  {
    id: 'systems',
    label: 'Desktop & QA',
    headline: 'Tauri 2 · Tor · Postman QA',
    summary:
      'Single-executable native apps, network routing daemons, and disciplined API testing.',
    lottieName: 'hero-qa',
  },
];

function KineticHeroSculpture() {
  const { isDark } = useTheme();
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activePillar = STUDIO_PILLARS[activePillarIdx];

  return (
    <TiltSurface
      maxTilt={6}
      className="surface-card flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 lg:p-7"
    >
      {/* Top interactive discipline switcher */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2.5">
        <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
          Engineering Focus
        </p>
        <div
          role="tablist"
          aria-label="Hero engineering focus"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1"
        >
          {STUDIO_PILLARS.map((pillar, idx) => {
            const isSelected = idx === activePillarIdx;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePillarIdx(idx)}
                className={`relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-pillar-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-md bg-[#E10600]"
                  />
                )}
                <span className="relative z-10">{pillar.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Central Animated Lottie Showcase */}
      <div className="relative my-4 flex min-h-[248px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 sm:min-h-[272px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(circle at 50% 50%, rgba(225, 6, 0, 0.22) 0%, rgba(225, 6, 0, 0) 68%), linear-gradient(to right, rgba(192,192,192,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(192,192,192,0.06) 1px, transparent 1px)'
              : 'radial-gradient(circle at 50% 50%, rgba(225, 6, 0, 0.14) 0%, rgba(225, 6, 0, 0) 68%), linear-gradient(to right, rgba(42,42,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,42,42,0.06) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 32px 32px, 32px 32px',
          }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            <LottieIcon
              name={activePillar.lottieName}
              tone="primary"
              mode="duotone"
              autoplay
              loop
              playOnHover={false}
              className="h-52 w-52 sm:h-60 sm:w-60"
              label={`Animated illustration representing ${activePillar.label}`}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Focus Caption */}
      <div className="relative z-20 border-t border-[var(--border-subtle)] pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                {activePillar.headline}
              </p>
              <p className="font-mono text-xs tabular-nums text-[var(--text-faint)]">
                {PROFILE.degree}
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              {activePillar.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </TiltSurface>
  );
}

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [hoverTarget, setHoverTarget] = useState<'work' | 'gh' | 'li' | null>(
    null
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--bg-base)] pt-24 pb-14 transition-colors duration-300 sm:pt-28 sm:pb-16 md:pt-32 md:pb-24"
    >
      <KineticFieldCanvas />

      <div className="layout-container relative z-10">
        {/* Split-Screen Fluid Editorial Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Typographic Hierarchy & Primary CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--text-muted)] shadow-xs"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E10600] opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E10600]" />
                </span>
                <span className="font-semibold text-[var(--accent-text)]">
                  {PROFILE.availability}
                </span>
                <span aria-hidden="true" className="text-[var(--border-hover)]">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </motion.div>

              <div className="mt-6 overflow-hidden">
                <motion.h1
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(2.4rem,4.6vw,4.85rem)] font-bold leading-[1.03] tracking-tight text-[var(--text-primary)]"
                >
                  Hi, I&apos;m{' '}
                  <span className="text-[var(--accent-display)]">
                    {PROFILE.name}
                  </span>
                </motion.h1>
              </div>

              {/* Kinetic Rotating Role Line */}
              <div className="mt-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-10 shrink-0 rounded-full bg-[#E10600]"
                />
                <div className="flex min-h-8 items-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={PROFILE.headlineRoles[roleIndex]}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -8, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-lg font-semibold text-[var(--text-secondary)] md:text-xl"
                    >
                      {PROFILE.headlineRoles[roleIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg"
              >
                {PROFILE.bioLead}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  onMouseEnter={() => setHoverTarget('work')}
                  onMouseLeave={() => setHoverTarget(null)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#E10600] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#BA0500] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
                >
                  <span>View My Work</span>
                  <LottieIcon
                    name="arrow-down"
                    tone="inverse"
                    hoverActive={hoverTarget === 'work'}
                    className="h-5 w-5"
                  />
                </a>
              </MagneticWrapper>

              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-xs transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--bg-inset)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
              >
                <span>Contact Me</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-2 sm:ml-1">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  onMouseEnter={() => setHoverTarget('gh')}
                  onMouseLeave={() => setHoverTarget(null)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] shadow-xs transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <LottieIcon
                    name="github"
                    tone={hoverTarget === 'gh' ? 'accent' : 'primary'}
                    hoverActive={hoverTarget === 'gh'}
                    className="h-6 w-6"
                  />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  onMouseEnter={() => setHoverTarget('li')}
                  onMouseLeave={() => setHoverTarget(null)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] shadow-xs transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <LottieIcon
                    name="linkedin"
                    tone={hoverTarget === 'li' ? 'accent' : 'primary'}
                    hoverActive={hoverTarget === 'li'}
                    className="h-5 w-5"
                  />
                </a>
                <a
                  href={buildGmailComposeUrl({ to: PROFILE.email })}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Connect via Gmail"
                  title="Connect via Gmail"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-xs transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      buildWhatsAppUrl(),
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                  aria-label="Connect via WhatsApp"
                  title="Connect via WhatsApp"
                  className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-xs transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Motion-Graphics Kinetic Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <KineticHeroSculpture />
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROOF_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="group relative flex flex-col justify-between bg-[var(--bg-surface)] px-6 py-5 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 right-6 left-6 h-[2px] origin-left scale-x-0 rounded-full bg-[#E10600] transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-[var(--text-primary)]">
                {metric.value}
              </span>
              <div className="mt-3">
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-faint)]">
                  {metric.context}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
