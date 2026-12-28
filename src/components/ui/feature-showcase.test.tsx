import { render, screen } from '@testing-library/react';
import { beforeAll, expect, test, vi } from 'vitest';
import { FeatureShowcaseCard } from './feature-showcase';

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

const sections = [{ section: 'One', items: [{ headerImage: 'a.png', content: 'First item' }] }];

test('renders nothing when there are no items', () => {
  const { container, rerender } = render(<FeatureShowcaseCard sections={[]} />);
  expect(container.innerHTML).toBe('');

  rerender(<FeatureShowcaseCard sections={[{ section: 'Empty', items: [] }]} />);
  expect(container.innerHTML).toBe('');
});

test('shows items that arrive later, and can become empty again', () => {
  const { container, rerender } = render(<FeatureShowcaseCard sections={[]} />);

  rerender(<FeatureShowcaseCard sections={sections} />);
  expect(screen.getByText('First item')).toBeTruthy();

  rerender(<FeatureShowcaseCard sections={[]} />);
  expect(container.innerHTML).toBe('');
});
