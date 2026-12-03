import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { LottieIcon } from './LottieIcon';
import { MagneticWrapper } from './MotionPrimitives';

const EMPTY_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] =
    useState<ContactFormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(
    null
  );
  const [sendHovered, setSendHovered] = useState(false);

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ ...values });
    setValues(EMPTY_FORM);
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const inputClass = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border bg-[var(--bg-inset)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-[#E10600] focus:border-[#E10600] focus:ring-[#E10600]/25'
        : 'border-[var(--border-strong)] focus:border-[#E10600] focus:ring-[#E10600]/20'
    }`;

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-20 transition-colors duration-300 md:py-28"
    >
      <div className="layout-container">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
            05. Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
            Have a role or project in mind? Let&apos;s talk.
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            Open to collaborations around Python desktop automation, Chrome MV3 extensions, full-stack web apps, ML services, and anti-piracy engineering.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 cols: Validated Message Form */}
          <div className="surface-card rounded-2xl border p-6 md:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              {submittedRecord ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4"
                >
                  <div className="flex items-center gap-2">
                    <LottieIcon
                      name="checkmark"
                      tone="accent"
                      autoplay
                      className="h-6 w-6"
                    />
                    <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                      Message Prepared
                    </p>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                    Thank you, {submittedRecord.name}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Your inquiry regarding &ldquo;{submittedRecord.subject}&rdquo; has been recorded below. You can also launch your email client directly with your drafted note.
                  </p>

                  <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 text-xs text-[var(--text-muted)]">
                    <p className="font-medium text-[var(--text-primary)]">
                      From: {submittedRecord.name} ({submittedRecord.email})
                    </p>
                    <p className="mt-2 leading-relaxed text-[var(--text-muted)]">
                      {submittedRecord.message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        submittedRecord.subject
                      )}&body=${encodeURIComponent(
                        `Hi Ashwaq,\n\n${submittedRecord.message}\n\n— ${submittedRecord.name} (${submittedRecord.email})`
                      )}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#E10600] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#BA0500] whitespace-nowrap"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] whitespace-nowrap"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    Send Me a Message
                  </h3>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Jane Doe"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className={inputClass(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--accent-text)]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className={inputClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--accent-text)]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Python Developer Opportunity"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      className={inputClass(Boolean(errors.subject))}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[var(--accent-text)]"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share details about the role, project scope, or timeline..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`${inputClass(Boolean(errors.message))} resize-none`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[var(--accent-text)]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticWrapper>
                      <button
                        type="submit"
                        onMouseEnter={() => setSendHovered(true)}
                        onMouseLeave={() => setSendHovered(false)}
                        className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#E10600] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#BA0500] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
                      >
                        <span>Send Message</span>
                        <LottieIcon
                          name="send"
                          tone="inverse"
                          hoverActive={sendHovered}
                          className="h-5 w-5"
                        />
                      </button>
                    </MagneticWrapper>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right 5 cols: Direct Contact Information */}
          <div className="surface-card flex flex-col justify-between rounded-2xl border p-6 md:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Contact Information
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E10600]/35 bg-[#E10600]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-text)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E10600]" />
                  Associate Dev @ CII
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Direct channels for hiring inquiries, freelance engineering, or collaboration.
              </p>

              <dl className="mt-8 space-y-6">
                <div className="border-b border-[var(--border-subtle)] pb-5">
                  <dt className="text-xs text-[var(--text-faint)]">Location</dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {PROFILE.location}
                  </dd>
                </div>

                <div className="flex items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div className="min-w-0">
                    <dt className="text-xs text-[var(--text-faint)]">Email</dt>
                    <dd className="mt-1 truncate text-sm font-medium text-[var(--text-primary)]">
                      <a
                        href={PROFILE.socials.email}
                        className="transition-colors hover:text-[var(--accent-text)]"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    aria-label="Copy email address"
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <LottieIcon
                          name="checkmark"
                          tone="accent"
                          autoplay
                          className="h-4 w-4"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <LottieIcon
                          name="copy"
                          tone="primary"
                          className="h-4 w-4"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div>
                    <dt className="text-xs text-[var(--text-faint)]">Phone</dt>
                    <dd className="mt-1 font-mono text-sm tabular-nums text-[var(--text-primary)]">
                      {PROFILE.phone}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <LottieIcon
                          name="checkmark"
                          tone="accent"
                          autoplay
                          className="h-4 w-4"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <LottieIcon
                          name="copy"
                          tone="primary"
                          className="h-4 w-4"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-2">
              <p className="text-xs text-[var(--text-faint)]">Profiles</p>
              <div className="mt-3 flex flex-wrap items-center gap-5 text-sm font-medium text-[var(--text-primary)]">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-text)]"
                >
                  <LottieIcon name="github" tone="primary" className="h-5 w-5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-text)]"
                >
                  <LottieIcon name="linkedin" tone="primary" className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.socials.email}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-text)]"
                >
                  <LottieIcon name="link" tone="primary" className="h-4 w-4" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
