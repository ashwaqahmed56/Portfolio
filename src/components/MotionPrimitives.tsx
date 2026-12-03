import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-[#E10600]"
    />
  );
}

export function CustomPointerRing() {
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 360, damping: 28 });
  const y = useSpring(mouseY, { stiffness: 360, damping: 28 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isHoverTarget = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setInteractive(isHoverTarget);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        scale: interactive ? 1.55 : 1,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden -translate-x-1/2 -translate-y-1/2 md:block"
    >
      <div
        className={`h-8 w-8 rounded-full border transition-colors duration-150 ${
          interactive
            ? 'border-[#E10600]/80 bg-[#E10600]/12'
            : 'border-[#2A2A2A]/30 bg-transparent dark:border-[#C0C0C0]/35'
        }`}
      />
    </motion.div>
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = '',
  strength = 0.22,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface TiltSurfaceProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltSurface({
  children,
  className = '',
  maxTilt = 6,
}: TiltSurfaceProps) {
  const { isDark } = useTheme();
  const ref = useRef<HTMLDivElement | null>(null);
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    setSheen((prev) => ({ ...prev, active: false }));
  };

  const sheenColor = isDark
    ? 'rgba(225, 6, 0, 0.14)'
    : 'rgba(225, 6, 0, 0.08)';

  return (
    <div style={{ perspective: '1000px' }} className="h-full w-full">
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`relative h-full ${className}`}
      >
        <div
          aria-hidden="true"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, ${sheenColor}, transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-200"
        />
        {children}
      </motion.div>
    </div>
  );
}

interface KineticMarqueeProps {
  primaryItems: string[];
  secondaryItems: string[];
}

export function KineticMarquee({
  primaryItems,
  secondaryItems,
}: KineticMarqueeProps) {
  const repeatedPrimary = [...primaryItems, ...primaryItems];
  const repeatedSecondary = [...secondaryItems, ...secondaryItems];

  return (
    <section
      aria-label="Engineering disciplines marquee"
      className="marquee-track relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-alt)] py-6 select-none transition-colors duration-300"
    >
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
          {repeatedPrimary.map((item, idx) => (
            <div key={`p-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-lg font-medium tracking-tight text-[var(--text-primary)] md:text-xl">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#E10600]">
                ·
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex w-max animate-marquee-right items-center gap-8 whitespace-nowrap">
          {repeatedSecondary.map((item, idx) => (
            <div key={`s-${idx}`} className="flex items-center gap-8">
              <span className="font-mono text-xs tracking-wide text-[var(--text-muted)] md:text-sm">
                {item}
              </span>
              <span aria-hidden="true" className="text-[var(--border-hover)]">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
