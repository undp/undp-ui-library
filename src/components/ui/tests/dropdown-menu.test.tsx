import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { expect, test, vi } from 'vitest';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../dropdown-menu';

const onSelect = vi.fn();

const Example = (props: ComponentProps<typeof DropdownMenu>) => (
  <DropdownMenu {...props}>
    <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem onSelect={() => onSelect('edit')}>Edit</DropdownMenuItem>
      <DropdownMenuItem disabled onSelect={() => onSelect('delete')}>
        Delete
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem onSelect={() => onSelect('csv')}>CSV</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </DropdownMenuContent>
  </DropdownMenu>
);

test.each([
  [
    'the mouse',
    async () => {
      await userEvent.click(screen.getByRole('button'));
      await userEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    },
  ],
  ['the keyboard', () => userEvent.keyboard('{Tab}{Enter}{Enter}')],
])('%s selects an item, closes the menu and focuses the trigger', async (_name, select) => {
  onSelect.mockClear();
  const onOpenChange = vi.fn();
  render(<Example onOpenChange={onOpenChange} />);
  await select();
  expect(onSelect.mock.calls).toEqual([['edit']]);
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  expect(screen.queryByRole('menu')).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('button'));
});

test('a disabled item cannot be selected and the arrow keys skip it', async () => {
  onSelect.mockClear();
  render(<Example defaultOpen />);
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  await user.click(screen.getByRole('menuitem', { name: 'Delete' }));
  expect(onSelect).not.toHaveBeenCalled();
  await user.keyboard('{Home}{ArrowDown}');
  expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Export' }));
});

test('the keyboard opens a submenu and selects its item', async () => {
  onSelect.mockClear();
  render(<Example />);
  await userEvent.keyboard('{Tab}{Enter}{End}{ArrowRight}');
  expect(await screen.findByRole('menuitem', { name: 'CSV' })).toBeTruthy();
  await userEvent.keyboard('{Enter}');
  expect(onSelect.mock.calls).toEqual([['csv']]);
});

test.each([
  [undefined, false],
  [true, false],
  [false, true],
])('with isInPortal={%s}, it is inside the container: %s', (isInPortal, inside) => {
  const { container } = render(
    <DropdownMenu open>
      <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
      <DropdownMenuContent isInPortal={isInPortal} />
    </DropdownMenu>,
  );
  expect(container.contains(screen.getByRole('menu'))).toBe(inside);
});

test('inset indents items and labels and stays out of the DOM', () => {
  render(
    <DropdownMenu open>
      <DropdownMenuContent>
        <DropdownMenuLabel isInset>Label</DropdownMenuLabel>
        <DropdownMenuItem isInset>Item</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger isInset>Submenu</DropdownMenuSubTrigger>
        </DropdownMenuSub>
        <DropdownMenuItem>Normal</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  const parts = ['Label', 'Item', 'Submenu', 'Normal'].map((text) => screen.getByText(text));
  expect(parts.map((part) => part.classList.contains('pl-8'))).toEqual([true, true, true, false]);
  expect(parts.some((part) => part.hasAttribute('isInset'))).toBe(false);
});

test('className and ref go to each part', () => {
  const refs = [0, 1, 2, 3, 4].map(() => createRef<HTMLDivElement & HTMLButtonElement>());
  render(
    <DropdownMenu open>
      <DropdownMenuTrigger ref={refs[0]} className='my-trigger' />
      <DropdownMenuContent ref={refs[1]} className='my-content'>
        <DropdownMenuLabel ref={refs[2]} className='my-label' />
        <DropdownMenuItem ref={refs[3]} className='my-item' />
        <DropdownMenuSeparator ref={refs[4]} className='my-separator' />
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  const parts = ['my-trigger', 'my-content', 'my-label', 'my-item', 'my-separator'].map((name) =>
    document.querySelector(`.${name}`),
  );
  expect(parts).not.toContain(null);
  expect(refs.map((ref) => ref.current)).toEqual(parts);
  expect(screen.getByRole('separator')).toBe(parts[4]);
});

// Checked by tsc: an unused @ts-expect-error is a type error.
test('DropdownMenuSubTrigger does not accept asChild, because it adds its own arrow', () => {
  // @ts-expect-error asChild needs exactly one element inside
  expect(<DropdownMenuSubTrigger asChild />).toBeTruthy();
});
