import { useQuery } from '@tanstack/react-query';
import { Button } from '@undp/design-system-react/Button';
import { DropdownSelect } from '@undp/design-system-react/DropdownSelect';
import { ErrorState } from '@undp/design-system-react/ErrorState';
import { Grid } from '@undp/design-system-react/Grid';
import { Label } from '@undp/design-system-react/Label';
import { PageSection } from '@undp/design-system-react/PageSection';
import {
  ResourceCard,
  ResourceCardContent,
  ResourceCardDescription,
  ResourceCardImage,
  ResourceCardTitle,
} from '@undp/design-system-react/ResourceCard';
import { Search } from '@undp/design-system-react/Search';
import { Spacer } from '@undp/design-system-react/Spacer';
import { Spinner } from '@undp/design-system-react/Spinner';
import { H1, P } from '@undp/design-system-react/Typography';
import { useState } from 'react';
import { PageBreadcrumb } from './page-breadcrumb';

interface ResourceType {
  title: string;
  description: string;
  country: string;
  cover: string;
  url: string;
}

async function getResources(): Promise<ResourceType[]> {
  const response = await fetch('/data/resources.json');
  if (!response.ok) throw new Error('Could not load the resources');
  return response.json();
}

function ResourceList() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['resources'],
    queryFn: getResources,
  });
  const [text, setText] = useState('');
  const [country, setCountry] = useState<string | null>(null);

  if (isPending) {
    return (
      <Spinner size='lg'>
        <span className='sr-only'>Loading resources</span>
      </Spinner>
    );
  }
  if (isError) {
    return <ErrorState description='We could not load the resources. Try again later.' />;
  }

  const countries = [...new Set(data.map((resource) => resource.country))].sort();
  const results = data.filter(
    (resource) =>
      (!country || resource.country === country) &&
      resource.title.toLowerCase().includes(text.trim().toLowerCase()),
  );

  return (
    <>
      <Grid noOfCol={{ base: 1, md: 2, xl: 4 }}>
        <div>
          <Label htmlFor='resource-search'>Search</Label>
          <Search
            id='resource-search'
            borderWeight='light'
            placeholder='Title'
            showSearchButton={false}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <div>
          <Label htmlFor='resource-country'>Country</Label>
          <DropdownSelect
            inputId='resource-country'
            borderWeight='light'
            isClearable
            placeholder='All countries'
            options={countries.map((name) => ({ label: name, value: name }))}
            value={country ? { label: country, value: country } : null}
            onChange={(option) => setCountry(option ? String(option.value) : null)}
          />
        </div>
      </Grid>
      <Spacer size='xl' />
      <P role='status'>{results.length === 1 ? '1 resource' : `${results.length} resources`}</P>
      {results.length === 0 && (
        <>
          <P>Nothing matches your search. Try another word or country.</P>
          <Button
            variant='outline'
            onClick={() => {
              setText('');
              setCountry(null);
            }}
          >
            Show all resources
          </Button>
        </>
      )}
      <Grid noOfCol={{ base: 1, sm: 2, lg: 3, xl: 4 }}>
        {results.map(({ title, description, cover, url }) => (
          <ResourceCard key={url} href={url}>
            <ResourceCardImage imageSrc={cover} />
            <ResourceCardContent>
              <ResourceCardTitle>
                <h2>{title}</h2>
              </ResourceCardTitle>
              <ResourceCardDescription>{description}</ResourceCardDescription>
            </ResourceCardContent>
          </ResourceCard>
        ))}
      </Grid>
    </>
  );
}

export function Resources() {
  return (
    <PageSection>
      <PageBreadcrumb page='Resources' />
      <Spacer size='2xl' />
      <H1 size='sm'>Resources</H1>
      <Spacer size='2xl' />
      <ResourceList />
    </PageSection>
  );
}
