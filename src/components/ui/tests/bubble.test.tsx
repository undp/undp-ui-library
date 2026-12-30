import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Bubble, BubbleContent } from '../bubble';

const CONTENT = '*:data-[slot=bubble-content]:';

test('rounded targets the content and not the wrapper', () => {
  render(
    <Bubble rounded='lg' data-testid='bubble'>
      <BubbleContent>Hi</BubbleContent>
    </Bubble>,
  );
  const bubble = screen.getByTestId('bubble');
  expect(bubble.classList.contains(`${CONTENT}rounded-lg`)).toBe(true);
  expect(bubble.classList.contains('rounded-lg')).toBe(false);
});

test('without rounded the content defaults to rounded-3xl', () => {
  render(
    <Bubble data-testid='bubble'>
      <BubbleContent>Hi</BubbleContent>
    </Bubble>,
  );
  expect(screen.getByTestId('bubble').classList.contains(`${CONTENT}rounded-3xl`)).toBe(true);
});

test('has an sdg-14 color', () => {
  render(
    <Bubble color='sdg-14' data-testid='bubble'>
      <BubbleContent>Hi</BubbleContent>
    </Bubble>,
  );
  expect(screen.getByTestId('bubble').classList.contains('[--bubble:var(--color-sdg-14)]')).toBe(
    true,
  );
});

test.each(['quaternary', 'warning'] as const)('the yellow color %s has dark text', (color) => {
  render(<Bubble color={color}>Hi</Bubble>);
  const { classList } = screen.getByText('Hi');
  expect(classList.contains('[--bubble-ink:var(--color-content-primary)]')).toBe(true);
});
