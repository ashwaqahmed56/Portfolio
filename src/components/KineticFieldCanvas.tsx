import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

export function KineticFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const pointer: PointerState = { x: 0.5, y: 0.5, active: false };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const startTime = performance.now();
    let isVisible = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const drawFrame = (now: number) => {
      const dark = isDarkRef.current;
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.00055;
      ctx.clearRect(0, 0, width, height);

      // Architectural coordinate grid (#2A2A2A in light, #C0C0C0 in dark)
      const gridStep = Math.max(72, Math.floor(width / 18));
      ctx.strokeStyle = dark
        ? 'rgba(192, 192, 192, 0.055)'
        : 'rgba(42, 42, 42, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gridStep; x < width; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = gridStep; y < height; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Flowing parametric kinetic wave ribbons
      const ribbonCount = 7;
      const pointerPx = pointer.x * width;
      const pointerPy = pointer.y * height;

      for (let r = 0; r < ribbonCount; r++) {
        const progress = r / (ribbonCount - 1);
        const baseY = height * (0.2 + progress * 0.65);
        const amp = 22 + r * 7;
        const freq = 0.0028 + r * 0.00035;
        const phase = elapsed * (1.2 + r * 0.16) + r * 0.9;

        ctx.beginPath();
        const stepX = Math.max(24, Math.floor(width / 46));
        for (let x = 0; x <= width + stepX; x += stepX) {
          let y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.55 - phase * 0.7) * (amp * 0.45);

          if (pointer.active) {
            const dx = x - pointerPx;
            const dy = y - pointerPy;
            const distSq = dx * dx + dy * dy;
            if (distSq < 58000) {
              const influence = 1 - Math.sqrt(distSq) / 240;
              y += (dy > 0 ? 1 : -1) * influence * influence * 34;
            }
          }

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const isAccentRibbon = r === 2 || r === 4;
        if (dark) {
          ctx.strokeStyle = isAccentRibbon
            ? `rgba(225, 6, 0, ${0.22 + progress * 0.14})`
            : `rgba(192, 192, 192, ${0.065 + progress * 0.05})`;
        } else {
          ctx.strokeStyle = isAccentRibbon
            ? `rgba(225, 6, 0, ${0.18 + progress * 0.14})`
            : `rgba(42, 42, 42, ${0.07 + progress * 0.05})`;
        }
        ctx.lineWidth = isAccentRibbon ? 1.35 : 0.9;
        ctx.stroke();
      }

      // Orbiting kinetic nodes along focal ribbon
      const nodeCount = 9;
      for (let i = 0; i < nodeCount; i++) {
        const u = (i / nodeCount + elapsed * 0.045) % 1;
        const x = u * width;
        const y =
          height * 0.46 +
          Math.sin(x * 0.0035 + elapsed * 1.52 + 1.8) * 36 +
          Math.cos(x * 0.0019 - elapsed * 1.05) * 16;

        ctx.beginPath();
        ctx.arc(x, y, i % 3 === 0 ? 2.6 : 1.7, 0, Math.PI * 2);
        if (dark) {
          ctx.fillStyle =
            i % 3 === 0
              ? 'rgba(225, 6, 0, 0.78)'
              : 'rgba(192, 192, 192, 0.35)';
        } else {
          ctx.fillStyle =
            i % 3 === 0
              ? 'rgba(225, 6, 0, 0.78)'
              : 'rgba(42, 42, 42, 0.32)';
        }
        ctx.fill();
      }

      // Radial crimson light wash
      const washX = pointer.active
        ? width * 0.68 + (pointerPx - width * 0.5) * 0.08
        : width * 0.72;
      const washY = pointer.active
        ? height * 0.38 + (pointerPy - height * 0.5) * 0.08
        : height * 0.36;
      const gradient = ctx.createRadialGradient(
        washX,
        washY,
        10,
        washX,
        washY,
        Math.max(width * 0.42, 340)
      );
      if (dark) {
        gradient.addColorStop(0, 'rgba(225, 6, 0, 0.14)');
        gradient.addColorStop(0.55, 'rgba(225, 6, 0, 0.04)');
        gradient.addColorStop(1, 'rgba(27, 27, 27, 0)');
      } else {
        gradient.addColorStop(0, 'rgba(225, 6, 0, 0.08)');
        gradient.addColorStop(0.55, 'rgba(225, 6, 0, 0.025)');
        gradient.addColorStop(1, 'rgba(228, 228, 228, 0)');
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    let lastRender = 0;
    const tick = (now: number) => {
      if (isVisible && document.visibilityState === 'visible') {
        if (now - lastRender >= 28) {
          drawFrame(now);
          lastRender = now;
        }
      }
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame(startTime);
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="kinetic-field-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
