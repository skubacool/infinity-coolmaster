import { Locale } from '../../../models/_commons/localized';
import { AUTHOR, ORGANIZATION } from '../../../seo/organization';
import { p } from '../../../utils/path-utils';

/** Registration details and the named founder. Confirmed facts only. */
const TEXT = {
  en: {
    founder:
      'Leads energy infrastructure investment in Thailand, including 22 operating rooftop-solar PPA projects with a combined capacity of about 8.2 MW. Cooling as a service applies the same idea to chillers: the provider invests and operates, and is paid from measured results.',
    linkedin: 'LinkedIn profile',
    rows: [
      ['Legal name', ORGANIZATION.legalName],
      ['Company registration no.', ORGANIZATION.registrationNumber],
      ['Registered', '24 January 2023, Thailand'],
      [
        'Office',
        '444, 11th Floor, MBK Tower, Phaya Thai Road, Wang Mai, Pathum Wan, Bangkok 10330',
      ],
      [
        'Registered address',
        '157/9 Soi Ari Samphan 2, Phahonyothin Road, Phaya Thai, Bangkok 10400',
      ],
    ],
    check: 'Look us up at the Department of Business Development',
    brochure: 'Download the company brochure (PDF)',
  },
  th: {
    founder:
      'ดูแลการลงทุนโครงสร้างพื้นฐานด้านพลังงานในประเทศไทย รวมถึงโครงการโซลาร์รูฟท็อปแบบ PPA ที่เดินระบบแล้ว 22 โครงการ กำลังผลิตรวมประมาณ 8.2 เมกะวัตต์ Cooling-as-a-Service นำแนวคิดเดียวกันมาใช้กับชิลเลอร์ คือผู้ให้บริการลงทุนและดูแลระบบ แล้วรับค่าบริการจากผลที่ตรวจวัดได้',
    linkedin: 'โปรไฟล์ LinkedIn',
    rows: [
      ['ชื่อนิติบุคคล', ORGANIZATION.legalNameTh],
      ['เลขทะเบียนนิติบุคคล', ORGANIZATION.registrationNumber],
      ['จดทะเบียนเมื่อ', '24 มกราคม 2566'],
      [
        'สำนักงาน',
        'เลขที่ 444 ชั้น 11 อาคารเอ็ม บี เค ทาวเวอร์ ถนนพญาไท แขวงวังใหม่ เขตปทุมวัน กรุงเทพมหานคร 10330',
      ],
      [
        'ที่อยู่จดทะเบียน',
        '157/9 ซอยอารีย์สัมพันธ์ 2 ถนนพหลโยธิน แขวงพญาไท เขตพญาไท กรุงเทพมหานคร 10400',
      ],
    ],
    check: 'ค้นหาข้อมูลของเราที่กรมพัฒนาธุรกิจการค้า',
    brochure: 'ดาวน์โหลดโบรชัวร์บริษัท (PDF)',
  },
};

const CompanyFacts = (props: { locale: Locale }) => {
  const { locale } = props;
  const t = TEXT[locale];

  return (
    <div className="gap-10 lg:gap-16 grid grid-cols-1 lg:grid-cols-2 items-start">
      <div className="flex flex-col items-start">
        {AUTHOR.image && (
          <img
            src={AUTHOR.image}
            alt={AUTHOR.name[locale]}
            width={96}
            height={96}
            loading="lazy"
            className="mb-4 w-24 h-24 rounded-full object-cover"
          />
        )}
        <h3 className="text-xl lg:text-2xl font-semibold text-text-main">
          {AUTHOR.name[locale]}
        </h3>
        <p className="mt-1 font-medium text-text-main">
          {AUTHOR.jobTitle[locale]}
        </p>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-text-muted">
          {t.founder}
        </p>
        <a
          className="mt-4 text-link"
          href={AUTHOR.linkedin}
          target="_blank"
          rel="noopener"
        >
          {t.linkedin}
        </a>
      </div>
      <div>
        <dl className="border-t border-sep-smoke">
          {t.rows.map(([label, value]) => (
            <div
              key={label}
              className="py-3 border-b border-sep-smoke gap-x-6 grid grid-cols-1 sm:grid-cols-[190px_1fr]"
            >
              <dt className="text-text-muted">{label}</dt>
              <dd className="font-medium text-text-main">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 gap-y-2 flex flex-col items-start">
          <a
            className="text-link"
            href="https://datawarehouse.dbd.go.th/"
            target="_blank"
            rel="noopener"
          >
            {t.check}
          </a>
          <a
            className="text-link"
            href={p(`downloads/infinity-coolmaster-brochure-${locale}.pdf`)}
            download
          >
            {t.brochure}
          </a>
        </div>
      </div>
    </div>
  );
};

export default CompanyFacts;
