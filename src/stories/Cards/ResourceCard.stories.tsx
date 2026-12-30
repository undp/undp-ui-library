import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Grid,
  ResourceCard,
  ResourceCardContent,
  ResourceCardDescription,
  ResourceCardFooter,
  ResourceCardImage,
  ResourceCardTitle,
} from '@/index';

const IMAGE = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800';

const meta: Meta<typeof ResourceCard> = {
  title: 'UI/Cards/Resource Card',
  component: ResourceCard,
  subcomponents: {
    ResourceCardImage,
    ResourceCardContent,
    ResourceCardTitle,
    ResourceCardDescription,
    ResourceCardFooter,
  },
  tags: ['autodocs'],
  args: { href: 'https://www.undp.org/publications', className: 'max-w-sm' },
  render: (args) => (
    <ResourceCard {...args}>
      <ResourceCardImage imageSrc={IMAGE} />
      <ResourceCardContent>
        <ResourceCardTitle>Building resilient communities</ResourceCardTitle>
        <ResourceCardDescription>
          A guide for local governments that plan for floods and droughts.
        </ResourceCardDescription>
      </ResourceCardContent>
    </ResourceCard>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const RESOURCES = [
  { title: 'Building resilient communities', footer: 'PDF, English' },
  { title: 'Energy for rural clinics', footer: 'PDF, English and French' },
  { title: 'Women in local councils', footer: 'PDF, Spanish' },
];

/** Use a `Grid` for a list of publications, and the `ResourceCardFooter` for the file type and the languages. */
export const InGrid: Story = {
  render: () => (
    <Grid>
      {RESOURCES.map(({ title, footer }) => (
        <ResourceCard key={title} href='https://www.undp.org/publications'>
          <ResourceCardImage imageSrc={IMAGE} />
          <ResourceCardContent>
            <ResourceCardTitle>{title}</ResourceCardTitle>
          </ResourceCardContent>
          <ResourceCardFooter className='px-6 pb-6'>{footer}</ResourceCardFooter>
        </ResourceCard>
      ))}
    </Grid>
  ),
};

/** Use `landscape` for slides and `square` for posters, so that less of the cover gets cut off. */
export const Landscape: Story = {
  render: (args) => (
    <ResourceCard {...args}>
      <ResourceCardImage imageSrc={IMAGE} aspectRatio='landscape' />
      <ResourceCardContent>
        <ResourceCardTitle>Training slides: planning for droughts</ResourceCardTitle>
      </ResourceCardContent>
    </ResourceCard>
  ),
};
