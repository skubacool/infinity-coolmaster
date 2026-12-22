import { HeroBanner } from '../../models/hero-banner';

/** The four CaaS service pillars shown in the services carousel. */
const heroBanners: HeroBanner[] = [
  {
    id: 1,
    icon: 'cpms',
    title: {
      en: 'Chiller Plant Management System (CPMS)',
      th: 'ระบบบริหารจัดการชิลเลอร์ (CPMS)',
    },
    subtitle: { en: 'Intelligent Control', th: 'การควบคุมอัจฉริยะ' },
    excerpt: {
      en: 'One control layer for chillers, pumps and cooling towers, running the most efficient combination for the load at any moment.',
      th: 'ระบบควบคุมเดียวสำหรับชิลเลอร์ ปั๊ม และหอผึ่งเย็น เลือกเดินเครื่องชุดที่มีประสิทธิภาพที่สุดตามโหลดในแต่ละช่วง',
    },
    banner: '',
  },
  {
    id: 2,
    icon: 'ai',
    title: {
      en: 'Machine-learning optimisation',
      th: 'การปรับจูนแบบไดนามิกด้วย Machine Learning',
    },
    subtitle: { en: 'AI Optimization', th: 'ขับเคลื่อนด้วย AI' },
    excerpt: {
      en: 'Models forecast load from weather and occupancy, then adjust the plant’s setpoints to match.',
      th: 'โมเดลพยากรณ์โหลดจากสภาพอากาศและการใช้งานอาคาร แล้วปรับค่าการทำงานของระบบให้เหมาะสม',
    },
    banner: '',
  },
  {
    id: 3,
    icon: 'monitoring',
    title: {
      en: '24/7 monitoring and fault detection',
      th: 'เฝ้าระวังระยะไกลและตรวจจับความผิดปกติ 24/7',
    },
    subtitle: { en: 'Always On', th: 'ไม่มีวันหยุด' },
    excerpt: {
      en: 'Plant sensors are monitored around the clock, and unusual readings raise an alert so faults can be handled early.',
      th: 'เฝ้าติดตามเซนเซอร์ของระบบตลอด 24 ชั่วโมง และแจ้งเตือนเมื่อค่าผิดปกติ เพื่อให้แก้ไขได้ตั้งแต่เนิ่น ๆ',
    },
    banner: '',
  },
  {
    id: 4,
    icon: 'mv',
    title: {
      en: 'IPMVP-Aligned Measurement & Verification',
      th: 'การตรวจวัดพิสูจน์ผลตามมาตรฐาน IPMVP',
    },
    subtitle: { en: 'Transparent Results', th: 'ผลลัพธ์โปร่งใส' },
    excerpt: {
      en: 'Every month, savings are measured against the agreed baseline in line with the international IPMVP protocol, in a report a third party can audit.',
      th: 'ทุกเดือนเราวัดผลประหยัดเทียบกับค่าฐานที่ตกลงร่วมกัน ตามแนวทางสากล IPMVP พร้อมรายงานที่บุคคลที่สามตรวจสอบได้',
    },
    banner: '',
  },
];

export default heroBanners;
