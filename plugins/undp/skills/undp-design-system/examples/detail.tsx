import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from '@tanstack/react-router';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@undp/design-system-react/Accordion';
import { Button } from '@undp/design-system-react/Button';
import { Card, CardDescription, CardHeader, CardTitle } from '@undp/design-system-react/Card';
import { ErrorState } from '@undp/design-system-react/ErrorState';
import { Grid } from '@undp/design-system-react/Grid';
import {
  PageHeader,
  PageHeaderContent,
  PageHeaderHead,
} from '@undp/design-system-react/PageHeader';
import { PageSection } from '@undp/design-system-react/PageSection';
import { Spacer } from '@undp/design-system-react/Spacer';
import { Spinner } from '@undp/design-system-react/Spinner';
import { H1, H2, P } from '@undp/design-system-react/Typography';
import { PageBreadcrumb } from './page-breadcrumb';

interface CountryType {
  name: string;
  title: string;
  summary: string;
  findings: { title: string; text: string }[];
  recommendations: { title: string; text: string }[];
  reportUrl: string;
}

async function getCountry(countryId: string): Promise<CountryType> {
  const response = await fetch(`/data/countries/${countryId}.json`);
  if (!response.ok) throw new Error('Could not load the country');
  return response.json();
}

export function CountryPage() {
  const { countryId = '' } = useParams({ strict: false });
  const { data, isPending, isError } = useQuery({
    queryKey: ['country', countryId],
    queryFn: () => getCountry(countryId),
  });

  if (isPending) {
    return (
      <PageSection>
        <Spinner size='lg'>
          <span className='sr-only'>Loading the country</span>
        </Spinner>
      </PageSection>
    );
  }
  if (isError) {
    return (
      <PageSection>
        <ErrorState description='We could not load this country. Try again later.' />
      </PageSection>
    );
  }

  return (
    <>
      <PageHeader backgroundColor='secondary' hasMinHeight={false}>
        <PageHeaderHead>
          <PageBreadcrumb
            variant='reverse'
            parents={[{ label: 'Countries', to: '/countries' }]}
            page={data.name}
          />
        </PageHeaderHead>
        <PageHeaderContent>
          <H1 size='sm'>{data.title}</H1>
          <P size='xl'>{data.summary}</P>
        </PageHeaderContent>
      </PageHeader>

      <PageSection>
        <H2>What we found</H2>
        <Spacer size='2xl' />
        <Grid noOfCol={{ base: 1, md: 2, lg: 3 }}>
          {data.findings.map(({ title, text }) => (
            <Card key={title} backgroundColor='surface' hasBorder={false} hasHoverColor={false}>
              <CardHeader>
                <CardTitle>
                  <h3>{title}</h3>
                </CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </Grid>
      </PageSection>

      <PageSection backgroundColor='surface'>
        <H2>Recommendations</H2>
        <Accordion type='single' collapsible>
          {data.recommendations.map(({ title, text }) => (
            <AccordionItem key={title} value={title}>
              <AccordionTrigger>{title}</AccordionTrigger>
              <AccordionContent>
                <P marginBottom='none'>{text}</P>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </PageSection>

      <PageSection>
        <H2>Go further</H2>
        <div className='flex flex-wrap gap-6'>
          <Button asChild endIcon='download'>
            <a href={data.reportUrl}>Download the report</a>
          </Button>
          <Button asChild variant='outline'>
            <Link to='/data-explorer'>Explore the data</Link>
          </Button>
        </div>
      </PageSection>
    </>
  );
}
