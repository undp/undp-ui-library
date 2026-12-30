import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { RadioGroup, RadioGroupItem } from '../radio-group';

const Example = (props: ComponentProps<typeof RadioGroup>) => (
  <RadioGroup {...props}>
    <RadioGroupItem value='a' label='First' />
    <RadioGroupItem value='b' label='Second' />
    <RadioGroupItem value='c' label='Third' disabled />
  </RadioGroup>
);

const getChecked = () => screen.getByRole('radio', { checked: true });

test.each([
  ['the radio', () => userEvent.click(screen.getByRole('radio', { name: 'Second' }))],
  ['the label', () => userEvent.click(screen.getByText('Second'))],
  ['the keyboard', () => userEvent.keyboard('{Tab}{ArrowRight} ')],
])('%s selects an item', async (_name, select) => {
  const onValueChange = vi.fn();
  render(<Example defaultValue='a' onValueChange={onValueChange} />);
  await select();
  expect(getChecked()).toBe(screen.getByLabelText('Second'));
  expect(onValueChange.mock.calls).toEqual([['b']]);
});

test('a controlled value only changes with the prop', async () => {
  const onValueChange = vi.fn();
  const { rerender } = render(<Example value='a' onValueChange={onValueChange} />);
  await userEvent.click(screen.getByText('Second'));
  expect(onValueChange).toHaveBeenCalledWith('b');
  expect(getChecked()).toBe(screen.getByLabelText('First'));
  rerender(<Example value='b' />);
  expect(getChecked()).toBe(screen.getByLabelText('Second'));
});

test('a disabled item ignores clicks on its label', async () => {
  const onValueChange = vi.fn();
  render(<Example onValueChange={onValueChange} />);
  await userEvent.click(screen.getByText('Third'));
  expect(onValueChange).not.toHaveBeenCalled();
});

test('passes color and borderWeight to its items, also when they change', () => {
  const { rerender } = render(<Example color='sdg-1' borderWeight='light' />);
  const { classList } = screen.getByLabelText('First');
  expect(classList.contains('border-sdg-1')).toBe(true);
  expect(classList.contains('border')).toBe(true);
  rerender(<Example color='sdg-2' borderWeight='normal' />);
  expect(classList.contains('border-sdg-2')).toBe(true);
  expect(classList.contains('border-2')).toBe(true);
});

test('className goes to the wrapper of an item, ref and other props to the radio', () => {
  const ref = createRef<HTMLButtonElement>();
  render(
    <RadioGroup aria-label='Options' className='my-group'>
      <RadioGroupItem ref={ref} value='a' label='First' className='my-item' data-test='yes' />
    </RadioGroup>,
  );
  const radio = screen.getByRole('radio');
  expect(ref.current).toBe(radio);
  expect(radio.dataset.test).toBe('yes');
  expect(radio.parentElement?.classList.contains('my-item')).toBe(true);
  expect(screen.getByRole('radiogroup', { name: 'Options' }).classList.contains('my-group')).toBe(
    true,
  );
});
