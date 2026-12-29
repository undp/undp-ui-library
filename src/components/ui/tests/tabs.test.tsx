import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../tabs';

const Example = (props: ComponentProps<typeof Tabs>) => (
  <Tabs {...props}>
    <TabsList>
      <TabsTrigger value='a'>First</TabsTrigger>
      <TabsTrigger value='b'>Second</TabsTrigger>
      <TabsTrigger value='c' disabled>
        Third
      </TabsTrigger>
    </TabsList>
    <TabsContent value='a'>First panel</TabsContent>
    <TabsContent value='b'>Second panel</TabsContent>
    <TabsContent value='c'>Third panel</TabsContent>
  </Tabs>
);

test.each([
  ['a click', () => userEvent.click(screen.getByRole('tab', { name: 'Second' }))],
  ['the arrow keys', () => userEvent.keyboard('{Tab}{ArrowRight}')],
])('%s opens another tab', async (_name, open) => {
  const onValueChange = vi.fn();
  render(<Example defaultValue='a' onValueChange={onValueChange} />);
  expect(screen.getByRole('tabpanel', { name: 'First' }).textContent).toBe('First panel');
  await open();
  expect(screen.getByRole('tabpanel', { name: 'Second' }).textContent).toBe('Second panel');
  expect(onValueChange.mock.calls).toEqual([['b']]);
});

test('a controlled value only changes with the prop', async () => {
  const onValueChange = vi.fn();
  const { rerender } = render(<Example value='a' onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('tab', { name: 'Second' }));
  expect(onValueChange).toHaveBeenCalledWith('b');
  expect(screen.getByRole('tabpanel').textContent).toBe('First panel');
  rerender(<Example value='b' />);
  expect(screen.getByRole('tabpanel').textContent).toBe('Second panel');
});

test('a disabled tab does not open', async () => {
  const onValueChange = vi.fn();
  render(<Example defaultValue='a' onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('tab', { name: 'Third' }));
  expect(onValueChange).not.toHaveBeenCalled();
});

test('passes color to its triggers, also when it changes', () => {
  const { container, rerender } = render(<Example defaultValue='a' color='sdg-1' />);
  const { classList } = screen.getByRole('tab', { name: 'First' });
  expect(classList.contains('data-[state=active]:border-sdg-1')).toBe(true);
  rerender(<Example defaultValue='a' color='sdg-2' />);
  expect(classList.contains('data-[state=active]:border-sdg-2')).toBe(true);
  expect(container.firstElementChild?.hasAttribute('color')).toBe(false);
});

test('each part gets its own className and ref', () => {
  const refs = [0, 1, 2, 3].map(() => createRef<HTMLDivElement & HTMLButtonElement>());
  const { container } = render(
    <Tabs defaultValue='a' ref={refs[0]} className='my-root'>
      <TabsList ref={refs[1]} className='my-list'>
        <TabsTrigger value='a' ref={refs[2]} className='my-trigger'>
          First
        </TabsTrigger>
      </TabsList>
      <TabsContent value='a' ref={refs[3]} className='my-content' />
    </Tabs>,
  );
  const parts = [
    container.firstElementChild,
    screen.getByRole('tablist'),
    screen.getByRole('tab'),
    screen.getByRole('tabpanel'),
  ];
  expect(refs.map((ref) => ref.current)).toEqual(parts);
  expect(
    ['my-root', 'my-list', 'my-trigger', 'my-content'].map((name) =>
      container.querySelector(`.${name}`),
    ),
  ).toEqual(parts);
});
