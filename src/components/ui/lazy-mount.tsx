import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Skeleton } from './skeleton';

type LazyMountPropsType = Omit<ComponentProps<'div'>, 'ref'> & {
  /** What people see until the content loads. Give it the same height as the content, or the page jumps. */
  placeholder?: React.ReactNode;
  /** How far from the screen the content starts to load: a number of pixels, or a value such as `10%`. */
  offset?: number | string;
};
/**
 * Loads its content when people scroll near it, such as a chart or a map that is low on the page.
 *
 * For a grey block without this behaviour, use `Skeleton`.
 *
 * The content stays on the page after that. It is as large as its parent, so give the parent or this component a height.
 */
function LazyMount({
  children,
  placeholder = <Skeleton />,
  offset = 300,
  className,
  ...props
}: LazyMountPropsType) {
  const ref = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const rootMargin = typeof offset === 'number' ? `${offset}px` : offset;

  useEffect(() => {
    const element = ref.current;
    if (!element || isMounted) return;
    if (!('IntersectionObserver' in window)) {
      setIsMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isMounted, rootMargin]);

  return (
    <div {...props} ref={ref} className={cn('h-full w-full', className)}>
      {isMounted ? children : placeholder}
    </div>
  );
}

export { LazyMount };
