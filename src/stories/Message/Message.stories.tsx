import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileIcon } from 'lucide-react';
import {
  Attachment,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
  Avatar,
  AvatarFallback,
  Bubble,
  BubbleContent,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from '@/index';

const AVATAR = (
  <MessageAvatar>
    <Avatar>
      <AvatarFallback>AK</AvatarFallback>
    </Avatar>
  </MessageAvatar>
);

const meta = {
  title: 'Components/Message',
  component: Message,
  subcomponents: { MessageGroup, MessageAvatar, MessageContent, MessageHeader, MessageFooter },
  tags: ['autodocs'],
  parameters: { a11y: { test: 'todo' } },
  render: (args) => (
    <Message {...args}>
      {AVATAR}
      <MessageContent>
        <MessageHeader>Amina Kamau</MessageHeader>
        <Bubble color='surface'>
          <BubbleContent>Can you send me the plan for the workshop?</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
} satisfies Meta<typeof Message>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `align='end'` and another colour for the messages of the user, so that people see who said what. */
export const Conversation: Story = {
  render: () => (
    <div className='flex flex-col gap-6'>
      <Message>
        {AVATAR}
        <MessageContent>
          <MessageHeader>Amina Kamau</MessageHeader>
          <Bubble color='surface'>
            <BubbleContent>Can you send me the plan for the workshop?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align='end'>
        <MessageContent>
          <Bubble>
            <BubbleContent>Yes, you will have it today.</BubbleContent>
          </Bubble>
          <MessageFooter>Read</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
};

/** Use a `MessageGroup` for messages that one person sends after each other. Show the name only on the first one. */
export const Group: Story = {
  render: () => (
    <MessageGroup>
      <Message align='end'>
        <MessageContent>
          <Bubble>
            <BubbleContent>Here is the plan.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align='end'>
        <MessageContent>
          <Attachment>
            <AttachmentMedia>
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>workshop-plan.pdf</AttachmentTitle>
            </AttachmentContent>
          </Attachment>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
};
