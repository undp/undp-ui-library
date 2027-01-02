import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import {
  Button,
  Checkbox,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  P,
} from '@/index';

const PROJECTS = [
  {
    name: 'Solar energy for health centres',
    place: 'Yemen',
    text: 'Solar panels keep the lights on in health centres that have no reliable electricity.',
  },
  {
    name: 'Mangrove restoration',
    place: 'Mozambique',
    text: 'Communities plant mangroves that protect the coast against storms.',
  },
];

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  subcomponents: {
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerBody,
    DrawerFooter,
    DrawerClose,
    DrawerOverlay,
    DrawerPortal,
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      description: 'Side of the page that the drawer comes from.',
      table: { defaultValue: { summary: 'right' } },
    },
    closeThreshold: { table: { defaultValue: { summary: '1' } } },
    children: { control: false },
    container: { control: false },
  },
  args: {
    direction: 'right',
    onOpenChange: fn(),
  },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button>About the data</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>About the data</DrawerTitle>
          <DrawerDescription>Human Development Index</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <P>
            The index combines three areas: a long and healthy life, access to knowledge, and a
            decent standard of living.
          </P>
          <DrawerClose asChild>
            <Button variant='outline' endIcon='none'>
              Close
            </Button>
          </DrawerClose>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  ),
} satisfies Meta<typeof Drawer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** On bigger screens, a drawer from the right or the left has more space on the left than on the right. From the top or the bottom, both sides are the same. */
export const AllDirections: Story = {
  argTypes: {
    direction: { control: false },
  },
  render: ({ direction: _, ...args }) => (
    <div className='flex flex-wrap gap-4'>
      {(['right', 'left', 'top', 'bottom'] as const).map((direction) => (
        <Drawer key={direction} {...args} direction={direction}>
          <DrawerTrigger asChild>
            <Button variant='outline'>From the {direction}</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{PROJECTS[0].name}</DrawerTitle>
              <DrawerDescription>{PROJECTS[0].place}</DrawerDescription>
            </DrawerHeader>
            <DrawerBody className='pb-12'>
              <P>{PROJECTS[0].text}</P>
              <DrawerClose asChild>
                <Button variant='outline' endIcon='none'>
                  Close
                </Button>
              </DrawerClose>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
};

/** The title lines up with the body. With `isIndented` on the `DrawerHeader`, it starts further to the right. */
export const IndentedHeader: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant='outline'>About the project</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader isIndented>
          <DrawerTitle>{PROJECTS[0].name}</DrawerTitle>
          <DrawerDescription>{PROJECTS[0].place}</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <P>{PROJECTS[0].text}</P>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  ),
};

/** Use a `DrawerFooter` for buttons that people must always see, such as those of a list with filters. */
export const WithFooter: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant='outline'>Filter projects</Button>
      </DrawerTrigger>
      <DrawerContent aria-describedby={undefined}>
        <DrawerHeader>
          <DrawerTitle>Filter projects</DrawerTitle>
        </DrawerHeader>
        <DrawerBody className='flex flex-col gap-4 pb-24'>
          <Checkbox label='Africa' />
          <Checkbox label='Arab States' />
          <Checkbox label='Asia and the Pacific' />
          <Checkbox label='Europe and the CIS' />
          <Checkbox label='Latin America and the Caribbean' />
        </DrawerBody>
        <DrawerFooter className='border-stroke border-t bg-background p-4 md:pl-11'>
          <DrawerClose asChild>
            <Button className='self-start'>Show projects</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};

/** Use `open` with `onOpenChange` when different buttons open the same drawer, such as the items of a list. */
export const DetailsOfAList: Story = {
  render: function Render() {
    const [project, setProject] = useState(PROJECTS[0]);
    const [open, setOpen] = useState(false);
    return (
      <>
        <div className='flex flex-col items-start gap-4'>
          {PROJECTS.map((item) => (
            <Button
              key={item.name}
              variant='text'
              onClick={() => {
                setProject(item);
                setOpen(true);
              }}
            >
              {item.name}
            </Button>
          ))}
        </div>
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{project.name}</DrawerTitle>
              <DrawerDescription>{project.place}</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <P>{project.text}</P>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

/** Use `direction='bottom'` for short content. It has no close button, so add a `DrawerClose`. */
export const FromTheBottom: Story = {
  args: {
    direction: 'bottom',
  },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant='outline'>Share this page</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share this page</DrawerTitle>
          <DrawerDescription>Everyone with the link can see it.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className='flex justify-center gap-4 pb-12'>
          <DrawerClose asChild>
            <Button endIcon='none'>Copy link</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button variant='outline' endIcon='none'>
              Cancel
            </Button>
          </DrawerClose>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  ),
};
