import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../tooltip';

const Example = ({
  root,
  ...props
}: ComponentProps<typeof TooltipContent> & { root?: ComponentProps<typeof Tooltip> }) => (
  <TooltipProvider delayDuration={0}>
    <Tooltip {...root}>
      <TooltipTrigger>Save</TooltipTrigger>
      <TooltipContent {...props}>Saves the report</TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

test.each([
  ['hover', () => userEvent.hover(screen.getByRole('button'))],
  ['focus', () => userEvent.tab()],
])('opens on %s, describes the trigger, and closes with Escape', async (_name, open) => {
  const onOpenChange = vi.fn();
  render(<Example root={{ onOpenChange }} />);
  expect(screen.queryByRole('tooltip')).toBeNull();
  await open();
  expect(await screen.findByRole('tooltip')).toBeTruthy();
  expect(screen.getByRole('button', { description: 'Saves the report' })).toBeTruthy();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('tooltip')).toBeNull();
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
});

test.each([
  [undefined, false],
  [true, false],
  [false, true],
])('with isInPortal={%s}, it is inside the container: %s', (isInPortal, inside) => {
  const { container } = render(<Example root={{ open: true }} isInPortal={isInPortal} />);
  expect(container.contains(screen.getByRole('tooltip'))).toBe(inside);
});

test('className, ref and other props go to the content', () => {
  const ref = createRef<HTMLDivElement>();
  render(<Example root={{ open: true }} ref={ref} className='my-content' data-test='yes' />);
  expect(ref.current?.contains(screen.getByRole('tooltip'))).toBe(true);
  expect(ref.current?.classList.contains('my-content')).toBe(true);
  expect(ref.current?.dataset.test).toBe('yes');
});
