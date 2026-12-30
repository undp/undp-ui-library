import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '../message-scroller';

const scrollTo = vi.fn();

beforeEach(() => {
  scrollTo.mockClear();
  Element.prototype.scrollTo = scrollTo;
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(1000);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 100, 1000),
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

const Example = (props: ComponentProps<typeof MessageScrollerButton>) => (
  <MessageScrollerProvider defaultScrollPosition='start'>
    <MessageScroller className='my-root'>
      <MessageScrollerViewport className='my-viewport' aria-label='Chat'>
        <MessageScrollerContent className='my-content'>
          <MessageScrollerItem messageId='1' className='my-item'>
            Hello
          </MessageScrollerItem>
          <MessageScrollerItem messageId='2' scrollAnchor>
            Hi
          </MessageScrollerItem>
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton {...props} />
    </MessageScroller>
  </MessageScrollerProvider>
);

const scrollFromTop = async (top: number) => {
  const viewport = screen.getByRole('region', { name: 'Chat' });
  viewport.scrollTop = top;
  fireEvent.scroll(viewport);
  await act(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
};

test.each([
  ['end', /^Scroll to end/, 0, 900],
  ['start', /^Scroll to start/, 500, 0],
] as const)('the %s button says what it does and scrolls there', async (direction, name, from, to) => {
  render(<Example direction={direction} />);
  await scrollFromTop(from);
  scrollTo.mockClear();
  const button = screen.getByRole('button', { name });
  expect(button.hasAttribute('inert')).toBe(false);
  await userEvent.click(button);
  expect(scrollTo).toHaveBeenCalledWith({ top: to, behavior: 'smooth' });
});

test('the button has its own variant and size, and children replace its text', () => {
  render(
    <Example variant='outline' size='sm' className='my-button'>
      Newest
    </Example>,
  );
  const button = screen.getByRole('button', { name: 'Newest' });
  expect(button.dataset.variant).toBe('outline');
  expect(button.classList.contains('text-sm')).toBe(true);
  expect(button.classList.contains('my-button')).toBe(true);
});

test('shows the messages in a log, and className goes to each part', () => {
  const { container } = render(<Example />);
  const log = screen.getByRole('log');
  expect(log.classList.contains('my-content')).toBe(true);
  expect(container.querySelector('.my-root > .my-viewport > .my-content')).toBe(log);
  expect(screen.getByRole('region', { name: 'Chat' }).classList.contains('my-viewport')).toBe(true);
  expect(screen.getByText('Hello').classList.contains('my-item')).toBe(true);
  expect(['Hello', 'Hi'].map((text) => screen.getByText(text).dataset.scrollAnchor)).toEqual([
    'false',
    'true',
  ]);
});
