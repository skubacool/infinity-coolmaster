import { Sector } from '../../models/sector';

const sectors: Sector[] = [
  {
    id: 1,
    seq: 1,
    key: 'commercial',
    icon: 'commercial',
    title: { en: 'Commercial', th: 'อาคารพาณิชย์' },
    excerpt: {
      en: 'Replace an ageing plant without a capital request, and lower the common-area energy cost.',
      th: 'เปลี่ยนระบบเก่าโดยไม่ต้องขอตั้งงบลงทุน และลดค่าพลังงานส่วนกลาง',
    },
  },
  {
    id: 2,
    seq: 2,
    key: 'industrial',
    icon: 'industrial',
    title: { en: 'Industrial', th: 'โรงงานอุตสาหกรรม' },
    excerpt: {
      en: 'Process cooling where stable temperatures decide cycle time and product quality.',
      th: 'ความเย็นในกระบวนการผลิต ที่อุณหภูมิคงที่มีผลต่อรอบการผลิตและคุณภาพสินค้า',
    },
  },
  {
    id: 3,
    seq: 3,
    key: 'healthcare',
    icon: 'healthcare',
    title: { en: 'Healthcare', th: 'โรงพยาบาล' },
    excerpt: {
      en: 'Round-the-clock cooling with redundancy planned in, and the capital budget kept for medical equipment.',
      th: 'ความเย็นตลอด 24 ชั่วโมงพร้อมแผนระบบสำรอง และเก็บงบลงทุนไว้สำหรับอุปกรณ์การแพทย์',
    },
  },
  {
    id: 4,
    seq: 4,
    key: 'hospitality',
    icon: 'hospitality',
    title: { en: 'Hospitality', th: 'โรงแรมและรีสอร์ท' },
    excerpt: {
      en: 'Guest comfort first, with lower energy cost going straight to gross operating profit.',
      th: 'ความสบายของแขกมาก่อน และค่าพลังงานที่ลดลงส่งผลตรงถึงกำไรจากการดำเนินงาน (GOP)',
    },
  },
  {
    id: 5,
    seq: 5,
    key: 'retail',
    icon: 'retail',
    title: { en: 'Retail', th: 'ศูนย์การค้า' },
    excerpt: {
      en: 'Steady comfort through large swings in visitor numbers, at a lower kW/TR.',
      th: 'ความเย็นสม่ำเสมอแม้จำนวนผู้ใช้บริการขึ้นลงมาก ด้วยค่า kW/TR ที่ต่ำลง',
    },
  },
  {
    id: 6,
    seq: 6,
    key: 'data-center',
    icon: 'data-center',
    title: { en: 'Data Centers', th: 'ดาต้าเซ็นเตอร์' },
    excerpt: {
      en: 'Redundant cooling, changes approved by your operators, and monthly data for PUE reporting.',
      th: 'ระบบสำรองพร้อมใช้ ผู้ปฏิบัติงานของคุณอนุมัติทุกการเปลี่ยนแปลง และมีข้อมูลรายเดือนสำหรับรายงาน PUE',
    },
  },
  {
    id: 7,
    seq: 7,
    key: 'food-beverage',
    icon: 'food-beverage',
    title: { en: 'Food & Beverage', th: 'อาหารและเครื่องดื่ม' },
    excerpt: {
      en: 'Chilled water for product cooling and filling halls, with a baseline that follows production.',
      th: 'น้ำเย็นสำหรับลดอุณหภูมิสินค้าและห้องบรรจุ พร้อมค่าฐานที่ปรับตามการผลิต',
    },
  },
  {
    id: 8,
    seq: 8,
    key: 'warehouse',
    icon: 'warehouse',
    title: { en: 'Warehouse & Logistics', th: 'คลังสินค้าและโลจิสติกส์' },
    excerpt: {
      en: 'Temperature-controlled storage and packing halls, whether you own or rent the building.',
      th: 'คลังควบคุมอุณหภูมิและพื้นที่แพ็กสินค้า ทั้งอาคารที่เป็นเจ้าของและอาคารเช่า',
    },
  },
];

export default sectors;
