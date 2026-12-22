import { Link } from 'react-router-dom';

import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import { paths } from '../../../../../config/routes';

/** Share of the baseline a client may use before the guarantee pays out. */
const GUARANTEED_MAX = 90;
const MISSED_EXAMPLE = 94;

const TEXT = {
  en: {
    title: 'If the saving falls short, we pay the difference',
    lead: 'The guarantee is a clause in your contract. Every month, the plant’s metered energy use is compared with a baseline you agreed before work started.',
    steps: [
      [
        'Agree the baseline',
        'Built with you from at least 12 months of your own data, and adjusted for weather and how the site is used.',
      ],
      [
        'Meter the new plant',
        'Electricity in and cooling out are measured continuously.',
      ],
      [
        'Settle every month',
        'You get an IPMVP-aligned report that you or a third party can audit. Any shortfall against the guarantee is ours to pay.',
      ],
    ],
    link: 'How we measure and verify savings',
    chart: 'Energy used for cooling, as a share of your baseline',
    base: 'Your agreed baseline',
    max: 'The most you should use under the guarantee',
    miss: 'A month that misses the guarantee',
    pay: 'We pay for these 4 points',
    note: 'Worked example with a 10% guarantee. These are not project results.',
  },
  th: {
    title: 'หากผลประหยัดไม่ถึงที่รับประกัน เราชดเชยส่วนต่าง',
    lead: 'การรับประกันเป็นข้อหนึ่งในสัญญาของคุณ ทุกเดือนเราเทียบการใช้พลังงานที่วัดจากมิเตอร์กับค่าฐาน (Baseline) ที่ตกลงกันไว้ก่อนเริ่มงาน',
    steps: [
      [
        'ตกลงค่าฐานร่วมกัน',
        'สร้างจากข้อมูลของคุณเองย้อนหลังอย่างน้อย 12 เดือน และปรับตามสภาพอากาศและการใช้งานจริง',
      ],
      [
        'วัดระบบใหม่ด้วยมิเตอร์',
        'วัดทั้งไฟฟ้าที่ใช้และความเย็นที่ผลิตได้อย่างต่อเนื่อง',
      ],
      [
        'สรุปผลทุกเดือน',
        'คุณได้รับรายงานตามแนวทาง IPMVP ที่คุณหรือบุคคลที่สามตรวจสอบได้ หากต่ำกว่าที่รับประกัน เราเป็นผู้จ่ายส่วนต่าง',
      ],
    ],
    link: 'วิธีที่เราตรวจวัดและพิสูจน์ผลประหยัด',
    chart: 'พลังงานที่ใช้ทำความเย็น เทียบกับค่าฐานของคุณ',
    base: 'ค่าฐานที่ตกลงร่วมกัน',
    max: 'ใช้ได้ไม่เกินนี้ตามที่รับประกัน',
    miss: 'ตัวอย่างเดือนที่ไม่ถึงเป้ารับประกัน',
    pay: 'เราจ่ายส่วนที่เกิน 4 จุดนี้',
    note: 'ตัวอย่างการคำนวณที่รับประกัน 10% ไม่ใช่ผลจากโครงการจริง',
  },
};

const Bar = (props: {
  label: string;
  value: number;
  baseline?: boolean;
  over?: number;
}) => {
  const { label, value, baseline, over = 0 } = props;
  return (
    <>
      <div className="gap-x-4 flex flex-row justify-between items-baseline text-text-main">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{value}%</span>
      </div>
      <div className="mt-2 h-9 bg-bg-soft flex flex-row">
        <span
          className={baseline ? 'bg-sep-smoke' : 'bg-brand-green-ink'}
          style={{ width: `${value - over}%` }}
        />
        {over > 0 && (
          <span className="bg-[#C2571A]" style={{ width: `${over}%` }} />
        )}
      </div>
    </>
  );
};

const SectionGuarantee = () => {
  const { locale = 'en' } = useVmScreen();
  const t = TEXT[locale];

  return (
    <section className="py-14 lg:py-24 bg-bg-base flex flex-col">
      <SafeArea>
        <div className="gap-12 lg:gap-16 grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="gap-y-6 flex flex-col">
            <h2 className="section-title">{t.title}</h2>
            <p className="section-lead">{t.lead}</p>
            <dl className="gap-y-5 flex flex-col">
              {t.steps.map(([title, text]) => (
                <div key={title}>
                  <dt className="font-semibold text-text-main">{title}</dt>
                  <dd className="mt-1 max-w-[62ch] text-text-muted leading-relaxed">
                    {text}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              className="text-link self-start"
              to={paths.page(locale, 'measurement-verification')}
            >
              {t.link}
            </Link>
          </div>

          <figure className="card-premium p-6 lg:p-8">
            <figcaption className="text-lg font-semibold text-text-main">
              {t.chart}
            </figcaption>
            <ul className="mt-6 gap-y-6 flex flex-col">
              <li>
                <Bar label={t.base} value={100} baseline />
              </li>
              <li>
                <Bar label={t.max} value={GUARANTEED_MAX} />
              </li>
              <li>
                <Bar
                  label={t.miss}
                  value={MISSED_EXAMPLE}
                  over={MISSED_EXAMPLE - GUARANTEED_MAX}
                />
                <p className="mt-2 text-right font-semibold text-[#A34411]">
                  {t.pay}
                </p>
              </li>
            </ul>
            <p className="mt-6 text-sm text-text-muted">{t.note}</p>
          </figure>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionGuarantee;
