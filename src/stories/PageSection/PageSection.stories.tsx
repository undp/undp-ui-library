import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardDescription, CardHeader, CardTitle, Grid, H2, P, PageSection } from '@/index';

const meta: Meta<typeof PageSection> = {
  title: 'Components/Page Section',
  component: PageSection,
  tags: ['autodocs'],
  render: (args) => (
    <PageSection {...args}>
      <H2>Our approach</H2>
      <P marginBottom='none'>
        We work with governments, businesses and communities to find solutions that last.
      </P>
    </PageSection>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const TOPICS = [
  { title: 'Climate', description: 'Plans for hotter summers and stronger storms.' },
  { title: 'Energy', description: 'Solar power for clinics, schools and homes.' },
  { title: 'Governance', description: 'Support for fair and open elections.' },
];

/** Use a different `backgroundColor` for every second section, so that people see where a new part starts. */
export const MoreSections: Story = {
  render: () => (
    <>
      <PageSection>
        <H2>Our approach</H2>
        <P marginBottom='none'>
          We work with governments, businesses and communities to find solutions that last.
        </P>
      </PageSection>
      <PageSection backgroundColor='surface'>
        <H2>Topics</H2>
        <Grid>
          {TOPICS.map(({ title, description }) => (
            <Card key={title} hasHoverColor={false}>
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </Grid>
      </PageSection>
    </>
  ),
};

/** Use `classNames.container` to make the content narrower, such as for a page with a lot of text. */
export const NarrowContent: Story = {
  args: { backgroundColor: 'surface', classNames: { container: 'max-w-3xl' } },
};
