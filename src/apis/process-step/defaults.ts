import { ProcessStep } from '../../models/process-step';

/** The five-step CaaS engagement journey; override via cms_content 'process_steps'. */
const processSteps: ProcessStep[] = [
  {
    id: 1,
    seq: 1,
    icon: 'chart',
    title: { en: 'Free audit', th: 'ตรวจประเมินฟรี' },
    excerpt: {
      en: 'We analyse 12 months of electricity bills and survey your plant to find the real savings potential.',
      th: 'เราวิเคราะห์ค่าไฟย้อนหลัง 12 เดือนและสำรวจหน้างาน เพื่อหาศักยภาพการประหยัดที่แท้จริง',
    },
  },
  {
    id: 2,
    seq: 2,
    icon: 'mv',
    title: { en: 'Written offer', th: 'ข้อเสนอเป็นลายลักษณ์อักษร' },
    excerpt: {
      en: 'It states the guaranteed saving, the fee and the contract terms, with a baseline agreed before any work begins.',
      th: 'ระบุผลประหยัดที่รับประกัน ค่าบริการ และเงื่อนไขสัญญา พร้อมค่าฐานที่ตกลงกันก่อนเริ่มงาน',
    },
  },
  {
    id: 3,
    seq: 3,
    icon: 'zero-capex',
    title: { en: 'We install', th: 'ติดตั้งระบบ' },
    excerpt: {
      en: 'We pay for the plant. Installation and switchover are planned around your operating schedule.',
      th: 'เราเป็นผู้ลงทุน และวางแผนการติดตั้งกับการสลับระบบตามตารางการทำงานของคุณ',
    },
  },
  {
    id: 4,
    seq: 4,
    icon: 'ai',
    title: { en: 'We operate', th: 'ดูแลเดินระบบ' },
    excerpt: {
      en: 'We run and maintain the plant for the whole contract, tuned continuously and monitored 24/7.',
      th: 'เราเดินระบบและบำรุงรักษาตลอดอายุสัญญา ปรับการทำงานต่อเนื่อง และเฝ้าติดตามตลอด 24 ชั่วโมง',
    },
  },
  {
    id: 5,
    seq: 5,
    icon: 'guaranteed',
    title: { en: 'We report, monthly', th: 'รายงานผลทุกเดือน' },
    excerpt: {
      en: 'You get an IPMVP-aligned savings report. If savings fall short of the guarantee, we pay the difference.',
      th: 'รับรายงานผลประหยัดตามแนวทาง IPMVP หากต่ำกว่าที่รับประกัน เราชดเชยส่วนต่าง',
    },
  },
];

export default processSteps;
