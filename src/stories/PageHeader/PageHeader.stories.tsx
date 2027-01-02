import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  H1,
  P,
  PageHeader,
  PageHeaderContent,
  PageHeaderHead,
} from '@/index';

const IMAGE = 'https://design.undp.org/static/media/herooption.6baa1d2d.jpg';

const meta = {
  title: 'UI/Page header',
  component: PageHeader,
  subcomponents: { PageHeaderHead, PageHeaderContent },
  tags: ['autodocs'],
  args: { backgroundImage: IMAGE, hasMinHeight: false },
  render: (args) => (
    <PageHeader {...args}>
      <PageHeaderHead>
        <Breadcrumb variant='reverse'>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href='#home'>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Climate</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </PageHeaderHead>
      <PageHeaderContent>
        <H1>Climate and nature</H1>
        <P>How we work with countries to protect people and the planet.</P>
      </PageHeaderContent>
    </PageHeader>
  ),
} satisfies Meta<typeof PageHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `contentMode='light'` with a light `backgroundColor` for a page without a good image, such as a list of publications. */
export const WithoutImage: Story = {
  args: { backgroundImage: undefined, backgroundColor: 'surface', contentMode: 'light' },
  render: (args) => (
    <PageHeader {...args}>
      <PageHeaderContent>
        <H1>Publications</H1>
        <P>Reports, guides and data from our country offices.</P>
      </PageHeaderContent>
    </PageHeader>
  ),
};

/** Use `variant='secondary'` if the text is hard to read on the image, or if it covers an important part of it. */
export const ImageNextToText: Story = {
  args: { variant: 'secondary', backgroundColor: 'foreground' },
  render: (args) => (
    <PageHeader {...args}>
      <PageHeaderContent>
        <H1>Work with us</H1>
        <P>Find a job or an internship in one of our offices.</P>
        <div>
          <Button>See all jobs</Button>
        </div>
      </PageHeaderContent>
    </PageHeader>
  ),
};
