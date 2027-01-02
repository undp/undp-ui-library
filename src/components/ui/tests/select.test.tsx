import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { DropdownSelect } from '../select';

const OPTIONS = [
  { value: 'a', label: 'Apple' },
  { value: 'b', label: 'Banana' },
  { value: 'c', label: 'Cherry' },
];

const getOption = (name: string) => screen.getByRole('option', { name });
const getIndicator = (container: HTMLElement) =>
  container.querySelector('svg.lucide-chevron-up') as SVGElement;

test('keeps the option and indicator DOM nodes when the parent rerenders', () => {
  const { container, rerender } = render(<DropdownSelect menuIsOpen options={OPTIONS} />);
  const option = getOption('Banana');
  const indicator = getIndicator(container);
  expect(indicator).toBeTruthy();

  rerender(<DropdownSelect menuIsOpen options={OPTIONS} />);
  expect(getOption('Banana')).toBe(option);
  expect(getIndicator(container)).toBe(indicator);
});

test('a changed color updates the existing indicator and check icon', () => {
  const props = { menuIsOpen: true, options: OPTIONS, value: OPTIONS[0] };
  const { container, rerender } = render(<DropdownSelect {...props} color='red' />);
  const option = getOption('Apple');
  const indicator = getIndicator(container);
  const check = option.querySelector('svg.lucide-check') as SVGElement;
  expect(indicator.classList.contains('stroke-accent-red')).toBe(true);
  expect(check.classList.contains('stroke-accent-red')).toBe(true);

  rerender(<DropdownSelect {...props} color='blue' />);
  expect(getOption('Apple')).toBe(option);
  expect(getIndicator(container)).toBe(indicator);
  expect(indicator.classList.contains('stroke-accent-blue')).toBe(true);
  expect(check.classList.contains('stroke-accent-blue')).toBe(true);
  expect(check.classList.contains('stroke-accent-red')).toBe(false);
});

test('isMulti shows a checkbox per option by default and none with showCheck={false}', () => {
  const props = { isMulti: true, menuIsOpen: true, options: OPTIONS, value: [OPTIONS[0]] };
  const { rerender } = render(<DropdownSelect {...props} />);
  const isChecked = (name: string) =>
    within(getOption(name)).getByRole('checkbox').getAttribute('aria-checked');
  expect(isChecked('Apple')).toBe('true');
  expect(isChecked('Banana')).toBe('false');

  rerender(<DropdownSelect {...props} showCheck={false} />);
  expect(screen.queryByRole('checkbox')).toBeNull();
  expect(getOption('Apple').querySelector('svg.lucide-check')).toBeTruthy();
  expect(getOption('Banana').querySelector('svg.lucide-check')).toBeNull();
});

test('a single select shows no checkbox', () => {
  render(<DropdownSelect menuIsOpen options={OPTIONS} value={OPTIONS[0]} />);
  expect(screen.queryByRole('checkbox')).toBeNull();
});

test('maxTagCount collapses the remaining values into a "+N" tag', () => {
  const { rerender } = render(
    <DropdownSelect isMulti options={OPTIONS} value={OPTIONS} maxNoOfTags={1} />,
  );
  expect(screen.getByText('Apple')).toBeTruthy();
  expect(screen.queryByText('Banana')).toBeNull();
  expect(screen.getByText('+2')).toBeTruthy();

  rerender(<DropdownSelect isMulti options={OPTIONS} value={OPTIONS} maxNoOfTags={2} />);
  expect(screen.getByText('Banana')).toBeTruthy();
  expect(screen.getByText('+1')).toBeTruthy();

  rerender(<DropdownSelect isMulti options={OPTIONS} value={OPTIONS} />);
  expect(screen.getByText('Cherry')).toBeTruthy();
  expect(screen.queryByText(/^\+/)).toBeNull();
});

test('the components override wins over the defaults', () => {
  render(
    <DropdownSelect
      menuIsOpen
      options={OPTIONS}
      components={{ DropdownIndicator: () => <span>custom indicator</span> }}
    />,
  );
  expect(screen.getByText('custom indicator')).toBeTruthy();
  expect(getOption('Apple')).toBeTruthy();
});

// react-select takes jsdom for a touch device, where picking an option blurs the input.
test('a multi select keeps the menu open and lists the selected options by default', async () => {
  const user = userEvent.setup();
  render(<DropdownSelect isMulti blurInputOnSelect={false} options={OPTIONS} />);
  await user.click(screen.getByRole('combobox'));
  await user.click(getOption('Apple'));
  expect(getOption('Apple')).toBeTruthy();
  expect(getOption('Banana')).toBeTruthy();
});

test('hideSelectedOptions can be overridden', () => {
  render(
    <DropdownSelect isMulti menuIsOpen hideSelectedOptions options={OPTIONS} value={OPTIONS[0]} />,
  );
  expect(screen.queryByRole('option', { name: /Apple/ })).toBeNull();
  expect(getOption('Banana')).toBeTruthy();
});

test('closeMenuOnSelect can be overridden', async () => {
  const user = userEvent.setup();
  const { unmount } = render(
    <DropdownSelect isMulti closeMenuOnSelect blurInputOnSelect={false} options={OPTIONS} />,
  );
  await user.click(screen.getByRole('combobox'));
  await user.click(getOption('Apple'));
  expect(screen.queryByRole('option')).toBeNull();
  unmount();

  render(<DropdownSelect closeMenuOnSelect={false} blurInputOnSelect={false} options={OPTIONS} />);
  await user.click(screen.getByRole('combobox'));
  await user.click(getOption('Apple'));
  expect(getOption('Banana')).toBeTruthy();
});

test('the server gives the same ids on every render, unless instanceId is passed', () => {
  const getHtml = (instanceId?: string) =>
    renderToString(<DropdownSelect instanceId={instanceId} options={[]} />);
  expect(getHtml()).toBe(getHtml());
  expect(getHtml('country')).toContain('react-select-country-input');
});

test('screen readers get a named button to remove a value, and the checkboxes are only there to see', () => {
  render(<DropdownSelect isMulti menuIsOpen options={OPTIONS} value={[OPTIONS[0]]} />);
  const remove = screen.getByRole('button', { name: 'Remove Apple' });
  expect(remove.hasAttribute('css')).toBe(false);
  expect(screen.getAllByRole('checkbox').every((box) => box.closest('[inert]'))).toBe(true);
});

// Checked by tsc: the callbacks are type errors if onChange has the wrong type.
test('onChange gives one option, or a list with isMulti', async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn<(value: string | string[] | undefined) => void>();
  const { unmount } = render(
    <DropdownSelect options={OPTIONS} onChange={(option) => onSelect(option?.value)} />,
  );
  await user.click(screen.getByRole('combobox'));
  await user.click(getOption('Apple'));
  expect(onSelect).toHaveBeenLastCalledWith('a');
  unmount();

  render(
    <DropdownSelect
      isMulti
      options={OPTIONS}
      onChange={(selected) => onSelect(selected.map(({ value }) => value))}
    />,
  );
  await user.click(screen.getByRole('combobox'));
  await user.click(getOption('Banana'));
  expect(onSelect).toHaveBeenLastCalledWith(['b']);
});
