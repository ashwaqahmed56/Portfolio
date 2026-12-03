import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import {
  applyCalculatorInput,
  getMlSampleById,
  INITIAL_CALCULATOR_STATE,
  ML_PIPELINE_SAMPLES,
  type CalculatorState,
  type MlPipelineSample,
} from '../utils/portfolioLogic';
import { LottieIcon } from './LottieIcon';
import { ProjectVisualSurface } from './ProjectsShowcaseSection';

interface ProjectLightboxModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

function ConfidentialCompanyBrief({ project }: { project: ProjectItem }) {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5">
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Internal Production Summary</span>
        <span className="font-mono text-[var(--accent-text)]">
          {project.year}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <p className="font-mono text-[11px] text-[var(--text-faint)]">
            Role &amp; Ownership
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
            {project.roleLabel ?? 'Copyright Integrity International (CII)'}
          </p>
        </div>

        {project.impactStat && (
          <div className="rounded-xl border border-[#E10600]/35 bg-[var(--bg-selected)] p-4">
            <p className="font-mono text-[11px] text-[var(--accent-text)]">
              Measured Impact
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {project.impactStat}
            </p>
          </div>
        )}

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="flex items-center gap-2">
            <LottieIcon
              name="shield-nda"
              tone="primary"
              autoplay
              loop
              className="h-5 w-5"
            />
            <p className="font-mono text-xs font-medium text-[var(--text-primary)]">
              Intellectual Property Notice
            </p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Internal architecture, source code, and proprietary anti-piracy workflows are intentionally omitted to protect company intellectual property.
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
        <p className="text-xs text-[var(--text-faint)]">General Stack</p>
        <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
          {project.technologies.join(' · ')}
        </p>
      </div>
    </div>
  );
}

function InteractiveSystemsPreview({ project }: { project: ProjectItem }) {
  const [selectedStep, setSelectedStep] = useState(0);

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5">
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Interactive Architecture Flow</span>
        <span className="font-mono text-[var(--accent-text)]">
          {project.year} Build
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        {project.architecture.map((step, idx) => {
          const isActive = idx === selectedStep;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedStep(idx)}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                isActive
                  ? 'border-[#E10600] bg-[var(--bg-selected)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)]'
              }`}
            >
              <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                Layer 0{idx + 1}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                {step}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
        <p className="text-xs text-[var(--text-faint)]">Runtime Stack</p>
        <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
          {project.technologies.join(' · ')}
        </p>
      </div>
    </div>
  );
}

const KEY_TO_CALC_INPUT: Record<string, string> = {
  '+': '+',
  '-': '-',
  '*': '×',
  '/': '÷',
  '.': '.',
  Enter: '=',
  '=': '=',
  Backspace: '⌫',
  Delete: 'C',
};

function InteractiveCalculatorPreview() {
  const [calc, setCalc] = useState<CalculatorState>(INITIAL_CALCULATOR_STATE);

  const keys = [
    ['C', '±', '⌫', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const handlePress = (key: string) => {
    setCalc((prev) => applyCalculatorInput(prev, key));
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        setCalc((prev) => applyCalculatorInput(prev, event.key));
        return;
      }
      const mapped = KEY_TO_CALC_INPUT[event.key];
      if (mapped) {
        event.preventDefault();
        setCalc((prev) => applyCalculatorInput(prev, mapped));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5">
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Interactive Preview</span>
        <span className="font-mono text-[var(--text-faint)]">
          Keyboard Ready
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 text-right shadow-xs">
        <p className="min-h-4 font-mono text-xs text-[var(--text-faint)]">
          {calc.expression || '\u00A0'}
        </p>
        <p
          data-testid="calculator-display"
          className="mt-1 truncate font-mono text-3xl font-semibold tabular-nums text-[var(--text-primary)]"
        >
          {calc.display}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {keys.flat().map((key) => {
          const isOperator = ['÷', '×', '-', '+', '='].includes(key);
          const isUtility = ['C', '±', '⌫'].includes(key);
          const isWideZero = key === '0';

          return (
            <button
              key={key}
              type="button"
              onClick={() => handlePress(key)}
              aria-label={`Calculator key ${key}`}
              className={`min-h-11 rounded-lg font-mono text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] ${
                isWideZero ? 'col-span-2' : ''
              } ${
                key === '='
                  ? 'bg-[#E10600] text-white shadow-xs hover:bg-[#BA0500]'
                  : isOperator
                  ? 'border border-[#E10600]/35 bg-[#E10600]/12 text-[var(--accent-text)] hover:bg-[#E10600]/22'
                  : isUtility
                  ? 'border border-[var(--border-subtle)] bg-[var(--bg-inset-deep)] text-[var(--text-primary)] hover:border-[var(--border-hover)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)]'
              }`}
            >
              {key}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function InteractiveMlPipelinePreview() {
  const [sampleId, setSampleId] = useState<MlPipelineSample['id']>('vision');
  const sample = getMlSampleById(sampleId);

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          Interactive Flask ML Pipeline Explorer
        </p>
        <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {ML_PIPELINE_SAMPLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSampleId(item.id)}
              aria-pressed={sampleId === item.id}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                sampleId === item.id
                  ? 'bg-[#E10600] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.id === 'vision'
                ? 'Vision'
                : item.id === 'audio'
                ? 'Audio'
                : 'Tabular'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 border-y border-[var(--border-subtle)] py-3">
        <p className="font-display text-base font-semibold text-[var(--text-primary)]">
          {sample.label}
        </p>
        <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
          {sample.stack} · {sample.serializer}
        </p>
        <p className="mt-1.5 text-xs text-[var(--text-faint)]">
          {sample.inputSummary}
        </p>
      </div>

      <div className="mt-4 space-y-2.5">
        {sample.stages.map((stage) => (
          <div
            key={stage.name}
            className="flex items-center justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs"
          >
            <div>
              <p className="font-medium text-[var(--text-primary)]">
                {stage.name}
              </p>
              <p className="text-[var(--text-faint)]">{stage.detail}</p>
            </div>
            <span className="font-mono font-medium tabular-nums text-[var(--accent-text)] shrink-0">
              {stage.durationMs}ms
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          Serialized Prediction Distribution
        </p>
        {sample.predictions.map((pred) => (
          <div key={pred.label}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--text-primary)]">{pred.label}</span>
              <span className="font-mono tabular-nums text-[var(--text-secondary)]">
                {pred.confidence.toFixed(1)}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-inset-deep)]">
              <motion.div
                key={`${sample.id}-${pred.label}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: pred.confidence / 100 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left bg-[#E10600]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InteractiveLayoutPreview({ mode }: { mode: 'portfolio' | 'knightbite' }) {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>(
    'desktop'
  );

  const specs =
    mode === 'portfolio'
      ? {
          title: 'Responsive Architecture Preview',
          desktop: { label: '1440px · Split Hero + 3-Col Bento' },
          tablet: { label: '768px · Stacked Hero + 2-Col Grid' },
          mobile: { label: '390px · Single-Column Drawer Nav' },
        }
      : {
          title: 'Knight Bite Flexbox Structure',
          desktop: { label: 'Desktop · 4-Card Menu Row + Full Hero' },
          tablet: { label: 'Tablet · 2×2 Wrapped Flexbox Grid' },
          mobile: { label: 'Mobile · Stacked Ordering Cards' },
        };

  const activeSpec = specs[viewport];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          {specs.title}
        </p>
        <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {(['desktop', 'tablet', 'mobile'] as const).map((bp) => (
            <button
              key={bp}
              type="button"
              onClick={() => setViewport(bp)}
              aria-pressed={viewport === bp}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                viewport === bp
                  ? 'bg-[#E10600] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {bp}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 font-mono text-xs text-[var(--accent-text)]">
        {activeSpec.label}
      </p>

      <div className="mt-4 flex justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <motion.div
          layout
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={`grid gap-2 ${
            viewport === 'desktop'
              ? 'w-full grid-cols-4'
              : viewport === 'tablet'
              ? 'w-2/3 grid-cols-2'
              : 'w-1/2 grid-cols-1'
          }`}
        >
          {[1, 2, 3, 4].map((block) => (
            <div
              key={block}
              className="flex h-16 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono text-xs tabular-nums text-[var(--text-muted)]"
            >
              0{block}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export function ProjectLightboxModal({
  project,
  projects,
  onSelectProject,
  onClose,
}: ProjectLightboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    currentIdx > -1
      ? projects[(currentIdx - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIdx > -1 ? projects[(currentIdx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A2A2A]/45 p-4 backdrop-blur-sm dark:bg-black/80 md:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-modal)]"
          >
            {/* Top Modal Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-medium text-[var(--accent-text)]">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
                {currentIdx > -1 && (
                  <>
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                    <span className="hidden font-mono tabular-nums text-[var(--text-faint)] sm:inline">
                      0{currentIdx + 1} / 0{projects.length}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                {prevProject && nextProject && projects.length > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      aria-label={`Previous project: ${prevProject.title}`}
                      title={`Previous: ${prevProject.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      aria-label={`Next project: ${nextProject.title}`}
                      title={`Next: ${nextProject.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study modal"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-inset)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Hero Artwork */}
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-[var(--bg-inset)]">
              <ProjectVisualSurface project={project} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--bg-surface)] to-transparent"
              />
            </div>

            {/* Modal Content */}
            <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-8">
              <div className="md:col-span-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {project.roleLabel && (
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                      {project.roleLabel}
                    </span>
                  )}
                  {project.impactStat && (
                    <span className="rounded-full border border-[#E10600]/30 bg-[#E10600]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                      {project.impactStat}
                    </span>
                  )}
                </div>

                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[var(--text-primary)] md:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {project.scope === 'company'
                      ? 'Impact & Operational Scope'
                      : 'Key Implementation Notes'}
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-muted)]">
                    {project.architecture.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E10600]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <p className="text-xs text-[var(--text-faint)]">Stack</p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-6">
                  {project.sourceUrl ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#E10600] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#BA0500] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                    >
                      <span>Open Repository on GitHub</span>
                      <LottieIcon
                        name="link"
                        tone="inverse"
                        className="h-4 w-4"
                      />
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
                      <LottieIcon
                        name="shield-nda"
                        tone="primary"
                        className="h-4 w-4"
                      />
                      <span>
                        Proprietary Internal Tool · Copyright Integrity International (CII)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-6">
                {project.demoType === 'ml-pipeline' && (
                  <InteractiveMlPipelinePreview key={project.id} />
                )}
                {project.demoType === 'calculator' && (
                  <InteractiveCalculatorPreview key={project.id} />
                )}
                {project.demoType === 'portfolio-grid' && (
                  <InteractiveLayoutPreview key={project.id} mode="portfolio" />
                )}
                {project.demoType === 'knightbite-ui' && (
                  <InteractiveLayoutPreview key={project.id} mode="knightbite" />
                )}
                {project.demoType === 'systems-architecture' &&
                  (project.scope === 'company' ? (
                    <ConfidentialCompanyBrief key={project.id} project={project} />
                  ) : (
                    <InteractiveSystemsPreview key={project.id} project={project} />
                  ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
