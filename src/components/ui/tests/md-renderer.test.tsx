import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { MarkdownRenderer } from '../md-renderer';

test('keeps the DOM nodes and updates the classes when the parent rerenders', () => {
  const text = '# Title\n\nHello';
  const { rerender } = render(
    <MarkdownRenderer text={text} classNames={{ p: 'first-p', h1: 'first-h1' }} />,
  );
  const paragraph = screen.getByText('Hello');
  const heading = screen.getByRole('heading', { level: 1 });
  expect(paragraph.tagName).toBe('P');
  expect(paragraph.classList.contains('first-p')).toBe(true);

  rerender(<MarkdownRenderer text={text} classNames={{ p: 'second-p', h1: 'second-h1' }} />);
  expect(screen.getByText('Hello')).toBe(paragraph);
  expect(screen.getByRole('heading', { level: 1 })).toBe(heading);
  expect(paragraph.classList.contains('second-p')).toBe(true);
  expect(paragraph.classList.contains('first-p')).toBe(false);
  expect(heading.classList.contains('second-h1')).toBe(true);
});

test('applies a changed size to the existing nodes', () => {
  const { rerender } = render(<MarkdownRenderer text='Hello' />);
  const paragraph = screen.getByText('Hello');
  const before = paragraph.className;
  rerender(<MarkdownRenderer text='Hello' size='base-responsive' />);
  expect(screen.getByText('Hello')).toBe(paragraph);
  expect(paragraph.className).not.toBe(before);
});

test('the components override wins over the defaults', () => {
  const text = '# Title\n\nHello';
  render(
    <MarkdownRenderer
      text={text}
      classNames={{ p: 'custom-p', h1: 'custom-h1' }}
      components={{ p: ({ children }) => <section>{children}</section> }}
    />,
  );
  expect(screen.getByText('Hello').tagName).toBe('SECTION');
  expect(screen.getByRole('heading').classList.contains('custom-h1')).toBe(true);
});

test('separate renderers keep their own classes', () => {
  render(
    <>
      <MarkdownRenderer text='One' classNames={{ p: 'p-one' }} />
      <MarkdownRenderer text='Two' />
    </>,
  );
  expect(screen.getByText('One').classList.contains('p-one')).toBe(true);
  expect(screen.getByText('Two').classList.contains('p-one')).toBe(false);
});
