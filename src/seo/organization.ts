import { SITE_ORIGIN } from '../config/routes';

/**
 * Company facts used in structured data (JSON-LD). Only verified facts belong
 * here: leave a field null until it is confirmed and it is simply omitted.
 */
export const ORGANIZATION = {
  name: 'Infinity CoolMaster',
  /** DBD: บริษัท อินฟินิตี คูลมาสเตอร์ จำกัด. */
  legalName: 'Infinity CoolMaster Co., Ltd.' as string | null,
  legalNameTh: 'บริษัท อินฟินิตี คูลมาสเตอร์ จำกัด',
  /** DBD juristic person registration number (also the tax ID). */
  registrationNumber: '0105566016285',
  /** DBD registration date: 24 January 2023 (24/01/2566). */
  foundingDate: '2023-01-24' as string | null,
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/assets/brand/logo-official.png`,
  telephone: '+66 82 096 6595',
  email: 'sales@infinitycoolmaster.com',
  address: {
    streetAddress: '444, 11th Floor, MBK Tower, Phaya Thai Road, Wang Mai',
    addressLocality: 'Pathum Wan',
    addressRegion: 'Bangkok',
    postalCode: '10330',
    addressCountry: 'TH',
  },
  /** MBK Tower office (same Google Maps pin as Power Express). */
  geo: { latitude: 13.7447542, longitude: 100.529956 } as {
    latitude: number;
    longitude: number;
  } | null,
  /** Mon–Fri 09:30–18:30; closed weekends and Thai public holidays. */
  openingHours: ['Mo-Fr 09:30-18:30'] as string[] | null,
  /** Fallback social profiles; the CMS contact list overrides these. */
  /** What the company does, in one sentence (from the company profile). */
  description:
    'Cooling-as-a-Service (chiller-as-a-service) provider in Bangkok, Thailand. Infinity CoolMaster designs, finances, installs, owns and operates chiller plants; clients pay for efficient cooling from the savings, with a minimum 10% energy saving guaranteed in writing and verified monthly.',
  slogan: 'Smart Cooling. Zero Hassle.',
  /** Topics the site covers, for knowsAbout. */
  knowsAbout: [
    'Cooling-as-a-Service',
    'Chiller plant efficiency',
    'Chiller replacement',
    'Energy performance measurement and verification (IPMVP)',
    'Machine-learning chiller plant optimisation',
    'Thailand time-of-use electricity tariffs',
    'Refrigerant phase-down',
  ],
  sameAs: [
    'https://www.linkedin.com/company/infinity-coolmaster',
    'https://www.facebook.com/infinitycoolmaster',
  ],
};

/** 1200×630 image used when a page has no photo of its own. */
export const DEFAULT_SHARE_IMAGE = `${SITE_ORIGIN}/assets/brand/og-image.png`;

/** Named author credited on every article (Article schema + visible byline). */
export const AUTHOR = {
  name: { en: 'Panuwat Thongrompo', th: 'ภานุวัจน์ ทองร่มโพธิ์' },
  jobTitle: {
    en: 'Co-CEO & Co-Founder',
    th: 'ประธานเจ้าหน้าที่บริหารร่วมและผู้ร่วมก่อตั้ง',
  },
  /** Anchor id of the person card on the team page (bylines link to it). */
  slug: 'panuwat-thongrompo',
  bio: {
    en: 'Co-CEO and Co-Founder of Infinity CoolMaster. Leads energy infrastructure investment in Thailand, including 22 operating rooftop-solar PPA projects (about 8.2 MW).',
    th: 'ประธานเจ้าหน้าที่บริหารร่วมและผู้ร่วมก่อตั้ง Infinity CoolMaster ดูแลการลงทุนโครงสร้างพื้นฐานด้านพลังงานในประเทศไทย รวมถึงโครงการโซลาร์รูฟท็อปแบบ PPA ที่ดำเนินการแล้ว 22 โครงการ (ประมาณ 8.2 เมกะวัตต์)',
  },
  linkedin: 'https://www.linkedin.com/in/panuwat-thongrompo-18760b15/',
  /** TODO: square photo URL once provided. */
  image: null as string | null,
};
