import { Link } from 'react-router-dom';

import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import FirstProjectNotice from '../../../../_commons/first-project-notice';
import { siteMeta } from '../../../../../seo/pages';
import { paths } from '../../../../../config/routes';

const ALL = { en: 'All projects', th: 'โครงการทั้งหมด' };

/** The named first client, high on the page: the strongest proof we have. */
const SectionFirstProject = () => {
  const { locale = 'en' } = useVmScreen();

  return (
    <section className="py-14 lg:py-20 bg-bg-soft border-t border-sep-light flex flex-col">
      <SafeArea>
        <div className="gap-y-8 flex flex-col">
          <div className="gap-x-8 gap-y-3 flex flex-col md:flex-row md:items-end justify-between">
            <h2 className="section-title max-w-[26ch]">
              {siteMeta(locale).firstProjectTitle}
            </h2>
            <Link
              className="text-link flex-shrink-0 self-start md:self-auto"
              to={paths.caseStudies(locale)}
            >
              {ALL[locale]}
            </Link>
          </div>
          <FirstProjectNotice locale={locale} />
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionFirstProject;
