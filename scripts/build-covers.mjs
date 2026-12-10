// Renders the campaign-2 blog covers (articles 51-70) to public/blog/covers/*.webp at 1536x1024.
// Each cover is a vector illustration in the site's palette (navy, blue, indigo, orange accent),
// with no text, so it never shows misspelled words or third-party logos.
// Run: node scripts/build-covers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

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

const palettes = {
  'clinic-website-design-ar': { a: '#0ea5e9', b: C.blue }, 'website-speed-ar': { a: C.blue, b: '#06b6d4' }, 'ecommerce-seo-ar': { a: C.blue, b: C.violet },
  'retargeting-ar': { a: C.indigo, b: C.blue }, 'social-media-design-ar': { a: C.violet, b: C.blue }, 'rebranding-ar': { a: C.blue, b: '#0ea5e9' },
  'motion-graphics-script-ar': { a: C.violet, b: C.indigo }, 'competitor-analysis-ar': { a: C.blue, b: C.indigo }, 'abandoned-cart-ar': { a: C.blue, b: C.violet },
  'showroom-virtual-tour-ar': { a: '#f59e0b', b: C.blue }, 'landing-page-design-en': { a: C.blue, b: C.indigo }, 'website-redesign-seo-en': { a: C.blue, b: '#0ea5e9' },
  'google-ads-conversion-tracking-en': { a: C.blue, b: C.green }, 'mvp-app-development-en': { a: C.indigo, b: C.violet }, 'brand-guidelines-en': { a: C.blue, b: C.violet },
  'company-profile-design-en': { a: C.blue, b: C.indigo }, 'b2b-content-marketing-en': { a: C.indigo, b: C.blue }, 'marketing-in-egypt-en': { a: C.blue, b: '#0ea5e9' },
  'website-maintenance-en': { a: C.blue, b: C.indigo }, 'ecommerce-product-descriptions-en': { a: C.blue, b: C.violet },
};

for (const [name, scene] of Object.entries(S)) {
  const svg = frame(scene(), palettes[name]);
  await sharp(Buffer.from(svg)).webp({ quality: 84 }).toFile(path.join(OUT, `${name}.webp`));
}
console.log(`${Object.keys(S).length} covers -> ${path.relative(ROOT, OUT)}`);
