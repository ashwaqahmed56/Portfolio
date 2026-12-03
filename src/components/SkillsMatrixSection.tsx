import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  COMPANY_TOOLS,
  PROJECTS,
  SKILL_DOMAINS,
  type ProjectItem,
} from '../data/portfolioData';
import { getSkillRelatedProjects } from '../utils/portfolioLogic';
import { TiltSurface } from './MotionPrimitives';

interface SkillsMatrixSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const ALL_WORK_ITEMS: ProjectItem[] = [...COMPANY_TOOLS, ...PROJECTS];

export function SkillsMatrixSection({
  onSelectProject,
}: SkillsMatrixSectionProps) {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    SKILL_DOMAINS[0].id
  );

  const activeSkill =
    SKILL_DOMAINS.find((domain) => domain.id === selectedSkillId) ??
    SKILL_DOMAINS[0];
  const relatedProjects = getSkillRelatedProjects(
    activeSkill.id,
    ALL_WORK_ITEMS
  ).slice(0, 5);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-20 transition-colors duration-300 md:py-28"
    >
      <div className="layout-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
              03. Technical Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
              Technologies and engineering disciplines.
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              Select any capability domain to inspect its workflow role, tooling stack, and related CII tools or personal builds.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[var(--text-faint)]">
            6 Domains · 13 Shipped Tools &amp; Builds
          </p>
        </div>

        {/* 3x2 Interactive Capability Grid */}
        <div
          role="tablist"
          aria-label="Technical skill domains"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {SKILL_DOMAINS.map((domain) => {
            const isSelected = domain.id === activeSkill.id;
            return (
              <TiltSurface key={domain.id} maxTilt={4} className="rounded-2xl">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSkillId(domain.id)}
                  className={`flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] ${
                    isSelected
                      ? 'border-[#E10600] bg-[var(--bg-selected)] shadow-[var(--shadow-card-hover)]'
                      : 'surface-card-interactive border'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 font-mono text-xs tabular-nums ${
                          isSelected
                            ? 'font-semibold text-[var(--accent-text)]'
                            : 'text-[var(--text-faint)]'
                        }`}
                      >
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E10600]"
                          />
                        )}
                        {domain.index}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[var(--text-faint)]">
                        {domain.tools.length} items
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {domain.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {domain.summary}
                    </p>
                  </div>

                  {/* Clean unboxed typographic metadata list */}
                  <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                    {domain.tools.join(' · ')}
                  </p>
                </button>
              </TiltSurface>
            );
          })}
        </div>

        {/* Live Interactive Domain Inspector Panel */}
        <div
          role="tabpanel"
          aria-label={`${activeSkill.name} details`}
          className="surface-card mt-8 overflow-hidden rounded-2xl border p-6 md:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                  Selected Domain · {activeSkill.index}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {activeSkill.name} in Practice
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeSkill.workflowRole}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text-primary)]">
                    Focus:
                  </span>
                  {activeSkill.focusAreas.map((area, idx) => (
                    <span key={area} className="inline-flex items-center gap-3">
                      <span>{area}</span>
                      {idx < activeSkill.focusAreas.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-[var(--border-hover)]"
                        >
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeSkill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Applied in CII Tools &amp; Personal Builds
                </p>
                {relatedProjects.length > 0 ? (
                  <div className="mt-4 space-y-2.5">
                    {relatedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3 text-left transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-selected)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                              {project.title}
                            </p>
                            {project.scope === 'company' && (
                              <span className="shrink-0 rounded bg-[#E10600]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-text)]">
                                CII
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--text-faint)]">
                            {project.category} · {project.year}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    Used across data management exercises and relational query workflows during BCA coursework and QSpiders internship.
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
