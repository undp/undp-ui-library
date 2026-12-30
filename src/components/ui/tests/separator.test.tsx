import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, test } from 'vitest';
import { Separator } from '../separator';

test.each([
  ['horizontal', 'h-[1px]', 'h-[4px]'],
  ['vertical', 'w-[1px]', 'w-[4px]'],
] as const)('a %s separator says its direction, and thickness and color set a class', (orientation, thin, thick) => {
  const { rerender } = render(<Separator orientation={orientation} />);
  const separator = screen.getByRole('separator');
  expect(separator.dataset.orientation).toBe(orientation);
  expect(separator.getAttribute('aria-orientation')).toBe(
    orientation === 'vertical' ? 'vertical' : null,
  );
  expect(separator.classList.contains(thin)).toBe(true);
  rerender(<Separator orientation={orientation} thickness='lg' color='sdg-1' />);
  expect(separator.classList.contains(thick)).toBe(true);
  expect(separator.classList.contains('bg-sdg-1')).toBe(true);
  expect(['thickness', 'color'].some((name) => separator.hasAttribute(name))).toBe(false);
});

test('is horizontal by default, and gets className, ref and other props', () => {
  const ref = createRef<HTMLDivElement>();
  render(<Separator ref={ref} className='my-separator' decorative data-test='yes' />);
  expect(screen.queryByRole('separator')).toBeNull();
  expect(ref.current?.classList.contains('w-full')).toBe(true);
  expect(ref.current?.classList.contains('my-separator')).toBe(true);
  expect(ref.current?.dataset.test).toBe('yes');
});

test('is dark enough to see by default', () => {
  render(<Separator />);
  expect(screen.getByRole('separator').classList.contains('bg-surface-md')).toBe(true);
});
