import type React from 'react';

import { cn } from '@/lib/utils';

/**
 * A bar with the colours of the Sustainable Development Goals (SDGs), as decoration.
 *
 * For the icon of one goal, use `SDGIcons`. For a line in one colour, use `Separator`.
 *
 * Screen readers don't read it, so also write the goals as text if people need to know them.
 */
function SDGBorder({
  sdgList,
  classNames,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Numbers of the goals to show, in this order.
   * @default all 17 goals
   */
  sdgList?: number[];
  /** Classes for each part. */
  classNames?: {
    /** The bar of each goal, such as `h-2` for a lower bar. */
    bar?: string;
  };
}) {
  return (
    <div {...props} className={cn('flex w-full flex-nowrap gap-0', props.className)}>
      {(sdgList || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]).map((goal) => {
        return (
          <div
            key={goal}
            style={{ backgroundColor: `var(--sdg-${goal})` }}
            className={cn('h-4 grow', classNames?.bar)}
          />
        );
      })}
    </div>
  );
}

export { SDGBorder };
