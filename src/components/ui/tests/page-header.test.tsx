import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { PageHeader } from '../page-header';

const DEFAULT_MIN_HEIGHT = 'min-h-(--page-header-min-height)';

test.each([
  'primary',
  'secondary',
] as const)('%s: a min height in className replaces the default one', (variant) => {
  const { rerender } = render(
    <PageHeader variant={variant} data-testid='header'>
      Title
    </PageHeader>,
  );
  const { classList } = screen.getByTestId('header');
  expect(classList.contains(DEFAULT_MIN_HEIGHT)).toBe(true);

  rerender(
    <PageHeader variant={variant} data-testid='header' className='min-h-100'>
      Title
    </PageHeader>,
  );
  expect(classList.contains('min-h-100')).toBe(true);
  expect([...classList].filter((name) => /(^|:)min-h-/.test(name))).toEqual(['min-h-100']);
});

test.each([
  'primary',
  'secondary',
] as const)('%s: the background is a class and leaves the text colour to contentMode', (variant) => {
  const { rerender } = render(
    <PageHeader variant={variant} backgroundColor='quaternary' data-testid='header' />,
  );
  const header = screen.getByTestId('header');
  const wrapper = header.parentElement as HTMLElement;
  expect(wrapper.classList.contains('bg-quaternary')).toBe(true);
  expect(wrapper.className).not.toContain('text-');
  expect(wrapper.getAttribute('style')).toBeNull();
  expect(header.classList.contains('text-content-reverse')).toBe(true);

  rerender(<PageHeader variant={variant} contentMode='light' data-testid='header' />);
  expect(wrapper.classList.contains('bg-transparent')).toBe(true);
  expect(header.classList.contains('text-content-primary')).toBe(true);
});
