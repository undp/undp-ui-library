import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Footer,
  FooterContent,
  FooterCopyrightUnit,
  FooterLogoUnit,
  FooterMainNavUnit,
  FooterSocialMediaIconUnit,
} from '@/index';

const COLUMNS = [
  { title: 'About', links: ['Our work', 'Our team', 'Jobs'] },
  { title: 'Data', links: ['Countries', 'Indicators', 'Sources'] },
  { title: 'News', links: ['Stories', 'Events', 'Press'] },
];

const LINK = 'text-content-reverse hover:opacity-70';

const meta = {
  title: 'UI/Footer',
  component: Footer,
  subcomponents: {
    FooterContent,
    FooterLogoUnit,
    FooterMainNavUnit,
    FooterCopyrightUnit,
    FooterSocialMediaIconUnit,
  },
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: {
    children: (
      <FooterContent>
        <FooterLogoUnit>
          <FooterSocialMediaIconUnit
            socialMediaLinks={[
              { socialMedia: 'linkedin' },
              { socialMedia: 'instagram' },
              { socialMedia: 'youtube' },
            ]}
          />
        </FooterLogoUnit>
        <FooterMainNavUnit className='flex flex-wrap gap-8'>
          <a href='#about' className={LINK}>
            About
          </a>
          <a href='#data' className={LINK}>
            Data
          </a>
          <a href='#contact' className={LINK}>
            Contact
          </a>
        </FooterMainNavUnit>
        <FooterCopyrightUnit />
      </FooterContent>
    ),
  },
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use columns in the `FooterMainNavUnit` for a site with many pages. */
export const WithColumns: Story = {
  args: {
    children: (
      <FooterContent>
        <FooterLogoUnit />
        <FooterMainNavUnit className='grid gap-8 sm:grid-cols-3'>
          {COLUMNS.map(({ title, links }) => (
            <nav key={title} aria-label={title} className='flex flex-col items-start gap-2'>
              <div className='font-bold'>{title}</div>
              {links.map((link) => (
                <a key={link} href={`#${link}`} className={LINK}>
                  {link}
                </a>
              ))}
            </nav>
          ))}
        </FooterMainNavUnit>
        <FooterCopyrightUnit />
      </FooterContent>
    ),
  },
};

/** Use only the logo and the copyright for a small site. Put other links, such as a privacy page, in the `FooterCopyrightUnit`. */
export const Small: Story = {
  args: {
    children: (
      <FooterContent>
        <FooterLogoUnit />
        <FooterCopyrightUnit>
          <a href='#privacy' className={`${LINK} text-sm md:text-base`}>
            Privacy
          </a>
        </FooterCopyrightUnit>
      </FooterContent>
    ),
  },
};
