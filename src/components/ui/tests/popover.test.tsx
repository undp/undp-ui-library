import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';

const Example = (props: ComponentProps<typeof Popover>) => (
  <Popover {...props}>
    <PopoverTrigger>Filters</PopoverTrigger>
    <PopoverContent aria-label='Filter options'>
      <input aria-label='Country' />
    </PopoverContent>
  </Popover>
);

test.each([
  ['a click', () => userEvent.click(screen.getByRole('button'))],
  ['the keyboard', () => userEvent.keyboard('{Tab}{Enter}')],
])('%s opens it and Escape closes it', async (_name, open) => {
  const onOpenChange = vi.fn();
  render(<Example onOpenChange={onOpenChange} />);
  await open();
  expect(screen.getByRole('dialog', { name: 'Filter options' })).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByLabelText('Country'));
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('button'));
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
});

test('a controlled popover only closes with the prop', async () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<Example open onOpenChange={onOpenChange} />);
  await userEvent.keyboard('{Escape}');
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.getByRole('dialog')).toBeTruthy();
  rerender(<Example open={false} />);
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('the content is in a portal and gets className, ref and other props', () => {
  const ref = createRef<HTMLDivElement>();
  const { container } = render(
    <Popover open>
      <PopoverTrigger>Filters</PopoverTrigger>
      <PopoverContent ref={ref} className='my-content' data-test='yes' />
    </Popover>,
  );
  const content = screen.getByRole('dialog');
  expect(container.contains(content)).toBe(false);
  expect(ref.current).toBe(content);
  expect(content.classList.contains('my-content')).toBe(true);
  expect(content.dataset.test).toBe('yes');
  expect(content.dataset.align).toBe('center');
});
