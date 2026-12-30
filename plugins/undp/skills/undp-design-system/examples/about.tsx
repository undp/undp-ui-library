import { Container } from '@undp/design-system-react/Container';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { PageSection } from '@undp/design-system-react/PageSection';
import { Spacer } from '@undp/design-system-react/Spacer';
import { A, H1, H2, P } from '@undp/design-system-react/Typography';
import { PageBreadcrumb } from './page-breadcrumb';

export function About() {
  return (
    <PageSection>
      <PageBreadcrumb page='About' />
      <Spacer size='2xl' />
      <H1 size='sm'>About</H1>
      <Grid noOfCol={{ base: 1, lg: 3 }} gap='48px'>
        <GridItem noOfColSpan={{ base: 1, lg: 2 }}>
          <div className='max-w-3xl'>
            <P>
              This site shows data about access to energy, for people who plan and pay for it. The
              numbers come from household surveys and from national statistics offices.
            </P>
            <H2>Where the data comes from</H2>
            <P>[Name the sources, the years and the countries.]</P>
            <H2>How to use the data</H2>
            <P marginBottom='none'>[Licence, how to cite the data, and what it can't tell you.]</P>
          </div>
        </GridItem>
        <Container backgroundColor='surface' className='self-start'>
          <P size='xl' weight='bold'>
            Contact
          </P>
          <P>[Name and role]</P>
          <A href='mailto:name@example.org'>name@example.org</A>
        </Container>
      </Grid>
    </PageSection>
  );
}
