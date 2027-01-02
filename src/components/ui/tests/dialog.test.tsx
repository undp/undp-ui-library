import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { expect, test, vi } from 'vitest';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../dialog';

const Example = ({
  root,
  ...props
}: ComponentProps<typeof DialogContent> & { root?: ComponentProps<typeof Dialog> }) => (
  <Dialog {...root}>
    <DialogTrigger>Open</DialogTrigger>
    <DialogContent {...props}>
      <DialogHeader className='my-header'>
        <DialogTitle className='my-title'>Edit report</DialogTitle>
        <DialogDescription className='my-description'>Change the details</DialogDescription>
      </DialogHeader>
      <DialogFooter className='my-footer'>
        <DialogClose>Done</DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

test.each([
  ['its close button', () => userEvent.click(screen.getByRole('button', { name: 'Done' }))],
  ['Escape', () => userEvent.keyboard('{Escape}')],
])('opens with the trigger, closes with %s and returns the focus', async (_name, close) => {
  const onOpenChange = vi.fn();
  render(<Example root={{ onOpenChange }} />);
  await userEvent.click(screen.getByRole('button', { name: 'Open' }));
  const dialog = screen.getByRole('dialog', {
    name: 'Edit report',
    description: 'Change the details',
  });
  expect(dialog.contains(document.activeElement)).toBe(true);
  await close();
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open' }));
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
});

test('a controlled dialog only closes with the prop', async () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<Example root={{ open: true, onOpenChange }} />);
  await userEvent.keyboard('{Escape}');
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.getByRole('dialog')).toBeTruthy();
  rerender(<Example root={{ open: false }} />);
  expect(screen.queryByRole('dialog')).toBeNull();
});

test.each([
  [undefined, true],
  [true, false],
  [false, true],
])('with isInPortal={%s}, it is inside the container: %s', (isInPortal, inside) => {
  const { container } = render(<Example root={{ open: true }} isInPortal={isInPortal} />);
  expect(container.contains(screen.getByRole('dialog'))).toBe(inside);
});

test('className, ref and other props go to the right parts', () => {
  const ref = createRef<HTMLDivElement>();
  render(<Example root={{ open: true }} ref={ref} className='my-dialog' data-test='yes' />);
  const dialog = screen.getByRole('dialog');
  expect(ref.current).toBe(dialog);
  expect(dialog.classList.contains('my-dialog')).toBe(true);
  expect(dialog.dataset.test).toBe('yes');
  expect(document.querySelector('.my-title')).toBe(screen.getByRole('heading'));
  expect(document.querySelector('.my-header > .my-description')?.textContent).toBe(
    'Change the details',
  );
  expect(document.querySelector('.my-footer > button')?.textContent).toBe('Done');
});
