import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { expect, test } from 'vitest';
import { SDGIcons } from '../sdg-icons';

type SDGType = ComponentProps<typeof SDGIcons>['sdg'];

const COLORS = [
  '#E5243B',
  '#DDA63A',
  '#4C9F38',
  '#C5192D',
  '#FF3A21',
  '#26BDE2',
  '#FCC30B',
  '#A21942',
  '#FD6925',
  '#DD1367',
  '#FD9D24',
  '#BF8B2E',
  '#3F7E44',
  '#0A97D9',
  '#56C02B',
  '#00689D',
  '#19486A',
];

test.each(
  COLORS.map((color, index) => [index + 1, color] as const),
)('goal %s has its own name and official colour, with and without a background', (goal, color) => {
  const { container, rerender } = render(<SDGIcons sdg={goal as SDGType} hasBackground />);
  const getFills = () =>
    new Set(
      [...container.querySelectorAll('[fill]:not(svg)')].map((element) =>
        element.getAttribute('fill')?.toUpperCase(),
      ),
    );
  expect(screen.getByTitle(`SDG ${goal} icon`)).toBeTruthy();
  expect(getFills()).toEqual(new Set([color, 'WHITE']));
  rerender(<SDGIcons sdg={`${goal}` as SDGType} hasBackground={false} />);
  expect(screen.getByTitle(`SDG ${goal} icon`)).toBeTruthy();
  expect(getFills()).toEqual(new Set([color]));
});

test('size sets the width and height', () => {
  const { container, rerender } = render(<SDGIcons sdg={1} hasBackground />);
  const getSize = () =>
    ['width', 'height'].map((name) => container.querySelector('svg')?.getAttribute(name));
  expect(getSize()).toEqual(['161', '161']);
  rerender(<SDGIcons sdg={1} hasBackground size={40} />);
  expect(getSize()).toEqual(['40', '40']);
});
