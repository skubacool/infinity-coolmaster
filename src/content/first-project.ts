import { Locale, LocalizedText } from '../models/_commons/localized';

/**
 * The company's first Cooling-as-a-Service project.
 *
 * The client is NOT named anywhere on the site until `clientConsent` is set to
 * true, which should happen only once the client has signed the publicity
 * consent. Until then the site describes them generically.
 */
const BUILT_IN = {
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
  /** Plant facts and pictures the team enters in the admin. */
  capacityTr: null as number | null,
  baselineKwTr: null as number | null,
  measuredKwTr: null as number | null,
  quote: { en: '', th: '' },
  quoteBy: { en: '', th: '' },
  photos: [] as string[],
};

export type FirstProject = typeof BUILT_IN;

/** Admin choices for the stage, in the order of `stages`. */
export const STAGE_OPTIONS = [
  'installation',
  'commissioning',
  'operation',
  'verified',
];

/** The row saved by the "Rayong Project" form in the admin. */
export interface FirstProjectRow {
  id: number;
  stage: string;
  statusLine: LocalizedText;
  commissioningWhen: LocalizedText;
  operationWhen: LocalizedText;
  capacityTr: number | null;
  baselineKwTr: number | null;
  reportSigned: string;
  savingsMonth: LocalizedText;
  savingsPercent: number | null;
  savingsKwh: number | null;
  measuredKwTr: number | null;
  quote: LocalizedText;
  quoteBy: LocalizedText;
  photos: string[];
}

const pick = (
  saved: LocalizedText | undefined,
  fallback: LocalizedText
): LocalizedText => ({
  en: saved?.en?.trim() || fallback.en,
  th: saved?.th?.trim() || fallback.th,
});

const positive = (value: unknown): number | null =>
  typeof value === 'number' && value > 0 ? value : null;

/**
 * Lays the admin's entries over the built-in facts. Measured results are
 * dropped unless the form says the client has signed the report, so a draft
 * figure can be saved without appearing on the site.
 */
export const mergeFirstProject = (
  row: Partial<FirstProjectRow> | null | undefined
): FirstProject => {
  if (!row) return BUILT_IN;
  const stage = STAGE_OPTIONS.indexOf(row.stage ?? '');
  const signed = row.reportSigned === 'yes';
  const percent = positive(row.savingsPercent);
  const kwh = positive(row.savingsKwh);
  const month = pick(row.savingsMonth, { en: '', th: '' });
  return {
    ...BUILT_IN,
    statusLine: pick(row.statusLine, BUILT_IN.statusLine),
    currentStage: stage < 0 ? BUILT_IN.currentStage : stage,
    stages: BUILT_IN.stages.map((item, index) => {
      if (index === 1)
        return { ...item, when: pick(row.commissioningWhen, item.when) };
      if (index === 2)
        return { ...item, when: pick(row.operationWhen, item.when) };
      if (index === 3 && signed && month.en && month.th)
        return { ...item, when: month };
      return item;
    }),
    verifiedSavings:
      signed && percent && kwh && month.en && month.th
        ? { month, percent, kwh }
        : null,
    capacityTr: positive(row.capacityTr),
    baselineKwTr: positive(row.baselineKwTr),
    measuredKwTr: signed ? positive(row.measuredKwTr) : null,
    quote: pick(row.quote, { en: '', th: '' }),
    quoteBy: pick(row.quoteBy, { en: '', th: '' }),
    photos: (row.photos ?? []).filter(Boolean),
  };
};

/** What must be right before the form can be saved; null when it is. */
export const checkFirstProject = (
  row: Partial<FirstProjectRow>
): string | null => {
  const both = (text?: LocalizedText) =>
    !!text?.en?.trim() && !!text?.th?.trim();
  if (!both(row.statusLine))
    return 'Fill in the status sentence in English and Thai.';
  if (row.stage === 'verified' && row.reportSigned !== 'yes')
    return 'The "verified" stage needs a signed report. Choose "yes" for the signed report, or pick an earlier stage.';
  if (row.reportSigned === 'yes') {
    if (!both(row.savingsMonth))
      return 'Fill in the month of the signed report in English and Thai.';
    const percent = positive(row.savingsPercent);
    if (!percent || percent > 100)
      return 'Energy saved (%) must be between 0 and 100.';
    if (!positive(row.savingsKwh)) return 'Fill in the energy saved in kWh.';
  }
  const hasQuote = !!(row.quote?.en?.trim() || row.quote?.th?.trim());
  if (hasQuote && !(both(row.quote) && both(row.quoteBy)))
    return 'A client quote needs English and Thai text, and the name and position of the person.';
  return null;
};

/** What the form shows before anything has been saved. */
export const FIRST_PROJECT_ROW: FirstProjectRow = {
  id: 1,
  stage: STAGE_OPTIONS[BUILT_IN.currentStage],
  statusLine: BUILT_IN.statusLine,
  commissioningWhen: BUILT_IN.stages[1].when,
  operationWhen: BUILT_IN.stages[2].when,
  capacityTr: null,
  baselineKwTr: null,
  reportSigned: 'no',
  savingsMonth: { en: '', th: '' },
  savingsPercent: null,
  savingsKwh: null,
  measuredKwTr: null,
  quote: { en: '', th: '' },
  quoteBy: { en: '', th: '' },
  photos: [],
};

/**
 * The project as it stood when the site was last published. The guides,
 * page descriptions and llms.txt use this copy; the project panel refreshes
 * itself from the admin on every visit (see apis/first-project).
 */
export const FIRST_PROJECT: FirstProject = mergeFirstProject(
  __FIRST_PROJECT_ROW__
);

const HEADING = {
  building: {
    en: 'Our first plant is being commissioned in Rayong',
    th: 'ระบบแห่งแรกของเรากำลังทดสอบเดินระบบที่จังหวัดระยอง',
  },
  running: {
    en: 'Our first plant is running in Rayong',
    th: 'ระบบแห่งแรกของเราเดินเครื่องแล้วที่จังหวัดระยอง',
  },
};

const SUMMARY = {
  building: {
    en: 'A plastics manufacturer in Rayong whose injection-moulding machines depend on chilled water. We are funding and installing its chiller plant, and will run it under a cooling-as-a-service contract.',
    th: 'ผู้ผลิตชิ้นงานพลาสติกในจังหวัดระยอง ที่เครื่องฉีดพลาสติกต้องใช้น้ำเย็นในการผลิต เราเป็นผู้ลงทุน ติดตั้ง และจะดูแลระบบชิลเลอร์ภายใต้สัญญา Cooling-as-a-Service',
  },
  running: {
    en: 'A plastics manufacturer in Rayong whose injection-moulding machines depend on chilled water. We funded and installed its chiller plant, and run it under a cooling-as-a-service contract.',
    th: 'ผู้ผลิตชิ้นงานพลาสติกในจังหวัดระยอง ที่เครื่องฉีดพลาสติกต้องใช้น้ำเย็นในการผลิต เราเป็นผู้ลงทุน ติดตั้ง และดูแลระบบชิลเลอร์ภายใต้สัญญา Cooling-as-a-Service',
  },
};

const phase = (project: FirstProject): 'building' | 'running' =>
  project.currentStage >= 2 ? 'running' : 'building';

export const projectHeading = (project: FirstProject, locale: Locale): string =>
  HEADING[phase(project)][locale];

export const projectSummary = (project: FirstProject, locale: Locale): string =>
  SUMMARY[phase(project)][locale];

/** Status sentence plus, once available, the verified-savings figure. */
export const projectStatusText = (
  locale: Locale,
  project: FirstProject = FIRST_PROJECT
): string => {
  const v = project.verifiedSavings;
  const status = project.statusLine[locale];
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

/** Whether there is a signed result yet, for pages that say where we stand. */
export const proofLine = (locale: Locale): string => {
  if (FIRST_PROJECT.verifiedSavings) return projectStatusText(locale);
  const status = FIRST_PROJECT.statusLine[locale];
  return locale === 'th'
    ? `${status} เราจึงยังไม่มีผลประหยัดที่พิสูจน์แล้วมาแสดง และจะเผยแพร่เมื่อมีการตรวจวัดและลงนามรับรองแล้ว`
    : `${status} We do not have verified savings from it to show yet, and we will publish them once they are measured and signed.`;
};
