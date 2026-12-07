import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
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

function formatEmailBody(record: ContactFormValues): string {
  return `Hi Ashwaq,\n\n${record.message.trim()}\n\n— ${record.name.trim()} (${record.email.trim()})`;
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] =
    useState<ContactFormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'message' | null>(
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

    const cleanRecord: ContactFormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    const gmailUrl = buildGmailComposeUrl({
      to: PROFILE.email,
      subject: cleanRecord.subject,
      body: formatEmailBody(cleanRecord),
    });

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    setErrors({});
    setSubmittedRecord(cleanRecord);
    setValues(EMPTY_FORM);
  };

  const handleCopy = async (field: 'email' | 'message', value: string) => {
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

  const directGmailUrl = buildGmailComposeUrl({ to: PROFILE.email });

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
            Open to collaborations around Python desktop automation, Chrome MV3 extensions, full-stack web apps, AI-agentic engineering, and anti-piracy tooling.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 cols: Validated Message Form -> Opens Gmail Compose */}
          <div className="surface-card rounded-2xl border p-6 md:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              {submittedRecord ? (
                (() => {
                  const formattedBody = formatEmailBody(submittedRecord);
                  const gmailDraftUrl = buildGmailComposeUrl({
                    to: PROFILE.email,
                    subject: submittedRecord.subject,
                    body: formattedBody,
                  });
                  const mailtoDraftUrl = buildMailtoUrl({
                    to: PROFILE.email,
                    subject: submittedRecord.subject,
                    body: formattedBody,
                  });

                  return (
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
                          Gmail Draft Ready
                        </p>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                        Thank you, {submittedRecord.name}.
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        Gmail compose was opened with &ldquo;{submittedRecord.subject}&rdquo; addressed to{' '}
                        <span className="font-medium text-[var(--text-primary)]">
                          {PROFILE.email}
                        </span>
                        . If your browser blocked the tab, use the buttons below.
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
                          href={gmailDraftUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#E10600] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#BA0500] whitespace-nowrap"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Gmail</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={mailtoDraftUrl}
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] whitespace-nowrap"
                        >
                          <span>Default Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              'message',
                              `Subject: ${submittedRecord.subject}\n\n${formattedBody}`
                            )
                          }
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] whitespace-nowrap"
                        >
                          {copiedField === 'message' ? (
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
                              <span>Copy Text</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSubmittedRecord(null)}
                          className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] whitespace-nowrap"
                        >
                          Send Another
                        </button>
                      </div>
                    </motion.div>
                  );
                })()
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                      Send Me a Message
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-faint)]">
                      Opens directly in Gmail
                    </span>
                  </div>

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
                      placeholder="Full-Stack / Python Developer Opportunity"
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

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <MagneticWrapper>
                      <button
                        type="submit"
                        onMouseEnter={() => setSendHovered(true)}
                        onMouseLeave={() => setSendHovered(false)}
                        className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#E10600] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#BA0500] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
                      >
                        <span>Send via Gmail</span>
                        <LottieIcon
                          name="send"
                          tone="inverse"
                          hoverActive={sendHovered}
                          className="h-5 w-5"
                        />
                      </button>
                    </MagneticWrapper>

                    <button
                      type="button"
                      onClick={() =>
                        window.open(
                          buildWhatsAppUrl(),
                          '_blank',
                          'noopener,noreferrer'
                        )
                      }
                      className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-text)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Connect via WhatsApp</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right 5 cols: Direct Contact Information & Platform Connect */}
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
                Direct channels for hiring inquiries, engineering collaborations, or quick chats.
              </p>

              <dl className="mt-8 space-y-6">
                <div className="border-b border-[var(--border-subtle)] pb-5">
                  <dt className="text-xs text-[var(--text-faint)]">Location</dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {PROFILE.location}
                  </dd>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                  <div className="min-w-0">
                    <dt className="text-xs text-[var(--text-faint)]">Gmail</dt>
                    <dd className="mt-1 truncate text-sm font-medium text-[var(--text-primary)]">
                      <a
                        href={directGmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-[var(--accent-text)]"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={directGmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#E10600] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#BA0500] whitespace-nowrap"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Connect via Gmail</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      aria-label="Copy email address"
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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
                </div>

                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                  <div>
                    <dt className="text-xs text-[var(--text-faint)]">
                      WhatsApp
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      Direct chat · Number private
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      window.open(
                        buildWhatsAppUrl(),
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                    className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#E10600] hover:text-[var(--accent-text)] whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Connect via WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-2">
              <p className="text-xs text-[var(--text-faint)]">
                Connect on Platforms
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs font-medium text-[var(--text-primary)]">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2 transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-text)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <LottieIcon
                      name="linkedin"
                      tone="primary"
                      className="h-4 w-4"
                    />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2 transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-text)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <LottieIcon
                      name="github"
                      tone="primary"
                      className="h-5 w-5"
                    />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden="true" />
                </a>
                <a
                  href={directGmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2 transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-text)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Gmail</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden="true" />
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
                  className="inline-flex min-h-10 cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2 transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-text)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
