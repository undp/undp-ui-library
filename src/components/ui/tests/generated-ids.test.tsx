import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { Checkbox } from '../checkbox';
import { FileUpload } from '../file-upload';
import { RadioGroup, RadioGroupItem } from '../radio-group';

const CASES: [string, (id?: string) => ReactElement][] = [
  ['Checkbox', (id) => <Checkbox id={id} label='Field' />],
  [
    'RadioGroupItem',
    (id) => (
      <RadioGroup>
        <RadioGroupItem id={id} value='a' label='Field' />
      </RadioGroup>
    ),
  ],
  ['FileUpload', (id) => <FileUpload id={id}>Field</FileUpload>],
];

test.each(CASES)('%s: keeps its generated id between renders', (_name, element) => {
  const { rerender } = render(element());
  const { id } = screen.getByLabelText('Field');
  expect(id).not.toBe('');
  rerender(element());
  expect(screen.getByLabelText('Field').id).toBe(id);
});

test.each(CASES)('%s: a passed id wins', (_name, element) => {
  render(element('my-id'));
  expect(screen.getByLabelText('Field').id).toBe('my-id');
});

test.each(CASES)('%s: the server and the browser use the same id', (_name, element) => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  const onRecoverableError = vi.fn();
  const container = document.body.appendChild(document.createElement('div'));
  container.innerHTML = renderToString(element());

  render(element(), { container, hydrate: true, onRecoverableError });
  expect(consoleError).not.toHaveBeenCalled();
  expect(onRecoverableError).not.toHaveBeenCalled();

  consoleError.mockRestore();
});
