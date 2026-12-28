import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Modal } from './modal';

test.each([
  false,
  true,
])('each way to close calls onClose once (inPortal: %s)', async (inPortal) => {
  const onClose = vi.fn();
  render(
    <Modal open title='Title' overlayClassName='my-overlay' inPortal={inPortal} onClose={onClose}>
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
