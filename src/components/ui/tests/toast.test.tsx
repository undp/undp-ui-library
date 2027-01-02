import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  type ToastPropsType,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '../toast';

const Example = (props: ToastPropsType) => (
  <ToastProvider>
    <Toast {...props}>
      <ToastTitle>Report deleted</ToastTitle>
      <ToastAction altText='Undo the delete' onClick={() => {}}>
        Undo
      </ToastAction>
    </Toast>
    <ToastViewport />
  </ToastProvider>
);

test.each([
  ['the action', () => userEvent.click(screen.getByRole('button', { name: 'Undo' }))],
  [
    'Escape',
    () => {
      screen.getByRole('button', { name: 'Undo' }).focus();
      return userEvent.keyboard('{Escape}');
    },
  ],
])('%s closes it', async (_name, close) => {
  const onOpenChange = vi.fn();
  render(<Example onOpenChange={onOpenChange} />);
  await close();
  expect(screen.queryByText('Report deleted')).toBeNull();
  expect(onOpenChange.mock.calls).toEqual([[false]]);
});

test('a controlled toast only closes with the prop', async () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<Example open onOpenChange={onOpenChange} />);
  await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.getByText('Report deleted')).toBeTruthy();
  rerender(<Example open={false} />);
  expect(screen.queryByText('Report deleted')).toBeNull();
});

test('className and ref go to each part', () => {
  const refs = [0, 1, 2, 3, 4, 5].map(() =>
    createRef<HTMLLIElement & HTMLButtonElement & HTMLOListElement & HTMLDivElement>(),
  );
  render(
    <ToastProvider>
      <Toast ref={refs[0]} className='my-toast'>
        <ToastTitle ref={refs[1]} className='my-title' />
        <ToastDescription ref={refs[2]} className='my-description' />
        <ToastAction ref={refs[3]} className='my-action' altText='Undo' />
        <ToastClose ref={refs[4]} className='my-close' />
      </Toast>
      <ToastViewport ref={refs[5]} className='my-viewport' />
    </ToastProvider>,
  );
  const parts = [
    'my-toast',
    'my-title',
    'my-description',
    'my-action',
    'my-close',
    'my-viewport',
  ].map((name) => document.querySelector(`.${name}`));
  expect(parts).not.toContain(null);
  expect(refs.map((ref) => ref.current)).toEqual(parts);
});
