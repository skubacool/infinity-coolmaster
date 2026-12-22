import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';

/** Confirmed contract terms; keep in step with the pricing-model page. */
const TEXT = {
  en: {
    title: 'Standard contract terms',
    rows: [
      ['Upfront investment', '฿0'],
      ['Guaranteed energy saving', 'At least 10%'],
      ['Contract length', '5–10 years'],
      ['Savings report', 'Every month'],
      ['Measurement method', 'IPMVP-aligned'],
    ],
  },
  th: {
    title: 'เงื่อนไขมาตรฐานของสัญญา',
    rows: [
      ['เงินลงทุนก้อนแรก', '฿0'],
      ['รับประกันผลประหยัดพลังงาน', 'ขั้นต่ำ 10%'],
      ['ระยะเวลาสัญญา', '5–10 ปี'],
      ['รายงานผลประหยัด', 'ทุกเดือน'],
      ['วิธีตรวจวัด', 'ตามแนวทาง IPMVP'],
    ],
  },
};

const SectionTerms = () => {
  const { locale = 'en' } = useVmScreen();
  const t = TEXT[locale];

  return (
    <section
      aria-label={t.title}
      className="border-t border-sep-light bg-bg-base flex flex-col"
    >
      <SafeArea>
        <dl className="py-6 gap-x-8 gap-y-5 grid grid-cols-2 md:grid-cols-3 lg:flex lg:justify-between">
          {t.rows.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-text-muted">{label}</dt>
              <dd className="text-xl lg:text-2xl font-semibold text-text-main">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </SafeArea>
    </section>
  );
};

export default SectionTerms;
