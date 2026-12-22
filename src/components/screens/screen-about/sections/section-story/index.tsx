import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import ContractGlance from '../../../../_commons/contract-glance';

/** Why the company exists, beside the contract terms it offers. */
const SectionStory = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const highlight = l(locale, localizations, 'about.story-highlight');
  const paragraphs = l(locale, localizations, 'about.story')
    .split(/\n+/)
    .filter(Boolean);

  return (
    <section className="py-14 lg:py-20 flex flex-col">
      <SafeArea>
        <div className="gap-x-16 gap-y-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] items-start">
          <div className="gap-y-5 flex flex-col">
            {paragraphs.map((text) => {
              const [before, after] = highlight
                ? text.split(highlight)
                : [text];
              return (
                <p
                  key={text}
                  className="max-w-[64ch] text-lg lg:text-xl leading-relaxed text-text-main"
                >
                  {before}
                  {after !== undefined && (
                    <>
                      <strong className="font-semibold text-brand-green-ink">
                        {highlight}
                      </strong>
                      {after}
                    </>
                  )}
                </p>
              );
            })}
          </div>
          <ContractGlance locale={locale} />
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionStory;
