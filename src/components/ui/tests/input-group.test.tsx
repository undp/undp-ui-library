import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '../input-group';

test('a click on the addon focuses the input, but a click on its button does not', async () => {
  const onClick = vi.fn();
  render(
    <InputGroup>
      <InputGroupInput aria-label='Price' />
      <InputGroupAddon>
        <InputGroupText>USD</InputGroupText>
        <InputGroupButton onClick={onClick}>
          <span>Clear</span>
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>,
  );
  await userEvent.click(screen.getByText('Clear'));
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(document.activeElement).not.toBe(screen.getByRole('textbox'));
  await userEvent.click(screen.getByText('USD'));
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Price' }));
});

test('the button does not submit a form, unless its type is submit', async () => {
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <InputGroupButton>Clear</InputGroupButton>
      <InputGroupButton type='submit'>Send</InputGroupButton>
    </form>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
  expect(onSubmit).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole('button', { name: 'Send' }));
  expect(onSubmit).toHaveBeenCalledTimes(1);
});

test.each([
  ['InputGroupInput', InputGroupInput],
  ['InputGroupTextarea', InputGroupTextarea],
])('%s passes on what is typed, unless it is disabled', async (_name, Field) => {
  const onInput = vi.fn();
  const { rerender } = render(<Field className='my-field' onInput={() => onInput()} />);
  const field = screen.getByRole<HTMLInputElement>('textbox');
  await userEvent.type(field, 'Hi');
  expect(field.value).toBe('Hi');
  expect(onInput).toHaveBeenCalledTimes(2);
  expect(field.classList.contains('my-field')).toBe(true);
  rerender(<Field disabled onInput={() => onInput()} />);
  await userEvent.type(field, '!');
  expect(field.value).toBe('Hi');
});

test('className, ref and variants go to the group and the addon', () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <InputGroup ref={ref} aria-label='Price' className='my-group' borderWeight='light' rounded='lg'>
      <InputGroupAddon
        aria-label='Currency'
        className='my-addon'
        align='inline-end'
        variant='error'
      />
    </InputGroup>,
  );
  const group = screen.getByRole('group', { name: 'Price' });
  const addon = screen.getByRole('group', { name: 'Currency' });
  expect(ref.current).toBe(group);
  expect(
    ['my-group', 'rounded-lg', 'border-stroke'].every((className) =>
      group.classList.contains(className),
    ),
  ).toBe(true);
  expect(
    ['my-addon', 'bg-error', 'order-last'].every((className) =>
      addon.classList.contains(className),
    ),
  ).toBe(true);
  expect(['rounded', 'borderweight'].some((attribute) => group.hasAttribute(attribute))).toBe(
    false,
  );
  expect(['align', 'variant'].some((attribute) => addon.hasAttribute(attribute))).toBe(false);
});
