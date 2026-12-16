import { Locale } from '../../../../models/_commons/localized';
import { p } from '../../../../utils/path-utils';
import SafeArea from '../../../_commons/safe-area';

const FILES = [
  {
    href: 'assets/brand/logo-official.png',
    en: 'Logo (full, PNG)',
    th: 'โลโก้แบบเต็ม (PNG)',
  },
  {
    href: 'assets/brand/logo-mark.png',
    en: 'Logo mark (PNG)',
    th: 'สัญลักษณ์โลโก้ (PNG)',
  },
  {
    href: 'downloads/infinity-coolmaster-brochure-th.pdf',
    en: 'Company brochure, Thai (PDF)',
    th: 'โบรชัวร์บริษัท ภาษาไทย (PDF)',
  },
  {
    href: 'downloads/infinity-coolmaster-brochure-en.pdf',
    en: 'Company brochure, English (PDF)',
    th: 'โบรชัวร์บริษัท ภาษาอังกฤษ (PDF)',
  },
];

const TITLE = { en: 'Logos and documents', th: 'โลโก้และเอกสาร' };

/** Download list on the company-facts page. */
const MediaKit = (props: { locale: Locale }) => {
  const { locale } = props;
  return (
    <section className="pt-10 lg:pt-14 flex flex-col">
      <SafeArea>
        <div className="max-w-[880px] gap-y-4 flex flex-col">
          <h2 className="text-2xl lg:text-3hxl font-semibold tracking-tight text-text-main">
            {TITLE[locale]}
          </h2>
          <ul className="gap-3 grid grid-cols-1 sm:grid-cols-2">
            {FILES.map((file) => (
              <li key={file.href}>
                <a
                  className="h-full rounded-xl border border-sep-light bg-white px-5 py-4 flex items-center justify-between gap-4 text-base font-medium text-text-main hover:border-brand-blue"
                  href={p(file.href)}
                  download
                >
                  {file[locale]}
                  <span aria-hidden="true" className="text-brand-blue-ink">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </SafeArea>
    </section>
  );
};

export default MediaKit;
