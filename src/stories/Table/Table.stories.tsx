import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/index';

const PROJECTS = [
  { name: 'Mangrove restoration', country: 'Kenya', homes: 120 },
  { name: 'Solar power for clinics', country: 'Nepal', homes: 85 },
  { name: 'Clean water in schools', country: 'Peru', homes: 240 },
];

const HEADER = (
  <TableHeader>
    <TableRow>
      <TableHead>Project</TableHead>
      <TableHead>Country</TableHead>
      <TableHead className='text-right'>Homes</TableHead>
    </TableRow>
  </TableHeader>
);

const ROWS = PROJECTS.map(({ name, country, homes }) => (
  <TableRow key={name}>
    <TableCell>{name}</TableCell>
    <TableCell>{country}</TableCell>
    <TableCell className='text-right'>{homes}</TableCell>
  </TableRow>
));

const meta = {
  title: 'Components/Table',
  component: Table,
  subcomponents: {
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHead,
    TableCell,
    TableCaption,
  },
  tags: ['autodocs'],
  render: (args) => (
    <Table {...args} aria-label='Example: projects and homes'>
      {HEADER}
      <TableBody>{ROWS}</TableBody>
    </Table>
  ),
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a `TableFooter` for a total. */
export const WithTotal: Story = {
  render: (args) => (
    <Table {...args} aria-label='Example: projects and homes with a total'>
      {HEADER}
      <TableBody>{ROWS}</TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className='text-right'>445</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

/** Use a `TableCaption` to say what the data is and where it comes from. Use a `Badge` for a status, so that people find it fast. */
export const WithCaptionAndStatus: Story = {
  render: (args) => (
    <Table {...args}>
      <TableCaption className='text-content-primary'>
        Example: status of the projects of one country office
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Mangrove restoration</TableCell>
          <TableCell>
            <Badge color='success' size='sm'>
              On track
            </Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Solar power for clinics</TableCell>
          <TableCell>
            <Badge color='warning' size='sm'>
              Delayed
            </Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/** Use the class `whitespace-normal` on cells with a lot of text, so that the table doesn't scroll sideways. */
export const LongText: Story = {
  render: (args) => (
    <Table {...args} aria-label='Terms'>
      <TableHeader>
        <TableRow>
          <TableHead>Term</TableHead>
          <TableHead>Meaning</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className='align-top'>Adaptation</TableCell>
          <TableCell className='whitespace-normal'>
            Changes that help people live with the effects of climate change, such as sea walls,
            crops that need less water and warnings before a storm.
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className='align-top'>Mitigation</TableCell>
          <TableCell className='whitespace-normal'>
            Work that makes climate change smaller, such as solar power, better public transport and
            the protection of forests.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
