import { useEffect } from 'react';

import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import SafeArea from '../../../../_commons/safe-area';

/** Control, optimisation, monitoring and M&V (admin: "Services"). */
const SectionServices = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const vmScreenFront = useVmScreenFront();
  const { heroBanners = [] } = vmScreenFront;

  useEffect(() => {
    vmScreenFront.bind?.();
  }, [vmScreenFront]);

  if (!heroBanners.length) return null;
  return (
    <section className="py-14 lg:py-20 flex flex-col">
      <SafeArea>
        <h2 className="section-title">
          {l(locale, localizations, 'front.title-business')}
        </h2>
        <p className="mt-4 section-lead">
          {l(locale, localizations, 'front.excerpt-business')}
        </p>
        <dl className="mt-8 border-t border-sep-smoke">
          {heroBanners.map((service) => (
            <div
              key={service.id}
              className="py-5 border-b border-sep-smoke gap-x-10 gap-y-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
            >
              <dt className="text-lg font-semibold text-text-main">
                {service.title[locale]}
              </dt>
              <dd className="max-w-[66ch] leading-relaxed text-text-muted">
                {service.excerpt[locale]}
              </dd>
            </div>
          ))}
        </dl>
      </SafeArea>
    </section>
  );
};

export default SectionServices;
