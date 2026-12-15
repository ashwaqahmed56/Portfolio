import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { filterProjects } from '../utils/portfolioLogic';
import { LottieIcon, type LottieIconName } from './LottieIcon';
import { TiltSurface } from './MotionPrimitives';

interface ProjectsShowcaseSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_LOTTIE_MAP: Record<
  string,
  { name: LottieIconName; mode?: 'duotone' | 'original' }
> = {
  'ml-web-applications': { name: 'card-science' },
  porxy: { name: 'shield-nda' },
  ankyloflux: { name: 'card-play' },
  dinofetch: { name: 'card-download' },
  'calculator-application': { name: 'card-calc' },
  'knight-bite-ui-clone': { name: 'card-burger', mode: 'original' },
};

export function ProjectVisualSurface({ project }: { project: ProjectItem }) {
  const { isDark } = useTheme();
  const mapping = PROJECT_LOTTIE_MAP[project.id] ?? {
    name: 'card-dashboard' as LottieIconName,
  };

  return (
    <div
      role="img"
      aria-label={project.imageAlt}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden p-6 transition-colors duration-300 ${
        isDark ? 'bg-[#202020]' : 'bg-[#CFCFCF]'
      }`}
    >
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
      <LottieIcon
        name={mapping.name}
        tone="primary"
        mode={mapping.mode ?? 'duotone'}
        autoplay
        loop
        playOnHover={false}
        className="relative z-10 h-44 w-44 sm:h-48 sm:w-48 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      />
    </div>
  );
}

function BuildCard({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}) {
  return (
    <TiltSurface
      maxTilt={3.5}
      className="surface-card-interactive group flex w-full flex-col overflow-hidden rounded-2xl border"
    >
      <div className="grid h-full grid-cols-1">
        {/* Visual Media Surface */}
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`Inspect ${project.title} details`}
          className="relative block aspect-[16/10] w-full shrink-0 cursor-pointer overflow-hidden bg-[var(--bg-inset)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E10600]"
        >
          <ProjectVisualSurface project={project} />
          <div className="absolute top-3.5 left-4 z-10 flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="rounded-full bg-[#E10600] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-white shadow-xs">
                Featured
              </span>
            )}
            {project.roleLabel && (
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)] backdrop-blur-md">
                {project.roleLabel}
              </span>
            )}
          </div>
          <div className="absolute bottom-3.5 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-3 py-1 text-xs text-[var(--text-secondary)] backdrop-blur-md">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>
        </button>

        {/* Content Body */}
        <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
          <div>
            {project.impactStat && (
              <p className="mb-2 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                {project.impactStat}
              </p>
            )}
            <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] md:text-2xl">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.summary}
            </p>
            <p className="mt-5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#E10600] hover:bg-[#E10600] hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View source code for ${project.title} on GitHub`}
                className="group/link inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-text)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
              >
                <span>Source Code</span>
                <LottieIcon name="link" tone="muted" className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </TiltSurface>
  );
}

export function ProjectsShowcaseSection({
  onSelectProject,
}: ProjectsShowcaseSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const visiblePersonalProjects = filterProjects(PROJECTS, activeCategory);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] py-20 transition-colors duration-300 md:py-28"
    >
      <div className="layout-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
              04. Selected Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
              Personal GitHub builds &amp; engineering experiments.
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              Public open-source projects spanning Python network utilities, Tauri desktop media apps, Flask ML services, and responsive web interfaces.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter personal projects by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 shadow-xs lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              const count = filterProjects(PROJECTS, category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#E10600]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] tabular-nums ${
                      isActive ? 'text-white/85' : 'text-[var(--text-faint)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          data-testid="projects-grid"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visiblePersonalProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <BuildCard
                  project={project}
                  onSelectProject={onSelectProject}
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
