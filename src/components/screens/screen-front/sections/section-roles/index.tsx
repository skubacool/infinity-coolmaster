import { Link } from 'react-router-dom';

import { Locale } from '../../../../../models/_commons/localized';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { PageKey, paths } from '../../../../../config/routes';
import { siteMeta } from '../../../../../seo/pages';
import SafeArea from '../../../../_commons/safe-area';

interface Role {
  who: string;
  question: string;
  answer: string;
  links: PageKey[];
}

/** Several people have to agree on a plant decision: one answer for each. */
const TEXT: Record<Locale, { title: string; roles: Role[] }> = {
  en: {
    title: 'What each decision-maker will ask',
    roles: [
      {
        who: 'Finance',
        question: 'Does it touch our capital budget or balance sheet?',
        answer:
          'There is no upfront capital. In many cases the equipment stays off your balance sheet, depending on the contract terms and your auditor’s view under TFRS 16/IFRS 16.',
        links: ['pricing-model', 'cooling-contract-calculator'],
      },
      {
        who: 'Engineering',
        question: 'Will it be reliable, and can we check the numbers?',
        answer:
          'Redundancy and switchover are planned with your team before work starts. The baseline, the metering and the monthly data are open to your engineers.',
        links: ['chiller-efficiency-check', 'engineer-downloads'],
      },
      {
        who: 'Procurement',
        question: 'Can we approve a new provider for a long contract?',
        answer:
          'Start with one site. We set out the points a 5–10 year contract should settle, including what happens if the provider fails, and we go through your supplier questionnaire at the start.',
        links: ['enterprise-procurement', 'measurement-verification'],
      },
      {
        who: 'Management',
        question: 'Is this the right model for our site?',
        answer:
          'It works best for ageing plants with long running hours, and it does not suit every site. The fit check tells you which side you are on, and we will say so if buying is the better choice.',
        links: ['caas-fit-check', 'chiller-replacement'],
      },
    ],
  },
  th: {
    title: 'คำถามจากผู้มีส่วนตัดสินใจแต่ละฝ่าย',
    roles: [
      {
        who: 'ฝ่ายการเงิน',
        question: 'กระทบงบลงทุนหรืองบดุลของเราหรือไม่',
        answer:
          'ไม่มีเงินลงทุนก้อนแรก ในหลายกรณีไม่ต้องบันทึกอุปกรณ์เป็นสินทรัพย์ในงบดุล ทั้งนี้ขึ้นกับเงื่อนไขสัญญาและความเห็นของผู้สอบบัญชี (TFRS 16)',
        links: ['pricing-model', 'cooling-contract-calculator'],
      },
      {
        who: 'ฝ่ายวิศวกรรม',
        question: 'ระบบเชื่อถือได้ไหม และเราตรวจสอบตัวเลขได้หรือไม่',
        answer:
          'เราวางแผนระบบสำรองและการสลับระบบร่วมกับทีมของคุณก่อนเริ่มงาน วิศวกรของคุณตรวจสอบค่าฐาน มิเตอร์ และข้อมูลรายเดือนได้',
        links: ['chiller-efficiency-check', 'engineer-downloads'],
      },
      {
        who: 'ฝ่ายจัดซื้อ',
        question: 'จะอนุมัติผู้ให้บริการรายใหม่สำหรับสัญญาระยะยาวได้อย่างไร',
        answer:
          'เริ่มจากหนึ่งแห่งก่อน เราสรุปเรื่องที่สัญญา 5–10 ปีควรตกลงให้ชัดเจน รวมถึงกรณีที่ผู้ให้บริการดำเนินงานต่อไม่ได้ และตอบแบบประเมินผู้ขายของคุณตั้งแต่ต้น',
        links: ['enterprise-procurement', 'measurement-verification'],
      },
      {
        who: 'ผู้บริหาร',
        question: 'รูปแบบนี้เหมาะกับอาคารของเราไหม',
        answer:
          'เหมาะที่สุดกับระบบที่ใช้งานมานานและเดินเครื่องหลายชั่วโมง และไม่ได้เหมาะกับทุกแห่ง แบบประเมินความเหมาะสมช่วยบอกได้ และหากการซื้อเองเหมาะกว่า เราจะบอกคุณตรง ๆ',
        links: ['caas-fit-check', 'chiller-replacement'],
      },
    ],
  },
};

const SectionRoles = () => {
  const { locale = 'en' } = useVmScreen();
  const t = TEXT[locale];
  const meta = siteMeta(locale);

  return (
    <section className="py-14 lg:py-24 bg-bg-base flex flex-col">
      <SafeArea>
        <h2 className="section-title">{t.title}</h2>
        <div className="mt-8 divide-y divide-sep-light border-y border-sep-light">
          {t.roles.map((role) => (
            <div
              key={role.who}
              className="py-7 gap-x-10 gap-y-3 grid grid-cols-1 lg:grid-cols-[160px_minmax(0,1fr)_280px]"
            >
              <p className="text-lg font-semibold text-brand-green-ink">
                {role.who}
              </p>
              <div>
                <h3 className="text-lg lg:text-xl font-semibold text-text-main">
                  {role.question}
                </h3>
                <p className="mt-2 max-w-[62ch] leading-relaxed text-text-muted">
                  {role.answer}
                </p>
              </div>
              <ul className="gap-y-2 flex flex-col">
                {role.links.map((key) => (
                  <li key={key}>
                    <Link className="text-link" to={paths.page(locale, key)}>
                      {meta.pages[key].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionRoles;
