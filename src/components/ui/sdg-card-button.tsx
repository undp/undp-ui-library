import React from 'react';

import { cn } from '@/lib/utils';
import { H1, H4 } from './typography';

/**
 * A large button in one colour, with a number and a text, such as for one of the Sustainable Development Goals.
 *
 * For a normal button, use `Button`. For a link to a page, use `Card`.
 */
const SDGCardButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    /** The large number before the text. On a small width, it is above the text. */
    index: string | number;
    /** What the button is about, such as the name of the goal. */
    text: string;
    /**
     * Colour of the button, as a CSS value, such as `var(--sdg-1)`.
     * @default var(--primary)
     */
    backgroundColor?: string;
    /**
     * Colour of the number and the text, as a CSS value.
     * @default #fff
     */
    textColor?: string;
    /** Classes for each part: `index` is the number and `text` is the text. */
    classNames?: {
      index?: string;
      text?: string;
    };
  }
>(({ className, classNames, backgroundColor, textColor, index, text, style, ...props }, ref) => {
  const Comp = 'button';
  return (
    <div className='@container w-full'>
      <Comp
        type='button'
        {...props}
        ref={ref}
        style={{
          ...style,
          backgroundColor: backgroundColor || 'var(--primary)',
          cursor:
            'url(https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/arrow-right-white.svg), auto',
        }}
        className={cn(
          'flex min-h-40 w-full @2xl:flex-row flex-col items-start @2xl:items-center @2xl:gap-9 gap-3 @2xl:px-0 px-6 @2xl:py-0 py-9 hover:brightness-90',
          className,
        )}
      >
        <H1
          marginBottom='none'
          className={cn(
            '@2xl:w-62.5 w-auto @2xl:pl-[6.313rem] pl-0 rtl:pr-[6.313rem] rtl:pl-0',
            classNames?.index,
          )}
          style={{ color: textColor || '#fff' }}
        >
          {index}
        </H1>
        <H4
          marginBottom='none'
          className={cn('font-heading uppercase tracking-[.078rem]', classNames?.text)}
          style={{ color: textColor || '#fff' }}
        >
          {text}
        </H4>
      </Comp>
    </div>
  );
});

SDGCardButton.displayName = 'SDGCardButton';

export { SDGCardButton };
