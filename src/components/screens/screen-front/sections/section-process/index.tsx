import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import SafeArea from '../../../../_commons/safe-area';

/** From first call to monthly report, in order. */
const SectionProcess = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const { processSteps = [] } = useVmScreenFront();

  if (!processSteps.length) return null;
  return (
    <section className="py-14 lg:py-24 bg-bg-base flex flex-col">
      <SafeArea>
        <div className="gap-y-4 flex flex-col">
          <h2 className="section-title">
            {l(locale, localizations, 'front.title-process')}
          </h2>
          <p className="section-lead">
            {l(locale, localizations, 'front.excerpt-process')}
          </p>
        </div>
        <ol className="mt-10 gap-x-6 gap-y-8 grid grid-cols-1 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <li
              key={step.id}
              className="lg:pt-5 lg:border-t-2 border-text-main gap-x-4 grid grid-cols-[2rem_1fr] lg:block"
            >
              <span className="text-2xl leading-7 font-semibold text-brand-green-ink tabular-nums">
                {index + 1}
              </span>
              <div>
                <h3 className="lg:mt-2 text-lg font-semibold text-text-main">
                  {step.title[locale]}
                </h3>
                <p className="mt-1 leading-relaxed text-text-muted">
                  {step.excerpt[locale]}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </SafeArea>
    </section>
  );
};

export default SectionProcess;
