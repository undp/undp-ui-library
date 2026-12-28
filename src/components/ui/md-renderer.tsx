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
  li: ({ className, ...props }) => <Li {...props} className={useClass('li', className)} />,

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

  table: ({ className, ...props }) => <Table {...props} className={useClass('table', className)} />,
  thead: ({ className, ...props }) => (
    <TableHeader {...props} className={useClass('thead', className)} />
  ),
  th: ({ className, ...props }) => <TableHead {...props} className={useClass('th', className)} />,
  tbody: ({ className, ...props }) => (
    <TableBody {...props} className={useClass('tbody', className)} />
  ),
  tr: ({ className, ...props }) => <TableRow {...props} className={useClass('tr', className)} />,
  td: ({ className, ...props }) => <TableCell {...props} className={useClass('td', className)} />,
};

function MarkdownRenderer({
  classNames,
  text,
  components,
  size = 'base',
}: {
  classNames?: ClassNamesType;
  components?: MarkdownComponents;
  text: string;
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
