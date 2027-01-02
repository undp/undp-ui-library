import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

import { cn } from '@/lib/utils';

const paragraphVariants = cva('mt-0 ml-0 mr-0 font-body', {
  variants: {
    /**
     * Text size. Only `base-responsive` changes with the screen: it gets smaller on smaller screens.
     * @default base-responsive
     */
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-p-sm',
      'base-responsive': 'text-p-responsive',
      lg: 'text-lg',
      xl: 'text-xl',
    },
    /**
     * Space between the lines.
     * @default base
     */
    leading: {
      none: 'leading-none',
      xs: 'leading-xs',
      sm: 'leading-sm',
      base: 'leading-base',
      lg: 'leading-lg',
      xl: 'leading-xl',
      '2xl': 'leading-2xl',
    },
    /**
     * How bold the text is.
     * @default normal
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
    /**
     * A line under or through the text, or italic text.
     * @default normal
     */
    decoration: {
      normal: '',
      italic: 'italic',
      underline: 'underline',
      'line-through': 'line-through',
    },
    /**
     * Space under the paragraph.
     * @default base
     */
    marginBottom: {
      none: 'mb-0',
      '3xs': 'mb-1',
      '2xs': 'mb-2',
      xs: 'mb-3',
      sm: 'mb-4',
      base: 'mb-5',
      lg: 'mb-6',
      xl: 'mb-7',
    },
    /**
     * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
     * @default start
     */
    alignment: {
      start: 'text-start',
      end: 'text-end',
      center: 'text-center',
    },
  },
  defaultVariants: {
    size: 'base-responsive',
    leading: 'base',
    weight: 'normal',
    decoration: 'normal',
    marginBottom: 'base',
    alignment: 'start',
  },
});

/**
 * A paragraph of text.
 *
 * For the name of a form field, use `Label`. For a list, use `Ul` or `Ol`.
 */
const P = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof paragraphVariants>
>(
  (
    { children, className, size, leading, marginBottom, weight, decoration, alignment, ...props },
    ref,
  ) => {
    return (
      <p
        ref={ref}
        {...props}
        className={cn(
          paragraphVariants({ size, leading, marginBottom, weight, decoration, alignment }),
          className,
        )}
      >
        {children}
      </p>
    );
  },
);
P.displayName = 'P';

const heading1Variants = cva('mt-0 ml-0 mr-0 p-0 font-heading uppercase tracking-[0.06rem]', {
  variants: {
    /**
     * Space under the heading. `base-responsive` gets smaller on smaller screens.
     * @default base-responsive
     */
    marginBottom: {
      none: 'mb-0',
      '2xs': 'mb-1',
      xs: 'mb-2',
      sm: 'mb-3',
      'base-responsive': 'mb-responsive',
      base: 'mb-4',
      lg: 'mb-5',
      xl: 'mb-6',
    },
    /**
     * How bold the text is.
     * @default bold
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
    /**
     * Text size. `sm` is as large as an `H2`.
     * @default base
     */
    size: {
      base: 'text-h1-responsive',
      sm: 'text-h2-responsive',
    },
    /**
     * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
     * @default start
     */
    alignment: {
      start: 'text-start',
      end: 'text-end',
      center: 'text-center',
    },
  },
  defaultVariants: {
    marginBottom: 'base-responsive',
    size: 'base',
    weight: 'bold',
    alignment: 'start',
  },
});

/**
 * The title of the page, in capital letters. Use it once on a page.
 *
 * For the titles of the sections, use `H2` and the smaller headings.
 */
const H1 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof heading1Variants>
>(({ children, className, weight, marginBottom, size, alignment, ...props }, ref) => (
  <h1
    ref={ref}
    {...props}
    className={cn(heading1Variants({ weight, marginBottom, size, alignment }), className)}
  >
    {children}
  </h1>
));
H1.displayName = 'H1';

const METRIC_HOVER =
  'hover:text-(--hover-color) group-hover:text-(--hover-color) group-hover:[-webkit-text-stroke:0px] hover:[-webkit-text-stroke:0px]';

const metricVariants = cva(
  'mt-0 mr-0 ml-0 p-0 text-start tracking-[0.05rem] font-bold font-heading text-shadow-none text-transparent [-webkit-text-stroke:2px_var(--outline-color)] transition-all duration-100',
  {
    variants: {
      /**
       * Colour of the outline. Use `reverse` on a dark background.
       * @default default
       */
      color: {
        default: '[--outline-color:var(--content-primary)]',
        reverse: '[--outline-color:var(--content-reverse)]',
      },
      /**
       * Colour that fills the number on hover. Use `none` to turn the hover effect off.
       * @default default
       */
      hoverColor: {
        default: `[--hover-color:var(--content-primary)] ${METRIC_HOVER}`,
        reverse: `[--hover-color:var(--content-reverse)] ${METRIC_HOVER}`,
        none: '',
      },
      /**
       * Text size. `base` is as large as an `H2`, and `sm` as an `H3`.
       * @default base
       */
      size: {
        base: 'text-h2-responsive',
        sm: 'text-h3-responsive',
      },
      /**
       * Space under the number. `base-responsive` gets smaller on smaller screens.
       * @default base-responsive
       */
      marginBottom: {
        none: 'mb-0',
        '2xs': 'mb-1',
        xs: 'mb-2',
        sm: 'mb-3',
        'base-responsive': 'mb-responsive',
        base: 'mb-4',
        lg: 'mb-5',
        xl: 'mb-6',
      },
    },
    defaultVariants: {
      color: 'default',
      hoverColor: 'default',
      size: 'base',
      marginBottom: 'base-responsive',
    },
  },
);

/**
 * A large number, as an outline that gets a colour on hover.
 *
 * For a number with a title and a text, use `StatCard`, or `StatsPanel` for some numbers in a row.
 *
 * It is an `h3` heading, so screen readers list it with the titles of the page. Put an `H2` above it.
 */
const Metric = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof metricVariants>
>(({ children, className, color, hoverColor, size, marginBottom, ...props }, ref) => (
  <h3
    ref={ref}
    {...props}
    className={cn(
      metricVariants({ color, hoverColor, size, marginBottom }),
      'leading-xs',
      className,
    )}
  >
    {children}
  </h3>
));
Metric.displayName = 'Metric';

const heading2Variants = cva('mt-0 ml-0 mr-0 p-0 font-body text-h2-responsive', {
  variants: {
    /**
     * Space under the heading. `base-responsive` gets smaller on smaller screens.
     * @default base-responsive
     */
    marginBottom: {
      none: 'mb-0',
      '2xs': 'mb-1',
      xs: 'mb-2',
      sm: 'mb-3',
      'base-responsive': 'mb-responsive',
      base: 'mb-4',
      lg: 'mb-5',
      xl: 'mb-6',
    },
    /**
     * How bold the text is.
     * @default bold
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
    /**
     * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
     * @default start
     */
    alignment: {
      start: 'text-start',
      end: 'text-end',
      center: 'text-center',
    },
  },
  defaultVariants: {
    marginBottom: 'base-responsive',
    weight: 'bold',
    alignment: 'start',
  },
});

/**
 * The title of a section of the page.
 *
 * For the title of the page, use `H1`. For a part of this section, use `H3`. Choose a heading for its level and not for its size: screen readers use the levels to move through the page.
 */
const H2 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof heading2Variants>
>(({ children, className, marginBottom, weight, alignment, ...props }, ref) => (
  <h2
    ref={ref}
    {...props}
    className={cn(heading2Variants({ marginBottom, weight, alignment }), className)}
  >
    {children}
  </h2>
));
H2.displayName = 'H2';

const heading3Variants = cva('mt-0 ml-0 mr-0 p-0 font-body text-h3-responsive', {
  variants: {
    /**
     * Space under the heading. `base-responsive` gets smaller on smaller screens.
     * @default base-responsive
     */
    marginBottom: {
      none: 'mb-0',
      '2xs': 'mb-1',
      xs: 'mb-2',
      sm: 'mb-3',
      'base-responsive': 'mb-responsive',
      base: 'mb-4',
      lg: 'mb-5',
      xl: 'mb-6',
    },
    /**
     * How bold the text is.
     * @default semibold
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
    /**
     * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
     * @default start
     */
    alignment: {
      start: 'text-start',
      end: 'text-end',
      center: 'text-center',
    },
  },
  defaultVariants: {
    marginBottom: 'base-responsive',
    weight: 'semibold',
    alignment: 'start',
  },
});

/**
 * The title of a part of a section that has an `H2`.
 *
 * Choose a heading for its level and not for its size: screen readers use the levels to move through the page.
 */
const H3 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof heading3Variants>
>(({ children, className, marginBottom, weight, alignment, ...props }, ref) => (
  <h3
    ref={ref}
    {...props}
    className={cn(heading3Variants({ marginBottom, weight, alignment }), className)}
  >
    {children}
  </h3>
));
H3.displayName = 'H3';

const heading4Variants = cva('mt-0 ml-0 mr-0 p-0 font-body text-h4-responsive', {
  variants: {
    /**
     * Space under the heading. `base-responsive` gets smaller on smaller screens.
     * @default base-responsive
     */
    marginBottom: {
      none: 'mb-0',
      '2xs': 'mb-1',
      xs: 'mb-2',
      sm: 'mb-3',
      'base-responsive': 'mb-responsive',
      base: 'mb-4',
      lg: 'mb-5',
      xl: 'mb-6',
    },
    /**
     * How bold the text is.
     * @default normal
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
    /**
     * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
     * @default start
     */
    alignment: {
      start: 'text-start',
      end: 'text-end',
      center: 'text-center',
    },
  },
  defaultVariants: {
    marginBottom: 'base-responsive',
    weight: 'normal',
    alignment: 'start',
  },
});
/**
 * The title of a part under an `H3`.
 *
 * Choose a heading for its level and not for its size: screen readers use the levels to move through the page.
 */
const H4 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof heading4Variants>
>(({ children, className, marginBottom, weight, alignment, ...props }, ref) => (
  <h4
    ref={ref}
    {...props}
    className={cn(heading4Variants({ marginBottom, weight, alignment }), className)}
  >
    {children}
  </h4>
));
H4.displayName = 'H4';

const heading5Variants = cva('mt-0 ml-0 mr-0 p-0 font-body text-h5-responsive', {
  variants: {
    /**
     * Space under the heading. `base-responsive` gets smaller on smaller screens.
     * @default base-responsive
     */
    marginBottom: {
      none: 'mb-0',
      '2xs': 'mb-1',
      xs: 'mb-2',
      sm: 'mb-3',
      'base-responsive': 'mb-responsive',
      base: 'mb-4',
      lg: 'mb-5',
      xl: 'mb-6',
    },
    /**
     * How bold the text is.
     * @default normal
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
    /**
     * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
     * @default start
     */
    alignment: {
      start: 'text-start',
      end: 'text-end',
      center: 'text-center',
    },
  },
  defaultVariants: {
    marginBottom: 'base-responsive',
    weight: 'normal',
    alignment: 'start',
  },
});

/**
 * The title of a part under an `H4`.
 *
 * Choose a heading for its level and not for its size: screen readers use the levels to move through the page.
 */
const H5 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof heading5Variants>
>(({ children, className, marginBottom, weight, alignment, ...props }, ref) => (
  <h5
    ref={ref}
    {...props}
    className={cn(heading5Variants({ marginBottom, weight, alignment }), className)}
  >
    {children}
  </h5>
));
H5.displayName = 'H5';

const heading6Variants = cva(
  'mt-0 ml-0 mr-0 p-0 font-body text-h6-responsive uppercase tracking-[0.48px]',
  {
    variants: {
      /**
       * Space under the heading. `base-responsive` gets smaller on smaller screens.
       * @default base-responsive
       */
      marginBottom: {
        none: 'mb-0',
        '2xs': 'mb-1',
        xs: 'mb-2',
        sm: 'mb-3',
        'base-responsive': 'mb-responsive',
        base: 'mb-4',
        lg: 'mb-5',
        xl: 'mb-6',
      },
      /**
       * How bold the text is.
       * @default bold
       */
      weight: {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
        extrabold: 'font-extrabold',
      },
      /**
       * Side of the text. `start` is the left, or the right on a right-to-left page. `end` is the other side.
       * @default start
       */
      alignment: {
        start: 'text-start',
        end: 'text-end',
        center: 'text-center',
      },
    },
    defaultVariants: {
      marginBottom: 'base-responsive',
      weight: 'bold',
      alignment: 'start',
    },
  },
);

/**
 * The title of a part under an `H5`, in small capital letters.
 *
 * Choose a heading for its level and not for its size: screen readers use the levels to move through the page.
 */
const H6 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof heading6Variants>
>(({ children, className, marginBottom, weight, alignment, ...props }, ref) => (
  <h6
    ref={ref}
    {...props}
    className={cn(heading6Variants({ marginBottom, weight, alignment }), className)}
  >
    {children}
  </h6>
));
H6.displayName = 'H6';

const citeVariants = cva('mt-0 ml-0 mr-0 block p-0 font-body text-h5-responsive', {
  variants: {
    /**
     * Space under the text. `base-responsive` gets smaller on smaller screens.
     * @default base-responsive
     */
    marginBottom: {
      none: 'mb-0',
      '2xs': 'mb-1',
      xs: 'mb-2',
      sm: 'mb-3',
      'base-responsive': 'mb-responsive',
      base: 'mb-4',
      lg: 'mb-5',
      xl: 'mb-6',
    },
    /**
     * How bold the text is.
     * @default normal
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
  },
  defaultVariants: { marginBottom: 'base-responsive', weight: 'normal' },
});
/**
 * The source of a quote or a fact, such as the name of a report. It is on its own line.
 *
 * For the quote itself, use `Blockquote`.
 */
const Cite = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & VariantProps<typeof citeVariants>
>(({ children, className, marginBottom, weight, ...props }, ref) => (
  <cite ref={ref} {...props} className={cn(citeVariants({ marginBottom, weight }), className)}>
    {children}
  </cite>
));
Cite.displayName = 'Cite';

const codeVariants = cva(
  'm-0 bg-surface px-1 pb-1 font-mono text-content-primary text-p-responsive',
  {
    variants: {
      /**
       * How bold the text is.
       * @default normal
       */
      weight: {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
        extrabold: 'font-extrabold',
      },
    },
    defaultVariants: {
      weight: 'normal',
    },
  },
);

/** Code, a file name or a value that people type, on a grey background. You can use it in a sentence. */
const Code = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & VariantProps<typeof codeVariants>
>(({ children, className, weight, ...props }, ref) => (
  <code ref={ref} {...props} className={cn(codeVariants({ weight }), className)}>
    {children}
  </code>
));
Code.displayName = 'Code';

const blockquoteVariants = cva('m-0 font-body text-h4-responsive', {
  variants: {
    /**
     * How bold the text is.
     * @default semibold
     */
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
  },
  defaultVariants: {
    weight: 'semibold',
  },
});

/**
 * A longer quote, in large text. It adds no quotation marks.
 *
 * For the source of the quote, use `Cite`.
 */
const Blockquote = React.forwardRef<
  HTMLQuoteElement,
  React.QuoteHTMLAttributes<HTMLQuoteElement> & VariantProps<typeof blockquoteVariants>
>(({ children, className, weight, ...props }, ref) => (
  <blockquote ref={ref} {...props} className={cn(blockquoteVariants({ weight }), className)}>
    {children}
  </blockquote>
));
Blockquote.displayName = 'Blockquote';

const linkVariants = cva(
  'undp-link text-inherit cursor-pointer no-underline focus-visible:shadow-[0_0_0_var(--ring)] focus-visible:outline-hidden',
  {
    variants: {
      /**
       * Colour of the line under the text.
       * @default primary
       */
      variant: {
        primary: 'bg-double-primary',
        secondary: 'bg-double-secondary',
        tertiary: 'bg-double-tertiary',
        quaternary: 'bg-double-quaternary',
        background: 'bg-double-background',
        foreground: 'bg-double-foreground',
        success: 'bg-double-success',
        warning: 'bg-double-warning',
        info: 'bg-double-info',
        error: 'bg-double-error',
      },
      /**
       * How bold the text is.
       * @default normal
       */
      weight: {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
        extrabold: 'font-extrabold',
      },
    },
    defaultVariants: {
      weight: 'normal',
      variant: 'primary',
    },
  },
);
/**
 * A link in a text. The line under it moves on hover.
 *
 * For a link that looks like a button, use `Button` with `asChild`.
 */
const A = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof linkVariants>
>(({ children, className, weight, variant, ...props }, ref) => (
  <a ref={ref} {...props} className={cn(linkVariants({ variant, weight }), className)}>
    {children}
  </a>
));
A.displayName = 'A';

export { A, Blockquote, Cite, Code, H1, H2, H3, H4, H5, H6, Metric, P };
