import { Link } from '@tanstack/react-router';
import {
  Banner,
  BannerBody,
  BannerBodyContent,
  BannerBodySidebar,
} from '@undp/design-system-react/Banner';
import { Button } from '@undp/design-system-react/Button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTag,
  CardTitle,
} from '@undp/design-system-react/Card';
import { Grid } from '@undp/design-system-react/Grid';
import { PageHeader, PageHeaderContent } from '@undp/design-system-react/PageHeader';
import { PageSection } from '@undp/design-system-react/PageSection';
import { Spacer } from '@undp/design-system-react/Spacer';
import {
  StatCard,
  StatCardDescription,
  StatCardTitle,
  StatCardValue,
} from '@undp/design-system-react/StatCard';
import { H1, H2, P } from '@undp/design-system-react/Typography';

const KEY_NUMBERS = [
  { value: '[00]', title: 'countries', description: '[Where the data comes from]' },
  { value: '[000]', title: 'indicators', description: '[What they cover]' },
  { value: '[00K]', title: 'households', description: '[Who took part, and in which year]' },
  { value: '[0]', title: 'topics', description: '[Name the topics]' },
];

const PAGES = [
  {
    to: '/data-explorer',
    tag: 'Data',
    title: 'Data explorer',
    description: 'Compare countries and see how the numbers change over time.',
  },
  {
    to: '/countries',
    tag: 'Countries',
    title: 'Country snapshots',
    description: 'The most important findings for each country, on one page.',
  },
  {
    to: '/resources',
    tag: 'Resources',
    title: 'Reports and guides',
    description: 'Publications with the full analysis and the method.',
  },
];

export function Home() {
  return (
    <>
      <PageHeader backgroundImage='/images/home.jpg' className='bg-surface-2xl bg-blend-multiply'>
        <PageHeaderContent>
          <H1 size='sm'>Access to energy</H1>
          <P size='xl'>Data and stories about energy in homes, schools and clinics.</P>
          <div>
            <Button asChild>
              <Link to='/data-explorer'>Explore the data</Link>
            </Button>
          </div>
        </PageHeaderContent>
      </PageHeader>

      <Banner backgroundColor='secondary' className='sm:px-8 lg:px-12 xl:px-24 2xl:px-32'>
        <BannerBody className='mx-auto max-w-[1920px]'>
          <BannerBodySidebar>
            <H2>Why energy matters</H2>
          </BannerBodySidebar>
          <BannerBodyContent>
            <P marginBottom='none' className='max-w-3xl'>
              Clinics need electricity to keep vaccines cold, and pupils need light to study in the
              evening. This site brings the data together for people who plan and pay for energy.
            </P>
          </BannerBodyContent>
        </BannerBody>
      </Banner>

      <PageSection>
        <H2>Key numbers</H2>
        <Spacer size='2xl' />
        <Grid noOfCol={{ base: 1, sm: 2, '2xl': 4 }}>
          {KEY_NUMBERS.map(({ value, title, description }) => (
            <StatCard key={title}>
              <StatCardValue>{value}</StatCardValue>
              <StatCardTitle>{title}</StatCardTitle>
              <StatCardDescription>{description}</StatCardDescription>
            </StatCard>
          ))}
        </Grid>
      </PageSection>

      <PageSection backgroundColor='surface'>
        <H2>What you can explore</H2>
        <Spacer size='2xl' />
        <Grid noOfCol={{ base: 1, md: 2, lg: 3 }}>
          {PAGES.map(({ to, tag, title, description }) => (
            <Card key={to} asChild>
              <Link to={to}>
                <CardHeader>
                  <CardTag>{tag}</CardTag>
                  <CardTitle>
                    <h3>{title}</h3>
                  </CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button asChild variant='link' padding='none'>
                    <span>Read more</span>
                  </Button>
                </CardFooter>
              </Link>
            </Card>
          ))}
        </Grid>
      </PageSection>
    </>
  );
}
