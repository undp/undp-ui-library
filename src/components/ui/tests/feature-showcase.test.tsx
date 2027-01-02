import { render, screen } from '@testing-library/react';
import { beforeAll, expect, test, vi } from 'vitest';
import { FeatureShowcaseCard } from '../feature-showcase';

beforeAll(() => {
  // jsdom has neither of these, and Embla needs them.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

const SECTIONS = [{ section: 'One', items: [{ headerImage: 'a.png', content: 'First item' }] }];

test('renders nothing when there are no items', () => {
  const { container, rerender } = render(<FeatureShowcaseCard sections={[]} />);
  expect(container.innerHTML).toBe('');

  rerender(<FeatureShowcaseCard sections={[{ section: 'Empty', items: [] }]} />);
  expect(container.innerHTML).toBe('');
});

test('shows items that arrive later, and can become empty again', () => {
  const { container, rerender } = render(<FeatureShowcaseCard sections={[]} />);

  rerender(<FeatureShowcaseCard sections={SECTIONS} />);
  expect(screen.getByText('First item')).toBeTruthy();

  rerender(<FeatureShowcaseCard sections={[]} />);
  expect(container.innerHTML).toBe('');
});

test('the two arrows have different names', () => {
  render(<FeatureShowcaseCard sections={SECTIONS} />);
  expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Go to next page' })).toBeTruthy();
});

test('images are decorative unless they get an alt text', () => {
  const { rerender } = render(<FeatureShowcaseCard sections={SECTIONS} />);
  expect(screen.queryByRole('img')).toBeNull();
  expect(screen.getByRole('presentation')).toBeTruthy();

  const items = [{ ...SECTIONS[0].items[0], headerImageAlt: 'A school' }];
  rerender(<FeatureShowcaseCard sections={[{ section: 'One', items }]} />);
  expect(screen.getByRole('img', { name: 'A school' })).toBeTruthy();
});

test('says which section is open', () => {
  render(<FeatureShowcaseCard sections={[...SECTIONS, { ...SECTIONS[0], section: 'Two' }]} />);
  expect(screen.getByRole('button', { name: 'One', pressed: true })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Two', pressed: false })).toBeTruthy();
});

test('only the slide that people see can be used', () => {
  const items = ['A', 'B', 'C'].map((content) => ({ headerImage: 'a.png', content }));
  const { container } = render(<FeatureShowcaseCard sections={[{ section: 'One', items }]} />);
  expect(screen.getByText('A').closest('[inert]')).toBeNull();
  expect(screen.getByText('B').closest('[inert]')).toBeTruthy();
  expect(container.querySelectorAll('[inert]')).toHaveLength(2);
});
