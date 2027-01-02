import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Stepper } from '../stepper';

const STEPS = [
  { title: 'Details', description: 'Name and date' },
  { title: 'Files' },
  { title: 'Review' },
];

test.each([
  [undefined, [false, false, false]],
  [1, [false, false, false]],
  [3, [true, true, false]],
  [4, [true, true, true]],
])('with currentStep={%s}, finished steps have a check and a text for screen readers', (currentStep, finished) => {
  render(<Stepper steps={STEPS} currentStep={currentStep} />);
  const items = screen.getAllByRole('listitem');
  expect(items.map((item) => item.querySelector('svg') !== null)).toEqual(finished);
  expect(items.map((item) => /^Completed step \d/.test(item.textContent))).toEqual(finished);
});

test('shows the steps in an ordered list that gets className and other props', () => {
  render(<Stepper steps={STEPS} className='my-stepper' aria-label='Progress' />);
  const list = screen.getByRole('list', { name: 'Progress' });
  expect(list.tagName).toBe('OL');
  expect(list.classList.contains('my-stepper')).toBe(true);
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
    '1DetailsName and date',
    '2Files',
    '3Review',
  ]);
});
