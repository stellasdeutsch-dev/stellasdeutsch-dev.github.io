// Общий набор для PDF-книжек: страница 390x844, как экран телефона.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '../..');
export const LIVE = 'https://stellasdeutsch-dev.github.io';
const EMO = HERE + '/node_modules/@lobehub/fluent-emoji-3d/assets';
const PHO = HERE + '/node_modules/@phosphor-icons/core/assets';

// 3D-картинка по эмодзи
export const E = (ch, size = 56, cls = '') => {
  const cp = [...ch].map(c => c.codePointAt(0).toString(16).padStart(4, '0'));
  const v = [cp.join('-'), cp.filter(c => c !== 'fe0f').join('-'), cp.filter(c => c !== 'fe0f').join('-') + '-fe0f'];
  const f = v.map(n => `${EMO}/${n}.webp`).find(fs.existsSync);
  if (!f) throw Error('нет картинки ' + ch + ' ' + v);
  return `<img class="e ${cls}" src="file://${f}" width="${size}" height="${size}" alt="">`;
};
// иконка Phosphor
export const I = (name, w = 'regular', cls = '') => {
  const s = fs.readFileSync(`${PHO}/${w}/${name}${w === 'regular' ? '' : '-' + w}.svg`, 'utf8');
  return s.replace('<svg', `<svg class="i ${cls}"`);
};
export const img = site => (p, style = '', cls = '') => {
  const f = `${ROOT}/${site}/${p}`; if (!fs.existsSync(f)) throw Error('нет файла ' + f);
  return `<img class="${cls}" src="file://${f}" style="${style}" alt="">`;
};

export const baseCss = `
@page{size:390px 844px;margin:0}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,p,ul,ol{margin:0;padding:0}ul,ol{list-style:none}a{color:inherit;text-decoration:none}
img{display:block}b{font-weight:600}
.i{width:1em;height:1em;fill:currentColor;flex:none;display:block}
.pg{position:relative;width:390px;height:844px;overflow:hidden;contain:strict;break-after:page;break-inside:avoid;display:flex;flex-direction:column;padding:30px 20px 58px}
.pg:last-child{break-after:auto}
.pg>.bg,.abs{position:absolute}.bg{inset:0;z-index:0}
.pg>*:not(.bg):not(.abs){position:relative;z-index:1}
.pf{position:absolute!important;left:20px;right:20px;bottom:20px;display:flex;justify-content:space-between;align-items:center;font-size:13px;line-height:1}
.fill{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-height:0}
.mid{justify-content:center;gap:14px}
.rows{display:flex;flex-direction:column;gap:9px}
.row{display:flex;align-items:center;gap:13px;padding:10px 14px;background:var(--card);border-radius:var(--r);color:var(--ink)}
.row>div{flex:1;min-width:0}
.de{font-weight:600;font-size:18px;line-height:1.28;color:var(--ink);display:block}
.ru{font-size:15px;line-height:1.35;color:var(--mute);display:block}
.wg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:1}
.wc{background:var(--card);border-radius:var(--r);padding:10px 12px;display:flex;align-items:center;gap:10px}
.wc .de{font-size:17px}.wc .ru{font-size:14px}
.tb{width:100%;border-collapse:collapse;font-size:16px;color:var(--ink)}
.tb th{font-weight:600;font-size:14px;text-align:left;padding:10px 8px}.tb td{padding:11px 8px;line-height:1.25}
.c{text-align:center}.nb{white-space:nowrap}
`;
export const doc = (title, css, pages) => `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${title}</title><style>${baseCss}${css}</style><body>${pages.join('\n')}</body></html>`;
