import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import {
  VisualizationWidgetBodySidebar,
  VisualizationWidgetHeader,
  VisualizationWidgetHeaderItem,
} from '../visualization-widget';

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
])('classNames.hover %s gives the class %s', (hover, expected) => {
  render(
    <VisualizationWidgetHeader classNames={{ hover }}>
      <VisualizationWidgetHeaderItem value='a'>A</VisualizationWidgetHeaderItem>
    </VisualizationWidgetHeader>,
  );
  expect(screen.getByText('A').classList.contains(expected)).toBe(true);
});

const getSidebar = () => screen.getByRole('textbox').parentElement as HTMLElement;
const isClosedWhenWide = () => getSidebar().classList.contains('@3xl:w-10');

test('closing the sidebar only hides the filters in a wide widget, and keeps their values', async () => {
  render(
    <VisualizationWidgetBodySidebar>
      <input aria-label='Country' />
    </VisualizationWidgetBodySidebar>,
  );
  const button = screen.getByRole('button', { name: 'Sidebar' });
  const hidden = '@3xl:[&>*:not(:first-child)]:hidden';
  await userEvent.type(screen.getByRole('textbox'), 'Kenya');
  expect(getSidebar().classList.contains(hidden)).toBe(false);
  await userEvent.click(button);
  expect(button.getAttribute('aria-expanded')).toBe('false');
  expect(getSidebar().classList.contains(hidden)).toBe(true);
  expect(getSidebar().classList.contains('w-full')).toBe(true);
  expect(isClosedWhenWide()).toBe(true);
  await userEvent.click(button);
  expect(isClosedWhenWide()).toBe(false);
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('Kenya');
});

test('isDefaultCollapsed closes the sidebar, unless isEnabled is false', () => {
  const { unmount } = render(
    <VisualizationWidgetBodySidebar collapsible={{ isEnabled: true, isDefaultCollapsed: true }}>
      <input />
    </VisualizationWidgetBodySidebar>,
  );
  expect(isClosedWhenWide()).toBe(true);
  unmount();
  render(
    <VisualizationWidgetBodySidebar collapsible={{ isEnabled: false, isDefaultCollapsed: true }}>
      <input />
    </VisualizationWidgetBodySidebar>,
  );
  expect(isClosedWhenWide()).toBe(false);
  expect(screen.queryByRole('button')).toBeNull();
});

test('says which item is chosen', async () => {
  render(
    <VisualizationWidgetHeader defaultValue='a'>
      <VisualizationWidgetHeaderItem value='a'>A</VisualizationWidgetHeaderItem>
      <VisualizationWidgetHeaderItem value='b'>B</VisualizationWidgetHeaderItem>
    </VisualizationWidgetHeader>,
  );
  expect(screen.getByRole('button', { pressed: true }).textContent).toBe('A');
  await userEvent.click(screen.getByText('B'));
  expect(screen.getByRole('button', { pressed: true }).textContent).toBe('B');
});
