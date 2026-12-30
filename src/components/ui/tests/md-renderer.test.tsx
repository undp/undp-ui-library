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

const EVERY_ELEMENT = `# One

## Two

### Three

#### Four

##### Five

###### Six

Text with a [link](https://www.undp.org/) and \`inline code\`

> Quote

- Bullet

1. Number

---

\`\`\`
const a = 1;
\`\`\`

| Country | HDI |
| --- | --- |
| Kenya | 0.6 |
`;

const TAGS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'a',
  'code',
  'blockquote',
  'ul',
  'ol',
  'li',
  'hr',
  'pre',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
] as const;

test('every element gets its own class from classNames, and no other', () => {
  const classNames = Object.fromEntries(TAGS.map((tag) => [tag, `my-${tag}`]));
  const { container } = render(<MarkdownRenderer text={EVERY_ELEMENT} classNames={classNames} />);
  for (const tag of TAGS) {
    const elements = [...container.querySelectorAll(tag)];
    expect(elements.length, tag).toBeGreaterThan(0);
    expect([...container.querySelectorAll(`.my-${tag}`)], tag).toEqual(elements);
  }
});

test('keeps what the markdown says: links, lists, code and tables', () => {
  render(<MarkdownRenderer text={EVERY_ELEMENT} />);
  expect(screen.getByRole('link', { name: 'link' }).getAttribute('href')).toBe(
    'https://www.undp.org/',
  );
  expect(screen.getByText('inline code').tagName).toBe('CODE');
  expect(screen.getByText('const a = 1;').closest('pre')).not.toBeNull();
  expect(screen.getByText('Bullet').closest('ul')).not.toBeNull();
  expect(screen.getByText('Number').closest('ol')).not.toBeNull();
  expect(screen.getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual([
    'Country',
    'HDI',
  ]);
  expect(screen.getAllByRole('cell').map((cell) => cell.textContent)).toEqual(['Kenya', '0.6']);
});

test('size changes the space below a code block', () => {
  const { container, rerender } = render(<MarkdownRenderer text={EVERY_ELEMENT} />);
  const classList = container.querySelector('pre')?.classList;
  expect(classList?.contains('mb-3')).toBe(true);
  rerender(<MarkdownRenderer text={EVERY_ELEMENT} size='base-responsive' />);
  expect(classList?.contains('mb-3')).toBe(false);
  expect(classList?.contains('mb-responsive')).toBe(true);
});

test('a list has the same text size as a paragraph', () => {
  const text = 'Hello\n\n- Item';
  const { rerender } = render(<MarkdownRenderer text={text} />);
  const getItem = () => screen.getByRole('listitem').classList;
  expect(getItem().contains('text-base')).toBe(true);
  expect(getItem().contains('text-p-responsive')).toBe(false);
  rerender(<MarkdownRenderer text={text} size='base-responsive' />);
  expect(getItem().contains('text-p-responsive')).toBe(true);
});

test('a table has the same text size as a paragraph', () => {
  const text = 'Hello\n\n| Name |\n| --- |\n| North |';
  const { rerender } = render(<MarkdownRenderer text={text} />);
  const getCells = () =>
    [screen.getByRole('columnheader'), screen.getByRole('cell')].map((cell) =>
      ['text-base', 'text-p-responsive'].filter((name) => cell.classList.contains(name)),
    );
  expect(getCells()).toEqual([['text-base'], ['text-base']]);
  rerender(<MarkdownRenderer text={text} size='base-responsive' />);
  expect(getCells()).toEqual([['text-p-responsive'], ['text-p-responsive']]);
});
