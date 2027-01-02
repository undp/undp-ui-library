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
  Grid,
} from '@/index';

const IMAGE =
  'https://plus.unsplash.com/premium_photo-1738857914575-3d3b2fb7064e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

const meta: Meta<typeof Card> = {
  title: 'UI/Cards/Basic',
  component: Card,
  subcomponents: { CardHeader, CardTag, CardImage, CardTitle, CardDescription, CardFooter },
  tags: ['autodocs'],
  argTypes: { asChild: { control: false } },
  args: { hasHoverColor: false },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTag>Climate</CardTag>
        <CardImage src={IMAGE} />
        <CardTitle>Preparing cities for extreme heat</CardTitle>
        <CardDescription>
          How local governments, health workers and residents plan for hotter summers together.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button asChild variant='link' padding='none'>
          <a href='https://www.undp.org/'>Read the story</a>
        </Button>
      </CardFooter>
    </Card>
  ),
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {};

/** Leave out `CardImage` for items that have no good image. The title then sits close to the tag. */
export const WithoutImage: Story = {
  render: () => (
    <Card hasHoverColor={false} size='base'>
      <CardHeader>
        <CardTag>Job</CardTag>
        <CardTitle>Programme analyst, Nairobi</CardTitle>
        <CardDescription>Support the energy projects of the country office.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button variant='outline'>Apply</Button>
        <Button variant='text'>Save for later</Button>
      </CardFooter>
    </Card>
  ),
};

const STORIES = [
  {
    tag: 'Climate',
    title: 'Preparing cities for extreme heat',
    description: 'How local governments and residents plan for hotter summers together.',
  },
  {
    tag: 'Energy',
    title: 'Solar power for rural clinics',
    description:
      'With reliable electricity, health workers can keep vaccines cold, use medical equipment and treat patients after dark.',
  },
  {
    tag: 'Governance',
    title: 'More women in local councils',
    description: 'Training and mentoring for first-time candidates.',
  },
];

/** Use a `Grid` for a list of cards. The cards in a row get the same height, with the links at the bottom. */
export const InGrid: Story = {
  render: () => (
    <Grid>
      {STORIES.map(({ tag, title, description }) => (
        <Card key={title} hasHoverColor={false}>
          <CardHeader>
            <CardTag>{tag}</CardTag>
            <CardImage src={IMAGE} />
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild variant='link' padding='none'>
              <a href='https://www.undp.org/' aria-label={`Read the story: ${title}`}>
                Read the story
              </a>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </Grid>
  ),
};

/** Use `backgroundColor` to show what a card belongs to, such as one of the SDGs. The text gets a colour that goes with it. */
export const BackgroundColor: Story = {
  render: () => (
    <Card hasHoverColor={false} backgroundColor='sdg-16' size='base'>
      <CardHeader>
        <CardTag>SDG 16</CardTag>
        <CardTitle>Peace, justice and strong institutions</CardTitle>
        <CardDescription>
          Projects that help people take part in decisions and get access to justice.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button asChild variant='link-reverse' padding='none' color='background'>
          <a href='https://www.undp.org/'>See the projects</a>
        </Button>
      </CardFooter>
    </Card>
  ),
};

/** Use `asChild` with a link inside to make the whole card one link. Keep `hasHoverColor` on, so that people see that they can click anywhere on it. */
export const WholeCardIsLink: Story = {
  render: () => (
    <Card asChild size='base'>
      <a href='https://www.undp.org/'>
        <CardHeader>
          <CardTag>Climate</CardTag>
          <CardImage src={IMAGE} />
          <CardTitle>Preparing cities for extreme heat</CardTitle>
          <CardDescription>
            How local governments and residents plan for hotter summers together.
          </CardDescription>
        </CardHeader>
      </a>
    </Card>
  ),
};
