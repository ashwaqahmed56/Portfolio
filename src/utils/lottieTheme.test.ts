import test from 'node:test';
import assert from 'node:assert/strict';
import { recolorLottie } from './lottieTheme';

test('recolorLottie mono maps all fills and strokes to primary color preserving alpha', () => {
  const sample = {
    layers: [
      {
        shapes: [
          { ty: 'fl', c: { a: 0, k: [0, 0, 0, 0.75] } },
          { ty: 'st', c: { a: 0, k: [0.2, 0.8, 0.9, 1] } },
        ],
      },
    ],
  };

  const recolored = recolorLottie(sample, { primary: '#E10600' }, 'mono');
  const fl = recolored.layers[0].shapes[0].c.k;
  const st = recolored.layers[0].shapes[1].c.k;

  assert.ok(Math.abs(fl[0] - 225 / 255) < 0.001);
  assert.ok(Math.abs(fl[1] - 6 / 255) < 0.001);
  assert.equal(fl[3], 0.75);
  assert.ok(Math.abs(st[0] - 225 / 255) < 0.001);
  assert.equal(sample.layers[0].shapes[0].c.k[0], 0);
});

test('recolorLottie duotone distinguishes dark, light, and chromatic colors', () => {
  const sample = {
    layers: [
      {
        shapes: [
          { ty: 'st', c: { a: 0, k: [0.05, 0.05, 0.05, 1] } },
          { ty: 'fl', c: { a: 0, k: [0.95, 0.95, 0.95, 1] } },
          { ty: 'fl', c: { a: 0, k: [0.1, 0.9, 0.8, 1] } },
        ],
      },
    ],
  };

  const recolored = recolorLottie(
    sample,
    { primary: '#2A2A2A', surface: '#C0C0C0', accent: '#E10600' },
    'duotone'
  );
  assert.ok(Math.abs(recolored.layers[0].shapes[0].c.k[0] - 42 / 255) < 0.001);
  assert.ok(Math.abs(recolored.layers[0].shapes[1].c.k[0] - 192 / 255) < 0.001);
  assert.ok(Math.abs(recolored.layers[0].shapes[2].c.k[0] - 225 / 255) < 0.001);
});

test('recolorLottie handles keyframed colors, gradient stops, and original passthrough', () => {
  const sample = {
    layers: [
      {
        shapes: [
          { ty: 'fl', c: { a: 1, k: [{ t: 0, s: [0.1, 0.8, 0.9, 1] }] } },
          {
            ty: 'gf',
            g: {
              p: 2,
              k: { a: 0, k: [0, 0.2, 0.8, 0.9, 1, 0.95, 0.95, 0.95] },
            },
          },
        ],
      },
    ],
  };

  const original = recolorLottie(sample, { primary: '#E10600' }, 'original');
  assert.equal(original, sample);

  const recolored = recolorLottie(
    sample,
    { primary: '#2A2A2A', surface: '#F4F4F4', accent: '#E10600' },
    'duotone'
  );
  const kfShape = recolored.layers[0].shapes[0];
  assert.ok(kfShape?.c);
  const kfColor = kfShape.c.k[0].s;
  assert.ok(Math.abs(kfColor[0] - 225 / 255) < 0.001);

  const gradShape = recolored.layers[0].shapes[1];
  assert.ok(gradShape?.g);
  const grad = gradShape.g.k.k;
  assert.ok(Math.abs(grad[1] - 225 / 255) < 0.001);
  assert.ok(Math.abs(grad[5] - 244 / 255) < 0.001);
});
