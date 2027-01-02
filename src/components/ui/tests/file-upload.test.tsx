import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { FileUpload } from '../file-upload';

const fileA = new File(['a'], 'a.txt');
const fileB = new File(['b'], 'b.txt');

// jsdom has no DataTransfer, and its input.files only accepts a real FileList.
class DataTransferStub {
  files: File[] = [];
  items = { add: (file: File) => this.files.push(file) };
}

const nativeFiles = Object.getOwnPropertyDescriptor(
  HTMLInputElement.prototype,
  'files',
) as PropertyDescriptor;

beforeEach(() => {
  const store = new WeakMap<HTMLInputElement, File[]>();
  vi.stubGlobal('DataTransfer', DataTransferStub);
  Object.defineProperty(HTMLInputElement.prototype, 'files', {
    configurable: true,
    get() {
      return store.get(this) ?? [];
    },
    set(files: File[]) {
      store.set(this, files);
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  Object.defineProperty(HTMLInputElement.prototype, 'files', nativeFiles);
});

const input = () => screen.getByLabelText<HTMLInputElement>('Upload');
const inputFiles = () => Array.from(input().files ?? []).map((file) => file.name);
const pick = (...files: File[]) => fireEvent.change(input(), { target: { files } });
const removeFirst = () => fireEvent.click(screen.getAllByRole('button')[0]);

test('the native input holds every listed file', () => {
  render(<FileUpload multiple>Upload</FileUpload>);
  pick(fileA);
  expect(inputFiles()).toEqual(['a.txt']);
  pick(fileB);
  expect(inputFiles()).toEqual(['a.txt', 'b.txt']);
});

test('a single upload replaces the file', () => {
  render(<FileUpload>Upload</FileUpload>);
  pick(fileA);
  pick(fileB);
  expect(inputFiles()).toEqual(['b.txt']);
});

test('removing a file also removes it from the input, and it can be picked again', () => {
  const onValueChange = vi.fn();
  render(
    <FileUpload multiple onValueChange={onValueChange}>
      Upload
    </FileUpload>,
  );
  pick(fileA, fileB);
  removeFirst();
  expect(inputFiles()).toEqual(['b.txt']);
  removeFirst();
  expect(inputFiles()).toEqual([]);

  pick(fileA);
  expect(inputFiles()).toEqual(['a.txt']);
  expect(onValueChange).toHaveBeenLastCalledWith([fileA]);
});

test('defaultFiles are in the input from the start', () => {
  render(<FileUpload defaultFiles={[fileA]}>Upload</FileUpload>);
  expect(inputFiles()).toEqual(['a.txt']);
});

test('the input is up to date when onValueChange runs', () => {
  const seen: string[][] = [];
  render(<FileUpload onValueChange={() => seen.push(inputFiles())}>Upload</FileUpload>);
  pick(fileA);
  expect(seen).toEqual([['a.txt']]);
});

test('controlled: the input follows value', () => {
  function Controlled() {
    const [files, setFiles] = useState<File[]>([]);
    return (
      <FileUpload multiple value={files} onValueChange={setFiles}>
        Upload
      </FileUpload>
    );
  }
  render(<Controlled />);
  pick(fileA, fileB);
  expect(inputFiles()).toEqual(['a.txt', 'b.txt']);
  removeFirst();
  expect(inputFiles()).toEqual(['b.txt']);
});

test('controlled: a file the parent rejects does not stay in the input', () => {
  const value: File[] = [];
  render(<FileUpload value={value}>Upload</FileUpload>);
  pick(fileA);
  expect(inputFiles()).toEqual([]);
});

test('still works where DataTransfer does not exist', () => {
  vi.stubGlobal('DataTransfer', undefined);
  const onValueChange = vi.fn();
  render(<FileUpload onValueChange={onValueChange}>Upload</FileUpload>);
  pick(fileA);
  expect(onValueChange).toHaveBeenCalledWith([fileA]);
  expect(screen.getByText('a.txt')).toBeTruthy();
});

test('each remove button names its file', () => {
  const { rerender } = render(<FileUpload defaultFiles={[fileA, fileB]}>Upload</FileUpload>);
  expect(screen.getByRole('button', { name: 'Remove a.txt' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Remove b.txt' })).toBeTruthy();

  rerender(
    <FileUpload
      defaultFiles={[fileA, fileB]}
      removeButtonLabel={(fileName) => `Supprimer ${fileName}`}
    >
      Upload
    </FileUpload>,
  );
  expect(screen.getByRole('button', { name: 'Supprimer a.txt' })).toBeTruthy();
});

// jsdom has no Tailwind CSS, so this adds the only rule that matters for reaching the input.
test('the input can be reached with the keyboard', async () => {
  const style = document.head.appendChild(document.createElement('style'));
  style.textContent = '.hidden { display: none; }';
  render(<FileUpload>Upload</FileUpload>);
  await userEvent.tab();
  expect(document.activeElement).toBe(input());
  style.remove();
});

test('clicking the area opens the picker once and does not move the focus', async () => {
  const onLinkClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  render(
    <FileUpload>
      Upload
      <a href='/terms' onClick={onLinkClick}>
        Terms
      </a>
    </FileUpload>,
  );
  const fileInput = screen.getByLabelText<HTMLInputElement>(/Upload/);
  const click = vi.spyOn(fileInput, 'click');
  await userEvent.click(screen.getByText('Upload'));
  expect(click).toHaveBeenCalledTimes(1);
  expect(document.activeElement).not.toBe(fileInput);

  await userEvent.click(screen.getByRole('link'));
  expect(onLinkClick).toHaveBeenCalledTimes(1);
  expect(click).toHaveBeenCalledTimes(1);
});

test('files cannot be removed when it is disabled', () => {
  const onValueChange = vi.fn();
  render(<FileUpload disabled defaultFiles={[fileA]} onValueChange={onValueChange} />);
  removeFirst();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(screen.getByText('a.txt')).toBeTruthy();
});
