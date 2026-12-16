import { Link } from 'react-router-dom';

import { Locale } from '../../../../models/_commons/localized';
import { paths } from '../../../../config/routes';
import { AUTHOR } from '../../../../seo/organization';
import SafeArea from '../../../_commons/safe-area';

const TEXT = {
  en: {
    kicker: 'Leadership',
    linkedin: 'LinkedIn profile',
    articles: 'Read the guides',
  },
  th: {
    kicker: 'ผู้บริหาร',
    linkedin: 'โปรไฟล์ LinkedIn',
    articles: 'อ่านบทความ',
  },
};

/** Person cards on the team page; the anchor id is what article bylines link to. */
const TeamSection = (props: { locale: Locale }) => {
  const { locale } = props;
  const t = TEXT[locale];
  const initials = AUTHOR.name.en
    .split(' ')
    .map((part) => part[0])
    .join('');
  return (
    <section className="py-10 lg:py-14 flex flex-col">
      <SafeArea>
        <div className="max-w-[880px] gap-y-4 flex flex-col">
          <span className="kicker">{t.kicker}</span>
          <article
            id={AUTHOR.slug}
            className="scroll-mt-28 card-premium p-6 lg:p-8 gap-6 flex flex-col sm:flex-row items-start"
          >
            {AUTHOR.image ? (
              <img
                src={AUTHOR.image}
                alt={AUTHOR.name[locale]}
                className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <span
                aria-hidden="true"
                className="w-24 h-24 rounded-full bg-gradient-caas flex flex-shrink-0 items-center justify-center text-2xl font-semibold text-white"
              >
                {initials}
              </span>
            )}
            <div className="gap-y-2 flex flex-col">
              <h2 className="text-2xl font-semibold text-text-main">
                {AUTHOR.name[locale]}
              </h2>
              <p className="text-base font-medium text-brand-green-ink">
                {AUTHOR.jobTitle[locale]}
              </p>
              <p className="text-base leading-relaxed text-text-muted">
                {AUTHOR.bio[locale]}
              </p>
              <div className="mt-2 gap-x-6 gap-y-2 flex flex-row flex-wrap">
                <a
                  className="text-base font-medium text-brand-blue-ink underline underline-offset-4"
                  href={AUTHOR.linkedin}
                  target="_blank"
                  rel="noopener noreferrer me"
                >
                  {t.linkedin} ↗
                </a>
                <Link
                  className="text-base font-medium text-brand-blue-ink underline underline-offset-4"
                  to={paths.insights(locale)}
                >
                  {t.articles}
                </Link>
              </div>
            </div>
          </article>
        </div>
      </SafeArea>
    </section>
  );
};

export default TeamSection;
