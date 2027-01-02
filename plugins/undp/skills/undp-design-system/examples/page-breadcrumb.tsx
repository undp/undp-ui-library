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

export function PageBreadcrumb({
  parents = [],
  page,
  variant = 'default',
}: {
  parents?: { label: string; to: string }[];
  page: string;
  variant?: 'default' | 'reverse';
}) {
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
