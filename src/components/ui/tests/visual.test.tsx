import { render } from '@testing-library/react';
import { createRef } from 'react';
import { expect, test } from 'vitest';
import { SDGBorder } from '../sdg-border';
import { Skeleton } from '../skeleton';
import { Spacer } from '../spacer';

test('SDGBorder shows a bar for all 17 goals, or only for the ones in sdgList', () => {
  const { container, rerender } = render(<SDGBorder className='my-border' data-test='yes' />);
  const border = container.firstElementChild as HTMLElement;
  const getColors = () =>
    [...border.children].map((bar) => (bar as HTMLElement).style.backgroundColor);
  expect(getColors()).toEqual(Array.from({ length: 17 }, (_, index) => `var(--sdg-${index + 1})`));
  expect(border.classList.contains('my-border')).toBe(true);
  expect(border.dataset.test).toBe('yes');
  rerender(<SDGBorder sdgList={[13, 5]} classNames={{ bar: 'my-bar' }} />);
  expect(getColors()).toEqual(['var(--sdg-13)', 'var(--sdg-5)']);
  expect(border.querySelectorAll('.my-bar')).toHaveLength(2);
});

test('Skeleton is hidden from screen readers, and keeps backgroundColor out of the DOM', () => {
  const { container } = render(
    <Skeleton backgroundColor='surface-lg' className='my-skeleton' data-test='yes' />,
  );
  const skeleton = container.firstElementChild as HTMLElement;
  expect(skeleton.getAttribute('aria-hidden')).toBe('true');
  expect(skeleton.classList.contains('bg-surface-lg')).toBe(true);
  expect(skeleton.classList.contains('my-skeleton')).toBe(true);
  expect(skeleton.getAttributeNames().sort()).toEqual(['aria-hidden', 'class', 'data-test']);
});

test('Spacer has a size, and gets className, ref and other props', () => {
  const ref = createRef<HTMLDivElement>();
  const { container } = render(
    <Spacer ref={ref} size='3xl' className='my-spacer' data-test='yes' />,
  );
  expect(ref.current).toBe(container.firstElementChild);
  expect(ref.current?.classList.contains('py-4')).toBe(true);
  expect(ref.current?.classList.contains('my-spacer')).toBe(true);
  expect(ref.current?.getAttributeNames().sort()).toEqual(['class', 'data-test']);
});
