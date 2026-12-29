import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test } from 'vitest';
import { Label } from '../label';

test('names its field, and a click focuses it', async () => {
  render(
    <>
      <Label htmlFor='country'>Country</Label>
      <input id='country' />
    </>,
  );
  await userEvent.click(screen.getByText('Country'));
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Country' }));
});

test('className, ref and other props go to the label', () => {
  const ref = createRef<HTMLLabelElement>();
  render(
    <Label ref={ref} className='my-label' data-test='yes'>
      Country
    </Label>,
  );
  const label = screen.getByText('Country');
  expect(ref.current).toBe(label);
  expect(label.tagName).toBe('LABEL');
  expect(label.classList.contains('my-label')).toBe(true);
  expect(label.dataset.test).toBe('yes');
});
