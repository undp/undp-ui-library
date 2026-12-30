import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardTag,
  CardTitle,
  Carousel,
  CarouselItem,
} from '@/index';

const IMAGE =
  'https://plus.unsplash.com/premium_photo-1738857914575-3d3b2fb7064e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

const STORIES = [
  { tag: 'Climate', title: 'Preparing cities for extreme heat' },
  { tag: 'Energy', title: 'Solar power for rural clinics' },
  { tag: 'Governance', title: 'More women in local councils' },
  { tag: 'Nature', title: 'Mangroves that protect the coast' },
  { tag: 'Health', title: 'Clean water in schools' },
];

const meta: Meta<typeof Carousel> = {
  title: 'UI/Carousel or Slider',
  component: Carousel,
  subcomponents: { CarouselItem },
  tags: ['autodocs'],
  args: { 'aria-label': 'Stories' },
  render: (args) => (
    <Carousel {...args}>
      {STORIES.map(({ tag, title }) => (
        <CarouselItem key={title}>
          <Card hoverColor={false} className='h-full'>
            <CardHeader>
              <CardTag>{tag}</CardTag>
              <CardImage src={IMAGE} />
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardFooter>
              <Button asChild variant='link' padding='none'>
                <a href='https://www.undp.org/' aria-label={`Read the story: ${title}`}>
                  Read the story
                </a>
              </Button>
            </CardFooter>
          </Card>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a larger `size` for items that people look at one by one, such as quotes. A part of the next one shows that there is more. */
export const LargeItems: Story = {
  args: { 'aria-label': 'Quotes' },
  render: (args) => (
    <Carousel {...args}>
      <CarouselItem size='xl'>
        <Card hoverColor={false} variant='without-image' backgroundColor='surface'>
          <CardHeader>
            <CardTitle>"The trees protect our homes."</CardTitle>
            <CardDescription>A farmer on the coast</CardDescription>
          </CardHeader>
        </Card>
      </CarouselItem>
      <CarouselItem size='xl'>
        <Card hoverColor={false} variant='without-image' backgroundColor='surface'>
          <CardHeader>
            <CardTitle>"Now we can work after dark."</CardTitle>
            <CardDescription>A nurse in a rural clinic</CardDescription>
          </CardHeader>
        </Card>
      </CarouselItem>
    </Carousel>
  ),
};
