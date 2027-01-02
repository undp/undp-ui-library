import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  PageWideCard,
  PageWideCardContainer,
  PageWideCardContent,
  PageWideCardDescription,
  PageWideCardFooter,
  PageWideCardHeader,
  PageWideCardImage,
  PageWideCardTag,
  PageWideCardTitle,
} from '@/index';

const IMAGE =
  'https://plus.unsplash.com/premium_photo-1738857914575-3d3b2fb7064e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

const CONTENT = (
  <PageWideCardContent>
    <PageWideCardHeader>
      <PageWideCardTitle>Preparing cities for extreme heat</PageWideCardTitle>
      <PageWideCardDescription>
        How local governments, health workers and residents plan for hotter summers together.
      </PageWideCardDescription>
    </PageWideCardHeader>
    <PageWideCardFooter>
      <Button asChild variant='link' padding='none'>
        <a href='https://www.undp.org/'>Read the story</a>
      </Button>
    </PageWideCardFooter>
  </PageWideCardContent>
);

const meta: Meta<typeof PageWideCard> = {
  title: 'UI/Cards/Full Width',
  component: PageWideCard,
  subcomponents: {
    PageWideCardTag,
    PageWideCardContainer,
    PageWideCardContent,
    PageWideCardHeader,
    PageWideCardTitle,
    PageWideCardDescription,
    PageWideCardFooter,
    PageWideCardImage,
  },
  tags: ['autodocs'],
  render: (args) => (
    <PageWideCard {...args}>
      <PageWideCardTag>Climate</PageWideCardTag>
      <PageWideCardContainer>
        {CONTENT}
        <PageWideCardImage className='h-96' src={IMAGE} />
      </PageWideCardContainer>
    </PageWideCard>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put the image first to show it on the other side, such as for every second card in a list. On phones, the image is above the text in both. */
export const ImageFirst: Story = {
  args: { imageWidth: 'sm' },
  render: (args) => (
    <PageWideCard {...args}>
      <PageWideCardTag>Climate</PageWideCardTag>
      <PageWideCardContainer>
        <PageWideCardImage className='h-96' src={IMAGE} />
        {CONTENT}
      </PageWideCardContainer>
    </PageWideCard>
  ),
};

/** Use `imageWidth='zero'` for an item without a good image. Use `hasBorder={false}` for the first card under a heading that already has a line. */
export const WithoutImage: Story = {
  args: { imageWidth: 'zero', hasBorder: false },
};
