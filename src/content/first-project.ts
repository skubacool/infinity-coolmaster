import { Locale } from '../models/_commons/localized';

/**
 * The company's first Cooling-as-a-Service project.
 *
 * The client is NOT named anywhere on the site until `clientConsent` is set to
 * true, which should happen only once the client has signed the publicity
 * consent. Until then the site describes them generically.
 */
export const FIRST_PROJECT = {
  clientName: { en: 'Platinum Pro Plastic', th: 'แพลตตินั่ม โปร พลาสติก' },
  /** What the client does, from their own website (platinumproplastic.com). */
  clientDescription: {
    en: 'a Thai plastic injection-moulding manufacturer of pallets, crates, bins and OEM/ODM parts, with its factory in Rayong',
    th: 'ผู้ผลิตชิ้นงานพลาสติกฉีดขึ้นรูปของไทย ทั้งพาเลท ลังพลาสติก ถังขยะ และงาน OEM/ODM มีโรงงานที่จังหวัดระยอง',
  },
  /** Facts from the client's own About page (platinumproplastic.com, Nov 2026). */
  clientFacts: {
    en: 'According to its website, Platinum Pro Plastic Co., Ltd. runs more than 100 injection-moulding machines from 75 to 3,150 tonnes, with a production capacity of over 28,000 tonnes a year, at its factory in Nikhom Phatthana, Rayong. It is certified to ISO 9001:2015 and ISO 14001:2015, and supplies plastic pallets, crates, bins and custom-made parts to industries including food and beverage, paper, electronics, electrical equipment, chemicals and pharmaceuticals.',
    th: 'ตามข้อมูลบนเว็บไซต์ของบริษัท บริษัท แพลตตินั่ม โปร พลาสติก จำกัด มีเครื่องฉีดพลาสติกขนาด 75–3,150 ตัน มากกว่า 100 เครื่อง กำลังการผลิตกว่า 28,000 ตันต่อปี ที่โรงงานในอำเภอนิคมพัฒนา จังหวัดระยอง ได้รับการรับรองมาตรฐาน ISO 9001:2015 และ ISO 14001:2015 และผลิตพาเลทพลาสติก ลังพลาสติก ถังขยะ และงานรับจ้างผลิตตามแบบ ให้อุตสาหกรรมต่าง ๆ เช่น อาหารและเครื่องดื่ม กระดาษ อิเล็กทรอนิกส์ อุปกรณ์ไฟฟ้า เคมีภัณฑ์ และยา',
  },
  clientUrl: 'https://platinumproplastic.com/th/',
  /** Set to true once the client has agreed in writing to be named. */
  clientConsent: true,
  genericName: {
    en: 'a plastics manufacturer in Thailand',
    th: 'ผู้ผลิตชิ้นงานพลาสติกในประเทศไทย',
  },
  status: { en: 'testing and commissioning', th: 'ทดสอบและเดินระบบ' },
  /**
   * The one status sentence used everywhere (home, Case Studies, About, the
   * project article, page descriptions, llms.txt). Update it here when the
   * project moves on.
   */
  statusLine: {
    en: 'Testing and commissioning until the end of January 2027; commercial operation expected around February 2027.',
    th: 'อยู่ระหว่างทดสอบและเดินระบบถึงสิ้นเดือนมกราคม 2570 และคาดว่าจะเริ่มเดินระบบเชิงพาณิชย์ประมาณเดือนกุมภาพันธ์ 2570',
  },
  /** Client scale, from their own website (see clientFacts). */
  scale: [
    {
      value: { en: '100+ machines', th: 'มากกว่า 100 เครื่อง' },
      label: { en: 'Injection moulding', th: 'เครื่องฉีดพลาสติก' },
    },
    {
      value: { en: '28,000+ tonnes', th: 'กว่า 28,000 ตัน' },
      label: { en: 'Yearly production capacity', th: 'กำลังการผลิตต่อปี' },
    },
    {
      value: { en: 'ISO 9001, 14001', th: 'ISO 9001, 14001' },
      label: { en: 'Client certifications', th: 'การรับรองของลูกค้า' },
    },
  ],
  /** The timeline shown with the project. Keep in step with statusLine. */
  stages: [
    {
      title: { en: 'Design and installation', th: 'ออกแบบและติดตั้ง' },
      when: { en: 'Before commissioning', th: 'ก่อนการทดสอบระบบ' },
    },
    {
      title: { en: 'Testing and commissioning', th: 'ทดสอบและเดินระบบ' },
      when: {
        en: 'Until the end of January 2027',
        th: 'ถึงสิ้นเดือนมกราคม 2570',
      },
    },
    {
      title: { en: 'Commercial operation', th: 'เดินระบบเชิงพาณิชย์' },
      when: {
        en: 'Expected around February 2027',
        th: 'คาดว่าประมาณเดือนกุมภาพันธ์ 2570',
      },
    },
    {
      title: {
        en: 'Verified savings published',
        th: 'เผยแพร่ผลประหยัดที่พิสูจน์แล้ว',
      },
      when: {
        en: 'After the first signed monthly reports',
        th: 'หลังรายงานรายเดือนฉบับแรก ๆ ได้รับการลงนาม',
      },
    },
  ],
  /** Index in `stages` of the stage under way now. */
  currentStage: 1,
  /**
   * Fill this in once the first monthly M&V report is signed off, and a
   * "verified savings" line appears next to the status on every page that
   * shows it. Leave null until then: no figure is published without a report.
   *   verifiedSavings: { month: { en: 'February 2027', th: 'กุมภาพันธ์ 2570' }, percent: 12.4, kwh: 85000 }
   */
  verifiedSavings: null as null | {
    month: { en: string; th: string };
    percent: number;
    kwh: number;
  },
};

/** Status sentence plus, once available, the verified-savings figure. */
export const projectStatusText = (locale: Locale): string => {
  const v = FIRST_PROJECT.verifiedSavings;
  const status = FIRST_PROJECT.statusLine[locale];
  if (!v) return status;
  const kwh = v.kwh.toLocaleString('en-US');
  return locale === 'th'
    ? `${status} ผลประหยัดที่ตรวจวัดแล้ว: ประหยัดพลังงาน ${v.percent}% (${kwh} kWh) ในเดือน${v.month.th}`
    : `${status} Verified savings: ${v.percent}% energy saved (${kwh} kWh) in ${v.month.en}.`;
};

/** How the client is referred to in running text, per the consent switch. */
export const firstProjectClient = (locale: Locale): string =>
  FIRST_PROJECT.clientConsent
    ? FIRST_PROJECT.clientName[locale]
    : FIRST_PROJECT.genericName[locale];
