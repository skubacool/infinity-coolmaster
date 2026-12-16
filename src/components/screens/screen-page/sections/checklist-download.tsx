import { Locale } from '../../../../models/_commons/localized';
import { p } from '../../../../utils/path-utils';
import SafeArea from '../../../_commons/safe-area';

const TEXT = {
  en: {
    text: 'Download the checklist to share with your finance, procurement and engineering teams.',
    th: 'Thai (PDF)',
    en: 'English (PDF)',
  },
  th: {
    text: 'ดาวน์โหลดเช็กลิสต์ไว้แบ่งปันกับฝ่ายการเงิน จัดซื้อ และวิศวกรรม',
    th: 'ภาษาไทย (PDF)',
    en: 'ภาษาอังกฤษ (PDF)',
  },
};

/** PDF versions of the contract checklist (scripts/make-checklist-pdf.cjs). */
const ChecklistDownload = (props: { locale: Locale }) => {
  const { locale } = props;
  const t = TEXT[locale];
  const order: Locale[] = locale === 'th' ? ['th', 'en'] : ['en', 'th'];
  return (
    <section className="pt-8 flex flex-col">
      <SafeArea>
        <div className="max-w-[880px] rounded-2xl bg-gradient-caas-soft border border-sep-pale p-5 lg:p-6 gap-4 flex flex-col md:flex-row md:items-center md:justify-between">
          <p className="text-base text-text-main">{t.text}</p>
          <div className="gap-3 flex flex-row flex-wrap flex-shrink-0">
            {order.map((lang, index) => (
              <a
                key={lang}
                className={index === 0 ? 'btn-caas' : 'btn-outline'}
                href={p(`downloads/caas-contract-checklist-${lang}.pdf`)}
                download
              >
                {t[lang]}
              </a>
            ))}
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default ChecklistDownload;
