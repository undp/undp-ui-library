import type React from 'react';

import { cn } from '@/lib/utils';

function SDGBorder({
  sdgList,
  classNames,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  sdgList?: number[];
  classNames?: {
    bar?: string;
  };
}) {
  return (
    <div {...props} className={cn('flex w-full flex-nowrap gap-0', props.className)}>
      {(sdgList || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]).map((d) => {
        return (
          <div
            key={d}
            style={{ backgroundColor: `var(--sdg-${d})` }}
            className={cn('h-4 grow', classNames?.bar)}
          />
        );
      })}
    </div>
  );
}

export { SDGBorder };
