import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import Icon from '../../../../_commons/icon';
import { paths } from '../../../../../config/routes';
import { setLeadPrefill } from '../../../../../utils/lead-prefill';
import { trackEvent } from '../../../../../utils/analytics';
import {
  SAVINGS_HIGH,
  SAVINGS_LOW,
  formatBillInput,
  formatThb,
} from '../../../../../utils/savings-estimate';
import { TGO_GRID_FACTOR } from '../../../screen-page/sections/quick-calculators';

/** Savings calculator page tool; the maths is in utils/savings-estimate. */
/** Rough average Thai commercial/industrial tariff incl. Ft, used only to turn THB into kWh. */
const AVG_TARIFF_THB_PER_KWH = 4.5;

const inputClass =
  'w-full rounded-md border border-sep-smoke bg-white px-4 py-3 text-base text-text-main placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue';

const formatT = (value: number): string =>
  value >= 100 ? Math.round(value).toLocaleString('en-US') : value.toFixed(1);

const SectionEstimator = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();

  const [bill, setBill] = useState('');

  const t = (key: string) => l(locale, localizations, key);

  const result = useMemo(() => {
    const monthly = Number(bill.replace(/[^0-9.]/g, ''));
    if (!monthly || monthly <= 0) return null;
    const annual = monthly * 12;
    return {
      monthly,
      low: annual * SAVINGS_LOW,
      high: annual * SAVINGS_HIGH,
      // Cost of waiting = the savings forgone each month the project is delayed.
      waitLow: monthly * SAVINGS_LOW,
      waitHigh: monthly * SAVINGS_HIGH,
      // Avoided CO2 (tonnes/yr) from the kWh saved at the assumed tariff.
      co2Low:
        (((annual * SAVINGS_LOW) / AVG_TARIFF_THB_PER_KWH) * TGO_GRID_FACTOR) /
        1000,
      co2High:
        (((annual * SAVINGS_HIGH) / AVG_TARIFF_THB_PER_KWH) * TGO_GRID_FACTOR) /
        1000,
    };
  }, [bill]);

  const navigate = useNavigate();

  /** Hands the inputs to the audit form (on this page, or on the contact page). */
  const requestAudit = () => {
    if (!result) return;
    setLeadPrefill({ bill: result.monthly });
    trackEvent('estimator_cta', { bill: Math.round(result.monthly) });
    const contact = document.getElementById('contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(paths.page(locale, 'contact'));
    }
  };

  return (
    <section className="py-10 lg:py-14 bg-bg-base flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="w-full max-w-[960px] card-premium overflow-hidden bg-gradient-caas-soft flex flex-col lg:flex-row justify-start items-stretch">
          {/* Left: intro + inputs */}
          <div className="flex-1 p-7 lg:p-10 gap-y-5 flex flex-col justify-center items-stretch">
            <div className="gap-y-2 flex flex-col">
              <span className="kicker">
                <Icon name="chart" size={14} />
                {t('estimator.kicker')}
              </span>
              <h2 className="text-2xl lg:text-3hxl font-semibold tracking-tight text-text-main">
                {t('front.title-estimator')}
              </h2>
              <p className="text-sm lg:text-base text-text-muted">
                {t('front.excerpt-estimator')}
              </p>
            </div>
            <label className="gap-y-1.5 flex flex-col">
              <span className="text-sm font-medium text-text-muted">
                {t('estimator.bill-label')}
              </span>
              <input
                className={inputClass}
                type="text"
                inputMode="numeric"
                placeholder={t('estimator.bill-placeholder')}
                value={bill}
                onChange={(e) => setBill(formatBillInput(e.target.value))}
              />
            </label>
          </div>

          {/* Right: result */}
          <div className="flex-1 p-7 lg:p-10 bg-white border-t lg:border-t-0 lg:border-l border-sep-pale flex flex-col justify-center items-stretch">
            {result ? (
              <div className="gap-y-3 flex flex-col justify-center items-start">
                <span className="text-sm font-medium text-text-muted">
                  {t('estimator.result-label')}
                </span>
                <span className="text-3xl lg:text-5xl font-semibold tracking-tight text-brand-green-ink leading-tight">
                  {formatThb(result.low)} – {formatThb(result.high)}
                </span>
                <span className="text-sm text-text-muted">
                  {t('estimator.result-per-year')}
                </span>
                <ul className="mt-1 w-full gap-y-3 flex flex-col text-sm text-text-main">
                  <li className="rounded-md bg-bg-base border border-sep-pale px-4 py-3">
                    <span className="block text-text-muted">
                      {t('estimator.wait-text')}
                    </span>
                    <span className="font-semibold text-base">
                      {formatThb(result.waitLow)} –{' '}
                      {formatThb(result.waitHigh)}{' '}
                    </span>
                    {t('estimator.per-month')}
                  </li>
                  <li className="rounded-md bg-bg-base border border-sep-pale px-4 py-3">
                    <span className="block text-text-muted">
                      {t('estimator.carbon-text')}
                    </span>
                    <span className="font-semibold text-base">
                      {formatT(result.co2Low)} – {formatT(result.co2High)}{' '}
                    </span>
                    {t('estimator.carbon-unit')}
                  </li>
                  <li className="gap-x-2 flex flex-row items-start">
                    <Icon
                      name="check"
                      size={16}
                      className="mt-0.5 flex-shrink-0 text-brand-green-ink"
                    />
                    {t('estimator.zero-capex')}
                  </li>
                </ul>
                <p className="mt-1 text-xs text-title-pale leading-relaxed">
                  {t('estimator.result-note')} {t('estimator.assumption')}
                </p>
                <button className="btn-caas mt-3" onClick={requestAudit}>
                  {t('estimator.cta')}
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
            ) : (
              <div className="gap-y-3 flex flex-col justify-center items-center text-center">
                <div className="w-14 h-14 rounded-lg bg-gradient-caas-soft border border-sep-pale flex flex-col justify-center items-center text-brand-green">
                  <Icon name="bolt" size={28} />
                </div>
                <p className="text-sm text-text-muted max-w-[260px]">
                  {t('estimator.empty')}
                </p>
              </div>
            )}
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionEstimator;
