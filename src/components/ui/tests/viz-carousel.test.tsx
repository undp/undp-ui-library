import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, expect, test, vi } from 'vitest';
import { VizCarousel } from '../viz-carousel';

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

test('the button says Pause while playing and Play while paused', async () => {
  render(<VizCarousel autoScroll slides={[{ content: 'Text', viz: 'Chart' }]} />);
  await userEvent.click(screen.getByRole('button', { name: 'Pause' }));
  expect(screen.queryByRole('button', { name: 'Pause' })).toBeNull();
  expect(screen.getByRole('button', { name: 'Play' })).toBeTruthy();
});

test('only the slide that people see can be used', () => {
  const slides = ['One', 'Two', 'Three'].map((content) => ({ content, viz: 'Chart' }));
  const { container } = render(<VizCarousel slides={slides} />);
  expect(screen.getByText('One').closest('[inert]')).toBeNull();
  expect(screen.getByText('Two').closest('[inert]')).toBeTruthy();
  expect(container.querySelectorAll('[inert]')).toHaveLength(2);
});
