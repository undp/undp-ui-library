import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  StatsPanel,
  StatsPanelCard,
  StatsPanelCardDescription,
  StatsPanelCardTitle,
  StatsPanelCardValue,
} from '../stats-panel';

test('hoverImage adds a decorative image, and stays out of the DOM like hoverColor', () => {
  const ref = createRef<HTMLDivElement>();
  const { container, rerender } = render(<StatsPanelCard>Card</StatsPanelCard>);
  expect(container.querySelector('img')).toBeNull();
  rerender(
    <StatsPanelCard
      ref={ref}
      hoverImage='a.png'
      hoverColor='sdg-1'
      className='my-card'
      data-test='yes'
    >
      Card
    </StatsPanelCard>,
  );
  expect(screen.getByRole('presentation').getAttribute('src')).toBe('a.png');
  expect(ref.current).toBe(container.firstElementChild);
  expect(ref.current?.classList.contains('my-card')).toBe(true);
  expect(ref.current?.getAttributeNames().sort()).toEqual(['class', 'data-test']);
  expect(ref.current?.querySelector('[class*="var(--sdg-1)"]')).not.toBeNull();
});

test('the value is a heading that gets className, ref and its colours', () => {
  const ref = createRef<HTMLHeadingElement>();
  const { rerender } = render(<StatsPanelCardValue>42</StatsPanelCardValue>);
  const value = screen.getByRole('heading', { name: '42' });
  expect(value.classList.contains('[--outline-color:var(--content-reverse)]')).toBe(true);
  rerender(
    <StatsPanelCardValue ref={ref} className='my-value' color='default' hoverColor='reverse'>
      42
    </StatsPanelCardValue>,
  );
  expect(ref.current).toBe(value);
  expect(value.classList.contains('my-value')).toBe(true);
  expect(value.classList.contains('[--outline-color:var(--content-primary)]')).toBe(true);
  expect(value.classList.contains('[--hover-color:var(--content-reverse)]')).toBe(true);
});

const PARTS: [string, ElementType, string][] = [
  ['StatsPanel', StatsPanel, 'DIV'],
  ['StatsPanelCardTitle', StatsPanelCardTitle, 'H4'],
  ['StatsPanelCardDescription', StatsPanelCardDescription, 'P'],
];

test.each(PARTS)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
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
