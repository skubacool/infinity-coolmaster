import { Locale } from '../models/_commons/localized';

/**
 * Words in guide text that have an entry on the glossary page, mapped to the
 * entry's anchor id (the `id` of the term in src/content/pages.*.ts, which is
 * the same in both languages). Only the first use of each term in a guide is
 * linked, so the text stays readable.
 */
const TERMS: { pattern: string; id: string; latin: boolean }[] = [
  { pattern: 'kW/TR', id: 'kw-per-tr', latin: true },
  { pattern: 'IPMVP', id: 'ipmvp', latin: true },
  { pattern: 'IPLV', id: 'iplv', latin: true },
  { pattern: 'COP', id: 'cop', latin: true },
  { pattern: 'Delta-T', id: 'delta-t', latin: true },
  { pattern: 'delta-T', id: 'delta-t', latin: true },
  { pattern: 'VSD', id: 'vsd', latin: true },
  { pattern: 'ESCO', id: 'esco', latin: true },
  { pattern: 'PUE', id: 'pue', latin: true },
  { pattern: 'TOU', id: 'tou', latin: true },
  { pattern: 'M&V', id: 'm-and-v', latin: true },
  { pattern: 'CPMS', id: 'cpms', latin: true },
  { pattern: 'HFC', id: 'hfc', latin: true },
  { pattern: 'cooling tower', id: 'cooling-tower', latin: true },
  { pattern: 'คูลลิ่งทาวเวอร์', id: 'cooling-tower', latin: false },
  { pattern: 'ค่าฐาน', id: 'baseline', latin: false },
];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Raw HTML anchors and tags are copied through untouched. */
const SPLIT = /(<a\b[\s\S]*?<\/a>|<[^>]+>)/;

/**
 * Links the first use of each glossary term in a guide's text to its entry on
 * the glossary page. Headings ("## ", "### ") and an optional sources section
 * at the end are left as they are, as is anything inside an existing link.
 */
export const linkGlossaryTerms = (text: string, locale: Locale): string => {
  if (!text) return text;
  const done = new Set<string>();
  const href = (id: string) => `/${locale}/glossary/#${id}`;
  const blocks = text.replace(/\r\n/g, '\n').split(/(\n\s*\n)/);
  let inSources = false;
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (/^#{2,3} /.test(trimmed)) {
        inSources = /^## (Sources|แหล่งข้อมูล|แหล่งอ้างอิง)/.test(trimmed);
        return block;
      }
      if (inSources || !trimmed) return block;
      // Segments: plain text (linkable) or markup (copied as is).
      let segs = block
        .split(SPLIT)
        .filter((part) => part !== '')
        .map((part) => ({ text: part, markup: part.startsWith('<') }));
      for (const term of TERMS) {
        if (done.has(term.id)) continue;
        const re = term.latin
          ? new RegExp(
              `(?<![A-Za-z0-9/-])${escapeRe(term.pattern)}(?![A-Za-z0-9])`
            )
          : new RegExp(escapeRe(term.pattern));
        const at = segs.findIndex((seg) => !seg.markup && re.test(seg.text));
        if (at < 0) continue;
        done.add(term.id);
        const seg = segs[at];
        const m = re.exec(seg.text) as RegExpExecArray;
        segs = [
          ...segs.slice(0, at),
          { text: seg.text.slice(0, m.index), markup: false },
          {
            text: `<a class="glossary-link" href="${href(term.id)}">${m[0]}</a>`,
            markup: true,
          },
          { text: seg.text.slice(m.index + m[0].length), markup: false },
          ...segs.slice(at + 1),
        ];
      }
      return segs.map((seg) => seg.text).join('');
    })
    .join('');
};
