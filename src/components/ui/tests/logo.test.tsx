import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { UNDPLogo } from '../logo';

test.each([
  [undefined, undefined, 'undp-logo-blue.svg'],
  ['en', 'white', 'undp-logo-white.svg'],
  ['fr', 'blue', 'pnud-logo-blue.svg'],
  ['es', 'white', 'pnud-logo-white.svg'],
] as const)('with locale %s and variant %s, it shows %s', (locale, variant, file) => {
  render(<UNDPLogo locale={locale} variant={variant} />);
  expect(screen.getByRole('img').getAttribute('src')?.endsWith(`/${file}`)).toBe(true);
});

test('has a name, a width and a className', () => {
  const { rerender } = render(<UNDPLogo className='my-logo' />);
  const logo = screen.getByRole<HTMLImageElement>('img', { name: 'UNDP Logo' });
  expect(logo.width).toBe(60);
  expect(logo.classList.contains('my-logo')).toBe(true);
  rerender(<UNDPLogo width={100} />);
  expect(logo.width).toBe(100);
});
