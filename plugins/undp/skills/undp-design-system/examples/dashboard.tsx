import { useQuery } from '@tanstack/react-query';
import { SimpleBarGraph } from '@undp/data-viz/BarGraph';
import { SimpleLineChart } from '@undp/data-viz/SimpleLineChart';
import { Container } from '@undp/design-system-react/Container';
import { DropdownSelect } from '@undp/design-system-react/DropdownSelect';
import { ErrorState } from '@undp/design-system-react/ErrorState';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { Label } from '@undp/design-system-react/Label';
import { PageSection } from '@undp/design-system-react/PageSection';
import { SegmentedControl } from '@undp/design-system-react/SegmentedControl';
import { Spacer } from '@undp/design-system-react/Spacer';
import { Spinner } from '@undp/design-system-react/Spinner';
import { H1, P } from '@undp/design-system-react/Typography';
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

const AREAS = [
  { label: 'Urban', value: 'Urban' },
  { label: 'Rural', value: 'Rural' },
];

const SOURCES = [{ source: '[Name of the source, year]' }];

function EnergyCharts() {
  const { data, isPending, isError } = useQuery({ queryKey: ['energy'], queryFn: getRows });
  const [chosenCountry, setChosenCountry] = useState<string>();
  const [area, setArea] = useState('Rural');

  if (isPending) {
    return (
      <Spinner size='lg'>
        <span className='sr-only'>Loading the data</span>
      </Spinner>
    );
  }
  if (isError) return <ErrorState description='We could not load the data. Try again later.' />;

  const countries = [...new Set(data.map((row) => row.country))].sort();
  const country = chosenCountry ?? countries[0];
  const latestYear = Math.max(...data.map((row) => row.year));
  const rowsInArea = data.filter((row) => row.area === area);

  return (
    <>
      <div className='flex flex-wrap items-end gap-6'>
        <div className='w-full sm:w-72'>
          <Label htmlFor='country'>Country</Label>
          <DropdownSelect
            inputId='country'
            borderWeight='light'
            isSearchable
            options={countries.map((name) => ({ label: name, value: name }))}
            value={{ label: country, value: country }}
            onChange={(option) => option && setChosenCountry(String(option.value))}
          />
        </div>
        <SegmentedControl
          aria-label='Area'
          variant='light'
          options={AREAS}
          value={area}
          onValueChange={setArea}
        />
      </div>
      <Spacer size='2xl' />
      <Grid noOfCol={{ base: 1, xl: 5 }}>
        <GridItem noOfColSpan={{ base: 1, xl: 3 }}>
          <Container backgroundColor='background' className='h-full'>
            <SimpleLineChart
              graphTitle={`Access to electricity in ${country}`}
              ariaLabel={`Access to electricity in ${country} over time, ${area.toLowerCase()} areas`}
              data={rowsInArea
                .filter((row) => row.country === country)
                .map((row) => ({ date: row.year, y: row.value }))}
              height={360}
              sources={SOURCES}
            />
          </Container>
        </GridItem>
        <GridItem noOfColSpan={{ base: 1, xl: 2 }}>
          <Container backgroundColor='background' className='h-full'>
            <SimpleBarGraph
              graphTitle={`All countries, ${latestYear}`}
              ariaLabel={`Access to electricity by country in ${latestYear}, ${area.toLowerCase()} areas`}
              orientation='horizontal'
              data={rowsInArea
                .filter((row) => row.year === latestYear)
                .map((row) => ({ label: row.country, size: row.value }))}
              sortData='desc'
              height={360}
              sources={SOURCES}
            />
          </Container>
        </GridItem>
      </Grid>
    </>
  );
}

export function Dashboard() {
  return (
    <PageSection backgroundColor='surface'>
      <PageBreadcrumb page='Data explorer' />
      <Spacer size='2xl' />
      <H1 size='sm'>Data explorer</H1>
      <P>Share of people with electricity at home.</P>
      <Spacer size='2xl' />
      <EnergyCharts />
    </PageSection>
  );
}
