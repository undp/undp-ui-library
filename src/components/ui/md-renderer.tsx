import { Markdown, type MarkdownComponents } from '@tanstack/markdown/react';
import { createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import { Li, Ol, Ul } from './list';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';
import { A, Blockquote, Cite, Code, H1, H2, H3, H4, H5, H6, P } from './typography';

type ClassNamesType = {
  h1?: string;
  h2?: string;
  h3?: string;
  h4?: string;
  h5?: string;
  h6?: string;
  cite?: string;
  code?: string;
  blockquote?: string;
  p?: string;
  a?: string;
  ul?: string;
  ol?: string;
  li?: string;
  hr?: string;
  pre?: string;
  table?: string;
  thead?: string;
  td?: string;
  tr?: string;
  tbody?: string;
  th?: string;
};

type MarkdownSizeTypes = 'base' | 'base-responsive';

const MarkdownContext = createContext<{ classNames?: ClassNamesType; size: MarkdownSizeTypes }>({
  size: 'base',
});

const useSize = () => useContext(MarkdownContext).size;

const useClass = (element: keyof ClassNamesType, className?: string) =>
  cn(className, useContext(MarkdownContext).classNames?.[element]);

const defaultComponents: MarkdownComponents = {
  h1: ({ className, ...props }) => (
    <H1 {...props} marginBottom={useSize()} className={useClass('h1', className)} />
  ),
  h2: ({ className, ...props }) => (
    <H2 {...props} marginBottom={useSize()} className={useClass('h2', className)} />
  ),
  h3: ({ className, ...props }) => (
    <H3 {...props} marginBottom={useSize()} className={useClass('h3', className)} />
  ),
  h4: ({ className, ...props }) => (
    <H4 {...props} marginBottom={useSize()} className={useClass('h4', className)} />
  ),
  h5: ({ className, ...props }) => (
    <H5 {...props} marginBottom={useSize()} className={useClass('h5', className)} />
  ),
  h6: ({ className, ...props }) => (
    <H6 {...props} marginBottom={useSize()} className={useClass('h6', className)} />
  ),
  p: ({ className, ...props }) => (
    <P {...props} className={useClass('p', className)} size={useSize()} />
  ),

  a: ({ className, ...props }) => <A {...props} className={useClass('a', className)} />,
  cite: ({ className, ...props }) => <Cite {...props} className={useClass('cite', className)} />,
  code: ({ className, ...props }) => <Code {...props} className={useClass('code', className)} />,
  blockquote: ({ className, ...props }) => (
    <Blockquote {...props} className={useClass('blockquote', className)} />
  ),

  ul: ({ className, ...props }) => <Ul {...props} className={useClass('ul', className)} />,
  ol: ({ className, ...props }) => <Ol {...props} className={useClass('ol', className)} />,
  li: ({ className, ...props }) => (
    <Li {...props} className={useClass('li', cn(useSize() === 'base' && 'text-base', className))} />
  ),

  hr: ({ className, ...props }) => <hr {...props} className={useClass('hr', className)} />,

  pre: ({ className, ...props }) => (
    <pre
      {...props}
      className={cn(
        'overflow-x-auto bg-surface p-4',
        useSize() === 'base' ? 'mb-3' : 'mb-responsive',
        useClass('pre', className),
      )}
    />
  ),

  table: ({ className, ...props }) => (
    <Table
      {...props}
      className={useClass('table', cn(useSize() === 'base' && 'text-base', className))}
    />
  ),
  thead: ({ className, ...props }) => (
    <TableHeader
      {...props}
      className={useClass('thead', cn(useSize() === 'base' && 'text-base', className))}
    />
  ),
  th: ({ className, ...props }) => (
    <TableHead
      {...props}
      className={useClass('th', cn(useSize() === 'base' && 'text-base', className))}
    />
  ),
  tbody: ({ className, ...props }) => (
    <TableBody
      {...props}
      className={useClass('tbody', cn(useSize() === 'base' && 'text-base', className))}
    />
  ),
  tr: ({ className, ...props }) => (
    <TableRow
      {...props}
      className={useClass('tr', cn(useSize() === 'base' && 'text-base', className))}
    />
  ),
  td: ({ className, ...props }) => (
    <TableCell
      {...props}
      className={useClass('td', cn(useSize() === 'base' && 'text-base', className))}
    />
  ),
};

/**
 * Shows Markdown text with the headings, lists, links and tables of this library, such as text from a CMS or an AI answer.
 *
 * If you write the content in code, use the components themselves, such as `H2`, `P` and `Ul`.
 *
 * Its headings are real headings: start the text with a level that fits on your page.
 */
function MarkdownRenderer({
  classNames,
  text,
  components,
  size = 'base',
}: {
  /** Classes for each element. The keys are the names of the HTML elements, such as `h1`, `p`, `a`, `li` or `table`. */
  classNames?: ClassNamesType;
  /** Your own component for an element, such as `{ a: MyLink }`. It replaces the one of this library, also its `classNames`. */
  components?: MarkdownComponents;
  /** The Markdown to show. */
  text: string;
  /** Text size and the space under it: `base` is the same on every screen, and `base-responsive` grows with the screen. */
  size?: MarkdownSizeTypes;
}) {
  return (
    <MarkdownContext.Provider value={{ classNames, size }}>
      <Markdown
        components={{
          ...defaultComponents,
          ...components,
        }}
      >
        {text}
      </Markdown>
    </MarkdownContext.Provider>
  );
}

export { MarkdownRenderer };
