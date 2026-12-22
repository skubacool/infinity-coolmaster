import { Link } from 'react-router-dom';

import { Locale } from '../../../models/_commons/localized';
import { paths } from '../../../config/routes';
import { siteMeta } from '../../../seo/pages';
import { useVmScreen } from '../../../stores/vm-screen';
import Icon from '../icon';
import PhotoGallery from '../photo-gallery';
import {
  FIRST_PROJECT,
  firstProjectClient,
  projectStatusText,
  projectSummary,
} from '../../../content/first-project';

export interface FirstProjectNoticeProps {
  locale: Locale;
}

const FACTS = {
  savings: { en: 'Verified energy saving', th: 'ผลประหยัดที่พิสูจน์แล้ว' },
  capacity: { en: 'Plant size', th: 'ขนาดระบบ' },
  baseline: { en: 'Efficiency before', th: 'ประสิทธิภาพก่อนปรับปรุง' },
  measured: { en: 'Efficiency measured', th: 'ประสิทธิภาพที่วัดได้' },
};

const NOW: Record<Locale, string> = { en: 'Now', th: 'ขณะนี้' };

const dotClass = (done: boolean, current: boolean): string => {
  if (done) return 'bg-brand-green-ink border-brand-green-ink text-white';
  return current
    ? 'bg-white border-brand-green-ink'
    : 'bg-white border-sep-smoke';
};

/**
 * The first project, its client and the stage it has reached. Shown where case
 * studies would be until the first verified one is added in the admin. States
 * plainly where the company is, instead of showing sample results.
 */
const FirstProjectNotice = (props: FirstProjectNoticeProps) => {
  const { locale } = props;
  const meta = siteMeta(locale);
  const { media, firstProject: project = FIRST_PROJECT } = useVmScreen();
  // A real site photo, once uploaded in the admin (Banners & Images).
  const photo =
    project.photos[0] ??
    media?.find((m) => m.key === 'front.photo-project')?.url;
  const { stages, currentStage, scale, clientConsent, quote, quoteBy } =
    project;
  const facts = [
    { ...FACTS.savings, value: project.verifiedSavings?.percent, unit: '%' },
    { ...FACTS.capacity, value: project.capacityTr, unit: ' TR' },
    { ...FACTS.baseline, value: project.baselineKwTr, unit: ' kW/TR' },
    { ...FACTS.measured, value: project.measuredKwTr, unit: ' kW/TR' },
  ].filter((fact) => fact.value);

  return (
    <div className="card-premium overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="p-6 lg:p-10 gap-y-5 flex flex-col items-start">
        <h3 className="text-xl lg:text-2xl font-semibold text-text-main">
          {firstProjectClient(locale)}
        </h3>
        <p className="text-base leading-relaxed text-text-muted">
          {projectSummary(project, locale)} {projectStatusText(locale, project)}
        </p>
        {facts.length > 0 && (
          <dl className="w-full gap-x-6 gap-y-4 grid grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.en} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-text-muted">{fact[locale]}</dt>
                <dd className="text-2xl font-semibold text-brand-green-ink">
                  {fact.value?.toLocaleString('en-US')}
                  {fact.unit}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {clientConsent && quote[locale] && (
          <figure className="border-l-2 border-brand-green-ink pl-4">
            <blockquote className="text-base leading-relaxed text-text-main">
              “{quote[locale]}”
            </blockquote>
            <figcaption className="mt-1 text-sm text-text-muted">
              {quoteBy[locale]}
            </figcaption>
          </figure>
        )}
        {clientConsent && (
          <dl className="w-full gap-x-6 gap-y-4 grid grid-cols-1 sm:grid-cols-3">
            {scale.map((item) => (
              <div
                key={item.label.en}
                className="flex flex-col-reverse justify-end"
              >
                <dt className="text-sm text-text-muted">
                  {item.label[locale]}
                </dt>
                <dd className="text-lg font-semibold text-text-main">
                  {item.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <div className="gap-x-6 gap-y-2 flex flex-col sm:flex-row sm:flex-wrap">
          <Link
            className="text-link"
            to={`/${locale}/insights/first-cooling-as-a-service-project-commissioning/`}
          >
            {meta.firstProjectUpdateLink}
          </Link>
          <Link
            className="text-link"
            to={paths.page(locale, 'measurement-verification')}
          >
            {meta.firstProjectLink}
          </Link>
        </div>
      </div>
      <div className="border-t lg:border-t-0 lg:border-l border-sep-light flex flex-col">
        {photo && (
          <img
            src={photo}
            alt={firstProjectClient(locale)}
            loading="lazy"
            className="w-full aspect-[16/9] object-cover"
          />
        )}
        {project.photos.length > 1 && (
          <div className="px-6 lg:px-10 pt-6">
            <PhotoGallery locale={locale} photos={project.photos.slice(1)} />
          </div>
        )}
        <ol className="p-6 lg:p-10 flex flex-col">
          {stages.map((stage, index) => {
            const done = index < currentStage;
            const current = index === currentStage;
            const last = index === stages.length - 1;
            return (
              <li
                key={stage.title.en}
                aria-current={current ? 'step' : undefined}
                className="gap-x-4 flex flex-row"
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`w-6 h-6 flex-shrink-0 rounded-full border-2 flex items-center justify-center ${dotClass(done, current)}`}
                  >
                    {done && <Icon name="check" size={14} strokeWidth={3} />}
                    {current && (
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-green-ink" />
                    )}
                  </span>
                  {!last && (
                    <span
                      className={`w-0.5 flex-1 ${done ? 'bg-brand-green-ink' : 'bg-sep-light'}`}
                    />
                  )}
                </div>
                <div className={last ? '' : 'pb-6'}>
                  <p className="font-semibold text-text-main">
                    {stage.title[locale]}
                    {current && (
                      <span className="ml-2 font-medium text-brand-green-ink">
                        {NOW[locale]}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-text-muted">
                    {stage.when[locale]}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default FirstProjectNotice;
