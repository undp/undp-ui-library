import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { Sidebar, SidebarItem } from '../sidebar-nav';

afterEach(() => {
  vi.restoreAllMocks();
});

const setup = (props: ComponentProps<typeof Sidebar>) => {
  render(
    <Sidebar defaultValue='a' {...props}>
      <SidebarItem value='a'>A</SidebarItem>
      <SidebarItem value='b'>B</SidebarItem>
    </Sidebar>,
  );
  return [screen.getByText('A'), screen.getByText('B')];
};

test('applies classNames to the items and not to the DOM', () => {
  const consoleError = vi.spyOn(console, 'error');
  const [active, other] = setup({
    classNames: { active: 'my-active', controls: 'my-control', hover: 'hover:my-hover' },
  });
  expect(active.classList.contains('my-active')).toBe(true);
  expect(other.classList.contains('my-active')).toBe(false);
  for (const item of [active, other]) {
    expect(item.classList.contains('my-control')).toBe(true);
    expect(item.classList.contains('hover:my-hover')).toBe(true);
  }
  expect(consoleError).not.toHaveBeenCalled();
});

test('an item calls its own onClick, selects itself and does not submit a form', async () => {
  const onClick = vi.fn();
  const onValueChange = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Sidebar onValueChange={onValueChange}>
        <SidebarItem value='a' onClick={onClick}>
          A
        </SidebarItem>
      </Sidebar>
    </form>,
  );
  await userEvent.click(screen.getByText('A'));
  expect(onValueChange.mock.calls).toEqual([['a']]);
  expect(onSubmit).not.toHaveBeenCalled();
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('only the active item has aria-current', async () => {
  setup({});
  expect(screen.getAllByRole('button', { current: 'page' })).toEqual([
    screen.getByRole('button', { name: 'A' }),
  ]);
  await userEvent.click(screen.getByRole('button', { name: 'B' }));
  expect(screen.getAllByRole('button', { current: 'page' })).toEqual([
    screen.getByRole('button', { name: 'B' }),
  ]);
});
