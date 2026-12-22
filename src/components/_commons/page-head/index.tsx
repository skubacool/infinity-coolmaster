import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { Locale } from '../../../models/_commons/localized';
import { paths } from '../../../config/routes';
import { siteMeta } from '../../../seo/pages';
import SafeArea from '../safe-area';

export interface PageHeadProps {
  locale: Locale;
  /** Breadcrumb label of this page. */
  label: string;
  title: string;
  intro: string;
  /** Buttons under the introduction. */
  children?: ReactNode;
}

/** The one page header used by the inner pages. */
const PageHead = (props: PageHeadProps) => {
  const { locale, label, title, intro, children } = props;

  return (
    <section className="py-10 lg:py-14 bg-bg-soft border-b border-sep-light flex flex-col">
      <SafeArea>
        <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
          <Link className="hover:underline" to={paths.home(locale)}>
            {siteMeta(locale).homeLabel}
          </Link>
          <span className="mx-2">/</span>
          <span>{label}</span>
        </nav>
        <h1 className="mt-5 max-w-[30ch] text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15] text-text-main text-balance">
          {title}
        </h1>
        <p className="mt-4 section-lead">{intro}</p>
        {children && (
          <div className="mt-7 gap-3 flex flex-col sm:flex-row sm:items-center">
            {children}
          </div>
        )}
      </SafeArea>
    </section>
  );
};

export default PageHead;
