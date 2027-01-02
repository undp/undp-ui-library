import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '../avatar';

afterEach(() => {
  vi.unstubAllGlobals();
});

test('shows the fallback until the image has loaded', () => {
  const ui = (
    <Avatar>
      <AvatarImage src='ada.png' alt='Ada' className='my-image' />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
  const { unmount } = render(ui);
  expect(screen.getByText('AL')).toBeTruthy();
  expect(screen.queryByRole('img')).toBeNull();
  unmount();

  vi.stubGlobal(
    'Image',
    class extends EventTarget {
      complete = true;
      naturalWidth = 1;
    },
  );
  render(ui);
  expect(screen.getByRole('img', { name: 'Ada' }).classList.contains('my-image')).toBe(true);
  expect(screen.queryByText('AL')).toBeNull();
});

test('has a size for its parts, base by default', () => {
  const { rerender } = render(<Avatar>A</Avatar>);
  const { dataset } = screen.getByText('A');
  expect(dataset.size).toBe('base');
  rerender(<Avatar size='lg'>A</Avatar>);
  expect(dataset.size).toBe('lg');
});

test('color, border and status set a class and stay out of the DOM', () => {
  render(
    <Avatar>
      <AvatarFallback color='sdg-1' hasBorder={false}>
        AL
      </AvatarFallback>
      <AvatarBadge status='busy'>Busy</AvatarBadge>
    </Avatar>,
  );
  const fallback = screen.getByText('AL');
  const badge = screen.getByText('Busy');
  expect(fallback.classList.contains('bg-sdg-1')).toBe(true);
  expect(fallback.classList.contains('border-stroke')).toBe(false);
  expect(badge.classList.contains('bg-error')).toBe(true);
  expect([fallback, badge].flatMap((element) => element.getAttributeNames()).sort()).toEqual([
    'class',
    'class',
    'data-slot',
    'data-slot',
  ]);
});

const PARTS: [string, ElementType, string][] = [
  ['Avatar', Avatar, 'SPAN'],
  ['AvatarBadge', AvatarBadge, 'SPAN'],
  ['AvatarGroup', AvatarGroup, 'DIV'],
  ['AvatarGroupCount', AvatarGroupCount, 'DIV'],
];

test.each(PARTS)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
  const ref = createRef<HTMLElement>();
  render(
    <Part ref={ref} className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const element = screen.getByText('Text');
  expect(ref.current).toBe(element);
  expect(element.tagName).toBe(tag);
  expect(element.classList.contains('my-part')).toBe(true);
  expect(element.dataset.test).toBe('yes');
});

test('border false also removes the line from the default color', () => {
  const { rerender } = render(
    <Avatar>
      <AvatarFallback>AK</AvatarFallback>
    </Avatar>,
  );
  const { classList } = screen.getByText('AK');
  expect(classList.contains('border-stroke')).toBe(true);
  rerender(
    <Avatar>
      <AvatarFallback hasBorder={false}>AK</AvatarFallback>
    </Avatar>,
  );
  expect(classList.contains('border-stroke')).toBe(false);
});
