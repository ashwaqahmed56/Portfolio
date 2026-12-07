import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData';
import { buildGmailComposeUrl } from '../utils/portfolioLogic';

export function AboutExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const cgpaPercent = Math.min(
    100,
    Math.max(0, (parseFloat(EDUCATION.cgpa) / 10) * 100)
  );

  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-20 transition-colors duration-300 md:py-28"
      >
        <div className="layout-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                  01. About
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl lg:text-[2.6rem]">
                  Analytical precision meets practical engineering.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                  Learn more about my background, engineering focus, and what drives my work across Python, machine learning web apps, and software testing.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-[#E10600] pl-4">
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--text-faint)]">
                  Operating Principle
                </p>
                <p className="font-serif-italic mt-1 text-2xl font-normal tracking-tight text-[var(--text-primary)]">
                  {PROFILE.motto}
                </p>
              </blockquote>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-7"
            >
              <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] md:text-[17px]">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2 xl:grid-cols-4">
                <div>
                  <dt className="text-xs font-medium text-[var(--text-faint)]">
                    Name
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {PROFILE.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-faint)]">
                    Degree
                  </dt>
                  <dd className="mt-1 font-mono text-sm tabular-nums text-[var(--text-primary)]">
                    {PROFILE.degree}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-[var(--text-faint)]">
                    Email
                  </dt>
                  <dd className="mt-1 truncate text-sm font-medium text-[var(--text-primary)]">
                    <a
                      href={buildGmailComposeUrl({ to: PROFILE.email })}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[var(--accent-text)]"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-faint)]">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {PROFILE.location}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Experience & Education Section */}
      <section
        id="experience"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] py-20 transition-colors duration-300 md:py-28"
      >
        <div className="layout-container">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
              02. Experience &amp; Education
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
              Professional trajectory and academic foundation.
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              Progression from Web Search Analyst to Associate Developer at Copyright Integrity International (Sep 2026), live broadcast compliance protection, full-stack internship, and BCA honors.
            </p>
          </div>

          <div
            ref={timelineRef}
            className="relative mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left 8 cols: Scroll-Driven Vertical Timeline */}
            <div className="relative pl-7 lg:col-span-8">
              {/* Static track */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-1.5 w-[1px] bg-[var(--border-strong)]"
              />
              {/* Animated scroll beam */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute top-2 bottom-2 left-1.5 w-[1.5px] origin-top bg-[#E10600]"
              />

              <div className="space-y-8">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.article
                    key={exp.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="surface-card-interactive relative rounded-2xl border p-6 sm:p-7 md:p-8"
                  >
                    {/* Timeline Node Marker */}
                    <span
                      aria-hidden="true"
                      className="absolute top-9 -left-[29px] h-3 w-3 rounded-full border-2 border-[#E10600] bg-[var(--bg-alt)] ring-4 ring-[var(--bg-alt)]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="font-mono font-medium tabular-nums text-[var(--accent-text)]">
                        {exp.period}
                      </span>
                      <span>
                        {exp.type} · {exp.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {exp.company}
                    </p>

                    {exp.impactEvents && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-y border-[var(--border-subtle)] py-3 text-xs text-[var(--text-muted)]">
                        <span>
                          {exp.id === 'cii-associate-dev'
                            ? 'Engineering impact:'
                            : 'Protected global properties:'}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {exp.impactEvents.map((event) => (
                            <span
                              key={event}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                            >
                              {event}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E10600]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Right 4 cols: Education Monograph Panel */}
            <motion.aside
              id="education"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-4"
            >
              <div className="surface-card sticky top-24 rounded-2xl border p-6 sm:p-7">
                <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                  Education
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[var(--text-primary)]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {EDUCATION.institution}
                </p>

                <div className="mt-6 border-y border-[var(--border-subtle)] py-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="text-xs text-[var(--text-faint)]">
                        Academic Years
                      </p>
                      <p className="mt-1 font-mono text-sm tabular-nums text-[var(--text-primary)]">
                        {EDUCATION.period}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[var(--text-faint)]">
                        Final CGPA
                      </p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[var(--accent-text)]">
                        {EDUCATION.cgpa}
                      </p>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-inset)]"
                  >
                    <div
                      style={{ width: `${cgpaPercent}%` }}
                      className="h-full rounded-full bg-[#E10600]"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    Core Focus Areas
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
                    {EDUCATION.coursework.map((course) => (
                      <li key={course} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-faint)]"
                        />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    Campus Involvement
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                    {EDUCATION.activities.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
