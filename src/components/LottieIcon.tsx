import { useEffect, useMemo, useRef, useState } from 'react';
import { LottieLight, type LottieHandle } from 'lottie-react';
import { useTheme } from '../context/ThemeContext';
import {
  recolorLottie,
  type LottieRecolorMode,
} from '../utils/lottieTheme';

import arrowDownAnim from '../assets/lottie/arrow-down.json';
import brandCodeAnim from '../assets/lottie/brand-code.json';
import cardBurgerAnim from '../assets/lottie/card-burger.json';
import cardCalcAnim from '../assets/lottie/card-calc.json';
import cardChartAnim from '../assets/lottie/card-chart.json';
import cardDashboardAnim from '../assets/lottie/card-dashboard.json';
import cardDocverifyAnim from '../assets/lottie/card-docverify.json';
import cardDownloadAnim from '../assets/lottie/card-download.json';
import cardFolderAnim from '../assets/lottie/card-folder.json';
import cardGlobeAnim from '../assets/lottie/card-globe.json';
import cardPlayAnim from '../assets/lottie/card-play.json';
import cardRadarAnim from '../assets/lottie/card-radar.json';
import cardScienceAnim from '../assets/lottie/card-science.json';
import cardVideoAnim from '../assets/lottie/card-video.json';
import checkmarkAnim from '../assets/lottie/checkmark.json';
import copyAnim from '../assets/lottie/copy.json';
import githubAnim from '../assets/lottie/github.json';
import heroAiAnim from '../assets/lottie/hero-ai.json';
import heroFullstackAnim from '../assets/lottie/hero-fullstack.json';
import heroQaAnim from '../assets/lottie/hero-qa.json';
import linkAnim from '../assets/lottie/link.json';
import linkedinAnim from '../assets/lottie/linkedin.json';
import menuToggleAnim from '../assets/lottie/menu-toggle.json';
import sendAnim from '../assets/lottie/send.json';
import shieldNdaAnim from '../assets/lottie/shield-nda.json';
import themeToggleAnim from '../assets/lottie/theme-toggle.json';

export type LottieIconName =
  | 'brand-code'
  | 'theme-toggle'
  | 'github'
  | 'linkedin'
  | 'send'
  | 'shield-nda'
  | 'arrow-down'
  | 'menu-toggle'
  | 'copy'
  | 'checkmark'
  | 'link'
  | 'hero-fullstack'
  | 'hero-ai'
  | 'hero-qa'
  | 'card-dashboard'
  | 'card-folder'
  | 'card-radar'
  | 'card-chart'
  | 'card-docverify'
  | 'card-video'
  | 'card-globe'
  | 'card-science'
  | 'card-play'
  | 'card-download'
  | 'card-calc'
  | 'card-burger';

const LOTTIE_REGISTRY: Record<LottieIconName, Record<string, unknown>> = {
  'brand-code': brandCodeAnim,
  'theme-toggle': themeToggleAnim,
  github: githubAnim,
  linkedin: linkedinAnim,
  send: sendAnim,
  'shield-nda': shieldNdaAnim,
  'arrow-down': arrowDownAnim,
  'menu-toggle': menuToggleAnim,
  copy: copyAnim,
  checkmark: checkmarkAnim,
  link: linkAnim,
  'hero-fullstack': heroFullstackAnim,
  'hero-ai': heroAiAnim,
  'hero-qa': heroQaAnim,
  'card-dashboard': cardDashboardAnim,
  'card-folder': cardFolderAnim,
  'card-radar': cardRadarAnim,
  'card-chart': cardChartAnim,
  'card-docverify': cardDocverifyAnim,
  'card-video': cardVideoAnim,
  'card-globe': cardGlobeAnim,
  'card-science': cardScienceAnim,
  'card-play': cardPlayAnim,
  'card-download': cardDownloadAnim,
  'card-calc': cardCalcAnim,
  'card-burger': cardBurgerAnim,
};

export interface LottieIconProps {
  name: LottieIconName;
  className?: string;
  tone?: 'primary' | 'muted' | 'accent' | 'inverse' | 'brand';
  mode?: LottieRecolorMode;
  loop?: boolean;
  autoplay?: boolean;
  playOnHover?: boolean;
  hoverActive?: boolean;
  targetFrame?: number;
  speed?: number;
  label?: string;
}

export function LottieIcon({
  name,
  className = 'h-5 w-5',
  tone = 'primary',
  mode,
  loop = false,
  autoplay = false,
  playOnHover = true,
  hoverActive,
  targetFrame,
  speed = 1,
  label,
}: LottieIconProps) {
  const { isDark } = useTheme();
  const lottieRef = useRef<LottieHandle | null>(null);
  const prevFrameRef = useRef<number | undefined>(targetFrame);
  const initializedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    );
  }, []);

  const resolvedMode: LottieRecolorMode =
    mode ??
    (name === 'card-burger'
      ? 'original'
      : name === 'brand-code' ||
        name === 'shield-nda' ||
        name.startsWith('hero-') ||
        name.startsWith('card-')
      ? 'duotone'
      : name === 'send'
      ? 'shades'
      : 'mono');

  const animationData = useMemo(() => {
    const raw = LOTTIE_REGISTRY[name];
    const primary =
      tone === 'inverse'
        ? '#FFFFFF'
        : tone === 'accent'
        ? isDark
          ? '#FF4D47'
          : '#E10600'
        : tone === 'muted'
        ? isDark
          ? '#A6A6A6'
          : '#4A4A4A'
        : tone === 'brand'
        ? isDark
          ? '#C0C0C0'
          : '#2A2A2A'
        : isDark
        ? '#EBEBEB'
        : '#2A2A2A';

    const surface =
      tone === 'inverse'
        ? '#FFFFFF'
        : resolvedMode === 'shades'
        ? isDark
          ? '#C0C0C0'
          : '#E4E4E4'
        : isDark
        ? '#2A2A2A'
        : '#F4F4F4';

    const accent =
      tone === 'inverse'
        ? '#F4F4F4'
        : isDark
        ? '#FF4D47'
        : '#E10600';

    return recolorLottie(raw, { primary, surface, accent }, resolvedMode);
  }, [name, tone, isDark, resolvedMode]);

  useEffect(() => {
    if (!mounted || !lottieRef.current) return;

    if (typeof targetFrame === 'number') {
      if (!initializedRef.current || reducedMotion) {
        lottieRef.current.pause();
        lottieRef.current.seek(targetFrame);
        initializedRef.current = true;
        prevFrameRef.current = targetFrame;
        return;
      }

      const prev = prevFrameRef.current ?? targetFrame;
      if (prev !== targetFrame) {
        lottieRef.current.playSegments([prev, targetFrame]);
        prevFrameRef.current = targetFrame;
      } else {
        lottieRef.current.pause();
        lottieRef.current.seek(targetFrame);
      }
    }
  }, [mounted, targetFrame, reducedMotion, animationData]);

  useEffect(() => {
    if (!mounted || !hoverActive || reducedMotion || !lottieRef.current) return;
    if (typeof targetFrame !== 'number') {
      lottieRef.current.stop();
      lottieRef.current.play();
    }
  }, [mounted, hoverActive, reducedMotion, targetFrame]);

  const handleReady = () => {
    if (!lottieRef.current) return;
    if (typeof targetFrame === 'number') {
      lottieRef.current.pause();
      lottieRef.current.seek(targetFrame);
      initializedRef.current = true;
      prevFrameRef.current = targetFrame;
    }
  };

  const handleMouseEnter = () => {
    if (
      !playOnHover ||
      reducedMotion ||
      !lottieRef.current ||
      typeof targetFrame === 'number'
    ) {
      return;
    }
    lottieRef.current.stop();
    lottieRef.current.play();
  };

  if (!mounted) {
    return (
      <span
        aria-hidden={label ? undefined : true}
        aria-label={label}
        className={`inline-block shrink-0 ${className}`}
      />
    );
  }

  return (
    <LottieLight
      as="span"
      lottieRef={lottieRef}
      src={animationData}
      speed={speed}
      loop={reducedMotion ? false : loop}
      autoplay={reducedMotion ? false : autoplay}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
      subscriptions={{ ready: handleReady }}
      onMouseEnter={handleMouseEnter}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={`inline-flex shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full ${className}`}
    />
  );
}
