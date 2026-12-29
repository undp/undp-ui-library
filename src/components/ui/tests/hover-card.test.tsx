import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '../hover-card';

test('opens on hover and closes when the pointer leaves', async () => {
  const onOpenChange = vi.fn();
  render(
    <HoverCard openDelay={0} closeDelay={0} onOpenChange={onOpenChange}>
      <HoverCardTrigger>Kenya</HoverCardTrigger>
      <HoverCardContent>Capital: Nairobi</HoverCardContent>
    </HoverCard>,
  );
  expect(screen.queryByText('Capital: Nairobi')).toBeNull();
  await userEvent.hover(screen.getByText('Kenya'));
  expect(await screen.findByText('Capital: Nairobi')).toBeTruthy();
  await userEvent.unhover(screen.getByText('Kenya'));
  await vi.waitFor(() => expect(screen.queryByText('Capital: Nairobi')).toBeNull());
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
});

test('opens when a link gets keyboard focus', async () => {
  render(
    <HoverCard openDelay={0}>
      <HoverCardTrigger href='/kenya'>Kenya</HoverCardTrigger>
      <HoverCardContent>Capital: Nairobi</HoverCardContent>
    </HoverCard>,
  );
  await userEvent.tab();
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Kenya' }));
  expect(await screen.findByText('Capital: Nairobi')).toBeTruthy();
});

test('className, ref and other props go to the trigger and the content', () => {
  const triggerRef = createRef<HTMLAnchorElement>();
  const contentRef = createRef<HTMLDivElement>();
  render(
    <HoverCard open>
      <HoverCardTrigger ref={triggerRef} className='my-trigger' data-test='trigger'>
        Kenya
      </HoverCardTrigger>
      <HoverCardContent ref={contentRef} className='my-content' data-test='content'>
        Capital: Nairobi
      </HoverCardContent>
    </HoverCard>,
  );
  const trigger = screen.getByText('Kenya');
  const content = screen.getByText('Capital: Nairobi');
  expect([triggerRef.current, contentRef.current]).toEqual([trigger, content]);
  expect(trigger.classList.contains('my-trigger')).toBe(true);
  expect(content.classList.contains('my-content')).toBe(true);
  expect([trigger.dataset.test, content.dataset.test]).toEqual(['trigger', 'content']);
  expect(content.dataset.align).toBe('center');
});
