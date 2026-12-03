import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextTheme,
  resolveInitialTheme,
  THEME_META_COLORS,
} from './theme';

test('resolveInitialTheme honors explicit stored theme before system preference', () => {
  assert.equal(resolveInitialTheme('light', false), 'light');
  assert.equal(resolveInitialTheme('dark', true), 'dark');
});

test('resolveInitialTheme falls back to system preference when storage is empty or invalid', () => {
  assert.equal(resolveInitialTheme(null, true), 'light');
  assert.equal(resolveInitialTheme(null, false), 'dark');
  assert.equal(resolveInitialTheme('unexpected', true), 'light');
  assert.equal(resolveInitialTheme(undefined, false), 'dark');
});

test('getNextTheme toggles cleanly between light and dark', () => {
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
  assert.ok(THEME_META_COLORS.light !== THEME_META_COLORS.dark);
});
