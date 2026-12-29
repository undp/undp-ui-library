import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import { cn } from '../utils';

const theme = readFileSync(path.resolve(import.meta.dirname, '../../styles/theme.css'), 'utf8');

const tokens = (kind: string) =>
  [...theme.matchAll(new RegExp(`^\\s*--${kind}-([\\w-]+):`, 'gm'))]
    .map(([, name]) => name)
    .filter((name) => !name.includes('--'));

test('joins classes and ignores empty values', () => {
  expect(cn('flex', false, null, undefined, ['p-1', { 'm-1': true, hidden: false }])).toBe(
    'flex p-1 m-1',
  );
});

test.each([
  ['bg-primary', 'bg-surface'],
  ['mb-responsive', 'mb-0'],
  ['mb-0', 'mb-responsive'],
  ['text-h2-responsive', 'text-lg'],
  ['text-lg', 'text-h2-responsive'],
  ['shadow-header', 'shadow-none'],
  ['rounded-base', 'rounded-none'],
  ['rounded-t-base', 'rounded-t-none'],
  ['rounded-tl-base', 'rounded-tl-lg'],
  ['opacity-disabled', 'opacity-100'],
  ['opacity-frosted', 'opacity-100'],
])('%s is replaced by a later %s', (first, last) => {
  expect(cn(first, last)).toBe(last);
});

test('a text colour and a text size stay together', () => {
  expect(cn('text-primary text-h2')).toBe('text-primary text-h2');
  expect(cn('text-h2 text-primary')).toBe('text-h2 text-primary');
});

test('a text size keeps the leading class before it', () => {
  expect(cn('leading-xl', 'text-lg')).toBe('leading-xl text-lg');
});

test('a text size with its own line height replaces the leading class before it', () => {
  expect(cn('leading-xl', 'text-lg/7')).toBe('text-lg/7');
});

test.each([
  ['color', 'bg', 'bg-black'],
  ['color', 'text', 'text-black'],
  ['color', 'border', 'border-black'],
  ['text', 'text', 'text-[1px]'],
  ['leading', 'leading', 'leading-9'],
  ['radius', 'rounded', 'rounded-none'],
  ['font', 'font', 'font-[Arial]'],
  ['shadow', 'shadow', 'shadow-none'],
  ['opacity', 'opacity', 'opacity-100'],
])('every --%s-* token in the theme works as %s-*', (kind, prefix, other) => {
  const names = tokens(kind);
  expect(names).not.toHaveLength(0);
  const notMerged = names.filter((name) => {
    const token = `${prefix}-${name}`;
    return cn(token, other) !== other || cn(other, token) !== token;
  });
  expect(notMerged).toEqual([]);
});
