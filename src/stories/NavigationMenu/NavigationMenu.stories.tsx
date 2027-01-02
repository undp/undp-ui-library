import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Button,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/index';

const ITEMS = (
  <NavigationMenuList>
    <NavigationMenuItem value='work'>
      <NavigationMenuTrigger>Our work</NavigationMenuTrigger>
      <NavigationMenuContent className='md:w-64'>
        <NavigationMenuLink href='https://www.undp.org/energy'>Energy</NavigationMenuLink>
        <NavigationMenuLink href='https://www.undp.org/governance'>Governance</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem value='about'>
      <NavigationMenuTrigger>About us</NavigationMenuTrigger>
      <NavigationMenuContent className='md:w-64'>
        <NavigationMenuLink href='https://www.undp.org/about-us'>Our mission</NavigationMenuLink>
        <NavigationMenuLink href='https://www.undp.org/careers'>Jobs</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink
        href='https://www.undp.org/contact-us'
        className={navigationMenuTriggerStyle()}
      >
        Contact
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
);

const meta = {
  title: 'Components/Navigation Menu',
  component: NavigationMenu,
  subcomponents: {
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    NavigationMenuIndicator,
  },
  tags: ['autodocs'],
  args: { 'aria-label': 'Main menu' },
  render: (args) => (
    <div className='pb-48'>
      <NavigationMenu {...args}>{ITEMS}</NavigationMenu>
    </div>
  ),
} satisfies Meta<typeof NavigationMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `hasViewport={false}` to open each panel under its own item, such as for short lists. */
export const SeparatePanels: Story = {
  args: { hasViewport: false },
};

/** Add a `NavigationMenuIndicator` after the items to show which item is open. It needs `hasViewport={false}`: the shared panel covers it. */
export const WithIndicator: Story = {
  args: { hasViewport: false },
  render: (args) => (
    <div className='pb-48'>
      <NavigationMenu {...args}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Our work</NavigationMenuTrigger>
            <NavigationMenuContent className='md:w-64'>
              <NavigationMenuLink href='https://www.undp.org/energy'>Energy</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>About us</NavigationMenuTrigger>
            <NavigationMenuContent className='md:w-64'>
              <NavigationMenuLink href='https://www.undp.org/careers'>Jobs</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuIndicator />
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),
};

/** Use `value` with `onValueChange` to open an item from somewhere else on the page. */
export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('');
    return (
      <div className='flex flex-col items-start gap-4 pb-48'>
        <Button size='sm' onClick={() => setValue('work')}>
          Show our work
        </Button>
        <NavigationMenu {...args} value={value} onValueChange={setValue}>
          {ITEMS}
        </NavigationMenu>
      </div>
    );
  },
};
