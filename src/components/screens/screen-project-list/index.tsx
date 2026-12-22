import { useEffect } from 'react';

import { l } from '../../../utils/localization-utils';
import { siteMeta } from '../../../seo/pages';
import { useVmScreen } from '../../../stores/vm-screen';
import { useVmScreenProjectList } from '../../../stores/vm-screen-project-list';
import LayoutStandard from '../../layouts/layout-standard';
import PageHead from '../../_commons/page-head';
import SafeArea from '../../_commons/safe-area';
import ProjectGrid from '../../_commons/project-grid';
import Loading from '../../_commons/loading';
import { FIRST_PROJECT, projectHeading } from '../../../content/first-project';
import FirstProjectNotice from '../../_commons/first-project-notice';
import SectionGuarantee from '../screen-front/sections/section-guarantee';

const ScreenProjectList = () => {
  const {
    locale = 'en',
    localizations = [],
    firstProject = FIRST_PROJECT,
  } = useVmScreen();
  const meta = siteMeta(locale);

  const vmScreenProjectList = useVmScreenProjectList();
  const { loading, projects = [], projectSummary } = vmScreenProjectList;

  useEffect(() => {
    if (!vmScreenProjectList.bind) return;
    vmScreenProjectList.bind();
  }, [vmScreenProjectList]);

  const t = (key: string) => l(locale, localizations, key);

  return (
    <LayoutStandard>
      <PageHead
        locale={locale}
        label={meta.caseStudies.label}
        title={t('project-list.title-projects')}
        intro={t('project-list.excerpt-projects')}
      />
      <section className="py-12 lg:py-16 flex flex-col">
        <SafeArea>
          {loading ? (
            <Loading />
          ) : projects.length ? (
            <div className="gap-y-8 flex flex-col">
              {projectSummary && (
                <p className="text-lg font-semibold text-text-main">
                  {projectSummary.totalProjects} {t('project-list.no-of-sites')}
                  , {projectSummary.totalCapacityTr.toLocaleString()}{' '}
                  {t('general.tr')}
                </p>
              )}
              <ProjectGrid locale={locale} projects={projects} />
            </div>
          ) : (
            <>
              <h2 className="section-title mb-8">
                {projectHeading(firstProject, locale)}
              </h2>
              <FirstProjectNotice locale={locale} />
            </>
          )}
        </SafeArea>
      </section>
      <SectionGuarantee />
    </LayoutStandard>
  );
};

export default ScreenProjectList;
