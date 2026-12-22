import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import { l } from '../../../utils/localization-utils';
import { paths } from '../../../config/routes';
import { siteMeta } from '../../../seo/pages';
import { useVmScreen } from '../../../stores/vm-screen';
import { useVmScreenAbout } from '../../../stores/vm-screen-about';
import LayoutStandard from '../../layouts/layout-standard';
import CompanyFacts from '../../_commons/company-facts';
import { FIRST_PROJECT, projectHeading } from '../../../content/first-project';
import FirstProjectNotice from '../../_commons/first-project-notice';
import PageHead from '../../_commons/page-head';
import SafeArea from '../../_commons/safe-area';
import SectionPartners, {
  SectionPartnersTheme,
} from '../../sections/section-partners';
import SectionStory from './sections/section-story';
import SectionServices from './sections/section-services';
import SectionGrowth from './sections/section-growth';

const TEXT = {
  en: { company: 'The company and who leads it' },
  th: { company: 'ข้อมูลบริษัทและผู้บริหาร' },
};

const ScreenAbout = () => {
  const {
    locale = 'en',
    localizations = [],
    firstProject = FIRST_PROJECT,
  } = useVmScreen();
  const meta = siteMeta(locale);

  const vmScreenAbout = useVmScreenAbout();
  const { partners = [], projectSummary } = vmScreenAbout;

  useEffect(() => {
    if (!vmScreenAbout.bind) return;
    vmScreenAbout.bind();
  }, [vmScreenAbout]);

  return (
    <LayoutStandard>
      <PageHead
        locale={locale}
        label={meta.about.label}
        title={l(locale, localizations, 'about.title-company')}
        intro={l(locale, localizations, 'about.excerpt-company')}
      >
        <Link className="btn-caas" to={paths.contact(locale)}>
          {l(locale, localizations, 'front.cta-primary')}
        </Link>
      </PageHead>
      <SectionStory />
      <section className="py-14 lg:py-20 bg-bg-soft flex flex-col">
        <SafeArea>
          <h2 className="section-title">{TEXT[locale].company}</h2>
          <div className="mt-8">
            <CompanyFacts locale={locale} />
          </div>
        </SafeArea>
      </section>
      <SectionServices />
      {!projectSummary?.totalProjects && (
        <section className="py-14 lg:py-20 bg-bg-soft flex flex-col">
          <SafeArea>
            <h2 className="section-title">
              {projectHeading(firstProject, locale)}
            </h2>
            <div className="mt-8">
              <FirstProjectNotice locale={locale} />
            </div>
          </SafeArea>
        </section>
      )}
      <SectionGrowth />
      <SectionPartners theme={SectionPartnersTheme.light} partners={partners} />
    </LayoutStandard>
  );
};

export default ScreenAbout;
