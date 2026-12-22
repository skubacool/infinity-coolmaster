import { Link } from 'react-router-dom';

import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import SafeArea from '../../../../_commons/safe-area';
import ProjectGrid from '../../../../_commons/project-grid';
import Icon from '../../../../_commons/icon';
import { paths } from '../../../../../config/routes';

const SectionProjects = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const { projects = [], projectSummary } = useVmScreenFront();

  return (
    <section className="py-12 lg:py-20 bg-bg-soft flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="gap-y-10 lg:gap-y-14 flex flex-col justify-start items-stretch">
          <h2 className="section-title">
            {l(locale, localizations, 'front.title-projects')}
          </h2>
          <ProjectGrid locale={locale} projects={projects} />
          <Link
            className="btn-outline self-start"
            to={paths.caseStudies(locale)}
          >
            {l(locale, localizations, 'front.all-projects')} (
            {projectSummary?.totalProjects ?? projects.length})
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionProjects;
