import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import {
  Checkbox,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/index';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: { noOfItems: 100, pageSize: 10, onValueChange: fn() },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `defaultPage` to open a long list on another page, for example from a page number in the URL. */
export const StartOnAnotherPage: Story = {
  args: { noOfItems: 480, defaultPage: 12 },
};

const PROJECTS = [
  { name: 'Solar power for health centres', country: 'Yemen', status: 'Active' },
  { name: 'Mangrove restoration', country: 'Bangladesh', status: 'Active' },
  { name: 'Women in local government', country: 'Nepal', status: 'Closed' },
  { name: 'Digital public services', country: 'Moldova', status: 'Active' },
  { name: 'Early warning systems', country: 'Fiji', status: 'Closed' },
  { name: 'Sustainable cocoa farming', country: 'Ghana', status: 'Active' },
  { name: 'Access to justice', country: 'Colombia', status: 'Closed' },
  { name: 'Youth employment', country: 'Tunisia', status: 'Active' },
];

/** Use `page` when something else can change the page too, such as a filter that goes back to page 1. */
export const TableWithFilter: Story = {
  render: function Render() {
    const [page, setPage] = useState(1);
    const [showOnlyActive, setShowOnlyActive] = useState(false);
    const pageSize = 3;
    const projects = PROJECTS.filter(({ status }) => !showOnlyActive || status === 'Active');
    return (
      <div className='flex flex-col gap-4'>
        <Checkbox
          label='Show only active projects'
          checked={showOnlyActive}
          onCheckedChange={(checked) => {
            setShowOnlyActive(checked === true);
            setPage(1);
          }}
        />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Example project</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.slice((page - 1) * pageSize, page * pageSize).map((project) => (
              <TableRow key={project.name}>
                <TableCell>{project.name}</TableCell>
                <TableCell>{project.country}</TableCell>
                <TableCell>{project.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Pagination
          page={page}
          noOfItems={projects.length}
          pageSize={pageSize}
          onValueChange={setPage}
        />
      </div>
    );
  },
};
