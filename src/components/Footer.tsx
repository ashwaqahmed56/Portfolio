import { Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { buildGmailComposeUrl, buildWhatsAppUrl } from '../utils/portfolioLogic';
import { LottieIcon } from './LottieIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-alt)] py-10 transition-colors duration-300">
      <div className="layout-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <LottieIcon
            name="brand-code"
            tone="brand"
            autoplay
            loop
            className="h-8 w-8"
          />
          <div>
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              {PROFILE.name}
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-faint)]">
              © {year} {PROFILE.name}. All Rights Reserved.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--text-muted)]">
          <a
            href="#about"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            About
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Experience
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Projects
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
          >
            <LottieIcon name="github" tone="muted" className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
          >
            <LottieIcon name="linkedin" tone="muted" className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <button
            type="button"
            onClick={() =>
              window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer')
            }
            className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
          <a
            href={buildGmailComposeUrl({ to: PROFILE.email })}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Gmail</span>
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-text)]"
          >
            <span>Top</span>
            <LottieIcon
              name="arrow-down"
              tone="primary"
              className="h-3.5 w-3.5 rotate-180"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
