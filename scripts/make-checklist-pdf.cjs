/**
 * Prints the Cooling-as-a-Service contract checklist page to PDF, in Thai and
 * English, from the built site:
 *   public/downloads/caas-contract-checklist-th.pdf
 *   public/downloads/caas-contract-checklist-en.pdf
 *
 * Run after a build, then build again so the PDFs are copied into dist:
 *   npm run build && node scripts/make-checklist-pdf.cjs && npm run build
 * The text comes from src/content/pages.*.ts, so edit it there.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const http = require('http');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'public', 'downloads');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

/** Minimal static server for dist/ (folders serve their index.html). */
const serve = () =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]));
      if (!file.startsWith(DIST)) return res.writeHead(403).end();
      if (fs.existsSync(file) && fs.statSync(file).isDirectory())
        file = path.join(file, 'index.html');
      if (!fs.existsSync(file)) return res.writeHead(404).end();
      res.writeHead(200, {
        'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream',
      });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });

// Print only the title, the checklist and the "how to use it" list.
const PRINT_CSS = `
  header, footer, nav, [role="region"] { display: none !important; }
  body { background: #fff !important; }
  .overflow-x-auto { overflow: visible !important; }
  table { min-width: 0 !important; font-size: 10.5pt; }
  tr { break-inside: avoid; }
`;

(async () => {
  if (!fs.existsSync(path.join(DIST, 'th', 'caas-contract-checklist'))) {
    throw new Error('Build the site first (npm run build).');
  }
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.addInitScript(() => {
    try {
      localStorage.setItem('icm-consent', 'denied');
    } catch {
      // no storage: the cookie notice is hidden by the print CSS anyway
    }
  });
  for (const locale of ['th', 'en']) {
    await page.goto(`${base}/${locale}/caas-contract-checklist/`, {
      waitUntil: 'networkidle',
    });
    await page.addStyleTag({ content: PRINT_CSS });
    // Keep the title and the checklist; drop the FAQ, reading list and CTAs.
    await page.evaluate(() => {
      const sections = [...document.querySelectorAll('section')];
      const body = sections.find((s) => s.querySelector('table'));
      for (const s of sections) if (s !== sections[0] && s !== body) s.remove();
      body?.querySelector('details')?.closest('div.gap-y-4')?.remove();
    });
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(OUT, `caas-contract-checklist-${locale}.pdf`);
    await page.pdf({
      path: file,
      format: 'A4',
      printBackground: true,
      margin: { top: '14mm', bottom: '16mm', left: '12mm', right: '12mm' },
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="width:100%;font-size:8px;color:#64748b;padding:0 12mm;display:flex;justify-content:space-between"><span>Infinity CoolMaster · infinitycoolmaster.com · 082-096-6595</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>',
    });
    console.log(file, Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
  await browser.close();
  server.close();
})();
