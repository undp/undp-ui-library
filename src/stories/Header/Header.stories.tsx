import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  Header,
  HeaderActions,
  HeaderLogoUnit,
  HeaderMainNavUnit,
  HeaderMenuDropdown,
  HeaderMenuLink,
  HeaderMenuUnit,
  LanguageSwitcher,
} from '@/index';

const meta = {
  title: 'UI/Header',
  component: Header,
  subcomponents: {
    HeaderLogoUnit,
    HeaderMainNavUnit,
    HeaderMenuUnit,
    HeaderMenuLink,
    HeaderMenuDropdown,
    HeaderActions,
  },
  tags: ['autodocs'],
  render: (args) => (
    <Header {...args}>
      <HeaderLogoUnit hyperlink='#home' siteName='Data Futures Exchange' siteSubName='UNDP' />
      <HeaderMainNavUnit>
        <HeaderMenuUnit>
          <HeaderMenuLink href='#about'>About</HeaderMenuLink>
          <HeaderMenuLink href='#data'>Data</HeaderMenuLink>
          <HeaderMenuDropdown
            label='Topics'
            items={[
              { label: 'Climate', href: '#climate' },
              { label: 'Energy', href: '#energy' },
              { label: 'Governance', href: '#governance' },
            ]}
          />
        </HeaderMenuUnit>
        <HeaderActions>
          <Button>Log in</Button>
        </HeaderActions>
      </HeaderMainNavUnit>
    </Header>
  ),
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `align='end'` for a short menu, and put a `LanguageSwitcher` in the actions of a site in more than one language. */
export const WithLanguages: Story = {
  render: (args) => (
    <Header {...args}>
      <HeaderLogoUnit hyperlink='#home' siteName='Climate Promise' siteSubName='UNDP' />
      <HeaderMainNavUnit>
        <HeaderMenuUnit align='end'>
          <HeaderMenuLink href='#news'>News</HeaderMenuLink>
          <HeaderMenuLink href='#contact'>Contact</HeaderMenuLink>
        </HeaderMenuUnit>
        <HeaderActions>
          <LanguageSwitcher
            defaultValue='en'
            options={[
              { id: 'en', label: 'English' },
              { id: 'fr', label: 'Français' },
              { id: 'es', label: 'Español' },
            ]}
          />
        </HeaderActions>
      </HeaderMainNavUnit>
    </Header>
  ),
};

/** Use only a `HeaderLogoUnit` for a site with one page, such as a dashboard. */
export const WithoutMenu: Story = {
  render: (args) => (
    <Header {...args}>
      <HeaderLogoUnit hyperlink='#home' siteName='Energy dashboard' />
    </Header>
  ),
};
