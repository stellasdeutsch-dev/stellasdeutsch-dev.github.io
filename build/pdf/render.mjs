import { createRequire } from 'node:module';
import fs from 'node:fs';
import { ROOT, HERE } from './lib.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const all = ['stellas', 'stellas-landing', 'nemeckiy-a0-c1', 'stellas-bez-kursov', 'nemeckij', 'stellas-doma', 'stellas-po-planu'];
const want = process.argv.slice(2).filter(a => !a.startsWith('-'));
const list = want.length ? want : all.filter(s => fs.existsSync(`${HERE}/books/${s}.mjs`));
const tmp = process.env.PDF_TMP || HERE + '/.out'; fs.mkdirSync(tmp, { recursive: true });
const b = await chromium.launch();
await Promise.all(list.map(async s => {
  const book = (await import(`./books/${s}.mjs`)).default;
  const f = `${tmp}/${s}.html`; fs.writeFileSync(f, book.html);
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('requestfailed', r => console.log(s, 'НЕ ЗАГРУЖЕНО', r.url()));
  await p.goto('file://' + f, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // контроль: ничего не вылезает за страницу и не заходит на подвал
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].flatMap((pg, n) => {
    const r = pg.getBoundingClientRect(), ft = pg.querySelector('.pf')?.getBoundingClientRect().top ?? r.bottom, o = [];
    for (const e of pg.querySelectorAll('*')) {
      if (e.closest('.bg,.abs,.pf,svg') || !e.getClientRects().length) continue;
      const q = e.getBoundingClientRect(), own = [...e.childNodes].some(c => c.nodeType == 3 && c.textContent.trim());
      if (!own && e.tagName != 'IMG') continue;
      if (q.right > r.right - 6 || q.left < r.left + 6 || q.bottom > ft - 2 || q.top < r.top + 6) o.push(`стр. ${n + 1}: ${(e.textContent || e.tagName).trim().slice(0, 40)} [${[q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top].map(Math.round)}]`);
      if (own && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display != 'inline') o.push(`стр. ${n + 1}: не влезает ${e.textContent.trim().slice(0, 40)}`);
    }
    return o;
  }));
  bad.forEach(x => console.log(s, x));
  await p.pdf({ path: `${tmp}/${s}.pdf`, width: '390px', height: '844px', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  console.log(s, 'страниц', await p.evaluate(() => document.querySelectorAll('.pg').length), Math.round(fs.statSync(`${tmp}/${s}.pdf`).size / 1024) + ' КБ');
  await p.close();
}));
await b.close();
