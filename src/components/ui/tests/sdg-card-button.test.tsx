import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { SDGCardButton } from '../sdg-card-button';

test('is one button with the number and text as its name, and gets ref and other props', async () => {
  const onClick = vi.fn();
  const ref = createRef<HTMLButtonElement>();
  const props = { index: 1, text: 'No poverty', onClick };
  const { rerender } = render(
    <SDGCardButton {...props} ref={ref} className='my-button' type='button' />,
  );
  const button = screen.getByRole<HTMLButtonElement>('button', { name: /1\s*No poverty/ });
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(ref.current).toBe(button);
  expect(button.type).toBe('button');
  expect(button.classList.contains('my-button')).toBe(true);
  rerender(<SDGCardButton {...props} disabled />);
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('backgroundColor and textColor set the colours, and style can add to them', () => {
  const props = { index: 1, text: 'No poverty' };
  const { rerender } = render(<SDGCardButton {...props} />);
  const button = screen.getByRole('button');
  const getColors = () =>
    [button.style.backgroundColor].concat(
      ['1', 'No poverty'].map((text) => screen.getByText(text).style.color),
    );
  expect(getColors()).toEqual(['var(--primary)', 'rgb(255, 255, 255)', 'rgb(255, 255, 255)']);
  rerender(
    <SDGCardButton {...props} backgroundColor='red' textColor='blue' style={{ margin: '4px' }} />,
  );
  expect(getColors()).toEqual(['red', 'blue', 'blue']);
  expect(button.style.margin).toBe('4px');
  expect(['backgroundcolor', 'textcolor'].some((name) => button.hasAttribute(name))).toBe(false);
});
