import { useQuery } from '@tanstack/react-query';
import { SimpleBarGraph } from '@undp/data-viz/BarGraph';
import { DropdownSelect } from '@undp/design-system-react/DropdownSelect';
import { ErrorState } from '@undp/design-system-react/ErrorState';
import { Label } from '@undp/design-system-react/Label';
import { PageSection } from '@undp/design-system-react/PageSection';
import { Spacer } from '@undp/design-system-react/Spacer';
import { Spinner } from '@undp/design-system-react/Spinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@undp/design-system-react/Table';
import { H1, P } from '@undp/design-system-react/Typography';
import {
  VisualizationWidget,
  VisualizationWidgetBody,
  VisualizationWidgetBodyContent,
  VisualizationWidgetBodySidebar,
  VisualizationWidgetHeader,
  VisualizationWidgetHeaderItem,
} from '@undp/design-system-react/VisualizationWidget';
import { ChartBar, Table as TableIcon } from 'lucide-react';
import { useState } from 'react';
import { PageBreadcrumb } from './page-breadcrumb';

interface RowType {
  country: string;
  area: 'Urban' | 'Rural';
  year: number;
  value: number;
}

async function getRows(): Promise<RowType[]> {
  const response = await fetch('/data/energy.json');
  if (!response.ok) throw new Error('Could not load the data');
  return response.json();
}

const AREAS = ['Urban', 'Rural'].map((name) => ({ label: name, value: name }));

function EnergyWidget() {
  const { data, isPending, isError } = useQuery({ queryKey: ['energy'], queryFn: getRows });
  const [view, setView] = useState('chart');
  const [area, setArea] = useState('Rural');
  const [chosenYear, setChosenYear] = useState<number>();

  if (isPending) {
    return (
      <Spinner size='lg'>
        <span className='sr-only'>Loading the data</span>
      </Spinner>
    );
  }
  if (isError) return <ErrorState description='We could not load the data. Try again later.' />;

  const years = [...new Set(data.map((row) => row.year))].sort((a, b) => b - a);
  const year = chosenYear ?? years[0];
  const rows = data
    .filter((row) => row.area === area && row.year === year)
    .sort((a, b) => b.value - a.value);
  const title = `Access to electricity, ${area.toLowerCase()} areas, ${year}`;

  return (
    <VisualizationWidget>
      <VisualizationWidgetHeader defaultValue='chart' color='secondary' onValueChange={setView}>
        <VisualizationWidgetHeaderItem value='chart'>
          <ChartBar aria-hidden />
          Chart
        </VisualizationWidgetHeaderItem>
        <VisualizationWidgetHeaderItem value='table'>
          <TableIcon aria-hidden />
          Table
        </VisualizationWidgetHeaderItem>
      </VisualizationWidgetHeader>
      <VisualizationWidgetBody>
        <VisualizationWidgetBodySidebar>
          <Label htmlFor='area'>Area</Label>
          <DropdownSelect
            inputId='area'
            borderWeight='light'
            size='sm'
            options={AREAS}
            value={{ label: area, value: area }}
            onChange={(option) => option && setArea(String(option.value))}
          />
          <Spacer size='lg' />
          <Label htmlFor='year'>Year</Label>
          <DropdownSelect
            inputId='year'
            borderWeight='light'
            size='sm'
            options={years.map((value) => ({ label: value, value }))}
            value={{ label: year, value: year }}
            onChange={(option) => option && setChosenYear(Number(option.value))}
          />
        </VisualizationWidgetBodySidebar>
        <VisualizationWidgetBodyContent>
          <div className='w-full p-6'>
            <P size='xl'>{title}</P>
            {view === 'chart' ? (
              <SimpleBarGraph
                ariaLabel={title}
                orientation='horizontal'
                data={rows.map((row) => ({ label: row.country, size: row.value }))}
                height={360}
                sources={[{ source: '[Name of the source, year]' }]}
              />
            ) : (
              <Table aria-label={title}>
                <TableHeader>
                  <TableRow>
                    <TableHead>Country</TableHead>
                    <TableHead>Share of people (%)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.country}>
                      <TableCell>{row.country}</TableCell>
                      <TableCell>{row.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </VisualizationWidgetBodyContent>
      </VisualizationWidgetBody>
    </VisualizationWidget>
  );
}

export function DashboardWidget() {
  return (
    <PageSection>
      <PageBreadcrumb page='Data explorer' />
      <Spacer size='2xl' />
      <H1 size='sm'>Data explorer</H1>
      <Spacer size='2xl' />
      <EnergyWidget />
    </PageSection>
  );
}
