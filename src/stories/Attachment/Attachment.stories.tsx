import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileIcon, XIcon } from 'lucide-react';
import { fn } from 'storybook/test';
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
  Spinner,
} from '@/index';

const meta = {
  title: 'Components/Attachment',
  component: Attachment,
  subcomponents: {
    AttachmentMedia,
    AttachmentContent,
    AttachmentTitle,
    AttachmentDescription,
    AttachmentActions,
    AttachmentAction,
    AttachmentTrigger,
    AttachmentGroup,
  },
  tags: ['autodocs'],
  parameters: { a11y: { test: 'todo' } },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <FileIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>project-plan.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label='Remove project-plan.pdf' onClick={fn()}>
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
} satisfies Meta<typeof Attachment>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `state` while a file is on its way. Say in the description what happens, or what went wrong. */
export const States: Story = {
  render: () => (
    <div className='flex flex-col items-start gap-3'>
      <Attachment state='uploading'>
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>survey.xlsx</AttachmentTitle>
          <AttachmentDescription>Uploading</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state='error'>
        <AttachmentMedia>
          <FileIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>interviews.zip</AttachmentTitle>
          <AttachmentDescription>The file is larger than 10 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
};

/** Use an `AttachmentTrigger` to open the file when people click anywhere on it. */
export const OpensFile: Story = {
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <FileIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>project-plan.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentTrigger aria-label='Open project-plan.pdf' onClick={fn()} />
    </Attachment>
  ),
};

const PHOTOS = [
  {
    name: 'road.jpg',
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
  },
  { name: 'workshop.jpg', src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f' },
];

/** Use `vertical` with the `image` variant in an `AttachmentGroup` for some photos in one message. */
export const Images: Story = {
  render: () => (
    <AttachmentGroup>
      {PHOTOS.map(({ name, src }) => (
        <Attachment key={name} orientation='vertical'>
          <AttachmentMedia variant='image'>
            <img src={src} alt='' />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      ))}
    </AttachmentGroup>
  ),
};
