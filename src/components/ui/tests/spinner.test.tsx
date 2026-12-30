import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Spinner } from '../spinner';

test('shows its text, unless show is false', () => {
  const { rerender } = render(<Spinner>Loading</Spinner>);
  const { classList } = screen.getByText('Loading');
  expect(classList.contains('hidden')).toBe(false);
  rerender(<Spinner show={false}>Loading</Spinner>);
  expect(classList.contains('hidden')).toBe(true);
});

test('size, color and className go to the circle', () => {
  render(
    <Spinner size='lg' color='sdg-1' className='my-spinner'>
      Loading
    </Spinner>,
  );
  const circle = screen.getByText('Loading').firstElementChild;
  expect(circle?.classList.contains('my-spinner')).toBe(true);
  expect(circle?.classList.contains('h-12')).toBe(true);
  expect(circle?.classList.contains('border-sdg-1')).toBe(true);
});
