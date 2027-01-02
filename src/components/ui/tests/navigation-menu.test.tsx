import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { expect, test, vi } from 'vitest';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../navigation-menu';

const Example = (props: ComponentProps<typeof NavigationMenu>) => (
  <NavigationMenu delayDuration={60000} {...props}>
    <NavigationMenuList className='my-list'>
      <NavigationMenuItem value='topics' className='my-item'>
        <NavigationMenuTrigger className='my-trigger'>Topics</NavigationMenuTrigger>
        <NavigationMenuContent className='my-content'>
          <NavigationMenuLink href='#climate' className='my-link'>
            Climate
          </NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);

test.each([
  ['a click', () => userEvent.click(screen.getByRole('button', { name: 'Topics' }))],
  ['the keyboard', () => userEvent.keyboard('{Tab}{Enter}')],
])('%s opens the content and Escape closes it', async (_name, open) => {
  const onValueChange = vi.fn();
  render(<Example onValueChange={onValueChange} />);
  expect(screen.queryByRole('link')).toBeNull();
  await open();
  expect(screen.getByRole('button', { name: 'Topics', expanded: true })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Climate' })).toBeTruthy();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('link')).toBeNull();
  expect(onValueChange.mock.calls).toEqual([['topics'], ['']]);
});

test('a controlled value only changes with the prop', async () => {
  const onValueChange = vi.fn();
  const { rerender } = render(<Example value='' onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('button'));
  expect(onValueChange).toHaveBeenCalledWith('topics');
  expect(screen.queryByRole('link')).toBeNull();
  rerender(<Example value='topics' />);
  expect(screen.getByRole('link')).toBeTruthy();
});

test.each([
  [undefined, true],
  [true, true],
  [false, false],
])('with hasViewport={%s}, the content is in the shared viewport: %s', (hasViewport, isShared) => {
  render(<Example value='topics' hasViewport={hasViewport} />);
  const isInViewport = screen.getByRole('link').closest('[data-slot="navigation-menu-viewport"]');
  expect(isInViewport !== null).toBe(isShared);
});

test('className goes to each part and other props to the nav', () => {
  render(<Example value='topics' className='my-nav' aria-label='Main menu' />);
  const nav = screen.getByRole('navigation', { name: 'Main menu' });
  expect(nav.classList.contains('my-nav')).toBe(true);
  expect(screen.getByRole('button').classList.contains('my-trigger')).toBe(true);
  expect(screen.getByRole('link').classList.contains('my-link')).toBe(true);
  expect(screen.getByRole('link').closest('.my-content')).not.toBeNull();
  expect(nav.querySelector('ul.my-list > li.my-item > .my-trigger')).not.toBeNull();
});

test('the indicator only shows when an item is open, and has a color', async () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private callback: () => void) {}
      observe() {
        this.callback();
      }
      unobserve() {}
    },
  );
  const getMenu = (value: string) => (
    <NavigationMenu value={value} hasViewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem value='topics'>
          <NavigationMenuTrigger>Topics</NavigationMenuTrigger>
          <NavigationMenuContent>Climate</NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuIndicator className='my-indicator' />
      </NavigationMenuList>
    </NavigationMenu>
  );
  const { container, rerender, unmount } = render(getMenu(''));
  expect(container.querySelector('.my-indicator')).toBeNull();
  rerender(getMenu('topics'));
  await waitFor(() => expect(container.querySelector('.my-indicator')).not.toBeNull());
  const mark = container.querySelector('.my-indicator')?.firstElementChild;
  expect(mark?.classList.contains('bg-surface')).toBe(true);
  unmount();
  vi.unstubAllGlobals();
});

// Checked by tsc: an unused @ts-expect-error is a type error.
test('NavigationMenuTrigger does not accept asChild, because it adds its own arrow', () => {
  // @ts-expect-error asChild needs exactly one element inside
  expect(<NavigationMenuTrigger asChild />).toBeTruthy();
});
