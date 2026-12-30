import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { LazyMount } from '../lazy-mount';

const disconnect = vi.fn();
const observers: { callback: IntersectionObserverCallback; rootMargin?: string }[] = [];

const scrollTo = (isIntersecting: boolean) =>
  act(() => {
    observers
      .at(-1)
      ?.callback(
        [{ isIntersecting } as IntersectionObserverEntry],
        {} as unknown as IntersectionObserver,
      );
  });

beforeEach(() => {
  observers.length = 0;
  disconnect.mockClear();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: IntersectionObserverCallback, options: IntersectionObserverInit) {
        observers.push({ callback, rootMargin: options.rootMargin });
      }
      observe() {}
      disconnect = disconnect;
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('shows the placeholder until it is close to the screen, and then keeps the content', () => {
  render(<LazyMount placeholder='Loading'>Chart</LazyMount>);
  scrollTo(false);
  expect(screen.getByText('Loading')).toBeTruthy();
  expect(screen.queryByText('Chart')).toBeNull();
  scrollTo(true);
  expect(screen.getByText('Chart')).toBeTruthy();
  expect(screen.queryByText('Loading')).toBeNull();
  expect(disconnect).toHaveBeenCalled();
});

test.each([
  [undefined, '300px'],
  [50, '50px'],
  ['10%', '10%'],
])('offset={%s} starts loading at %s', (offset, rootMargin) => {
  render(<LazyMount offset={offset}>Chart</LazyMount>);
  expect(observers.at(-1)?.rootMargin).toBe(rootMargin);
});

test('shows the content directly when the browser has no IntersectionObserver', () => {
  vi.unstubAllGlobals();
  render(<LazyMount>Chart</LazyMount>);
  expect(screen.getByText('Chart')).toBeTruthy();
});

test('stops observing when it is removed', () => {
  const { unmount } = render(<LazyMount>Chart</LazyMount>);
  expect(disconnect).not.toHaveBeenCalled();
  unmount();
  expect(disconnect).toHaveBeenCalledTimes(1);
});

test('className and other props go to the wrapper', () => {
  render(
    <LazyMount placeholder='Loading' className='my-wrapper' data-test='yes'>
      Chart
    </LazyMount>,
  );
  const wrapper = screen.getByText('Loading');
  expect(wrapper.classList.contains('my-wrapper')).toBe(true);
  expect(wrapper.dataset.test).toBe('yes');
});
