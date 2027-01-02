/** biome-ignore-all lint/a11y/noStaticElementInteractions: For carousel makes sense that outer div is not button but a div */
/** biome-ignore-all lint/a11y/noNoninteractiveTabindex: The carousel needs focus so the arrow keys work */
/** biome-ignore-all lint/a11y/useSemanticElements: The ref type is a div */
import { cva, type VariantProps } from 'class-variance-authority';
import useEmblaCarousel from 'embla-carousel-react';
import { Direction } from 'radix-ui';
import React, { useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const ARROW_RIGHT =
  'url(https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/arrow-right.svg)';
const ARROW_LEFT =
  'url(https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/arrow-left.svg)';

const INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"]';

interface CarouselPropsType extends React.HTMLAttributes<HTMLDivElement> {
  /** The line under the slides that shows how far people are. */
  showScroll?: boolean;
}
/**
 * Shows a row of cards that people can move sideways, by dragging, with the arrow keys or with a click on the left or right half.
 *
 * If people need to see all the cards, use a `Grid`. For slides with a chart, use `VizCarousel`.
 *
 * Put `CarouselItem` parts in it. Give it an `aria-label` that says what is in it. For right-to-left, it needs a `ConfigProvider` with `isRtl` around it.
 */
const Carousel = React.forwardRef<HTMLDivElement, CarouselPropsType>(
  ({ className, showScroll = true, children, ...props }, ref) => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const direction = Direction.useDirection();
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', direction });
    const [cursor, setCursor] = React.useState(
      'url(https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/arrow-right.svg)',
    );
    const handleScroll = useCallback(() => {
      if (!emblaApi) return;

      setScrollProgress(emblaApi.scrollProgress());
    }, [emblaApi]);

    useEffect(() => {
      if (!emblaApi) return;
      handleScroll();
      emblaApi.on('reInit', handleScroll).on('scroll', handleScroll);
      return () => {
        emblaApi.off('reInit', handleScroll).off('scroll', handleScroll);
      };
    }, [emblaApi, handleScroll]);

    const isRightHalf = (event: React.MouseEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      return event.clientX > rect.left + rect.width / 2;
    };
    const noOfSlides = emblaApi?.scrollSnapList().length ?? 1;
    return (
      <>
        <div
          ref={emblaRef}
          role='region'
          aria-roledescription='carousel'
          aria-label='Carousel'
          tabIndex={0}
          className={cn(
            'mr-auto mb-0 ml-auto flex w-full overflow-x-hidden focus-visible:outline-2 focus-visible:outline-foreground',
            className,
          )}
          {...props}
          onKeyDown={(event) => {
            props.onKeyDown?.(event);
            if (event.target !== event.currentTarget) return;
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            if ((event.key === 'ArrowRight') === (direction === 'ltr')) emblaApi?.scrollNext();
            else emblaApi?.scrollPrev();
          }}
          onClick={(event) => {
            props.onClick?.(event);
            if (!emblaApi) return;
            if ((event.target as HTMLElement).closest(INTERACTIVE)) return;
            if (isRightHalf(event) === (direction === 'ltr')) emblaApi.scrollNext();
            else emblaApi.scrollPrev();
          }}
          onMouseMove={(event) => {
            props.onMouseMove?.(event);
            setCursor(isRightHalf(event) ? ARROW_RIGHT : ARROW_LEFT);
          }}
        >
          <div
            ref={ref}
            className='flex w-full touch-pan-y items-stretch gap-4'
            style={{ cursor: `${cursor}, auto` }}
          >
            {children}
          </div>
        </div>
        {showScroll && (
          <div className='relative mt-4 h-2 w-full overflow-hidden'>
            <div className='mt-0.75 h-0.5 w-full bg-foreground-soft' />
            <div
              className='absolute top-0 h-full bg-foreground'
              style={{
                width: `${100 / noOfSlides}%`,
                insetInlineStart: `${Math.max(0, Math.min(1, scrollProgress)) * (100 - 100 / noOfSlides)}%`,
              }}
            />
          </div>
        )}
      </>
    );
  },
);
Carousel.displayName = 'Carousel';

const cardVariants = cva('shrink-0 min-w-80 shrink-0 grow-0', {
  variants: {
    /**
     * Width of the slide, as a part of the carousel. It is never smaller than 320px.
     * @default sm
     */
    size: {
      xs: 'basis-1/4',
      sm: 'basis-1/3',
      base: 'basis-1/2',
      lg: 'basis-2/3',
      xl: 'basis-[calc(100%-80px)]',
      full: 'basis-full',
    },
  },
  defaultVariants: { size: 'sm' },
});
/** One slide, such as a card. */
const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>
>(({ className, size, ...props }, ref) => (
  <div ref={ref} className={cn(cardVariants({ size }), className)} {...props} />
));
CarouselItem.displayName = 'CarouselItem';

export { Carousel, CarouselItem };
