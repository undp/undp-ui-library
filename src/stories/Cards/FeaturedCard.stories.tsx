import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  FeaturedCard,
  FeaturedCardDescription,
  FeaturedCardFooter,
  FeaturedCardTag,
  FeaturedCardTitle,
} from '@/index';

const meta: Meta<typeof FeaturedCard> = {
  title: 'UI/Cards/Featured Card',
  component: FeaturedCard,
  subcomponents: {
    FeaturedCardTag,
    FeaturedCardTitle,
    FeaturedCardDescription,
    FeaturedCardFooter,
  },
  tags: ['autodocs'],
  args: { size: 'base', hasHoverColor: false },
  render: (args) => (
    <FeaturedCard {...args}>
      <FeaturedCardTag>Report</FeaturedCardTag>
      <FeaturedCardTitle>Clean energy in small island states</FeaturedCardTitle>
      <FeaturedCardDescription>
        What island communities learned while they moved from diesel to solar power.
      </FeaturedCardDescription>
      <FeaturedCardFooter>
        <Button asChild variant='link' padding='none'>
          <a href='https://www.undp.org/'>Read the report</a>
        </Button>
      </FeaturedCardFooter>
    </FeaturedCard>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a dark `backgroundColor` for the most important item on the page. Buttons in it need a light variant, such as `link-reverse`. */
export const BackgroundColor: Story = {
  args: { backgroundColor: 'primary' },
  render: (args) => (
    <FeaturedCard {...args}>
      <FeaturedCardTag>Campaign</FeaturedCardTag>
      <FeaturedCardTitle>Your ideas for greener cities</FeaturedCardTitle>
      <FeaturedCardDescription>Send your project before the end of May.</FeaturedCardDescription>
      <FeaturedCardFooter>
        <Button asChild variant='link-reverse' padding='none' color='background'>
          <a href='https://www.undp.org/'>Send a project</a>
        </Button>
      </FeaturedCardFooter>
    </FeaturedCard>
  ),
};

/** Use `bgImage` when the whole card is a link. Keep `hasHoverColor` on, so that the image gets its colours when people hover over it. */
export const ImageAsLink: Story = {
  render: () => (
    <a href='https://www.undp.org/' className='block w-1/2'>
      <FeaturedCard bgImage='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800'>
        <FeaturedCardTag>Nature</FeaturedCardTag>
        <FeaturedCardTitle>Protecting land together</FeaturedCardTitle>
        <FeaturedCardDescription>
          How communities look after the places where they live.
        </FeaturedCardDescription>
      </FeaturedCard>
    </a>
  ),
};
