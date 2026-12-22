import { Link } from 'react-router-dom';

import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import { SECTOR_PAGE_BY_KEY, siteMeta } from '../../../../../seo/pages';
import { paths } from '../../../../../config/routes';
import SafeArea from '../../../../_commons/safe-area';
import Icon from '../../../../_commons/icon';

/** Every sector is one large link to its own page. */
const SectionSectors = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const { sectors = [] } = useVmScreenFront();
  const meta = siteMeta(locale);

  return (
    <section className="py-14 lg:py-24 bg-bg-soft flex flex-col">
      <SafeArea>
        <div className="gap-y-4 flex flex-col">
          <h2 className="section-title">
            {l(locale, localizations, 'front.title-sectors')}
          </h2>
          <p className="section-lead">
            {l(locale, localizations, 'front.excerpt-sectors')}
          </p>
        </div>
        <ul className="mt-8 border-t border-sep-smoke grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12">
          {sectors.map((sector) => {
            const page = SECTOR_PAGE_BY_KEY[sector.key];
            const row = (
              <>
                <Icon
                  name={sector.icon}
                  size={26}
                  className="mt-0.5 flex-shrink-0 text-text-main"
                />
                <span className="flex-1">
                  <span className="block text-lg lg:text-xl font-semibold text-text-main group-hover:underline underline-offset-4">
                    {page ? meta.pages[page].label : sector.title[locale]}
                  </span>
                  <span className="mt-1 block leading-relaxed text-text-muted">
                    {sector.excerpt[locale]}
                  </span>
                </span>
              </>
            );
            return (
              <li key={sector.id} className="border-b border-sep-smoke">
                {page ? (
                  <Link
                    to={paths.page(locale, page)}
                    className="group h-full py-5 gap-x-4 flex flex-row items-start"
                  >
                    {row}
                    <Icon
                      name="arrow-right"
                      size={20}
                      className="mt-1 flex-shrink-0 text-brand-blue-ink"
                    />
                  </Link>
                ) : (
                  <div className="py-5 gap-x-4 flex flex-row items-start">
                    {row}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </SafeArea>
    </section>
  );
};

export default SectionSectors;
