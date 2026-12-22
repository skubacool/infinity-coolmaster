import { useState } from 'react';
import { Link } from 'react-router-dom';

import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { paths } from '../../../../../config/routes';
import { setLeadPrefill } from '../../../../../utils/lead-prefill';
import { trackEvent } from '../../../../../utils/analytics';
import {
  estimateSavings,
  formatBillInput,
  formatThb,
  parseBill,
} from '../../../../../utils/savings-estimate';
import SafeArea from '../../../../_commons/safe-area';
import TextLines from '../../../../_commons/text-lines';
import PlantSchematic from './plant-schematic';

const TEXT = {
  en: {
    billLabel: 'What is your monthly electricity bill?',
    baht: 'baht',
    placeholder: 'e.g. 1,000,000',
    hint: 'Enter it to see roughly what a more efficient cooling plant could save.',
    result: 'Estimated saving',
    perYear: 'a year',
    basis:
      'A rough range: 8–18% of the whole bill, before our service fee. The free audit gives you your own figure.',
    how: 'Open the full calculator',
    caption: 'One contract covers everything on the green side of the meter.',
  },
  th: {
    billLabel: 'ค่าไฟฟ้าต่อเดือนของคุณเท่าไร',
    baht: 'บาท',
    placeholder: 'เช่น 1,000,000',
    hint: 'กรอกตัวเลขเพื่อดูผลประหยัดคร่าว ๆ จากระบบทำความเย็นที่มีประสิทธิภาพกว่า',
    result: 'ผลประหยัดโดยประมาณ',
    perYear: 'ต่อปี',
    basis:
      'ช่วงตัวเลขคร่าว ๆ คิดที่ 8–18% ของค่าไฟทั้งหมด ก่อนหักค่าบริการของเรา การประเมินฟรีจะให้ตัวเลขของอาคารคุณเอง',
    how: 'เปิดเครื่องคำนวณแบบละเอียด',
    caption: 'สัญญาเดียวครอบคลุมทุกอย่างในฝั่งสีเขียวของมิเตอร์',
  },
};

/** Headline, the savings field that starts a lead, and who owns what. */
const SectionHero = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const t = TEXT[locale];
  const [bill, setBill] = useState('');
  const estimate = estimateSavings(parseBill(bill));

  const requestAudit = () => {
    if (estimate) {
      setLeadPrefill({ bill: estimate.monthly });
      trackEvent('estimator_cta', { bill: Math.round(estimate.monthly) });
    }
    document.getElementById('contact')?.scrollIntoView();
  };

  return (
    <section className="pt-10 pb-10 lg:pt-14 lg:pb-14 bg-bg-base flex flex-col">
      <SafeArea>
        <div className="gap-12 lg:gap-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center">
          <div className="flex flex-col items-start">
            <h1 className="text-4xl sm:text-5xl xl:text-[3.25rem] font-semibold tracking-tight leading-[1.1] text-text-main text-balance">
              <TextLines text={l(locale, localizations, 'front.cta')} />
            </h1>
            <p className="mt-5 max-w-[58ch] text-base lg:text-lg leading-relaxed text-text-muted">
              {l(locale, localizations, 'front.excerpt-cta')}
            </p>

            <div className="mt-7 w-full max-w-[580px]">
              <label
                htmlFor="hero-bill"
                className="block text-base font-semibold text-text-main"
              >
                {t.billLabel}
              </label>
              <div className="mt-2 gap-3 flex flex-col sm:flex-row">
                <span className="flex-1 min-w-0 flex flex-row items-center rounded-md border border-sep-smoke bg-white focus-within:outline focus-within:outline-2 focus-within:outline-brand-blue-ink">
                  <input
                    id="hero-bill"
                    className="w-full min-w-0 rounded-md bg-transparent !outline-none px-4 py-3 text-lg font-medium tabular-nums text-text-main placeholder:font-normal placeholder:text-title-light"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder={t.placeholder}
                    value={bill}
                    onChange={(e) => setBill(formatBillInput(e.target.value))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') requestAudit();
                    }}
                    aria-describedby="hero-estimate"
                  />
                  <span className="px-4 text-text-muted">{t.baht}</span>
                </span>
                <button
                  type="button"
                  className="btn-caas"
                  onClick={requestAudit}
                >
                  {l(locale, localizations, 'front.cta-primary')}
                </button>
              </div>
              {/* Fixed height, so the page does not jump when the result appears. */}
              <div
                id="hero-estimate"
                aria-live="polite"
                className="mt-3 min-h-[120px] sm:min-h-[92px] text-sm leading-relaxed text-text-muted"
              >
                {estimate ? (
                  <>
                    <p className="text-base text-text-main">
                      {t.result}{' '}
                      <strong className="font-semibold tabular-nums text-brand-green-ink">
                        {formatThb(estimate.low)} – {formatThb(estimate.high)}
                      </strong>{' '}
                      {t.perYear}
                    </p>
                    <p className="mt-1">
                      {t.basis}{' '}
                      <Link
                        className="text-link"
                        to={paths.page(locale, 'savings-calculator')}
                      >
                        {t.how}
                      </Link>
                    </p>
                  </>
                ) : (
                  <p>{t.hint}</p>
                )}
              </div>
            </div>
          </div>

          <figure className="w-full max-w-[560px] mx-auto lg:mx-0">
            <PlantSchematic locale={locale} />
            <figcaption className="mt-3 text-sm text-text-muted">
              {t.caption}
            </figcaption>
          </figure>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionHero;
