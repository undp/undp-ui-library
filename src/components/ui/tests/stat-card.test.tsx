import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import { StatCard, StatCardDescription, StatCardTitle, StatCardValue } from '../stat-card';

test('size and hoverColor set a class and stay out of the DOM', () => {
  const { rerender } = render(<StatCard>Card</StatCard>);
  const card = screen.getByText('Card');
  expect(card.classList.contains('hover:bg-card-hover-color')).toBe(true);
  rerender(
    <StatCard size='sm' hoverColor='sdg-1'>
      Card
    </StatCard>,
  );
  expect(card.classList.contains('w-1/4')).toBe(true);
  expect(card.classList.contains('hover:bg-sdg-1')).toBe(true);
  expect(card.getAttributeNames()).toEqual(['class']);
});

test('the value is a heading that gets className, ref and its colours', () => {
  const ref = createRef<HTMLHeadingElement>();
  render(
    <StatCardValue ref={ref} className='my-value' color='reverse' hoverColor='reverse'>
      42
    </StatCardValue>,
  );
  const value = screen.getByRole('heading', { name: '42' });
  expect(ref.current).toBe(value);
  expect(value.classList.contains('my-value')).toBe(true);
  expect(value.classList.contains('[--outline-color:var(--content-reverse)]')).toBe(true);
  expect(value.classList.contains('[--hover-color:var(--content-reverse)]')).toBe(true);
});

const parts: [string, ElementType, string][] = [
  ['StatCard', StatCard, 'DIV'],
  ['StatCardTitle', StatCardTitle, 'H4'],
  ['StatCardDescription', StatCardDescription, 'P'],
];

test.each(parts)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
  const ref = createRef<HTMLElement>();
  render(
    <Part ref={ref} className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const element = screen.getByText('Text');
  expect(ref.current).toBe(element);
  expect(element.tagName).toBe(tag);
  expect(element.classList.contains('my-part')).toBe(true);
  expect(element.dataset.test).toBe('yes');
});

test("hoverColor='none' turns off the hover effect of the card and the number", () => {
  render(
    <StatCard hoverColor='none' data-testid='card'>
      <StatCardValue hoverColor='none'>42</StatCardValue>
    </StatCard>,
  );
  const elements = [screen.getByTestId('card'), screen.getByRole('heading', { name: '42' })];
  expect(elements.filter(({ className }) => className.includes('hover'))).toEqual([]);
});
