import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartBar, Table as TableIcon } from 'lucide-react';
import { useState } from 'react';
import { fn } from 'storybook/test';
import {
  Checkbox,
  P,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  VisualizationWidget,
  VisualizationWidgetBody,
  VisualizationWidgetBodyContent,
  VisualizationWidgetBodySidebar,
  VisualizationWidgetHeader,
  VisualizationWidgetHeaderItem,
} from '@/index';

const DATA = [
  { region: 'North', homes: 80 },
  { region: 'East', homes: 45 },
  { region: 'South', homes: 60 },
];

const CHART = (
  <div className='flex w-full flex-col gap-3 p-6'>
    <P>Example: homes with solar power</P>
    {DATA.map(({ region, homes }) => (
      <div key={region} className='flex items-center gap-3'>
        <span className='w-14'>{region}</span>
        <div className='h-6 bg-primary' style={{ width: `${homes / 2}%` }} />
        {homes}
      </div>
    ))}
  </div>
);

const TABLE = (
  <div className='w-full p-6'>
    <Table aria-label='Example: homes with solar power'>
      <TableHeader>
        <TableRow>
          <TableHead>Region</TableHead>
          <TableHead>Homes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {DATA.map(({ region, homes }) => (
          <TableRow key={region}>
            <TableCell>{region}</TableCell>
            <TableCell>{homes}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

const FILTERS = (
  <div className='flex flex-col gap-3'>
    <P marginBottom='none'>Kind of home</P>
    <Checkbox label='House' defaultChecked />
    <Checkbox label='Flat' defaultChecked />
  </div>
);

const meta: Meta<typeof VisualizationWidget> = {
  title: 'UI/Visualization Widget',
  component: VisualizationWidget,
  subcomponents: {
    VisualizationWidgetHeader,
    VisualizationWidgetHeaderItem,
    VisualizationWidgetBody,
    VisualizationWidgetBodySidebar,
    VisualizationWidgetBodyContent,
  },
  tags: ['autodocs'],
  render: (args) => (
    <VisualizationWidget {...args}>
      <VisualizationWidgetHeader defaultValue='homes' onValueChange={fn()}>
        <VisualizationWidgetHeaderItem value='homes'>
          <ChartBar />
          Homes
        </VisualizationWidgetHeaderItem>
        <VisualizationWidgetHeaderItem value='schools'>
          <ChartBar />
          Schools
        </VisualizationWidgetHeaderItem>
      </VisualizationWidgetHeader>
      <VisualizationWidgetBody>
        <VisualizationWidgetBodySidebar>{FILTERS}</VisualizationWidgetBodySidebar>
        <VisualizationWidgetBodyContent>{CHART}</VisualizationWidgetBodyContent>
      </VisualizationWidgetBody>
    </VisualizationWidget>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Keep the chosen view in your own state, and use it to change the content. */
export const SwitchView: Story = {
  render: function Render(args) {
    const [view, setView] = useState('chart');
    return (
      <VisualizationWidget {...args}>
        <VisualizationWidgetHeader defaultValue='chart' onValueChange={setView}>
          <VisualizationWidgetHeaderItem value='chart'>
            <ChartBar />
            Chart
          </VisualizationWidgetHeaderItem>
          <VisualizationWidgetHeaderItem value='table'>
            <TableIcon />
            Table
          </VisualizationWidgetHeaderItem>
        </VisualizationWidgetHeader>
        <VisualizationWidgetBody>
          <VisualizationWidgetBodyContent>
            {view === 'chart' ? CHART : TABLE}
          </VisualizationWidgetBodyContent>
        </VisualizationWidgetBody>
      </VisualizationWidget>
    );
  },
};

/** Leave out the header if there is only one view. Use `isEnabled: false` if people always need the settings. */
export const FixedSidebar: Story = {
  render: (args) => (
    <VisualizationWidget {...args}>
      <VisualizationWidgetBody>
        <VisualizationWidgetBodySidebar collapsible={{ isEnabled: false }}>
          {FILTERS}
        </VisualizationWidgetBodySidebar>
        <VisualizationWidgetBodyContent>{CHART}</VisualizationWidgetBodyContent>
      </VisualizationWidgetBody>
    </VisualizationWidget>
  ),
};
