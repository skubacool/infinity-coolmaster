import { Link } from 'react-router-dom';

import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import { paths } from '../../../../../config/routes';

/** Short version of the table on the caas-vs-buying-chiller page. */
const TEXT = {
  en: {
    title: 'Buying, an ESCO contract, or cooling as a service',
    lead: 'All three can replace an ageing chiller plant. They differ in who pays, who runs the plant, and who carries the risk that the savings do not appear.',
    headers: ['Buy', 'ESCO contract', 'Cooling as a service'],
    rows: [
      [
        'Who pays for the plant',
        'You, in full',
        'Varies, often shared',
        'Infinity CoolMaster',
      ],
      ['Who operates and maintains it', 'You', 'Varies', 'Infinity CoolMaster'],
      [
        'Who carries the performance risk',
        'You',
        'Shared, per contract',
        'Infinity CoolMaster, with a written minimum saving',
      ],
      [
        'How savings are measured',
        'Optional',
        'Usually IPMVP',
        'Monthly, IPMVP-aligned',
      ],
      [
        'At the end of the term',
        'You own it',
        'You usually own it',
        'Renew, or take ownership on agreed terms',
      ],
    ],
    note: 'Typical arrangements; terms vary between providers. Buying can be the better choice if you have capital available and a strong in-house plant team.',
    link: 'Read the full comparison, including leasing',
  },
  th: {
    title: 'ซื้อเอง ทำสัญญา ESCO หรือใช้ Cooling-as-a-Service',
    lead: 'ทั้งสามทางเลือกใช้เปลี่ยนระบบชิลเลอร์เก่าได้ ต่างกันที่ใครลงทุน ใครดูแลระบบ และใครรับความเสี่ยงหากไม่เกิดผลประหยัด',
    headers: ['ซื้อเอง', 'สัญญา ESCO', 'Cooling-as-a-Service'],
    rows: [
      [
        'ใครลงทุนระบบ',
        'คุณ เต็มจำนวน',
        'แตกต่างกัน มักร่วมลงทุน',
        'Infinity CoolMaster',
      ],
      ['ใครดูแลและบำรุงรักษา', 'คุณ', 'แตกต่างกัน', 'Infinity CoolMaster'],
      [
        'ใครรับความเสี่ยงด้านผลประหยัด',
        'คุณ',
        'แบ่งกันตามสัญญา',
        'Infinity CoolMaster พร้อมผลประหยัดขั้นต่ำในสัญญา',
      ],
      [
        'ตรวจวัดผลประหยัดอย่างไร',
        'ไม่บังคับ',
        'มักใช้ IPMVP',
        'ทุกเดือน ตามแนวทาง IPMVP',
      ],
      [
        'เมื่อครบสัญญา',
        'เป็นของคุณ',
        'ส่วนใหญ่เป็นของคุณ',
        'ต่อสัญญา หรือรับโอนตามเงื่อนไขที่ตกลง',
      ],
    ],
    note: 'เป็นรูปแบบทั่วไป เงื่อนไขต่างกันในแต่ละผู้ให้บริการ การซื้อเองอาจเหมาะกว่าหากคุณมีเงินลงทุนพร้อมและมีทีมวิศวกรภายในที่แข็งแรง',
    link: 'อ่านตารางเปรียบเทียบฉบับเต็ม รวมถึงการเช่า',
  },
};

const SectionCompare = () => {
  const { locale = 'en' } = useVmScreen();
  const t = TEXT[locale];

  return (
    <section className="py-14 lg:py-24 bg-bg-soft flex flex-col">
      <SafeArea>
        <div className="gap-y-4 flex flex-col">
          <h2 className="section-title max-w-[28ch]">{t.title}</h2>
          <p className="section-lead">{t.lead}</p>
        </div>

        {/* Wide screens: a table. Small screens: one block per question. */}
        <div className="mt-8 card-premium overflow-hidden">
          <table className="w-full text-left block md:table">
            <thead className="hidden md:table-header-group">
              <tr>
                <td className="w-1/4 p-5" />
                {t.headers.map((header, index) => (
                  <th
                    key={header}
                    scope="col"
                    className={`w-1/4 p-5 font-semibold ${
                      index === 2
                        ? 'bg-brand-green-ink text-white'
                        : 'text-text-main'
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {t.rows.map(([label, ...cells]) => (
                <tr
                  key={label}
                  className="block md:table-row border-b md:border-b-0 md:border-t border-sep-light last:border-b-0"
                >
                  <th
                    scope="row"
                    className="block md:table-cell px-5 pt-5 pb-2 md:py-4 font-semibold md:font-medium text-text-main"
                  >
                    {label}
                  </th>
                  {cells.map((cell, index) => (
                    <td
                      key={t.headers[index]}
                      className={`gap-x-4 grid grid-cols-[116px_1fr] md:table-cell px-5 py-2 md:py-4 ${
                        index === 2
                          ? 'bg-[#E9F3F0] font-medium text-text-main'
                          : 'text-text-muted'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="md:hidden text-sm leading-6"
                      >
                        {t.headers[index]}
                      </span>
                      <span>{cell}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-text-muted">
          {t.note}{' '}
          <Link
            className="text-link"
            to={paths.page(locale, 'caas-vs-buying-chiller')}
          >
            {t.link}
          </Link>
        </p>
      </SafeArea>
    </section>
  );
};

export default SectionCompare;
