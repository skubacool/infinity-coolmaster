import {
  FormEvent,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { Locale } from '../../../models/_commons/localized';
import { Sector } from '../../../models/sector';
import { l } from '../../../utils/localization-utils';
import { useVmScreen } from '../../../stores/vm-screen';
import { insertLead } from '../../../apis/lead';
import Icon from '../icon';
import { Link } from 'react-router-dom';
import { paths } from '../../../config/routes';
import { siteMeta } from '../../../seo/pages';
import { trackLead } from '../../../utils/analytics';
import {
  PREFILL_EVENT,
  billToRange,
  getLeadPrefill,
} from '../../../utils/lead-prefill';

export interface LeadFormProps {
  locale?: Locale;
  sectors?: Sector[];
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

// `value` is what gets stored (always the English band, so the estimator
// prefill and the leads inbox stay consistent); `label` is what the visitor
// reads in their own language.
const BILL_RANGES: { value: string; label: Record<Locale, string> }[] = [
  {
    value: '< 500,000 THB / month',
    label: {
      en: '< 500,000 THB / month',
      th: 'ต่ำกว่า 500,000 บาท/เดือน',
    },
  },
  {
    value: '500,000 – 1,000,000 THB / month',
    label: {
      en: '500,000 – 1,000,000 THB / month',
      th: '500,000 – 1,000,000 บาท/เดือน',
    },
  },
  {
    value: '1,000,000 – 5,000,000 THB / month',
    label: {
      en: '1,000,000 – 5,000,000 THB / month',
      th: '1,000,000 – 5,000,000 บาท/เดือน',
    },
  },
  {
    value: '> 5,000,000 THB / month',
    label: {
      en: '> 5,000,000 THB / month',
      th: 'มากกว่า 5,000,000 บาท/เดือน',
    },
  },
];

const inputClass =
  'w-full rounded-md border border-sep-smoke bg-white px-4 py-3 text-base text-text-main placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue transition-shadow';

const LeadForm = (props: PropsWithChildren<LeadFormProps>) => {
  const { locale = 'en', sectors = [] } = props;

  const { localizations = [] } = useVmScreen();

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [lineId, setLineId] = useState('');
  // Pre-filled when the visitor came from the savings estimator.
  const prefill = getLeadPrefill();
  const [currentBill, setCurrentBill] = useState(() =>
    prefill ? billToRange(prefill.bill) : ''
  );
  const [industry, setIndustry] = useState(prefill?.industry ?? '');
  useEffect(() => {
    const onPrefill = () => {
      const next = getLeadPrefill();
      if (next) setCurrentBill(billToRange(next.bill));
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);
  const [website, setWebsite] = useState(''); // honeypot — people never see it
  const [state, setState] = useState<SubmitState>('idle');
  const [validationError, setValidationError] = useState(false);

  const t = useCallback(
    (key: string) => l(locale, localizations, key),
    [locale, localizations]
  );

  // Only the essentials are required — phone and bill are optional to reduce
  // friction; we qualify the rest on the follow-up call.
  const isValid = useMemo(() => {
    return Boolean(
      companyName.trim() &&
      contactPerson.trim() &&
      /^\S+@\S+\.\S+$/.test(email) &&
      industry
    );
  }, [companyName, contactPerson, email, industry]);

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!isValid) {
        setValidationError(true);
        return;
      }
      setValidationError(false);
      setState('submitting');
      try {
        await insertLead({
          company_name: companyName.trim(),
          contact_person: contactPerson.trim(),
          email: email.trim(),
          phone: phone.trim(),
          line_id: lineId.trim(),
          current_bill: currentBill,
          industry,
          website,
        });
        setState('success');
        trackLead({ industry });
      } catch (error) {
        console.error('>>error<< insert_lead', error);
        setState('error');
      }
    },
    [
      isValid,
      companyName,
      contactPerson,
      email,
      phone,
      lineId,
      currentBill,
      industry,
      website,
    ]
  );

  if (state === 'success') {
    return (
      <div className="card-premium p-8 lg:p-12 gap-y-4 flex flex-col justify-center items-center text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-caas-soft flex flex-col justify-center items-center text-brand-green">
          <Icon name="guaranteed" size={32} />
        </div>
        <h3 className="text-2xl font-semibold text-text-main">
          {t('form.success-title')}
        </h3>
        <p className="text-base text-text-muted max-w-[420px]">
          {t('form.success-message')}
        </p>
      </div>
    );
  }

  return (
    <form
      className="card-premium p-6 lg:p-10 gap-y-5 flex flex-col justify-start items-stretch"
      onSubmit={onSubmit}
      noValidate
    >
      <h3 className="text-xl lg:text-2hxl font-semibold text-text-main">
        {t('form.title')}
      </h3>
      {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
      <input
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="gap-5 grid grid-cols-1 lg:grid-cols-2">
        <label className="gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.company')} *
          </span>
          <input
            className={inputClass}
            type="text"
            name="company_name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            required
          />
        </label>
        <label className="gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.contact-person')} *
          </span>
          <input
            className={inputClass}
            type="text"
            name="contact_person"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            required
          />
        </label>
        <label className="gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.email')} *
          </span>
          <input
            className={inputClass}
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.phone')}
          </span>
          <input
            className={inputClass}
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <label className="gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.line-id')}
          </span>
          <input
            className={inputClass}
            type="text"
            name="line_id"
            value={lineId}
            onChange={(e) => setLineId(e.target.value)}
            maxLength={100}
            autoComplete="off"
          />
        </label>
        <label className="gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.industry')} *
          </span>
          <select
            className={inputClass}
            name="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            required
          >
            <option value="" disabled>
              {t('form.select-placeholder')}
            </option>
            {sectors.map((sector) => (
              <option key={sector.key} value={sector.key}>
                {sector.title[locale]}
              </option>
            ))}
            <option value="other">{t('form.industry-other')}</option>
          </select>
        </label>
        <label className="lg:col-span-2 gap-y-1.5 flex flex-col justify-start items-stretch">
          <span className="text-sm font-medium text-text-main">
            {t('form.current-bill')}
          </span>
          <select
            className={inputClass}
            name="current_bill"
            value={currentBill}
            onChange={(e) => setCurrentBill(e.target.value)}
          >
            <option value="" disabled>
              {t('form.select-placeholder')}
            </option>
            {BILL_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label[locale]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {validationError && (
        <p className="text-sm text-red-700">{t('form.required')}</p>
      )}
      {state === 'error' && (
        <p className="text-sm text-red-700">{t('form.error-message')}</p>
      )}
      <button
        className="btn-caas disabled:opacity-60 disabled:cursor-not-allowed"
        type="submit"
        disabled={state === 'submitting'}
      >
        {state === 'submitting' ? t('form.submitting') : t('form.submit')}
        <Icon name="arrow-right" size={18} />
      </button>
      <p className="text-xs text-title-pale text-center">
        {t('form.privacy-note')}{' '}
        <Link
          className="underline underline-offset-2 hover:text-brand-blue-ink"
          to={paths.page(locale, 'privacy-policy')}
        >
          {siteMeta(locale).privacyLink}
        </Link>
      </p>
    </form>
  );
};

export default LeadForm;
