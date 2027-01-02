import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Bubble,
  BubbleContent,
  Button,
  Message,
  MessageContent,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/index';

const MESSAGES = [
  'Hello! Is the workshop still on Monday?',
  'Yes, at nine in the community centre.',
  'How many people will come?',
  'About thirty, most of them from the fishing villages.',
  'Do they need anything from us?',
  'Only the maps of the coast, and some pens.',
  'I can bring the maps.',
  'Thank you! Then I will bring the pens.',
  'Is there a projector?',
  'No, but there is a large wall for the maps.',
  'Good, see you on Monday.',
  'See you then!',
];

const list = (messages: string[]) =>
  messages.map((message, index) => (
    <MessageScrollerItem key={message} messageId={message}>
      <Message align={index % 2 ? 'end' : 'start'}>
        <MessageContent>
          <Bubble color={index % 2 ? 'primary' : 'surface'}>
            <BubbleContent>{message}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  ));

const meta = {
  title: 'Components/MessageScroller',
  component: MessageScroller,
  subcomponents: {
    MessageScrollerProvider,
    MessageScrollerViewport,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerButton,
  },
  tags: ['autodocs'],
  args: { className: 'h-100 max-w-lg border border-stroke' },
  render: (args) => (
    <MessageScrollerProvider>
      <MessageScroller {...args}>
        <MessageScrollerViewport aria-label='Conversation about the workshop'>
          <MessageScrollerContent className='p-4'>{list(MESSAGES)}</MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
} satisfies Meta<typeof MessageScroller>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `autoScroll` when new messages come in while people read. The list follows them, but not if people have scrolled up. */
export const NewMessages: Story = {
  render: function Render(args) {
    const [noOfMessages, setNoOfMessages] = useState(6);
    return (
      <div className='flex flex-col items-start gap-4'>
        <MessageScrollerProvider autoScroll>
          <MessageScroller {...args} className='h-80 max-w-lg border border-stroke'>
            <MessageScrollerViewport aria-label='Conversation with new messages'>
              <MessageScrollerContent className='p-4'>
                {list(MESSAGES.slice(0, noOfMessages))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
        <Button
          variant='outline'
          disabled={noOfMessages === MESSAGES.length}
          onClick={() => setNoOfMessages(noOfMessages + 1)}
        >
          Add a message
        </Button>
      </div>
    );
  },
};
