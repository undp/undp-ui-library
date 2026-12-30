import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  FeatureShowcase,
  FeatureShowcaseCard,
  FeatureShowcaseIntro,
  FeatureShowcaseIntroBody,
  FeatureShowcaseIntroTitle,
  H3,
  P,
} from '@/index';

const TOOLS = [
  {
    headerImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    content: (
      <>
        <H3>Data portal</H3>
        <P>Compare countries with maps and charts.</P>
      </>
    ),
  },
  {
    headerImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
    stripColor: 'var(--green-600)',
    content: (
      <>
        <H3>Library</H3>
        <P>Find reports and guides from all our offices.</P>
      </>
    ),
  },
];

const STORIES = [
  {
    headerImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
    stripColor: 'var(--red-600)',
    content: (
      <>
        <H3>Young people plan their city</H3>
        <P>Students and the local government design new parks together.</P>
      </>
    ),
  },
];

const meta = {
  title: 'UI/Feature showcase',
  component: FeatureShowcase,
  subcomponents: {
    FeatureShowcaseIntro,
    FeatureShowcaseIntroTitle,
    FeatureShowcaseIntroBody,
    FeatureShowcaseCard,
  },
  tags: ['autodocs'],
  render: (args) => (
    <FeatureShowcase {...args}>
      <FeatureShowcaseIntro>
        <FeatureShowcaseIntroTitle>What we offer</FeatureShowcaseIntroTitle>
        <FeatureShowcaseIntroBody>
          Tools and stories that help you with your own project.
        </FeatureShowcaseIntroBody>
      </FeatureShowcaseIntro>
      <FeatureShowcaseCard
        sections={[
          { section: 'Tools', items: TOOLS },
          { section: 'Stories', items: STORIES },
        ]}
      />
    </FeatureShowcase>
  ),
} satisfies Meta<typeof FeatureShowcase>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `showTabs={false}` if all the slides belong to one group. */
export const OneSection: Story = {
  render: (args) => (
    <FeatureShowcase {...args}>
      <FeatureShowcaseIntro>
        <FeatureShowcaseIntroTitle>Tools</FeatureShowcaseIntroTitle>
        <FeatureShowcaseIntroBody>Free for everyone, in many languages.</FeatureShowcaseIntroBody>
      </FeatureShowcaseIntro>
      <FeatureShowcaseCard showTabs={false} sections={[{ section: 'Tools', items: TOOLS }]} />
    </FeatureShowcase>
  ),
};
