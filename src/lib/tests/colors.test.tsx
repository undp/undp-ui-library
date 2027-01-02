import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import { COLOR_GROUPS } from '../colors';

const theme = readFileSync(path.resolve(import.meta.dirname, '../../styles/theme.css'), 'utf8');

test('no colour name appears twice', () => {
  const names: string[] = Object.values(COLOR_GROUPS).flat();
  expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([]);
});

test.each(Object.entries(COLOR_GROUPS))('every %s colour is in the theme', (group, names) => {
  const prefix = group === 'accent' || group === 'categorical' ? `${group}-` : '';
  const missing = names.filter((name) => !theme.includes(`--color-${prefix}${name}:`));
  expect(missing).toEqual([]);
});
