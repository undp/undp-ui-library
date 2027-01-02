import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Direction } from 'radix-ui';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { H2, P } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

/**
 * Introduces some highlights, such as projects or tools, with a text on one side and slides on the other.
 *
 * For a row of cards, use `Carousel`. For slides with a chart, use `VizCarousel`.
 *
 * Put a `FeatureShowcaseIntro` and a `FeatureShowcaseCard` in it. They are next to each other in a wide space, and under each other in a small one.
 */
const FeatureShowcase = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('@container flex w-full flex-wrap items-stretch gap-0 bg-surface', className)}
      {...props}
    />
  ),
);
FeatureShowcase.displayName = 'FeatureShowcase';

/** The text side, with a `FeatureShowcaseIntroTitle` and a `FeatureShowcaseIntroBody`. */
const FeatureShowcaseIntro = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        '@5xl:mx-[8.3333%] mx-0 box-border flex @5xl:w-[33.3334%] w-full flex-col justify-center @5xl:p-8 p-6',
        className,
      )}
      {...props}
    />
  ),
);

FeatureShowcaseIntro.displayName = 'FeatureShowcaseIntro';

/** The title. It is an `h2` heading. */
const FeatureShowcaseIntroTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <H2
    ref={ref}
    className={cn('text-left text-content-primary rtl:text-right', className)}
    {...props}
  />
));

FeatureShowcaseIntroTitle.displayName = 'FeatureShowcaseIntroTitle';

/** A short text under the title. */
const FeatureShowcaseIntroBody = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <P
    ref={ref}
    className={cn('text-left text-content-primary rtl:text-right', className)}
    {...props}
  />
));

FeatureShowcaseIntroBody.displayName = 'FeatureShowcaseIntroBody';

/** The slides, with arrows and a tab for each section. It shows nothing without items. For right-to-left, it needs a `ConfigProvider` with `isRtl` around it. */
function FeatureShowcaseCard(props: {
  /**
   * The names of the sections above the text. Use `false` if there is only one section.
   * @default true
   */
  showTabs?: boolean;
  /** Classes for the box around the slides. */
  className?: string;
  /** The slides, in groups. The name of each `section` must be different. */
  sections: {
    /** Name of the group, and the text of its tab. */
    section: string;
    /** The slides of the group. */
    items: {
      /** Address of the image at the top of the slide. */
      headerImage: string;
      /** What the image shows, for screen readers. Leave it out if the image is only decoration. */
      headerImageAlt?: string;
      /**
       * Colour of the line at the bottom of the slide, as a CSS value.
       * @default var(--blue-600)
       */
      stripColor?: string;
      /** What is under the image, such as a title, a text and a link. */
      content: React.ReactNode;
    }[];
  }[];
}) {
  const { showTabs = true, sections, className } = props;
  const direction = Direction.useDirection();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, direction });
  const handlePrev = () => emblaApi?.scrollPrev();
  const handleNext = () => emblaApi?.scrollNext();
  const items = sections.flatMap((group) =>
    group.items.map((item, index) => ({
      ...item,
      index: index + 1,
      section: group.section,
      total: group.items.length,
    })),
  );
  const [hasPrev, setHasPrev] = useState(false);
  const [hasNext, setHasNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const handleSelect = () => {
      setHasPrev(emblaApi.canScrollPrev());
      setHasNext(emblaApi.canScrollNext());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    handleSelect();

    emblaApi.on('select', handleSelect);
    emblaApi.on('reInit', handleSelect);

    return () => {
      emblaApi.off('select', handleSelect);
      emblaApi.off('reInit', handleSelect);
    };
  }, [emblaApi]);

  if (items.length === 0) return null;

  return (
    <div className={cn('flex @5xl:w-1/2 w-full flex-col gap-0', className)}>
      <div className='mx-auto w-full'>
        <div className='relative overflow-hidden' ref={emblaRef}>
          <div className='flex'>
            {items.map((item, itemIndex) => (
              <div
                className='min-w-0 flex-[0_0_100%] border-b-16'
                key={`${item.section}_${item.index}`}
                inert={itemIndex !== selectedIndex}
                style={{ borderColor: item.stripColor || 'var(--blue-600)' }}
              >
                <div className='flex h-full flex-col'>
                  <div className='h-[40vh] w-full overflow-hidden'>
                    <img
                      alt={item.headerImageAlt ?? ''}
                      src={item.headerImage}
                      className='h-full w-full object-cover object-center'
                    />
                  </div>

                  <div
                    className={`box-border w-full grow bg-white @5xl:px-10 px-4 pb-24 ${showTabs ? 'pt-24' : 'pt-10'}`}
                  >
                    <div className='@5xl:w-3/4 w-full'>{item.content}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {showTabs && (
            <div className='absolute top-[40vh] box-border flex w-full justify-between gap-2 @5xl:px-10 px-4 pt-10'>
              <div className='mb-2 flex items-center gap-4 border-stroke border-b-2'>
                {sections.map((section) => (
                  <button
                    type='button'
                    key={section.section}
                    aria-pressed={items[selectedIndex].section === section.section}
                    className={`shrink-0 border-b-2 bg-transparent font-body uppercase ${items[selectedIndex].section === section.section ? 'border-primary' : 'border-stroke'} -mb-0.5 font-bold text-base`}
                    onClick={() =>
                      emblaApi?.scrollTo(
                        items.findIndex((item) => item.section === section.section),
                      )
                    }
                  >
                    {section.section}
                  </button>
                ))}
              </div>
              <div className='@5xl:inline hidden'>
                <P
                  marginBottom='none'
                  size='base'
                  className='-mb-0.5 bg-transparent font-body font-bold uppercase'
                >
                  {items[selectedIndex].index}/{items[selectedIndex].total}
                </P>
              </div>
            </div>
          )}
          <div className='absolute @5xl:right-4 bottom-10 @5xl:left-auto left-4 flex @5xl:w-auto w-[calc(100%-32px)] items-center justify-between'>
            <div className='flex gap-1'>
              <button
                type='button'
                aria-label='Go to previous page'
                onClick={handlePrev}
                disabled={!hasPrev}
                className='rounded-full bg-foreground-soft p-2 text-content-reverse disabled:bg-gray-400 rtl:scale-x-[-1]'
              >
                <ChevronLeft className='h-6 w-6' />
              </button>
              <button
                type='button'
                onClick={handleNext}
                aria-label='Go to next page'
                disabled={!hasNext}
                className='rounded-full bg-foreground-soft p-2 text-content-reverse disabled:bg-gray-400 rtl:scale-x-[-1]'
              >
                <ChevronRight className='h-6 w-6' />
              </button>
            </div>
            <div className='inline @5xl:hidden'>
              <P
                marginBottom='none'
                size='base'
                className='-mb-0.5 bg-transparent font-body font-bold uppercase'
              >
                {items[selectedIndex].index}/{items[selectedIndex].total}
              </P>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export {
  FeatureShowcase,
  FeatureShowcaseCard,
  FeatureShowcaseIntro,
  FeatureShowcaseIntroBody,
  FeatureShowcaseIntroTitle,
};
