import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Textarea } from '../textarea';

test('typing calls onChange with the text, unless it is disabled', async () => {
  const onChange = vi.fn();
  const { rerender } = render(
    <Textarea aria-label='Notes' onChange={(event) => onChange(event.target.value)} />,
  );
  await userEvent.type(screen.getByRole('textbox', { name: 'Notes' }), 'Hi');
  expect(onChange.mock.calls).toEqual([['H'], ['Hi']]);
  rerender(<Textarea disabled onChange={onChange} />);
  await userEvent.type(screen.getByRole('textbox'), 'Hi');
  expect(onChange).toHaveBeenCalledTimes(2);
});

test('a controlled value only changes with the prop', async () => {
  const { rerender } = render(<Textarea value='Old' onChange={() => {}} />);
  await userEvent.type(screen.getByRole('textbox'), '!');
  expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('Old');
  rerender(<Textarea value='New' onChange={() => {}} />);
  expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('New');
});

test('className, ref, placeholder and other props go to the textarea', () => {
  const ref = createRef<HTMLTextAreaElement>();
  const { rerender } = render(<Textarea ref={ref} className='my-textarea' rows={3} />);
  const textarea = screen.getByPlaceholderText<HTMLTextAreaElement>('Text here...');
  expect(ref.current).toBe(textarea);
  expect(textarea.classList.contains('my-textarea')).toBe(true);
  expect(textarea.rows).toBe(3);
  rerender(<Textarea placeholder='Your notes' />);
  expect(screen.getByPlaceholderText('Your notes')).toBe(textarea);
});
