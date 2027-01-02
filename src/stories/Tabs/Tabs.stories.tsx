import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, P, Tabs, TabsContent, TabsList, TabsTrigger } from '@/index';
import { COLOR_GROUPS } from '@/lib/colors';

const { brand, status, accent, sdg, categorical } = COLOR_GROUPS;
const COLORS = ['foreground', ...brand, ...status, ...accent, ...sdg, ...categorical];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description: 'Colour of the line under the open tab, such as `primary` or `sdg-5`.',
      table: {
        type: { summary: COLORS.map((color) => `"${color}"`).join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    children: { control: false },
  },
  args: {
    defaultValue: 'about',
    onValueChange: fn(),
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label='Mangrove project'>
        <TabsTrigger value='about'>About</TabsTrigger>
        <TabsTrigger value='partners'>Partners</TabsTrigger>
        <TabsTrigger value='contact'>Contact</TabsTrigger>
      </TabsList>
      <TabsContent value='about'>
        <P>Communities plant mangroves that protect the coast against storms.</P>
      </TabsContent>
      <TabsContent value='partners'>
        <P>The project works with local governments and fishing communities.</P>
      </TabsContent>
      <TabsContent value='contact'>
        <P>Send your questions to the country office.</P>
      </TabsContent>
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `disabled` on a tab that has no content yet, so that people know that it will come. */
export const DisabledTab: Story = {
  args: {
    defaultValue: 'documents',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label='Annual report'>
        <TabsTrigger value='documents'>Documents</TabsTrigger>
        <TabsTrigger value='results' disabled>
          Results
        </TabsTrigger>
      </TabsList>
      <TabsContent value='documents'>
        <P>The project plan is ready to download.</P>
      </TabsContent>
      <TabsContent value='results'>
        <P>The results of the project.</P>
      </TabsContent>
    </Tabs>
  ),
};

/** Use `value` with `onValueChange` when something else can open a tab too, such as a button in the text. */
export const OpenFromAButton: Story = {
  render: function Render() {
    const [tab, setTab] = useState('eligibility');
    return (
      <Tabs value={tab} onValueChange={setTab} color='sdg-13'>
        <TabsList aria-label='Climate grant'>
          <TabsTrigger value='eligibility'>Who can apply</TabsTrigger>
          <TabsTrigger value='apply'>How to apply</TabsTrigger>
        </TabsList>
        <TabsContent value='eligibility'>
          <P>Community groups that work on nature and climate can apply.</P>
          <Button onClick={() => setTab('apply')}>How to apply</Button>
        </TabsContent>
        <TabsContent value='apply'>
          <P>Send the form with a short plan to the country office.</P>
        </TabsContent>
      </Tabs>
    );
  },
};
