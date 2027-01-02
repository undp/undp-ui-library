import { cva, type VariantProps } from 'class-variance-authority';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from 'lucide-react';
import { Direction } from 'radix-ui';
import {
  type CSSProperties,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { P } from './typography';

const cardVariants = cva('flex box-border justify-between', {
  variants: {
    /**
     * Width of the chart. The text next to it gets the rest. `full` puts the chart under the text.
     * @default base
     */
    vizWidth: {
      xs: 'w-3/4 flex-col pr-0 @2xl:pr-2 rtl:pr-0 @2xl:rtl:pl-2 rtl:pl-0 gap-4 min-w-60 grow pb-8 @2xl:pb-4',
      sm: 'w-2/3 flex-col pr-0 @2xl:pr-2 rtl:pr-0 @2xl:rtl:pl-2 rtl:pl-0 gap-4 min-w-60 grow pb-8 @2xl:pb-4',
      base: 'w-1/2 flex-col pr-0 @2xl:pr-2 rtl:pr-0 @2xl:rtl:pl-2 rtl:pl-0 gap-4 min-w-60 grow pb-8 @2xl:pb-4',
      lg: 'w-1/3 flex-col pr-0 @2xl:pr-2 rtl:pr-0 @2xl:rtl:pl-2 rtl:pl-0 gap-4 min-w-60 grow pb-8 @2xl:pb-4',
      xl: 'w-1/4 flex-col pr-0 @2xl:pr-2 rtl:pr-0 @2xl:rtl:pl-2 rtl:pl-0 gap-4 min-w-60 grow pb-8 @2xl:pb-4',
      full: 'w-full shrink-0 items-start gap-x-8 gap-y-4 mb-4 flex-wrap @2xl:flex-nowrap',
    },
  },
  defaultVariants: { vizWidth: 'base' },
});

const vizContainerVariants = cva('flex box-border grow shrink-0', {
  variants: {
    vizWidth: {
      xs: 'w-1/4 pl-0 @2xl:pl-2 rtl:pr-0 rtl:pl-0 @2xl:rtl:pr-2 min-w-60 pb-0 @2xl:pb-4',
      sm: 'w-1/3 pl-0 @2xl:pl-2 rtl:pr-0 rtl:pl-0 @2xl:rtl:pr-2 min-w-60 pb-0 @2xl:pb-4',
      base: 'w-1/2 pl-0 @2xl:pl-2 rtl:pr-0 rtl:pl-0 @2xl:rtl:pr-2 min-w-60 pb-0 @2xl:pb-4',
      lg: 'w-2/3 pl-0 @2xl:pl-2 rtl:pr-0 rtl:pl-0 @2xl:rtl:pr-2 min-w-60 pb-0 @2xl:pb-4',
      xl: 'w-3/4 pl-0 @2xl:pl-2 rtl:pr-0 rtl:pl-0 @2xl:rtl:pr-2 min-w-60 pb-0 @2xl:pb-4',
      full: 'w-full',
    },
  },
  defaultVariants: { vizWidth: 'base' },
});

interface VizCarouselPropsType
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /** The slides, in order. */
  slides: {
    /** The text, such as a title and a short explanation. */
    content: ReactNode;
    /** The chart, map or image. */
    viz: ReactNode;
  }[];
  /** Shows which slide people are at, such as 1 / 3. */
  showSlideNo?: boolean;
  /** Goes to the next slide on its own every 4 seconds, or after the number of milliseconds you give. It stops while the mouse is on it, and people also get a pause button. */
  autoScroll?: boolean | number;
  /** Use `rtl` on a page in a right-to-left language. You don't need it inside a `ConfigProvider` with `isRtl`. */
  direction?: 'ltr' | 'rtl';
  /** Classes for the parts: `content` for the text side, `viz` for the chart side, `arrowButton` for the two buttons and `arrows` for their icons, `playPauseButton` for the pause button and `playPauseIcon` for its icon. */
  classNames?: {
    content?: string;
    viz?: string;
    arrowButton?: string;
    arrows?: string;
    playPauseButton?: string;
    playPauseIcon?: string;
  };
  /** Styles for the same parts as `classNames`. */
  styles?: {
    content?: CSSProperties;
    viz?: CSSProperties;
    arrowButton?: CSSProperties;
    arrows?: CSSProperties;
    playPauseButton?: CSSProperties;
    playPauseIcon?: CSSProperties;
  };
  /** The line under the slides that shows how far people are. */
  showScroll?: boolean;
}

/**
 * Tells a story with charts or maps, one slide at a time, with a text next to each chart.
 *
 * For a row of cards, use `Carousel`. For one chart with settings, use `VisualizationWidget`.
 *
 * Give it a `slides` array. Each slide has its own text and chart, and the buttons are under the text. Only the slide that people see can be reached with the keyboard or a screen reader.
 */
const VizCarousel = forwardRef<HTMLDivElement, VizCarouselPropsType>(
  (
    {
      className,
      vizWidth,
      slides,
      styles,
      showScroll = true,
      classNames,
      showSlideNo = true,
      autoScroll = false,
      direction: directionProp,
      ...props
    },
    ref,
  ) => {
    const direction = Direction.useDirection(directionProp);
    const delay = typeof autoScroll === 'number' ? autoScroll : 4000;
    const [isPaused, setIsPaused] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    const plugins = useMemo(
      () =>
        autoScroll
          ? [
              Autoplay({
                delay,
                playOnInit: true,
                stopOnInteraction: false,
                stopOnMouseEnter: false,
                stopOnFocusIn: false,
              }),
            ]
          : [],
      [autoScroll, delay],
    );

    const [emblaRef, emblaApi] = useEmblaCarousel(
      {
        align: 'start',
        direction,
        watchDrag: (_api, event) => !(event.target as Element | null)?.closest('button'),
      },
      plugins,
    );
    const [selected, setSelected] = useState(0);
    const [hasPrev, setHasPrev] = useState(false);
    const [hasNext, setHasNext] = useState(false);
    const focusedButton = useRef<string>(undefined);

    const handleSelect = useCallback(() => {
      if (!emblaApi) return;
      const focused = document.activeElement;
      focusedButton.current = emblaApi.containerNode().contains(focused)
        ? (focused?.getAttribute('data-button') ?? 'next')
        : undefined;
      setSelected(emblaApi.selectedScrollSnap());
      setHasPrev(emblaApi.canScrollPrev());
      setHasNext(emblaApi.canScrollNext());
    }, [emblaApi]);
    const handleScroll = useCallback(() => {
      if (!emblaApi) return;

      setScrollProgress(emblaApi.scrollProgress());
    }, [emblaApi]);

    useEffect(() => {
      if (!emblaApi) return;
      handleSelect();
      emblaApi.on('select', handleSelect).on('reInit', handleSelect).on('scroll', handleScroll);
      return () => {
        emblaApi
          .off('select', handleSelect)
          .off('reInit', handleSelect)
          .off('scroll', handleScroll);
      };
    }, [emblaApi, handleSelect, handleScroll]);

    useEffect(() => {
      const slide = emblaApi?.slideNodes()[selected];
      if (!slide || !focusedButton.current) return;
      const button =
        slide.querySelector<HTMLElement>(`[data-button=${focusedButton.current}]:not(:disabled)`) ??
        slide.querySelector<HTMLElement>('[data-button]:not(:disabled)');
      focusedButton.current = undefined;
      button?.focus({ preventScroll: true });
    }, [emblaApi, selected]);

    const autoPlay = () => emblaApi?.plugins().autoplay;

    const handleTogglePlay = () => {
      const autoPlayTemp = autoPlay();
      if (!autoPlayTemp) return;
      if (isPaused) {
        autoPlayTemp.play();
        setIsPaused(false);
      } else {
        autoPlayTemp.stop();
        setIsPaused(true);
      }
    };
    const noOfSlides = emblaApi?.scrollSnapList().length ?? slides.length;
    return (
      <div ref={ref} className='@container w-full'>
        {/** biome-ignore lint/a11y/noStaticElementInteractions: This is just to pause the scrolling on hover of the whole carousel*/}
        <div
          ref={emblaRef}
          className={cn('mr-auto mb-0 ml-auto w-full overflow-hidden', className)}
          {...props}
          onMouseEnter={(event) => {
            props.onMouseEnter?.(event);
            if (autoScroll) autoPlay()?.stop();
          }}
          onMouseLeave={(event) => {
            props.onMouseLeave?.(event);
            if (autoScroll && !isPaused) autoPlay()?.play();
          }}
        >
          <div className='flex gap-6'>
            {slides.map((slide, slideIndex) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: order doesn't matter here
                key={`slide_no_${slideIndex}`}
                inert={slideIndex !== selected}
                className={`box-border flex min-w-0 shrink-0 grow-0 basis-full flex-wrap ${vizWidth === 'full' ? 'flex-col items-start' : 'flex-row items-stretch'}`}
              >
                <div
                  style={styles?.content}
                  className={cn(cardVariants({ vizWidth }), classNames?.content)}
                >
                  <div className='min-w-60 grow sm:grow-0'>{slide.content}</div>
                  <div className={`flex ${showSlideNo ? 'gap-2' : 'gap-3'} shrink-0 items-center`}>
                    <button
                      style={styles?.arrowButton}
                      type='button'
                      data-button='prev'
                      disabled={!hasPrev}
                      aria-label='Previous slide'
                      className={cn(
                        'flex @3xl:h-12 h-9 @3xl:w-12 w-9 items-center justify-center rounded-full border-0 bg-foreground pr-1 rtl:rotate-180',
                        hasPrev
                          ? 'cursor-pointer hover:bg-foreground-soft'
                          : 'cursor-not-allowed bg-gray-400',
                        classNames?.arrowButton,
                      )}
                      onClick={() => emblaApi?.scrollPrev()}
                    >
                      <ChevronLeft
                        style={styles?.arrows}
                        className={cn('h-6 w-6 text-content-reverse', classNames?.arrows)}
                      />
                    </button>
                    {showSlideNo ? (
                      <P marginBottom='none' className='shrink-0 px-2!'>
                        {selected + 1} / {slides.length}
                      </P>
                    ) : null}
                    <button
                      style={styles?.arrowButton}
                      type='button'
                      data-button='next'
                      disabled={!hasNext}
                      aria-label='Next slide'
                      className={cn(
                        'flex @3xl:h-12 h-9 @3xl:w-12 w-9 items-center justify-center rounded-full border-0 bg-foreground pl-1 rtl:rotate-180',
                        hasNext
                          ? 'cursor-pointer hover:bg-foreground-soft'
                          : 'cursor-not-allowed bg-gray-400',
                        classNames?.arrowButton,
                      )}
                      onClick={() => emblaApi?.scrollNext()}
                    >
                      <ChevronRight
                        style={styles?.arrows}
                        className={cn('h-6 w-6 text-content-reverse', classNames?.arrows)}
                      />
                    </button>
                    {autoScroll ? (
                      <button
                        type='button'
                        data-button='play'
                        aria-label={isPaused ? 'Play' : 'Pause'}
                        style={styles?.playPauseButton}
                        className={cn(
                          'flex @3xl:h-12 h-9 @3xl:w-12 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-stroke-2xl bg-transparent hover:bg-surface-hover',
                          classNames?.playPauseButton,
                        )}
                        onClick={handleTogglePlay}
                      >
                        {isPaused ? (
                          <PlayIcon
                            style={styles?.playPauseIcon}
                            strokeWidth={2}
                            className={cn(
                              'h-6 w-6 text-content-primary',
                              classNames?.playPauseIcon,
                            )}
                          />
                        ) : (
                          <PauseIcon
                            strokeWidth={2}
                            style={styles?.playPauseIcon}
                            className={cn(
                              'h-6 w-6 text-content-primary',
                              classNames?.playPauseIcon,
                            )}
                          />
                        )}
                      </button>
                    ) : null}
                  </div>
                </div>
                <div
                  style={styles?.viz}
                  className={cn(vizContainerVariants({ vizWidth }), classNames?.viz)}
                >
                  {slide.viz}
                </div>
              </div>
            ))}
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
      </div>
    );
  },
);
VizCarousel.displayName = 'VizCarousel';

export { VizCarousel };
