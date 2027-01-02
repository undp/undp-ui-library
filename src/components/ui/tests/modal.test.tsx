import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Modal } from '../modal';

test.each([
  false,
  true,
])('each way to close calls onClose once (isInPortal: %s)', async (isInPortal) => {
  const onClose = vi.fn();
  render(
    <Modal
      open
      title='Title'
      classNames={{ overlay: 'my-overlay' }}
      isInPortal={isInPortal}
      onClose={onClose}
    >
      Content
    </Modal>,
  );
  // Radix starts listening for outside clicks one tick after opening.
  await new Promise((resolve) => setTimeout(resolve, 0));

  await userEvent.click(document.querySelector('.my-overlay') as HTMLElement);
  expect(onClose).toHaveBeenCalledTimes(1);
  await userEvent.keyboard('{Escape}');
  expect(onClose).toHaveBeenCalledTimes(2);
  await userEvent.click(screen.getByRole('button'));
  expect(onClose).toHaveBeenCalledTimes(3);

  await userEvent.click(screen.getByText('Content'));
  expect(onClose).toHaveBeenCalledTimes(3);
});

test('the title and description name and describe the dialog', () => {
  render(<Modal open title='Edit report' description='Change the details' aria-label='Ignored' />);
  const dialog = screen.getByRole('dialog', {
    name: 'Edit report',
    description: 'Change the details',
  });
  expect(dialog).toBeTruthy();
  expect(screen.getAllByRole('heading')).toHaveLength(1);
});

test.each([
  undefined,
  'Change the details',
])('without a title, the dialog still has a name (description: %s)', (description) => {
  render(<Modal open description={description} />);
  expect(screen.getByRole('dialog', { name: 'Dialog' })).toBeTruthy();
});

test('its aria attributes only point to elements that exist', () => {
  const { rerender } = render(<Modal open />);
  const getMissing = () =>
    ['aria-labelledby', 'aria-describedby'].filter((name) => {
      const id = screen.getByRole('dialog').getAttribute(name);
      return id !== null && !document.getElementById(id);
    });
  expect(getMissing()).toEqual([]);
  rerender(<Modal open title='Title' />);
  expect(getMissing()).toEqual([]);
  rerender(<Modal open description='Description' />);
  expect(getMissing()).toEqual([]);
});

test('the close button has a name', () => {
  render(<Modal open title='Title' />);
  expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy();
});
