import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner, BannerBody, BannerBodyContent, BannerBodySidebar, Button, H3, P } from '@/index';

const meta = {
  title: 'UI/Banner',
  component: Banner,
  subcomponents: { BannerBody, BannerBodySidebar, BannerBodyContent },
  tags: ['autodocs'],
  render: (args) => (
    <Banner {...args}>
      <BannerBody>
        <BannerBodySidebar>
          <H3>About the project</H3>
        </BannerBodySidebar>
        <BannerBodyContent>
          <P>
            Fishing communities plant mangroves along the coast. The trees protect their homes
            against storms, and give fish a place to grow.
          </P>
        </BannerBodyContent>
      </BannerBody>
    </Banner>
  ),
} satisfies Meta<typeof Banner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a `backgroundColor` and a button to ask people to do something, such as to sign up. */
export const WithButton: Story = {
  args: { backgroundColor: 'primary', sidebarWidth: 'lg' },
  render: (args) => (
    <Banner {...args}>
      <BannerBody>
        <BannerBodySidebar>
          <H3>News from the country office</H3>
        </BannerBodySidebar>
        <BannerBodyContent>
          <P>Get an email each month with stories, jobs and events.</P>
          <Button asChild variant='link-reverse' padding='none' color='background'>
            <a href='https://www.undp.org/'>Sign up</a>
          </Button>
        </BannerBodyContent>
      </BannerBody>
    </Banner>
  ),
};

/** Use `bodyMaxWidth` so that the text lines up with the rest of the page on a wide screen, while the background still takes the full width. */
export const LimitedWidth: Story = {
  args: { backgroundColor: 'surface', bodyMaxWidth: 'xs', bodyGap: '3xl' },
};
