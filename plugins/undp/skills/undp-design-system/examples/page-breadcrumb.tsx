import { createLink } from '@tanstack/react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@undp/design-system-react/Breadcrumb';
import { Fragment } from 'react';

const RouterBreadcrumbLink = createLink(BreadcrumbLink);

interface PageBreadcrumbProps {
  parents?: { label: string; to: string }[];
  page: string;
  variant?: 'default' | 'reverse';
}

export function PageBreadcrumb({ parents = [], page, variant = 'default' }: PageBreadcrumbProps) {
  return (
    <Breadcrumb variant={variant}>
      <BreadcrumbList>
        {[{ label: 'Home', to: '/' }, ...parents].map(({ label, to }) => (
          <Fragment key={to}>
            <BreadcrumbItem>
              <RouterBreadcrumbLink to={to}>{label}</RouterBreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{page}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
