// Renders the blog covers for campaigns 2-4 (articles 51-150) to public/blog/covers/*.webp at 1536x1024.
// Each cover is a vector illustration in the site's palette (navy, blue, indigo, orange accent),
// with no text, so it never shows misspelled words or third-party logos.
// Run: node scripts/build-covers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import campaign4 from './covers-campaign-4.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'blog', 'covers');
fs.mkdirSync(OUT, { recursive: true });

const W = 1536, H = 1024;
const C = { bg: '#05070d', navy: '#0b1224', panel: '#111a33', line: '#1e2b4d', blue: '#2563eb', sky: '#60a5fa', indigo: '#4f46e5', violet: '#7c3aed', orange: '#f97316', white: '#e2e8f0', mute: '#64748b', green: '#22c55e' };

// ---------- primitives ----------
const rect = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke, w = 4, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const pathD = (d, stroke, w = 4, fill = 'none', extra = '') => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
// Text-like bars (stand-ins for copy, never real letters).
const bars = (x, y, widths, h = 14, gap = 26, fill = C.line) => widths.map((w, i) => rect(x, y + i * gap, w, h, h / 2, fill)).join('');
const check = (x, y, s = 1, color = C.green) => pathD(`M${x} ${y} l${10 * s} ${10 * s} l${20 * s} ${-22 * s}`, color, 6 * s);
const glow = (cx, cy, r, color, o = 0.35) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${o}" filter="url(#blur)"/>`;
const phone = (x, y, w, h, inner = '') => `${rect(x, y, w, h, 46, C.navy, `stroke="${C.line}" stroke-width="6"`)}${rect(x + w / 2 - 50, y + 18, 100, 14, 7, C.line)}<g>${inner}</g>`;
const browser = (x, y, w, h, inner = '') => `${rect(x, y, w, h, 22, C.navy, `stroke="${C.line}" stroke-width="5"`)}${rect(x, y, w, 52, 22, C.panel)}${circle(x + 34, y + 26, 8, C.orange)}${circle(x + 60, y + 26, 8, C.mute)}${circle(x + 86, y + 26, 8, C.mute)}${rect(x + 120, y + 16, w - 160, 20, 10, C.line)}<g>${inner}</g>`;

function frame(body, { a = C.blue, b = C.indigo, gx = 1150, gy = 260 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="bgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg}"/><stop offset="0.55" stop-color="#071230"/><stop offset="1" stop-color="#0a1f5c"/></linearGradient>
  <linearGradient id="acc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <linearGradient id="warm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="${C.orange}"/></linearGradient>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="80"/></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#000" flood-opacity="0.55"/></filter>
  <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="2"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#bgG)"/>
<rect width="${W}" height="${H}" fill="url(#grid)"/>
${glow(gx, gy, 320, a, 0.45)}${glow(300, 820, 260, b, 0.3)}
<g filter="url(#soft)">${body}</g>
</svg>`;
}

// ---------- scenes (one per article) ----------
const S = {};

// 51 clinic website (AR): phone with booking calendar, medical shield and map pin.
S['clinic-website-design-ar'] = () => {
  let cal = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const on = (r === 1 && c === 3);
    cal += rect(640 + c * 62, 430 + r * 62, 48, 48, 12, on ? 'url(#acc)' : C.panel);
  }
  return phone(600, 170, 380, 720, rect(640, 250, 300, 130, 22, C.panel) + circle(700, 315, 36, C.sky, 'opacity="0.35"') + bars(755, 290, [150, 110], 14, 30) + cal + rect(640, 700, 300, 70, 35, 'url(#warm)') + check(760, 738, 1.2, '#fff'))
    + `<g transform="translate(1060 300)">${pathD('M110 0 L220 40 V140 C220 220 160 270 110 290 C60 270 0 220 0 140 V40 Z', C.sky, 8, 'url(#acc)')}${rect(90, 80, 40, 130, 10, '#fff')}${rect(45, 125, 130, 40, 10, '#fff')}</g>`
    + `<g transform="translate(300 420)">${pathD('M90 0 C140 0 180 40 180 90 C180 160 90 250 90 250 C90 250 0 160 0 90 C0 40 40 0 90 0 Z', C.orange, 0, 'url(#warm)')}${circle(90, 90, 38, C.navy)}</g>`;
};

// 52 website speed (AR): speedometer arc over a browser that is loading.
S['website-speed-ar'] = () => {
  const cx = 768, cy = 640, R = 330;
  const arc = (a0, a1, col, w) => {
    const p = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return pathD(`M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`, col, w);
  };
  let ticks = '';
  for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI; ticks += line(cx + (R - 60) * Math.cos(a), cy + (R - 60) * Math.sin(a), cx + (R - 30) * Math.cos(a), cy + (R - 30) * Math.sin(a), C.mute, 6); }
  const na = Math.PI + 0.82 * Math.PI;
  return arc(Math.PI, Math.PI * 1.45, '#ef4444', 34) + arc(Math.PI * 1.45, Math.PI * 1.7, '#f59e0b', 34) + arc(Math.PI * 1.7, Math.PI * 2, C.green, 34) + ticks
    + line(cx, cy, cx + (R - 80) * Math.cos(na), cy + (R - 80) * Math.sin(na), '#fff', 14) + circle(cx, cy, 34, 'url(#acc)')
    + pathD('M1230 330 L1170 470 H1230 L1190 600 L1320 430 H1250 L1300 330 Z', C.orange, 0, 'url(#warm)')
    + browser(170, 330, 360, 280, rect(200, 410, 300, 120, 14, C.panel) + rect(200, 550, 220, 16, 8, 'url(#acc)') + rect(200, 550, 300, 16, 8, C.line, 'opacity="0.5"'));
};

// 53 ecommerce SEO (AR): category tree to product cards, magnifier on top.
S['ecommerce-seo-ar'] = () => {
  const root = [768, 230];
  const mids = [[460, 470], [768, 470], [1076, 470]];
  let g = rect(root[0] - 120, root[1] - 55, 240, 110, 24, 'url(#acc)') + bars(root[0] - 70, root[1] - 14, [140], 22);
  mids.forEach(([x, y], i) => {
    g += pathD(`M${root[0]} ${root[1] + 55} C${root[0]} ${y - 80} ${x} ${root[1] + 120} ${x} ${y - 50}`, C.sky, 5, 'none', 'opacity="0.7"');
    g += rect(x - 100, y - 50, 200, 100, 20, C.panel, `stroke="${C.line}" stroke-width="4"`) + bars(x - 60, y - 10, [120], 18, 0, i === 1 ? C.orange : C.mute);
    [-110, 0, 110].forEach((dx, j) => {
      const px = x + dx * 0.9, py = 720;
      g += line(x, y + 50, px, py - 70, C.line, 4);
      g += rect(px - 45, py - 70, 90, 130, 16, C.navy, `stroke="${C.line}" stroke-width="4"`) + rect(px - 32, py - 56, 64, 60, 10, (i + j) % 3 === 0 ? C.blue : C.panel) + bars(px - 32, py + 16, [64, 40], 10, 18);
    });
  });
  g += `<g transform="translate(1180 160) rotate(20)">${circle(0, 0, 95, 'none', `stroke="${C.orange}" stroke-width="22"`)}${circle(0, 0, 80, C.white, 'opacity="0.08"')}${rect(-16, 100, 32, 150, 16, C.orange)}</g>`;
  return g;
};

// 54 retargeting (AR): loop from product page to phone ad to cart.
S['retargeting-ar'] = () => {
  const cx = 768, cy = 520, R = 300;
  return pathD(`M${cx - R} ${cy} A${R} ${R} 0 1 1 ${cx + R * 0.7} ${cy + R * 0.72}`, 'url(#acc)', 22) + pathD(`M${cx + R * 0.7 - 50} ${cy + R * 0.72 + 30} L${cx + R * 0.7 + 10} ${cy + R * 0.72 - 10} L${cx + R * 0.7 + 30} ${cy + R * 0.72 + 60}`, C.sky, 22)
    + browser(cx - R - 150, cy - 160, 300, 230, rect(cx - R - 120, cy - 90, 110, 130, 14, C.blue) + bars(cx - R + 10, cy - 80, [110, 80, 100], 12, 28))
    + phone(cx + 140, cy - 400, 220, 400, rect(cx + 165, cy - 340, 170, 170, 20, 'url(#acc)') + bars(cx + 165, cy - 150, [170, 120], 14, 30) + rect(cx + 165, cy - 80, 170, 40, 20, C.orange))
    + `<g transform="translate(${cx - 120} ${cy + 230})">${pathD('M0 20 H40 L80 150 H220 L250 60 H60', C.white, 14)}${circle(100, 190, 20, C.white)}${circle(200, 190, 20, C.white)}${rect(100, 70, 120, 60, 12, C.orange)}</g>`
    + `<g transform="translate(${cx - 40} ${cy - 120})">${circle(40, 30, 34, C.white)}${pathD('M-20 140 C-20 80 100 80 100 140', C.white, 0, C.white)}</g>`;
};

// 55 social media design (AR): grid of consistent post tiles on a phone, palette and type swatches.
S['social-media-design-ar'] = () => {
  let tiles = '';
  const fills = ['url(#acc)', C.panel, C.orange, C.panel, 'url(#acc)', C.panel, C.panel, C.orange, 'url(#acc)'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = 610 + c * 108, y = 300 + r * 108, f = fills[r * 3 + c];
    tiles += rect(x, y, 96, 96, 12, f) + (f === C.panel ? bars(x + 16, y + 30, [64, 44], 10, 20, C.mute) : circle(x + 48, y + 48, 18, '#fff', 'opacity="0.85"'));
  }
  return phone(580, 160, 380, 740, rect(610, 220, 70, 70, 35, 'url(#acc)') + bars(695, 236, [150, 100], 12, 24) + tiles + bars(610, 650, [320, 260, 290], 12, 30))
    + [C.blue, C.indigo, C.orange, C.white].map((col, i) => circle(1150 + (i % 2) * 140, 330 + Math.floor(i / 2) * 140, 58, col)).join('')
    + rect(1080, 650, 300, 150, 24, C.panel, `stroke="${C.line}" stroke-width="4"`) + rect(1110, 680, 120, 40, 8, C.white) + bars(1110, 740, [240], 14)
    + `<g transform="translate(250 300) rotate(-12)">${rect(0, 0, 200, 200, 26, C.panel, `stroke="${C.line}" stroke-width="4"`)}${circle(100, 90, 46, 'url(#acc)')}${rect(40, 160, 120, 14, 7, C.mute)}</g>`;
};

// 56 rebranding (AR): old mark to new mark, with refreshed palette.
S['rebranding-ar'] = () =>
  rect(230, 330, 340, 340, 30, C.panel, `stroke="${C.line}" stroke-width="5" stroke-dasharray="18 14"`)
  + `<g opacity="0.55">${rect(300, 400, 200, 200, 6, C.mute)}${pathD('M300 600 L500 400', C.navy, 18)}</g>`
  + pathD('M620 500 H900', 'url(#warm)', 22) + pathD('M860 450 L920 500 L860 550', C.orange, 22)
  + rect(960, 280, 400, 440, 40, C.navy, `stroke="${C.line}" stroke-width="5"`)
  + circle(1160, 450, 120, 'url(#acc)') + pathD('M1100 450 a60 60 0 1 1 120 0', '#fff', 22) + circle(1160, 450, 22, C.orange)
  + [C.blue, C.indigo, C.orange, C.white].map((col, i) => rect(1010 + i * 88, 620, 70, 56, 14, col)).join('');

// 57 motion graphics script (AR): script page, storyboard frames and timeline.
S['motion-graphics-script-ar'] = () => {
  let frames = '';
  for (let i = 0; i < 4; i++) {
    const x = 640 + (i % 2) * 330, y = 170 + Math.floor(i / 2) * 260;
    frames += rect(x, y, 300, 220, 20, C.panel, `stroke="${C.line}" stroke-width="4"`) + [
      circle(x + 150, y + 110, 50, 'url(#acc)'),
      rect(x + 60, y + 60, 180, 100, 14, C.blue) + circle(x + 220, y + 70, 24, C.orange),
      pathD(`M${x + 40} ${y + 170} L${x + 120} ${y + 80} L${x + 180} ${y + 140} L${x + 260} ${y + 60}`, C.sky, 10),
      rect(x + 90, y + 70, 120, 80, 40, 'url(#warm)'),
    ][i];
  }
  let keys = '';
  [700, 860, 1010, 1180].forEach(x => { keys += `<rect x="${x - 16}" y="${780 - 16}" width="32" height="32" fill="${C.orange}" transform="rotate(45 ${x} 780)"/>`; });
  return rect(180, 170, 380, 560, 24, C.white, 'opacity="0.95"') + bars(220, 220, [300, 260, 280, 200, 300, 240, 290, 180, 260, 300, 220, 280, 150], 14, 36, '#94a3b8')
    + frames + rect(640, 770, 630, 20, 10, C.line) + rect(640, 770, 420, 20, 10, 'url(#acc)') + keys;
};

// 58 competitor analysis (AR): grouped bars with a magnifier over one competitor.
S['competitor-analysis-ar'] = () => {
  let g = rect(240, 200, 1060, 620, 30, C.navy, `stroke="${C.line}" stroke-width="5"`) + line(320, 740, 1220, 740, C.line, 5);
  const groups = [[260, 380, 320], [420, 300, 460], [340, 520, 280]];
  groups.forEach((vals, gi) => vals.forEach((v, i) => {
    const x = 360 + gi * 300 + i * 70, col = [C.blue, C.indigo, C.orange][i];
    g += rect(x, 740 - v, 54, v, 10, col);
  }));
  g += `<g transform="translate(1120 250)">${circle(0, 0, 120, C.white, 'opacity="0.1"')}${circle(0, 0, 120, 'none', `stroke="${C.sky}" stroke-width="22"`)}${rect(70, 80, 40, 190, 20, C.sky, 'transform="rotate(-40 90 175)"')}</g>`;
  return g + bars(320, 250, [200, 140], 16, 32);
};

// 59 abandoned cart (AR): cart halted on a checkout path, envelope and chat bubble bring it back.
S['abandoned-cart-ar'] = () => {
  let dots = '';
  [260, 460, 660, 860, 1060, 1260].forEach((x, i) => { dots += circle(x, 700, 30, i < 3 ? 'url(#acc)' : C.panel, `stroke="${C.line}" stroke-width="5"`); if (i < 5) dots += line(x + 40, 700, x + 160, 700, i < 2 ? C.sky : C.line, 8, i >= 2 ? 'stroke-dasharray="14 16"' : ''); });
  return dots + `<g transform="translate(560 420)">${pathD('M0 20 H50 L100 190 H270 L310 70 H75', C.white, 16)}${circle(125, 235, 24, C.white)}${circle(245, 235, 24, C.white)}${rect(120, 90, 150, 70, 14, C.orange)}</g>`
    + `<g transform="translate(980 220)">${rect(0, 0, 260, 180, 22, C.white)}${pathD('M0 20 L130 110 L260 20', C.navy, 14)}</g>`
    + `<g transform="translate(1100 470)">${rect(0, 0, 220, 130, 40, 'url(#acc)')}${pathD('M40 130 L30 180 L90 130', C.indigo, 0, C.indigo)}${bars(40, 40, [140, 90], 14, 30, '#fff')}</g>`
    + pathD('M980 360 C880 420 860 440 820 470', C.orange, 8, 'none', 'stroke-dasharray="12 14"');
};

// 60 showroom virtual tour (AR): 360 ring with chandeliers and hotspots inside a phone.
S['showroom-virtual-tour-ar'] = () => {
  let lamps = '';
  [700, 820, 940].forEach((x, i) => { lamps += line(x, 300, x, 380 + i * 20, C.mute, 4) + pathD(`M${x - 50} ${400 + i * 20} L${x} ${370 + i * 20} L${x + 50} ${400 + i * 20} Z`, C.orange, 0, 'url(#warm)') + glow(x, 440 + i * 20, 70, '#fbbf24', 0.5); });
  return `<ellipse cx="768" cy="520" rx="560" ry="160" fill="none" stroke="url(#acc)" stroke-width="18"/>` + pathD('M1300 470 L1330 520 L1270 530', C.sky, 16)
    + phone(610, 200, 320, 620, rect(635, 280, 270, 440, 20, C.panel) + lamps + rect(635, 600, 270, 120, 0, C.line, 'opacity="0.6"')
      + [[700, 520], [860, 560], [780, 650]].map(([x, y]) => circle(x, y, 22, '#fff', 'opacity="0.95"') + circle(x, y, 40, 'none', `stroke="#fff" stroke-width="4" opacity="0.5"`)).join(''));
};

// 61 landing page design (EN): ad card feeding a single focused page.
S['landing-page-design-en'] = () =>
  `<g transform="translate(200 300)">${rect(0, 0, 320, 260, 24, C.panel, `stroke="${C.line}" stroke-width="5"`)}${rect(24, 24, 272, 120, 14, 'url(#acc)')}${bars(24, 166, [230, 170], 14, 30)}${rect(24, 210, 120, 30, 15, C.orange)}</g>`
  + pathD('M540 430 C620 430 620 430 680 430', 'url(#warm)', 14) + pathD('M650 400 L690 430 L650 460', C.orange, 14)
  + browser(720, 150, 620, 720, rect(760, 240, 420, 34, 17, C.white) + rect(760, 290, 320, 24, 12, C.mute) + rect(760, 350, 540, 230, 18, C.panel)
    + rect(790, 380, 480, 40, 10, C.line) + rect(790, 436, 480, 40, 10, C.line) + rect(790, 500, 260, 56, 28, 'url(#warm)')
    + [0, 1, 2].map(i => rect(760 + i * 185, 620, 170, 110, 16, C.panel) + circle(800 + i * 185, 660, 18, C.sky)).join('') + rect(760, 760, 540, 70, 35, 'url(#acc)'));

// 62 website redesign without losing SEO (EN): old and new layouts linked by redirect arrows, steady traffic line.
S['website-redesign-seo-en'] = () => {
  const blocks = (x, col) => [0, 1, 2, 3].map(i => rect(x + 30, 300 + i * 110, 300, 80, 14, col)).join('');
  let arrows = '';
  [0, 1, 2, 3].forEach(i => { arrows += pathD(`M560 ${340 + i * 110} C690 ${340 + i * 110} 720 ${340 + ((i + 1) % 4) * 110} 880 ${340 + ((i + 1) % 4) * 110}`, i === 2 ? C.orange : C.sky, 7, 'none', 'opacity="0.85"'); });
  return browser(170, 220, 380, 560, `<g opacity="0.55">${blocks(170, C.mute)}</g>`) + browser(890, 220, 460, 560, blocks(890, 'url(#acc)') + rect(1240, 300, 80, 410, 14, C.panel))
    + arrows + pathD('M170 170 C400 150 600 190 800 160 S1150 130 1350 140', C.green, 10) + circle(1350, 140, 16, C.green);
};

// 63 Google Ads conversion tracking (EN): click to tag to conversion counter.
S['google-ads-conversion-tracking-en'] = () =>
  `<g transform="translate(220 380)">${pathD('M0 0 L0 170 L45 130 L80 210 L110 196 L76 118 L135 118 Z', C.white, 6, C.white)}${circle(40, 30, 90, 'none', `stroke="${C.sky}" stroke-width="6" opacity="0.6"`)}</g>`
  + pathD('M430 470 H600', C.sky, 10, 'none', 'stroke-dasharray="16 16"')
  + `<g transform="translate(620 360)">${pathD('M0 30 L30 0 H200 V200 H30 L0 170 Z', C.blue, 0, 'url(#acc)')}${circle(55, 100, 22, C.navy)}</g>`
  + pathD('M840 470 H960', C.sky, 10, 'none', 'stroke-dasharray="16 16"')
  + rect(980, 230, 360, 500, 30, C.navy, `stroke="${C.line}" stroke-width="5"`)
  + [0, 1, 2].map(i => rect(1010, 270 + i * 140, 300, 110, 20, C.panel) + check(1040, 325 + i * 140, 1.3) + bars(1110, 305 + i * 140, [160, 110], 14, 30)).join('')
  + circle(1340, 230, 60, 'url(#warm)') + check(1312, 232, 1.4, '#fff');

// 64 MVP app development (EN): phone with a minimal screen, essential blocks solid, extras faded.
S['mvp-app-development-en'] = () => {
  const solid = [[300, 300], [1120, 300], [300, 620]], faded = [[1120, 620], [470, 160], [960, 160], [470, 800], [960, 800]];
  return phone(600, 170, 340, 700, rect(630, 260, 280, 160, 22, 'url(#acc)') + bars(630, 450, [280, 200], 16, 34) + rect(630, 770, 280, 64, 32, 'url(#warm)'))
    + solid.map(([x, y]) => rect(x, y, 160, 120, 24, C.panel, `stroke="${C.sky}" stroke-width="5"`) + circle(x + 50, y + 60, 24, C.sky) + bars(x + 86, y + 46, [50, 36], 10, 22, C.mute)).join('')
    + faded.map(([x, y]) => rect(x, y, 120, 80, 18, 'none', `stroke="${C.mute}" stroke-width="4" stroke-dasharray="12 12" opacity="0.5"`)).join('')
    + solid.map(([x, y]) => line(x < 600 ? x + 160 : x, y + 60, x < 600 ? 600 : 940, Math.min(Math.max(y + 60, 300), 760), C.sky, 4, 'opacity="0.6"')).join('');
};

// 65 brand guidelines (EN): open book with clear-space diagram, swatches and type specimens.
S['brand-guidelines-en'] = () =>
  pathD('M768 220 C640 180 400 170 230 210 V820 C400 780 640 790 768 830 C896 790 1136 780 1306 820 V210 C1136 170 896 180 768 220 Z', C.line, 6, C.navy)
  + line(768, 220, 768, 830, C.line, 6)
  + rect(330, 300, 340, 260, 16, 'none', `stroke="${C.sky}" stroke-width="4" stroke-dasharray="14 12"`) + circle(500, 430, 80, 'url(#acc)') + pathD('M460 430 a40 40 0 1 1 80 0', '#fff', 16)
  + [C.blue, C.indigo, C.orange].map((col, i) => rect(330 + i * 120, 610, 100, 120, 14, col)).join('')
  + rect(860, 300, 160, 110, 10, C.white) + rect(1060, 300, 160, 110, 10, C.white, 'opacity="0.55"')
  + bars(860, 460, [360, 300, 340, 220, 320], 16, 40, C.mute) + rect(860, 690, 360, 50, 25, 'url(#warm)');

// 66 company profile design (EN): printed booklet and tablet with the same layout.
S['company-profile-design-en'] = () =>
  `<g transform="translate(220 230) skewY(-6)">${rect(0, 0, 440, 580, 16, C.white)}${rect(0, 0, 440, 260, 16, 'url(#acc)')}${circle(80, 80, 36, '#fff', 'opacity="0.9"')}${bars(40, 300, [300, 220, 260], 18, 40, '#94a3b8')}${rect(40, 450, 170, 90, 10, C.blue)}${rect(230, 450, 170, 90, 10, C.orange)}</g>`
  + `<g transform="translate(240 250) skewY(-6)" opacity="0.4">${rect(-30, 20, 440, 580, 16, C.white)}</g>`
  + rect(820, 240, 520, 600, 40, C.navy, `stroke="${C.line}" stroke-width="10"`)
  + rect(860, 290, 440, 180, 18, 'url(#acc)') + [0, 1, 2].map(i => rect(860 + i * 150, 500, 130, 120, 14, C.panel) + circle(925 + i * 150, 545, 22, [C.sky, C.orange, C.sky][i])).join('')
  + bars(860, 660, [400, 320, 360], 16, 40);

// 67 B2B content marketing (EN): content pieces along a path to a deal.
S['b2b-content-marketing-en'] = () => {
  const pts = [[260, 720], [520, 560], [780, 640], [1040, 440]];
  let g = pathD('M260 720 C380 620 420 560 520 560 S680 660 780 640 S960 460 1040 440 S1220 300 1300 280', 'url(#acc)', 12, 'none', 'stroke-dasharray="2 22"');
  const card = (x, y, inner) => rect(x - 90, y - 120, 180, 220, 20, C.panel, `stroke="${C.line}" stroke-width="5"`) + inner;
  g += card(pts[0][0], pts[0][1], bars(pts[0][0] - 60, pts[0][1] - 90, [120, 100, 120, 80, 110], 12, 30, C.mute));
  g += card(pts[1][0], pts[1][1], rect(pts[1][0] - 60, pts[1][1] - 90, 120, 70, 10, C.blue) + bars(pts[1][0] - 60, pts[1][1], [120, 90], 12, 30, C.mute));
  g += card(pts[2][0], pts[2][1], pathD(`M${pts[2][0] - 60} ${pts[2][1] + 40} L${pts[2][0] - 20} ${pts[2][1]} L${pts[2][0] + 10} ${pts[2][1] + 20} L${pts[2][0] + 60} ${pts[2][1] - 60}`, C.green, 10) + bars(pts[2][0] - 60, pts[2][1] - 95, [120], 12));
  g += card(pts[3][0], pts[3][1], circle(pts[3][0] - 40, pts[3][1] - 60, 26, C.sky) + bars(pts[3][0] - 4, pts[3][1] - 72, [64, 44], 10, 22) + bars(pts[3][0] - 60, pts[3][1] - 10, [120, 100], 12, 30));
  g += `<g transform="translate(1180 140)">${rect(0, 60, 220, 190, 18, C.navy, `stroke="${C.line}" stroke-width="5"`)}${[0, 1, 2].map(r => [0, 1, 2].map(c => rect(28 + c * 62, 90 + r * 50, 40, 30, 6, C.line)).join('')).join('')}${rect(60, 0, 100, 70, 10, C.panel)}</g>`;
  return g + circle(1300, 280, 34, 'url(#warm)') + check(1284, 282, 1.1, '#fff');
};

// 68 marketing in Egypt (EN): simplified Egypt outline, the Nile, Cairo and channels around it.
S['marketing-in-egypt-en'] = () =>
  pathD('M520 232 C640 222 760 214 905 240 L1065 254 L1048 332 L1000 462 L972 418 L996 520 L1125 800 L520 800 Z', C.sky, 6, 'url(#acc)', 'opacity="0.95"')
  + pathD('M800 800 C790 700 830 640 810 560 C790 480 820 420 800 360 C796 330 790 310 780 296', '#93c5fd', 10)
  + pathD('M780 296 L735 236 M780 296 L790 230 M780 296 L835 240', '#93c5fd', 7)
  + circle(790, 330, 20, C.orange) + circle(790, 330, 46, 'none', `stroke="${C.orange}" stroke-width="5" opacity="0.7"`)
  + [[300, 300, 'search'], [300, 600, 'chat'], [1250, 600, 'cart'], [1250, 300, 'play']].map(([x, y, k]) => {
    const icon = k === 'search' ? circle(x, y - 8, 26, 'none', 'stroke="#fff" stroke-width="9"') + line(x + 18, y + 12, x + 36, y + 30, '#fff', 9)
      : k === 'chat' ? rect(x - 34, y - 28, 68, 48, 16, '#fff') + pathD(`M${x - 16} ${y + 18} L${x - 22} ${y + 36} L${x + 2} ${y + 18}`, '#fff', 0, '#fff')
        : k === 'cart' ? pathD(`M${x - 38} ${y - 24} H${x - 22} L${x - 8} ${y + 18} H${x + 30} L${x + 38} ${y - 12} H${x - 16}`, '#fff', 8) + circle(x - 4, y + 34, 7, '#fff') + circle(x + 24, y + 34, 7, '#fff')
          : pathD(`M${x - 16} ${y - 28} L${x + 26} ${y} L${x - 16} ${y + 28} Z`, '#fff', 0, '#fff');
    return circle(x, y, 80, C.panel, `stroke="${C.line}" stroke-width="5"`) + icon + line(x < 768 ? x + 80 : x - 80, y, x < 768 ? 520 : 960, y < 450 ? 360 : 560, C.mute, 3, 'stroke-dasharray="10 12"');
  }).join('');

// 69 website maintenance (EN): dashboard with health checks, gear and wrench, uptime line.
S['website-maintenance-en'] = () => {
  const gear = (cx, cy, r, col) => {
    let teeth = '';
    for (let i = 0; i < 8; i++) teeth += `<rect x="${cx - 18}" y="${cy - r - 28}" width="36" height="56" rx="8" fill="${col}" transform="rotate(${i * 45} ${cx} ${cy})"/>`;
    return teeth + circle(cx, cy, r, col) + circle(cx, cy, r * 0.42, C.navy);
  };
  return browser(330, 200, 760, 620, [0, 1, 2, 3].map(i => rect(370, 290 + i * 100, 400, 76, 16, C.panel) + check(400, 330 + i * 100, 1.1) + bars(470, 316 + i * 100, [240, 160], 12, 26)).join('')
    + rect(810, 290, 240, 380, 18, C.panel) + pathD('M830 600 L880 560 L920 580 L960 500 L1000 520 L1030 460', C.green, 8) + bars(830, 320, [180, 120], 14, 32))
    + gear(1210, 330, 90, C.orange) + `<g transform="translate(1150 560) rotate(35)">${rect(0, 0, 50, 260, 25, 'url(#acc)')}${circle(25, 0, 60, 'url(#acc)')}${rect(5, -70, 40, 70, 10, C.navy)}</g>`;
};

// 70 ecommerce product descriptions (EN): product card with copy lines, spec table and a writing cursor.
S['ecommerce-product-descriptions-en'] = () =>
  rect(250, 180, 1040, 660, 36, C.navy, `stroke="${C.line}" stroke-width="5"`)
  + rect(300, 230, 420, 420, 26, C.panel) + pathD('M420 300 L510 260 L600 300 L580 380 L540 370 L540 560 H480 V370 L440 380 Z', C.sky, 0, 'url(#acc)')
  + [0, 1, 2, 3].map(i => circle(380 + i * 80, 700, 26, i === 0 ? C.orange : C.panel)).join('')
  + rect(780, 230, 420, 34, 17, C.white) + rect(780, 290, 160, 30, 15, C.orange)
  + [0, 1, 2].map(i => circle(796, 370 + i * 46, 9, C.sky) + rect(820, 362 + i * 46, [300, 260, 330][i], 16, 8, C.line)).join('')
  + [0, 1, 2, 3].map(i => rect(780, 520 + i * 50, 200, 40, 6, C.panel) + rect(990, 520 + i * 50, 210, 40, 6, i % 2 ? C.panel : C.line)).join('')
  + rect(1215, 420, 10, 70, 5, C.orange) + `<g transform="translate(1250 560) rotate(30)">${rect(0, 0, 36, 200, 10, C.white)}${pathD('M0 200 L18 250 L36 200 Z', C.orange, 0, C.orange)}</g>`;

// ---------- campaign 3 (articles 71-100) ----------
const card = (x, y, w, h, inner = '', stroke = C.line) => rect(x, y, w, h, 22, C.panel, `stroke="${stroke}" stroke-width="5"`) + inner;
const pin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pathD('M0 -90 C50 -90 90 -50 90 0 C90 70 0 150 0 150 C0 150 -90 70 -90 0 C-90 -50 -50 -90 0 -90 Z', C.orange, 0, 'url(#warm)')}${circle(0, 0, 36, C.navy)}</g>`;
const mag = (x, y, r = 90, rot = 20) => `<g transform="translate(${x} ${y}) rotate(${rot})">${circle(0, 0, r, C.white, 'opacity="0.08"')}${circle(0, 0, r, 'none', `stroke="${C.orange}" stroke-width="22"`)}${rect(-16, r + 6, 32, r * 1.5, 16, C.orange)}</g>`;
const play = (x, y, r = 60, col = C.orange) => circle(x, y, r, col) + pathD(`M${x - r * 0.3} ${y - r * 0.42} L${x + r * 0.45} ${y} L${x - r * 0.3} ${y + r * 0.42} Z`, '#fff', 0, '#fff');
const envelope = (x, y, w = 240, h = 160, col = C.white) => rect(x, y, w, h, 18, col) + pathD(`M${x} ${y + 16} L${x + w / 2} ${y + h * 0.6} L${x + w} ${y + 16}`, C.navy, 12);
const shield = (x, y, s = 1, inner = '') => `<g transform="translate(${x} ${y}) scale(${s})">${pathD('M110 0 L220 40 V140 C220 220 160 270 110 290 C60 270 0 220 0 140 V40 Z', C.sky, 8, 'url(#acc)')}${inner}</g>`;
const lineChart = (x, y, w, h, col = C.green) => pathD(`M${x} ${y + h} L${x + w * 0.2} ${y + h * 0.7} L${x + w * 0.4} ${y + h * 0.78} L${x + w * 0.6} ${y + h * 0.4} L${x + w * 0.8} ${y + h * 0.5} L${x + w} ${y}`, col, 10);
const people = (x, y, s = 1, col = C.white) => `<g transform="translate(${x} ${y}) scale(${s})">${circle(0, -40, 30, col)}${pathD('M-55 60 C-55 0 55 0 55 60 Z', col, 0, col)}</g>`;

S['restaurant-website-ar'] = () => phone(560, 160, 360, 720, rect(590, 250, 300, 150, 20, 'url(#warm)') + circle(740, 325, 50, '#fff', 'opacity="0.85"') + [0, 1, 2, 3].map(i => circle(615, 445 + i * 80, 26, [C.orange, C.sky, C.orange, C.sky][i]) + bars(655, 432 + i * 80, [170, 110], 12, 24) + rect(840, 432 + i * 80, 50, 24, 12, C.line)).join('') + rect(590, 790, 300, 60, 30, 'url(#acc)'))
  + `<g transform="translate(1180 470)">${`<ellipse cx="0" cy="40" rx="190" ry="60" fill="${C.white}" opacity="0.9"/>`}${`<ellipse cx="0" cy="20" rx="130" ry="40" fill="url(#warm)"/>`}${circle(-40, 10, 18, '#fde68a')}${circle(30, 20, 14, C.green)}</g>` + pin(330, 450, 1.2);
S['education-website-ar'] = () => browser(250, 190, 760, 600, rect(290, 280, 440, 260, 18, C.panel) + play(510, 410, 56) + rect(290, 570, 440, 16, 8, C.line) + rect(290, 570, 260, 16, 8, 'url(#acc)') + [0, 1, 2, 3, 4].map(i => rect(760, 280 + i * 72, 210, 56, 12, i < 2 ? C.panel : C.navy, `stroke="${C.line}" stroke-width="3"`) + (i < 2 ? check(778, 310 + i * 72, 0.8) : circle(790, 308 + i * 72, 10, C.mute)) + bars(820, 300 + i * 72, [120], 12)).join('') + bars(290, 620, [400, 300], 14, 30))
  + `<g transform="translate(1180 320)">${pathD('M0 60 L150 0 L300 60 L150 120 Z', C.white, 0, 'url(#acc)')}${pathD('M60 85 V170 C60 200 240 200 240 170 V85', C.sky, 0, C.indigo)}${line(300, 60, 300, 170, C.orange, 8)}${circle(300, 180, 16, C.orange)}</g>`;
S['web-hosting-ar'] = () => [0, 1, 2].map(i => rect(260, 300 + i * 150, 420, 120, 18, C.panel, `stroke="${C.line}" stroke-width="5"`) + [0, 1, 2].map(j => circle(310 + j * 40, 360 + i * 150, 10, j === 0 ? C.green : C.sky)) .join('') + bars(450, 345 + i * 150, [180, 130], 12, 26)).join('')
  + pathD('M880 420 C880 330 980 290 1040 330 C1070 250 1210 250 1240 340 C1320 340 1360 420 1310 470 H900 C860 470 850 440 880 420 Z', C.sky, 0, 'url(#acc)') + [0, 1, 2].map(i => line(680, 360 + i * 150, 900, 460, C.sky, 5, 'stroke-dasharray="12 12" opacity="0.7"')).join('')
  + shield(1000, 540, 0.8, rect(85, 120, 50, 60, 8, '#fff') + pathD('M95 120 V100 C95 80 125 80 125 100 V120', '#fff', 10));
S['website-security-ar'] = () => browser(220, 220, 700, 560, [0, 1, 2, 3].map(i => rect(260, 310 + i * 100, 620, 76, 14, C.panel) + check(290, 350 + i * 100, 1.1) + bars(360, 334 + i * 100, [300, 200], 12, 26)).join(''))
  + shield(1000, 250, 1.3, rect(85, 130, 50, 60, 8, '#fff') + pathD('M95 130 V108 C95 85 125 85 125 108 V130', '#fff', 10))
  + `<g transform="translate(1120 720)">${pathD('M0 -70 L70 50 H-70 Z', C.orange, 0, 'url(#warm)')}${rect(-6, -30, 12, 45, 6, C.navy)}${circle(0, 32, 8, C.navy)}</g>`;
S['keyword-research-ar'] = () => rect(330, 180, 880, 110, 55, C.panel, `stroke="${C.sky}" stroke-width="6"`) + mag(1130, 235, 34, -30) + bars(400, 222, [420], 26, 0, C.mute)
  + [[300, 420, 260, 'url(#acc)'], [620, 420, 200, C.panel], [880, 420, 320, C.orange], [380, 560, 180, C.panel], [620, 560, 300, 'url(#acc)'], [980, 560, 200, C.panel]].map(([x, y, w, f]) => rect(x, y, w, 80, 40, f, f === C.panel ? `stroke="${C.line}" stroke-width="4"` : '') + bars(x + 30, y + 33, [w - 60], 14, 0, f === C.panel ? C.mute : '#fff')).join('')
  + [0, 1, 2].map(i => card(380 + i * 280, 730, 220, 140, bars(410 + i * 280, 770, [160, 120, 140], 12, 26))).join('') + [0, 1, 2].map(i => line(490 + i * 280, 640, 490 + i * 280, 730, C.sky, 4, 'opacity="0.6"')).join('');
S['backlinks-ar'] = () => {
  const cx = 768, cy = 520;
  const sats = [[300, 280], [300, 760], [1236, 280], [1236, 760], [768, 170], [520, 880]];
  return sats.map(([x, y], i) => pathD(`M${x} ${y} Q${(x + cx) / 2} ${(y + cy) / 2 - 60} ${cx} ${cy}`, i === 5 ? C.orange : C.sky, 6, 'none', i === 5 ? 'stroke-dasharray="14 18"' : 'opacity="0.75"')).join('')
    + sats.map(([x, y], i) => card(x - 90, y - 60, 180, 120, bars(x - 60, y - 30, [120, 80], 12, 26), i === 5 ? C.orange : C.line)).join('')
    + browser(cx - 200, cy - 150, 400, 300, rect(cx - 170, cy - 70, 340, 100, 14, 'url(#acc)') + bars(cx - 170, cy + 60, [280, 200], 12, 26));
};
S['seo-article-writing-ar'] = () => rect(330, 150, 560, 740, 24, C.white, 'opacity="0.96"') + rect(380, 200, 400, 30, 10, C.navy) + rect(380, 260, 460, 110, 14, '#dbeafe') + bars(400, 285, [400, 330, 360], 12, 26, C.blue)
  + bars(380, 410, [300], 20, 0, C.navy) + bars(380, 450, [460, 420, 440, 300], 12, 26, '#94a3b8') + bars(380, 580, [260], 20, 0, C.navy) + bars(380, 620, [460, 400, 430], 12, 26, '#94a3b8')
  + [0, 1, 2].map(i => rect(380, 730 + i * 44, 460, 32, 8, '#e2e8f0') + circle(400, 746 + i * 44, 8, C.orange)).join('')
  + `<g transform="translate(1040 300) rotate(30)">${rect(0, 0, 44, 300, 12, 'url(#acc)')}${pathD('M0 300 L22 360 L44 300 Z', C.orange, 0, C.orange)}</g>` + mag(1150, 720, 70, -20);
S['instagram-ads-ar'] = () => phone(600, 140, 340, 740, rect(625, 210, 290, 520, 20, 'url(#acc)') + play(770, 470, 50, 'rgba(255,255,255,0.9)') + circle(880, 560, 22, '#fff', 'opacity="0.8"') + circle(880, 620, 22, '#fff', 'opacity="0.8"') + rect(645, 760, 250, 56, 28, 'url(#warm)'))
  + card(250, 250, 260, 460, rect(275, 280, 210, 300, 16, C.violet) + bars(275, 610, [200, 140], 12, 26)) + card(1030, 300, 300, 300, rect(1055, 325, 250, 180, 14, C.orange) + bars(1055, 530, [200, 150], 12, 26))
  + `<g transform="translate(1060 660)">${[60, 110, 80, 150].map((h, i) => rect(i * 60, 160 - h, 40, h, 8, i === 3 ? C.orange : C.sky)).join('')}</g>`;
S['youtube-ads-ar'] = () => rect(250, 200, 1040, 580, 30, C.navy, `stroke="${C.line}" stroke-width="6"`) + rect(280, 230, 980, 460, 20, 'url(#acc)', 'opacity="0.85"') + play(770, 460, 80, '#ef4444')
  + rect(1040, 600, 190, 60, 12, 'rgba(0,0,0,0.6)') + bars(1065, 622, [100], 16, 0, '#fff') + pathD('M1185 615 L1205 630 L1185 645', '#fff', 6)
  + rect(280, 720, 980, 14, 7, C.line) + rect(280, 720, 220, 14, 7, C.orange) + circle(500, 727, 16, C.orange)
  + [0, 1, 2, 3, 4].map(i => rect(300 + i * 200, 820, 170, 90, 12, C.panel, `stroke="${C.line}" stroke-width="3"`)).join('');
S['linkedin-ads-ar'] = () => [[280, 260], [280, 560], [1080, 260], [1080, 560]].map(([x, y]) => card(x, y, 260, 200, circle(x + 60, y + 70, 36, C.sky) + bars(x + 115, y + 52, [110, 80], 12, 24) + rect(x + 30, y + 130, 200, 40, 10, C.navy) + bars(x + 50, y + 144, [120], 12, 0, C.mute))).join('')
  + [[540, 360], [540, 660], [1080, 360], [1080, 660]].map(([x, y]) => line(x, y, x < 768 ? 640 : 940, 500, C.sky, 5, 'opacity="0.6" stroke-dasharray="10 12"')).join('')
  + card(630, 330, 320, 380, rect(660, 360, 260, 150, 14, 'url(#acc)') + bars(660, 540, [240, 180], 12, 26) + rect(660, 630, 260, 56, 28, 'url(#warm)'), C.sky);
S['real-estate-marketing-ar'] = () => `<g>${rect(230, 260, 300, 560, 10, C.panel, `stroke="${C.line}" stroke-width="5"`)}${[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2].map(c => rect(260 + c * 90, 300 + r * 82, 60, 50, 6, (r + c) % 3 === 0 ? '#fbbf24' : C.line, (r + c) % 3 === 0 ? 'opacity="0.8"' : '')).join('')).join('')}${rect(330, 760, 100, 60, 6, C.navy)}</g>`
  + phone(620, 200, 300, 600, rect(645, 270, 250, 170, 16, 'url(#acc)') + bars(645, 470, [230, 160], 14, 30) + [0, 1].map(i => rect(645, 560 + i * 70, 250, 50, 12, C.line)).join('') + rect(645, 710, 250, 50, 25, 'url(#warm)'))
  + pathD('M1010 260 H1350 L1240 420 V600 L1120 660 V420 Z', C.sky, 6, 'url(#acc)', 'opacity="0.9"') + rect(1110, 700, 150, 120, 14, C.white) + check(1155, 760, 1.4) + [0, 1, 2].map(i => circle(1080 + i * 90, 300, 18, '#fff', 'opacity="0.85"')).join('');
S['influencer-marketing-ar'] = () => phone(600, 150, 340, 720, rect(625, 220, 290, 480, 20, C.panel) + people(770, 450, 1.6) + rect(700, 560, 140, 110, 14, 'url(#warm)') + rect(645, 740, 250, 50, 25, C.line))
  + [[330, 300, 70], [300, 600, 55], [1220, 330, 60], [1250, 620, 75], [470, 820, 40], [1080, 820, 45]].map(([x, y, r]) => circle(x, y, r, 'none', `stroke="${C.sky}" stroke-width="5" opacity="0.6"`) + circle(x, y, r * 0.45, C.sky, 'opacity="0.6"')).join('')
  + `<g transform="translate(1030 450) rotate(-8)">${rect(0, 0, 200, 80, 14, C.orange)}${rect(20, 30, 160, 20, 10, '#fff', 'opacity="0.9"')}</g>` + lineChart(1000, 160, 260, 120);
S['delivery-app-ar'] = () => [0, 1, 2].map(i => phone(250 + i * 380, 220 + (i === 1 ? -40 : 0), 280, 580, i === 2 ? rect(270 + i * 380, 290, 240, 400, 16, C.panel) + [0, 1, 2, 3].map(j => rect(290 + i * 380, 310 + j * 90, 200, 70, 10, j === 0 ? 'url(#acc)' : C.line)).join('') : rect(270 + i * 380, 290 + (i === 1 ? -40 : 0), 240, 400, 16, C.panel) + pathD(`M${300 + i * 380} ${640 + (i === 1 ? -40 : 0)} C${360 + i * 380} ${520 + (i === 1 ? -40 : 0)} ${420 + i * 380} ${560 + (i === 1 ? -40 : 0)} ${470 + i * 380} ${360 + (i === 1 ? -40 : 0)}`, C.sky, 8, 'none', 'stroke-dasharray="14 12"') + circle(470 + i * 380, 360 + (i === 1 ? -40 : 0), 16, C.orange) + circle(300 + i * 380, 640 + (i === 1 ? -40 : 0), 16, C.green))).join('')
  + `<g transform="translate(1250 760)">${circle(-60, 60, 40, 'none', `stroke="${C.orange}" stroke-width="14"`)}${circle(90, 60, 40, 'none', `stroke="${C.orange}" stroke-width="14"`)}${pathD('M-60 60 L0 0 H60 L90 60 M0 0 L-20 -30 H-60', C.white, 12)}${rect(10, -70, 80, 60, 10, 'url(#warm)')}</g>`;
S['ui-ux-design-ar'] = () => `<g opacity="0.7">${rect(230, 220, 420, 600, 24, 'none', `stroke="${C.mute}" stroke-width="5" stroke-dasharray="16 12"`)}${[0, 1, 2, 3].map(i => rect(270, 270 + i * 130, 340, 100, 10, 'none', `stroke="${C.mute}" stroke-width="4"`) + line(270, 270 + i * 130, 610, 370 + i * 130, C.mute, 3) + line(610, 270 + i * 130, 270, 370 + i * 130, C.mute, 3)).join('')}</g>`
  + pathD('M680 520 H820', 'url(#warm)', 18) + pathD('M790 480 L840 520 L790 560', C.orange, 18)
  + phone(880, 180, 400, 680, rect(910, 260, 340, 200, 20, 'url(#acc)') + [0, 1].map(i => rect(910 + i * 175, 490, 165, 120, 16, C.panel) + circle(950 + i * 175, 530, 18, [C.orange, C.sky][i])).join('') + bars(910, 650, [320, 240], 14, 30) + rect(910, 760, 340, 60, 30, 'url(#warm)'))
  + `<g transform="translate(1150 620)">${pathD('M0 0 L0 90 L24 68 L44 110 L60 102 L40 60 L72 60 Z', '#fff', 4, '#fff')}</g>`;
S['social-media-management-ar'] = () => rect(220, 200, 780, 620, 30, C.navy, `stroke="${C.line}" stroke-width="5"`) + [0, 1, 2, 3, 4, 5, 6].map(i => bars(260 + i * 104, 240, [70], 14, 0, C.mute)).join('')
  + [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => { const f = (r * 7 + c) % 5; return rect(255 + c * 104, 290 + r * 128, 90, 108, 12, [C.panel, 'url(#acc)', C.panel, C.orange, C.violet][f], f === 0 || f === 2 ? `stroke="${C.line}" stroke-width="3"` : ''); }).join('')).join('')
  + `<g transform="translate(1080 260)">${rect(0, 0, 240, 120, 40, 'url(#acc)')}${pathD('M40 120 L30 170 L90 120', C.indigo, 0, C.indigo)}${bars(40, 40, [150, 100], 14, 30, '#fff')}</g>`
  + `<g transform="translate(1120 480)">${rect(0, 0, 220, 130, 40, C.white)}${bars(40, 40, [140, 90], 14, 30, '#94a3b8')}</g>` + lineChart(1080, 680, 250, 140);

S['manufacturing-website-en'] = () => {
  const gear = (cx, cy, r, col) => { let t = ''; for (let i = 0; i < 8; i++) t += `<rect x="${cx - 14}" y="${cy - r - 22}" width="28" height="44" rx="6" fill="${col}" transform="rotate(${i * 45} ${cx} ${cy})"/>`; return t + circle(cx, cy, r, col) + circle(cx, cy, r * 0.4, C.navy); };
  return pathD('M200 820 V460 L340 380 V460 L480 380 V460 L620 380 V820 Z', C.sky, 0, 'url(#acc)') + rect(250, 300, 60, 160, 8, C.panel) + rect(380, 620, 120, 200, 10, C.navy) + [0, 1, 2].map(i => rect(230 + i * 130, 520, 90, 60, 8, '#fbbf24', 'opacity="0.85"')).join('')
    + gear(420, 250, 60, C.orange) + gear(560, 200, 40, C.mute)
    + browser(720, 200, 640, 640, [0, 1, 2].map(i => rect(760 + i * 190, 290, 170, 150, 14, C.panel) + rect(785 + i * 190, 310, 120, 80, 10, [C.blue, C.indigo, C.sky][i]) + bars(785 + i * 190, 405, [120], 12)).join('') + [0, 1, 2, 3].map(i => rect(760, 470 + i * 48, 270, 38, 6, i % 2 ? C.panel : C.line) + rect(1040, 470 + i * 48, 280, 38, 6, i % 2 ? C.line : C.panel)).join('') + rect(760, 680, 560, 60, 30, 'url(#warm)'));
};
S['bilingual-website-en'] = () => browser(180, 230, 540, 560, rect(470, 320, 210, 24, 12, C.white) + bars(380, 370, [300, 240, 280], 12, 28, C.mute).replace(/x="380"/g, 'x="380"') + rect(220, 320, 220, 200, 16, 'url(#acc)') + [0, 1, 2].map(i => rect(220 + i * 160, 560, 140, 140, 14, C.panel)).join(''))
  + browser(816, 230, 540, 560, rect(856, 320, 210, 24, 12, C.white) + bars(856, 370, [300, 240, 280], 12, 28, C.mute) + rect(1096, 320, 220, 200, 16, 'url(#acc)') + [0, 1, 2].map(i => rect(856 + i * 160, 560, 140, 140, 14, C.panel)).join(''))
  + rect(668, 450, 200, 96, 48, C.panel, `stroke="${C.sky}" stroke-width="6"`) + circle(820, 498, 34, 'url(#warm)') + pathD('M700 880 C760 840 776 840 836 880', C.sky, 6);
S['website-accessibility-en'] = () => browser(220, 200, 760, 620, rect(260, 290, 560, 40, 12, C.white) + bars(260, 360, [660, 620, 640], 18, 38, '#cbd5e1') + rect(260, 520, 260, 80, 40, 'url(#acc)') + rect(250, 510, 280, 100, 50, 'none', `stroke="${C.orange}" stroke-width="8" stroke-dasharray="14 10"`) + rect(260, 650, 660, 100, 14, C.panel) + check(290, 700, 1.1))
  + `<g transform="translate(1180 330)">${pathD('M-150 0 C-90 -90 90 -90 150 0 C90 90 -90 90 -150 0 Z', C.white, 0, C.white)}${circle(0, 0, 56, 'url(#acc)')}${circle(0, 0, 22, C.navy)}</g>`
  + `<g transform="translate(1030 560)">${rect(0, 0, 300, 170, 20, C.panel, `stroke="${C.line}" stroke-width="5"`)}${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => rect(20 + c * 55, 20 + r * 45, 44, 34, 6, r === 1 && c === 2 ? C.orange : C.line)).join('')).join('')}</g>`;
S['schema-markup-en'] = () => rect(200, 220, 560, 600, 24, C.navy, `stroke="${C.line}" stroke-width="5"`) + [[240, 280, 40, C.orange], [270, 330, 200, C.sky], [300, 380, 260, C.mute], [300, 430, 220, C.mute], [270, 480, 160, C.sky], [300, 530, 280, C.mute], [300, 580, 200, C.green], [270, 630, 120, C.sky], [240, 680, 40, C.orange]].map(([x, y, w, col]) => rect(x, y, w, 18, 9, col)).join('')
  + pathD('M780 520 C860 520 860 520 900 520', C.sky, 8, 'none', 'stroke-dasharray="14 12"')
  + card(920, 300, 420, 420, bars(960, 340, [200], 14, 0, C.green) + rect(960, 380, 320, 28, 10, C.sky) + bars(960, 430, [340, 300], 12, 26) + [0, 1, 2, 3, 4].map(i => `<path d="M${980 + i * 46} 520 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3 z" fill="${i < 4 ? '#fbbf24' : C.line}"/>`).join('') + rect(960, 600, 120, 40, 10, C.line) + rect(1100, 600, 120, 40, 10, C.line) + pin(1270, 640, 0.35));
S['topic-clusters-en'] = () => {
  const cx = 768, cy = 520, R = 320; let g = '';
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, x = cx + R * Math.cos(a) * 1.25, y = cy + R * Math.sin(a); g += line(cx, cy, x, y, C.sky, 5, 'opacity="0.6"'); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, x = cx + R * Math.cos(a) * 1.25, y = cy + R * Math.sin(a); g += card(x - 80, y - 55, 160, 110, bars(x - 55, y - 25, [110, 80], 12, 26), i === 2 ? C.orange : C.line); }
  return g + rect(cx - 150, cy - 110, 300, 220, 30, 'url(#acc)') + bars(cx - 100, cy - 50, [200, 160, 180], 16, 36, '#fff');
};
S['google-search-console-en'] = () => browser(200, 180, 1140, 660, rect(240, 270, 500, 300, 18, C.panel) + lineChart(270, 320, 440, 200, C.sky) + pathD('M270 500 L360 470 L450 480 L540 420 L630 430 L710 380', C.violet, 8) + [0, 1, 2].map(i => rect(240 + i * 170, 600, 150, 90, 14, C.panel) + bars(260 + i * 170, 625, [80], 22, 0, [C.sky, C.violet, C.orange][i]) + bars(260 + i * 170, 660, [100], 10, 0)).join('')
  + [0, 1, 2, 3, 4, 5].map(i => bars(790, 290 + i * 60, [300], 14, 0, C.mute) + rect(1120, 285 + i * 60, 160, 24, 12, i < 4 ? C.green : '#ef4444', 'opacity="0.85"')).join('') + rect(790, 670, 490, 70, 14, C.panel) + bars(820, 698, [280], 14));
S['ga4-setup-en'] = () => [[0, 640], [1, 520], [2, 380], [3, 260]].map(([i, w]) => rect(768 - w / 2, 230 + i * 130, w, 100, 18, i === 3 ? 'url(#warm)' : 'url(#acc)', `opacity="${1 - i * 0.12}"`)).join('')
  + [[260, 300], [1120, 300], [260, 620], [1120, 620]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${pathD('M0 30 L30 0 H170 V100 H30 L0 70 Z', C.panel, 4, C.panel)}${circle(40, 50, 14, [C.green, C.orange, C.sky, C.violet][i])}${bars(70, 40, [80], 14, 0, C.mute)}</g>`).join('')
  + `<g transform="translate(1250 850)">${circle(0, 0, 50, C.mute)}${circle(0, 0, 20, C.navy)}</g>`;
S['meta-conversions-api-en'] = () => browser(200, 250, 360, 300, circle(380, 420, 50, 'url(#acc)') + circle(380, 420, 18, '#fff'))
  + `<g>${[0, 1, 2].map(i => rect(220, 620 + i * 80, 320, 64, 12, C.panel, `stroke="${C.line}" stroke-width="4"`) + circle(260, 652 + i * 80, 9, C.green) + bars(290, 645 + i * 80, [200], 12)).join('')}</g>`
  + pathD('M570 400 C720 400 760 480 900 500', C.sky, 10) + pathD('M550 700 C720 700 760 560 900 540', C.orange, 10)
  + circle(1000, 520, 100, 'url(#acc)') + check(950, 525, 2.2, '#fff')
  + pathD('M1110 520 H1220', C.green, 10) + card(1230, 420, 140, 200, bars(1255, 460, [90, 70, 90], 14, 36));
S['b2b-lead-generation-en'] = () => pathD('M320 240 H1220 L940 560 V760 L600 860 V560 Z', C.sky, 6, 'url(#acc)', 'opacity="0.9"')
  + [0, 1, 2, 3, 4].map(i => `<g transform="translate(${420 + i * 170} 280)">${rect(0, 40, 80, 100, 6, C.navy)}${[0, 1].map(r => [0, 1].map(c => rect(12 + c * 34, 55 + r * 36, 22, 22, 4, '#fbbf24', 'opacity="0.8"')).join('')).join('')}</g>`).join('')
  + `<g transform="translate(700 650)">${pathD('M0 40 L60 0 L120 40 L180 0 L240 40', C.white, 16)}${circle(120, 40, 20, C.orange)}</g>`
  + [[180, 380], [180, 600], [1320, 380]].map(([x, y]) => circle(x, y, 60, C.panel, `stroke="${C.line}" stroke-width="5"`) + circle(x, y, 20, C.orange)).join('');
S['app-store-optimization-en'] = () => phone(560, 150, 420, 760, rect(600, 240, 110, 110, 26, 'url(#warm)') + bars(730, 255, [190, 140], 16, 32) + [0, 1, 2, 3, 4].map(i => `<path d="M${740 + i * 40} 330 l8 18 20 2 -15 13 4 20 -17 -10 -17 10 4 -20 -15 -13 20 -2 z" fill="#fbbf24"/>`).join('') + rect(600, 380, 340, 56, 28, 'url(#acc)') + [0, 1, 2].map(i => rect(600 + i * 118, 470, 104, 220, 14, [C.blue, C.indigo, C.violet][i])).join('') + bars(600, 720, [340, 280, 300], 12, 28))
  + rect(1060, 260, 300, 80, 40, C.panel, `stroke="${C.sky}" stroke-width="5"`) + mag(1300, 300, 22, -30)
  + pathD('M1120 760 L1120 480 M1060 540 L1120 480 L1180 540', C.green, 18) + card(220, 300, 260, 400, [0, 1, 2, 3].map(i => rect(250, 330 + i * 90, 60, 60, 14, [C.orange, C.blue, C.violet, C.sky][i]) + bars(330, 345 + i * 90, [110, 70], 12, 24)).join(''));
S['pwa-vs-native-en'] = () => browser(180, 240, 520, 440, rect(220, 330, 440, 180, 16, 'url(#acc)') + bars(220, 540, [380, 300], 14, 30))
  + pathD('M440 700 C440 790 520 820 580 820', C.sky, 8, 'none', 'stroke-dasharray="12 12"') + rect(590, 770, 100, 100, 26, 'url(#acc)') + circle(640, 820, 22, '#fff')
  + line(768, 180, 768, 880, C.line, 4, 'stroke-dasharray="10 14"')
  + phone(900, 180, 340, 680, [0, 1, 2].map(r => [0, 1, 2].map(c => rect(930 + c * 98, 260 + r * 110, 80, 80, 20, [C.blue, C.orange, C.violet, C.sky, C.indigo, C.green, C.orange, C.blue, C.violet][r * 3 + c])).join('')).join('') + rect(930, 640, 280, 70, 20, C.panel))
  + rect(1270, 300, 100, 140, 18, C.panel, `stroke="${C.line}" stroke-width="4"`) + pathD('M1300 340 L1340 370 L1300 400 Z', C.green, 0, C.green);
S['logo-design-process-en'] = () => card(170, 300, 340, 420, `<g opacity="0.7">${pathD('M230 520 C260 400 380 380 420 470 C450 540 360 620 300 580', '#94a3b8', 5)}${circle(340, 470, 70, 'none', 'stroke="#94a3b8" stroke-width="4" stroke-dasharray="8 8"')}${pathD('M220 640 L460 380', '#94a3b8', 3)}</g>`)
  + pathD('M530 510 H600', C.orange, 12) + card(620, 300, 340, 420, [0, 1, 2, 3, 4, 5, 6].map(i => line(640 + i * 50, 320, 640 + i * 50, 700, C.line, 2) + line(640, 340 + i * 55, 940, 340 + i * 55, C.line, 2)).join('') + circle(790, 510, 110, 'none', `stroke="${C.sky}" stroke-width="5"`) + circle(790, 510, 60, 'none', `stroke="${C.sky}" stroke-width="4"`))
  + pathD('M980 510 H1050', C.orange, 12) + card(1070, 300, 300, 420, circle(1220, 470, 100, 'url(#acc)') + pathD('M1170 470 a50 50 0 1 1 100 0', '#fff', 20) + circle(1220, 470, 18, C.orange) + [C.blue, C.indigo, C.orange].map((col, i) => rect(1110 + i * 80, 620, 60, 50, 10, col)).join(''));
S['explainer-video-en'] = () => rect(220, 170, 1100, 560, 30, C.navy, `stroke="${C.line}" stroke-width="6"`) + rect(250, 200, 1040, 500, 20, C.panel)
  + people(520, 520, 1.6, C.sky) + people(1000, 520, 1.6, C.violet) + rect(640, 300, 260, 150, 20, C.white) + bars(670, 340, [200, 150, 180], 14, 30, '#94a3b8') + pathD('M700 450 L680 500 L740 450', C.white, 0, C.white)
  + play(770, 600, 48) + [0, 1, 2, 3, 4].map(i => rect(260 + i * 210, 780, 190, 110, 12, C.panel, `stroke="${C.line}" stroke-width="3"`) + circle(355 + i * 210, 835, 22, [C.sky, C.orange, C.violet, C.sky, C.orange][i], 'opacity="0.8"')).join('')
  + rect(250, 740, 1040, 10, 5, C.line) + [360, 600, 860, 1100].map(x => `<rect x="${x - 12}" y="${733}" width="24" height="24" fill="${C.orange}" transform="rotate(45 ${x} 745)"/>`).join('');
S['build-an-email-list-en'] = () => card(220, 260, 500, 460, bars(270, 320, [300, 220], 20, 40, C.white) + rect(270, 430, 400, 70, 14, C.white, 'opacity="0.95"') + bars(300, 457, [180], 16, 0, '#94a3b8') + rect(270, 530, 400, 70, 35, 'url(#warm)') + check(290, 650, 1))
  + [0, 1, 2].map(i => `<g transform="translate(${780 + i * 70} ${330 + i * 90}) rotate(${-10 + i * 10}) scale(0.7)">${envelope(0, 0)}</g>`).join('') + pathD('M760 500 C860 500 900 560 980 560', C.sky, 6, 'none', 'stroke-dasharray="12 12"')
  + [0, 1, 2, 3, 4].map(i => rect(1060, 220 + i * 110, 290, 90, 16, C.panel, `stroke="${C.line}" stroke-width="4"`) + circle(1105, 265 + i * 110, 24, [C.sky, C.orange, C.violet, C.sky, C.green][i]) + bars(1145, 250 + i * 110, [170, 120], 12, 24)).join('');
S['hotel-virtual-tour-en'] = () => `<ellipse cx="768" cy="560" rx="580" ry="170" fill="none" stroke="url(#acc)" stroke-width="16"/>` + pathD('M1330 520 L1350 570 L1290 575', C.sky, 14)
  + rect(470, 260, 600, 420, 28, C.panel, `stroke="${C.line}" stroke-width="6"`) + rect(470, 520, 600, 160, 0, '#0ea5e9', 'opacity="0.55"') + `<path d="M470 520 Q620 490 770 520 T1070 520 V680 H470 Z" fill="#38bdf8" opacity="0.6"/>`
  + [[560, 330], [960, 320]].map(([x, y]) => line(x, y + 160, x, y, '#a16207', 10) + pathD(`M${x} ${y} C${x - 70} ${y - 10} ${x - 90} ${y + 40} ${x - 100} ${y + 60} M${x} ${y} C${x + 70} ${y - 10} ${x + 90} ${y + 40} ${x + 100} ${y + 60} M${x} ${y} C${x - 30} ${y - 60} ${x - 60} ${y - 70} ${x - 90} ${y - 60} M${x} ${y} C${x + 30} ${y - 60} ${x + 60} ${y - 70} ${x + 90} ${y - 60}`, C.green, 14)).join('')
  + rect(680, 380, 180, 120, 10, C.white, 'opacity="0.9"') + [0, 1, 2].map(i => rect(700 + i * 55, 400, 40, 40, 4, C.sky)).join('') + glow(1000, 280, 80, '#fbbf24', 0.5)
  + [[620, 560], [900, 600]].map(([x, y]) => circle(x, y, 20, '#fff') + circle(x, y, 38, 'none', 'stroke="#fff" stroke-width="4" opacity="0.6"')).join('') + rect(1100, 720, 220, 64, 32, 'url(#warm)');

// Campaign 4 (101-150)
Object.assign(S, campaign4({ C, rect, circle, line, pathD, bars, check, glow, phone, browser, card, pin, mag, play, envelope, people }));

const palettes = {
  'clinic-website-design-ar': { a: '#0ea5e9', b: C.blue }, 'website-speed-ar': { a: C.blue, b: '#06b6d4' }, 'ecommerce-seo-ar': { a: C.blue, b: C.violet },
  'retargeting-ar': { a: C.indigo, b: C.blue }, 'social-media-design-ar': { a: C.violet, b: C.blue }, 'rebranding-ar': { a: C.blue, b: '#0ea5e9' },
  'motion-graphics-script-ar': { a: C.violet, b: C.indigo }, 'competitor-analysis-ar': { a: C.blue, b: C.indigo }, 'abandoned-cart-ar': { a: C.blue, b: C.violet },
  'showroom-virtual-tour-ar': { a: '#f59e0b', b: C.blue }, 'landing-page-design-en': { a: C.blue, b: C.indigo }, 'website-redesign-seo-en': { a: C.blue, b: '#0ea5e9' },
  'google-ads-conversion-tracking-en': { a: C.blue, b: C.green }, 'mvp-app-development-en': { a: C.indigo, b: C.violet }, 'brand-guidelines-en': { a: C.blue, b: C.violet },
  'company-profile-design-en': { a: C.blue, b: C.indigo }, 'b2b-content-marketing-en': { a: C.indigo, b: C.blue }, 'marketing-in-egypt-en': { a: C.blue, b: '#0ea5e9' },
  'website-maintenance-en': { a: C.blue, b: C.indigo }, 'ecommerce-product-descriptions-en': { a: C.blue, b: C.violet },
};

// Optional arguments limit the run to those covers: node scripts/build-covers.mjs name-ar other-en
const only = process.argv.slice(2);
const todo = Object.entries(S).filter(([name]) => !only.length || only.includes(name));
for (const [name, scene] of todo) {
  const svg = frame(scene(), palettes[name] || (name.endsWith("-en") ? { a: C.blue, b: C.indigo } : { a: C.indigo, b: C.blue }));
  await sharp(Buffer.from(svg)).webp({ quality: 84 }).toFile(path.join(OUT, `${name}.webp`));
}
console.log(`${todo.length} covers -> ${path.relative(ROOT, OUT)}`);
