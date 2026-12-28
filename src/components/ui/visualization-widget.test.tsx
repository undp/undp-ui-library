import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { VisualizationWidgetHeader, VisualizationWidgetHeaderItem } from './visualization-widget';

test('a header item calls its own onClick and still selects itself', async () => {
  const onClick = vi.fn();
  const onValueChange = vi.fn();
  render(
    <VisualizationWidgetHeader onValueChange={onValueChange}>
      <VisualizationWidgetHeaderItem value='a' onClick={onClick}>
        A
      </VisualizationWidgetHeaderItem>
    </VisualizationWidgetHeader>,
  );
  await userEvent.click(screen.getByText('A'));
  expect(onValueChange.mock.calls).toEqual([['a']]);
  expect(onClick).toHaveBeenCalledTimes(1);
});

test.each([
  ['hover:my-hover', 'hover:my-hover'],
  ['my-hover', 'hover:my-hover'],
  [undefined, 'hover:bg-background'],
])('hoverItemClass %s gives the class %s', (hoverItemClass, expected) => {
  render(
    <VisualizationWidgetHeader hoverItemClass={hoverItemClass}>
      <VisualizationWidgetHeaderItem value='a'>A</VisualizationWidgetHeaderItem>
    </VisualizationWidgetHeader>,
  );
  expect(screen.getByText('A').classList.contains(expected)).toBe(true);
});
