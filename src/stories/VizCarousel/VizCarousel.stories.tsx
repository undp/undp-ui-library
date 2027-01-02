import type { Meta, StoryObj } from '@storybook/react-vite';
import { H4, P, VizCarousel } from '@/index';

const chart = (bars: number[]) => (
  <div aria-hidden='true' className='flex h-80 w-full items-end gap-4 bg-surface p-6'>
    {bars.map((height) => (
      <div key={height} className='flex-1 bg-primary' style={{ height: `${height}%` }} />
    ))}
  </div>
);

const meta: Meta<typeof VizCarousel> = {
  title: 'UI/Viz Slider or Carousel',
  component: VizCarousel,
  tags: ['autodocs'],
  argTypes: { slides: { control: false }, autoScroll: { control: 'number' } },
  args: {
    slides: [
      {
        content: (
          <>
            <H4>Example: more homes get power</H4>
            <P>The number of homes with solar power goes up each year.</P>
          </>
        ),
        viz: chart([20, 35, 55, 80]),
      },
      {
        content: (
          <>
            <H4>Example: people pay less</H4>
            <P>The price of energy goes down after the first year.</P>
          </>
        ),
        viz: chart([90, 70, 45, 30]),
      },
      {
        content: (
          <>
            <H4>Example: clinics stay open longer</H4>
            <P>Health workers can treat more people after dark.</P>
          </>
        ),
        viz: chart([40, 45, 70, 75]),
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a wide `vizWidth` for charts with a lot of detail. With `full`, the chart is under the text. */
export const WideChart: Story = {
  args: { vizWidth: 'full' },
};

/** Use `autoScroll` only for slides that people read fast, such as on a screen at an event. */
export const AutoScroll: Story = {
  args: { autoScroll: 8000, showSlideNo: false },
};
