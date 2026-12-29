import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, expect, test, vi } from 'vitest';
import { Carousel, CarouselItem } from '../carousel';

beforeAll(() => {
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

test('the carousel can take focus and uses the arrow keys', async () => {
  render(
    <Carousel aria-label='Projects'>
      <CarouselItem>One</CarouselItem>
    </Carousel>,
  );
  const carousel = screen.getByRole('region', { name: 'Projects' });
  await userEvent.tab();
  expect(document.activeElement).toBe(carousel);
  const event = createEvent.keyDown(carousel, { key: 'ArrowRight' });
  fireEvent(carousel, event);
  expect(event.defaultPrevented).toBe(true);
});

test('the arrow keys still work in an input inside a slide', () => {
  render(
    <Carousel>
      <CarouselItem>
        <input aria-label='Name' />
      </CarouselItem>
    </Carousel>,
  );
  const input = screen.getByRole('textbox', { name: 'Name' });
  const event = createEvent.keyDown(input, { key: 'ArrowRight' });
  fireEvent(input, event);
  expect(event.defaultPrevented).toBe(false);
});
