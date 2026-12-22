import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import SafeArea from '../../../../_commons/safe-area';
import TextLines from '../../../../_commons/text-lines';
import Icon from '../../../../_commons/icon';

/** FAQ accordion — objection handling right before the lead form. */
const SectionFaq = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const { faqs = [] } = useVmScreenFront();

  if (!faqs.length) return null;
  return (
    <section className="py-14 lg:py-24 bg-bg-base border-b border-sep-light flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="gap-x-16 gap-y-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start">
          <div className="gap-y-3 flex flex-col">
            <h2 className="section-title">
              {l(locale, localizations, 'front.title-faq')}
            </h2>
            <p className="section-lead">
              {l(locale, localizations, 'front.excerpt-faq')}
            </p>
          </div>
          <div className="border-t border-sep-smoke flex flex-col">
            {faqs.map((faq) => {
              const { id, question, answer } = faq;
              return (
                <details key={id} className="group border-b border-sep-smoke">
                  <summary className="cursor-pointer select-none list-none py-5 gap-x-4 flex flex-row justify-start items-center">
                    <span className="flex-1 text-base lg:text-lg font-semibold text-text-main">
                      {question[locale]}
                    </span>
                    <span className="flex-shrink-0 text-brand-blue-ink transition-transform duration-200 group-open:rotate-180">
                      <Icon name="chevron-down" size={18} />
                    </span>
                  </summary>
                  <p className="pb-6 max-w-[68ch] leading-relaxed text-text-muted">
                    <TextLines text={answer[locale]} />
                  </p>
                </details>
              );
            })}
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionFaq;
