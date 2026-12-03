export interface LottieColorPalette {
  primary: string;
  surface?: string;
  accent?: string;
}

export type LottieRecolorMode = 'mono' | 'duotone' | 'shades' | 'original';

function hexToRgbNormalized(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = Number.parseInt(expanded, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

function classifyColor(r: number, g: number, b: number): 'dark' | 'light' | 'accent' {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const chroma = max - min;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  if (chroma > 0.16) {
    return 'accent';
  }
  return lum >= 0.65 ? 'light' : 'dark';
}

function mapColorTuple(
  tuple: number[],
  primaryRgb: [number, number, number],
  surfaceRgb: [number, number, number],
  accentRgb: [number, number, number],
  mode: Exclude<LottieRecolorMode, 'original'>
): number[] {
  const [r, g, b] = tuple;
  const alpha = typeof tuple[3] === 'number' ? tuple[3] : undefined;

  let mapped: [number, number, number];
  if (mode === 'mono') {
    mapped = primaryRgb;
  } else if (mode === 'shades') {
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    mapped = lum > 0.55 ? surfaceRgb : lum > 0.3 ? accentRgb : primaryRgb;
  } else {
    const bucket = classifyColor(r, g, b);
    mapped =
      bucket === 'light'
        ? surfaceRgb
        : bucket === 'accent'
        ? accentRgb
        : primaryRgb;
  }

  return alpha !== undefined
    ? [mapped[0], mapped[1], mapped[2], alpha]
    : [mapped[0], mapped[1], mapped[2]];
}

function mapGradientStops(
  stops: number[],
  stopCount: number,
  primaryRgb: [number, number, number],
  surfaceRgb: [number, number, number],
  accentRgb: [number, number, number],
  mode: Exclude<LottieRecolorMode, 'original'>
): number[] {
  const next = [...stops];
  for (let i = 0; i < stopCount; i++) {
    const base = i * 4;
    if (base + 3 >= next.length) break;
    const mapped = mapColorTuple(
      [next[base + 1], next[base + 2], next[base + 3]],
      primaryRgb,
      surfaceRgb,
      accentRgb,
      mode
    );
    next[base + 1] = mapped[0];
    next[base + 2] = mapped[1];
    next[base + 3] = mapped[2];
  }
  return next;
}

export function recolorLottie<T extends Record<string, unknown>>(
  data: T,
  palette: LottieColorPalette,
  mode: LottieRecolorMode = 'mono'
): T {
  if (mode === 'original') {
    return data;
  }

  const primaryRgb = hexToRgbNormalized(palette.primary);
  const surfaceRgb = hexToRgbNormalized(palette.surface ?? palette.primary);
  const accentRgb = hexToRgbNormalized(palette.accent ?? palette.primary);

  const clone = structuredClone(data);

  const visit = (node: unknown): void => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }

    const record = node as Record<string, unknown>;

    // Standard static or keyframed fills/strokes
    if ((record.ty === 'fl' || record.ty === 'st') && record.c && typeof record.c === 'object') {
      const colorProp = record.c as Record<string, unknown>;
      if (
        colorProp.a === 0 &&
        Array.isArray(colorProp.k) &&
        colorProp.k.length >= 3 &&
        typeof colorProp.k[0] === 'number'
      ) {
        colorProp.k = mapColorTuple(
          colorProp.k as number[],
          primaryRgb,
          surfaceRgb,
          accentRgb,
          mode
        );
      } else if (colorProp.a === 1 && Array.isArray(colorProp.k)) {
        for (const kf of colorProp.k as Array<Record<string, unknown>>) {
          if (Array.isArray(kf.s) && typeof kf.s[0] === 'number') {
            kf.s = mapColorTuple(kf.s as number[], primaryRgb, surfaceRgb, accentRgb, mode);
          }
          if (Array.isArray(kf.e) && typeof kf.e[0] === 'number') {
            kf.e = mapColorTuple(kf.e as number[], primaryRgb, surfaceRgb, accentRgb, mode);
          }
        }
      }
    }

    // Gradient fills/strokes
    if ((record.ty === 'gf' || record.ty === 'gs') && record.g && typeof record.g === 'object') {
      const gradObj = record.g as Record<string, unknown>;
      const stopCount = typeof gradObj.p === 'number' ? gradObj.p : 0;
      const gProp = gradObj.k as Record<string, unknown> | undefined;
      if (stopCount > 0 && gProp && typeof gProp === 'object') {
        if (gProp.a === 0 && Array.isArray(gProp.k)) {
          gProp.k = mapGradientStops(
            gProp.k as number[],
            stopCount,
            primaryRgb,
            surfaceRgb,
            accentRgb,
            mode
          );
        } else if (gProp.a === 1 && Array.isArray(gProp.k)) {
          for (const kf of gProp.k as Array<Record<string, unknown>>) {
            if (Array.isArray(kf.s) && typeof kf.s[0] === 'number') {
              kf.s = mapGradientStops(
                kf.s as number[],
                stopCount,
                primaryRgb,
                surfaceRgb,
                accentRgb,
                mode
              );
            }
            if (Array.isArray(kf.e) && typeof kf.e[0] === 'number') {
              kf.e = mapGradientStops(
                kf.e as number[],
                stopCount,
                primaryRgb,
                surfaceRgb,
                accentRgb,
                mode
              );
            }
          }
        }
      }
    }

    for (const value of Object.values(record)) {
      visit(value);
    }
  };

  visit(clone);
  return clone;
}
