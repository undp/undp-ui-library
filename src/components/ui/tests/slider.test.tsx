import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import { SliderUI } from '../slider';

test.each([
  [undefined, 'var(--primary-hover)'],
  ['quaternary', 'var(--quaternary-hover)'],
  ['foreground', 'var(--foreground-soft)'],
  ['error', 'var(--error-hover)'],
  ['sdg-1', 'var(--color-sdg-1-hover)'],
  ['young-adult', 'var(--color-categorical-young-adult-hover)'],
  ['red', 'var(--accent-red-hover, var(--primary-hover))'],
] as const)('active dots with color %s use %s', (color, expected) => {
  const { container } = render(<SliderUI color={color} value={50} step={50} dots />);
  const dot = container.querySelector<HTMLElement>('.rc-slider-dot-active');
  expect(dot?.style.borderColor).toBe(expected);
});
