import { Faq } from '../../models/faq';

/** The questions CFOs and facility directors ask most; override via cms_content 'faqs'. */
const faqs: Faq[] = [
  {
    id: 1,
    seq: 1,
    question: { en: 'Who owns the equipment?', th: 'ใครเป็นเจ้าของอุปกรณ์?' },
    answer: {
      en: 'Infinity CoolMaster owns, insures and maintains the plant for the full contract term. In many cases it stays off your balance sheet, depending on the contract terms and your auditor’s view under TFRS 16/IFRS 16. At the end of the contract you can renew, or take ownership under agreed transfer terms.',
      th: 'Infinity CoolMaster เป็นเจ้าของ ทำประกัน และบำรุงรักษาระบบตลอดอายุสัญญา ในหลายกรณีไม่ต้องบันทึกเป็นสินทรัพย์ในงบดุลของคุณ ทั้งนี้ขึ้นกับเงื่อนไขสัญญาและความเห็นของผู้สอบบัญชี (TFRS 16) เมื่อครบสัญญาสามารถต่ออายุ หรือรับโอนกรรมสิทธิ์ตามเงื่อนไขที่ตกลงกัน',
    },
  },
  {
    id: 2,
    seq: 2,
    question: {
      en: 'What happens if savings fall below the guarantee?',
      th: 'ถ้าผลประหยัดต่ำกว่าการันตีจะเกิดอะไรขึ้น?',
    },
    answer: {
      en: 'We compensate the shortfall. The minimum saving is written into the contract and measured against a baseline that a third party can verify.',
      th: 'เราชดเชยส่วนต่างให้ ผลประหยัดขั้นต่ำระบุไว้ในสัญญาและตรวจวัดเทียบกับ Baseline ที่บุคคลที่สามตรวจสอบได้',
    },
  },
  {
    id: 3,
    seq: 3,
    question: {
      en: 'How are the savings actually measured?',
      th: 'วัดผลประหยัดอย่างไร?',
    },
    answer: {
      en: 'Before any work begins we agree a baseline model with you, built from at least 12 months of interval data and aligned with the international IPMVP protocol. Every month, actual consumption is compared with the adjusted baseline and reported. You or a third party can audit the numbers.',
      th: 'ก่อนเริ่มงาน เราตกลงโมเดล Baseline ร่วมกัน สร้างจากข้อมูลย้อนหลังอย่างน้อย 12 เดือน ตามมาตรฐานสากล IPMVP ทุกเดือนจะเทียบการใช้พลังงานจริงกับ Baseline และออกรายงานที่คุณหรือผู้ตรวจสอบอิสระตรวจสอบได้',
    },
  },
  {
    id: 4,
    seq: 4,
    question: {
      en: 'Do we need to invest anything?',
      th: 'เราต้องลงทุนอะไรบ้าง?',
    },
    answer: {
      en: 'No. Design, equipment, installation, and lifetime operation are all financed by us. You pay our service fee from the savings the system creates.',
      th: 'ไม่ต้องลงทุน ค่าออกแบบ อุปกรณ์ การติดตั้ง และการดูแลตลอดอายุสัญญา เราเป็นผู้ลงทุนทั้งหมด คุณจ่ายค่าบริการจากผลประหยัดที่ระบบสร้างขึ้น',
    },
  },
  {
    id: 5,
    seq: 5,
    question: { en: 'How long is the contract?', th: 'สัญญานานแค่ไหน?' },
    answer: {
      en: 'Typically 5–10 years, depending on plant size and scope. Longer terms let us invest in deeper upgrades and guarantee larger savings.',
      th: 'โดยทั่วไป 5–10 ปี ขึ้นอยู่กับขนาดระบบและขอบเขตงาน สัญญาที่ยาวขึ้นทำให้เราลงทุนปรับปรุงได้ลึกขึ้นและการันตีผลประหยัดที่สูงขึ้นได้',
    },
  },
  {
    id: 6,
    seq: 6,
    question: {
      en: 'Will installation disrupt our operations?',
      th: 'การติดตั้งกระทบการทำงานหรือไม่?',
    },
    answer: {
      en: 'We plan the work so that it does not. It follows your operating schedule, switchovers happen outside working hours, and backup cooling is kept in place during the transition.',
      th: 'เราวางแผนงานเพื่อไม่ให้กระทบ โดยติดตั้งตามตารางการทำงานของคุณ สลับระบบนอกเวลาทำการ และมีระบบทำความเย็นสำรองตลอดช่วงเปลี่ยนผ่าน',
    },
  },
];

export default faqs;
