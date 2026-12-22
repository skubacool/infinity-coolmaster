import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import CompanyFacts from '../../../../_commons/company-facts';

const TITLE = {
  en: 'Who you would be signing with',
  th: 'บริษัทที่คุณจะทำสัญญาด้วย',
};

const SectionCompany = () => {
  const { locale = 'en' } = useVmScreen();

  return (
    <section className="py-14 lg:py-24 bg-bg-soft flex flex-col">
      <SafeArea>
        <h2 className="section-title">{TITLE[locale]}</h2>
        <div className="mt-8">
          <CompanyFacts locale={locale} />
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionCompany;
