import { Contact } from '../../models/contact';

const contacts: Contact[] = [
  {
    id: 1,
    type: 'address',
    icon: 'pin',
    text: {
      en: '444, 11th Floor, MBK Tower, Phaya Thai Road, Wang Mai, Pathum Wan, Bangkok 10330, Thailand',
      th: 'เลขที่ 444 ชั้น 11 อาคารเอ็ม บี เค ทาวเวอร์ ถนนพญาไท แขวงวังใหม่ เขตปทุมวัน กรุงเทพมหานคร 10330',
    },
    url: null,
  },
  {
    id: 2,
    type: 'tel',
    icon: 'tel',
    text: { en: '+66 (0)82 096 6595', th: '082-096-6595' },
    url: 'tel:+66820966595',
  },
  {
    id: 3,
    type: 'email',
    icon: 'mail',
    text: {
      en: 'sales@infinitycoolmaster.com',
      th: 'sales@infinitycoolmaster.com',
    },
    url: 'mailto:sales@infinitycoolmaster.com',
  },
  {
    id: 4,
    type: 'maps',
    icon: 'map',
    text: { en: 'Open in Google Maps', th: 'เปิดใน Google Maps' },
    url: 'https://maps.app.goo.gl/PgVqSHSXbyE4R4KE7',
  },
  {
    id: 5,
    type: 'linkedin',
    icon: 'linkedin',
    text: { en: 'LinkedIn', th: 'LinkedIn' },
    url: 'https://www.linkedin.com/company/infinity-coolmaster',
  },
  {
    id: 6,
    type: 'facebook',
    icon: 'facebook',
    text: { en: 'Facebook', th: 'Facebook' },
    url: 'https://www.facebook.com/infinitycoolmaster',
  },
];

export default contacts;
