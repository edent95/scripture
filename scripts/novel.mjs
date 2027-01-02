// 小说《第八十扇门》：原创虚构，和白话译文、「故事版」都分开放。正文在 novel/door-80/<章>.<语言>.txt。
// 书里的人说的话写成 {{节号|原句}}，必须在本站那一节的译文里逐字找得到（括号说明略去、英文不计大小写），对不上就抛错。
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '../novel/door-80');
// 引文跨两篇时写 {{2:节号|原句}}，冒号前是 parts 里的第几篇，不写就是第一篇。
// parts：这一章引的是哪部书的哪几章（content/<slug>.json 的第几章，从 0 数）
// verse：弹窗上面那一行出处；book：章末「从头读」的书名
const KATHA = {
  slug: 'upanishads', parts: [2, 3],
  verse: { zh: (n, part) => `羯陀奥义书（${part === 2 ? '下' : '上'}）第 ${n} 节`, en: (n, part) => `Katha Upanishad, Part ${part}, verse ${n}` },
  book: { zh: '《羯陀奥义书》', en: 'the Katha Upanishad' },
};
const KALAMA = {
  slug: 'kalama-sutta', parts: [0],
  verse: { zh: (n) => `卡拉玛经 第 ${n} 节`, en: (n) => `The Discourse to the Kālāmas, verse ${n}` },
  book: { zh: '《卡拉玛经》', en: 'the Discourse to the Kālāmas' },
};
const ZHUANGZI = {
  slug: 'zhuangzi', parts: [2],
  verse: { zh: (n) => `庄子·养生主 第 ${n} 段`, en: (n) => `Zhuangzi, The Main Point of Nourishing Life, passage ${n}` },
  book: { zh: '《庄子·养生主》', en: 'the Zhuangzi' },
};
const LUKE = {
  slug: 'luke', parts: [14],
  verse: { zh: (n) => `路加福音 15:${n}`, en: (n) => `Luke 15:${n}` },
  book: { zh: '《路加福音》第 15 章', en: 'Luke, chapter 15' },
};
const LOTUS = {
  slug: 'lotus-sutra', parts: [3],
  verse: { zh: (n) => `法华经·譬喻品 第 ${n} 节`, en: (n) => `The Lotus Sutra, The Parable, verse ${n}` },
  book: { zh: '《法华经·譬喻品》', en: 'the Lotus Sutra' },
};
const RUTH = {
  slug: 'ruth', parts: [0, 3],
  verse: { zh: (n, part) => `路得记 ${part === 2 ? 4 : 1}:${n}`, en: (n, part) => `Ruth ${part === 2 ? 4 : 1}:${n}` },
  book: { zh: '《路得记》', en: 'the Book of Ruth' },
};
const GITA = {
  slug: 'bhagavad-gita', parts: [0, 1, 17],
  verse: { zh: (n, part) => `薄伽梵歌 ${[1, 2, 18][part - 1]}:${n}`, en: (n, part) => `Bhagavad Gita ${[1, 2, 18][part - 1]}:${n}` },
  book: { zh: '《薄伽梵歌》', en: 'the Bhagavad Gita' },
};
const NOT_SELF = {
  slug: 'anattalakkhana-sutta', parts: [0],
  verse: { zh: (n) => `无我相经 第 ${n} 节`, en: (n) => `The Characteristic of Not-Self, verse ${n}` },
  book: { zh: '《无我相经》', en: 'The Characteristic of Not-Self' },
};
export const NOVEL_CHAPTERS = [
  { no: 1, ...KATHA, art: 'street' },
  { no: 2, ...KATHA, art: 'lamps' },
  { no: 3, ...NOT_SELF, art: 'grove' },
  { no: 4, ...KALAMA, art: 'sandals' },
  { no: 5, ...ZHUANGZI, art: 'fire' },
  { no: 6, ...LUKE, art: 'road' },
  { no: 7, ...LOTUS, art: 'house' },
  { no: 8, ...RUTH, art: 'field' },
  { no: 9, ...GITA, art: 'chariot' },
];

// 画面那一块的夜色，和 App 的 src/lib/theme.ts NIGHT 一致
const NIGHT = { 1: '#10162a', 2: '#17122a', 3: '#0e211c', 4: '#24160c', 5: '#1a1420', 6: '#161a28', 7: '#22110d', 8: '#1f1a0f', 9: '#0d1a22' };

export const NOVEL_UI = {
  zh: {
    stage: '跟着正文演的画面：读到哪一段，就演到哪里', series: '第八十扇门', kicker: '长篇小说 · 试读', chapter: (n) => `第 ${n} 章`, minutes: (n) => `约 ${n} 分钟`,
    hint: '带虚线的话出自原典，点一下看那一节', truth: '哪些出自原典，哪些是虚构', canon: '出自原典', fiction: '小说虚构',
    read: '去读这一节', close: '关闭', readAll: (book) => `从头读${book}`, grove: '早晨的鹿野苑，大树下摆着六只碗，五只在一边，一只在对面，叶子一片片落下来，有几片是白的', end: (n) => `第 ${n} 章完`,
    sandals: '午后镇外的树林，几百双鞋子围成半圈朝着一棵大树，树的背后另有一双小鞋',
    fire: '黄昏的院子，门口挂着一块白布，地上一排柴，火从一根传到下一根',
    road: '傍晚一条长路通到一间屋子，屋门没有关好，光从门缝漏出来',
    house: '夜里一座大宅，窗里透出火光，门口停着三辆小车',
    field: '收割过的麦田，一条小路分成两条，两行脚印往前走，一行脚印往回走',
    chariot: '天快亮的平原，两边远处各有一排旗子，中间停着一辆没有人的战车，缰绳垂着', next: '下一章', prev: '上一章', lamps: '没有太阳的天空下，一座大宅的台阶上摆着一排高矮不同的灯，火从第一盏传到最后一盏',
    art: '雨夜的老街：清真寺、印度庙、教堂和华人庙的屋顶在后面，街尾一间没有招牌的店亮着灯，门开着一条缝',
    footer: '《第八十扇门》是虚构小说，不是经文译本。文中带虚线的话取自本站的白话译文（CC BY 4.0）；小说本身保留所有权利。',
  },
  en: {
    stage: 'A picture that plays along with the text: it acts out whichever passage you are reading', series: 'The Eightieth Door', kicker: 'A novel · Preview', chapter: (n) => `Chapter ${n}`, minutes: (n) => `${n} min read`,
    hint: 'Lines with a dotted underline come from the scripture. Tap one to see its verse.', truth: 'What is scripture and what is invented', canon: 'From the scripture', fiction: 'Invented for the novel',
    read: 'Read this verse in place', close: 'Close', readAll: (book) => `Read ${book}`, grove: 'Morning in the Deer Park: six bowls under a great tree, five on one side and one across from them, with leaves coming down, a few of them white', end: (n) => `End of Chapter ${n}`,
    sandals: 'A grove outside a town in the afternoon: hundreds of pairs of sandals in a half circle facing a great tree, and one small pair behind it',
    fire: 'A courtyard at dusk, a white cloth hanging in the doorway, a row of firewood with the flame passing from one stick to the next',
    road: 'Evening: a long road leading to a house whose door was never quite shut, light coming through the gap',
    house: 'A great house at night with firelight in the windows and three small carts waiting at the gate',
    field: 'A harvested barley field where a path splits in two: two lines of footprints go on, one line turns back',
    chariot: 'A plain just before dawn, a row of banners far off on each side, and between them an empty chariot with its reins hanging loose', next: 'Next chapter', prev: 'Previous chapter', lamps: 'Under a sky with no sun, lamps of many shapes stand on the steps of a great house, the flame passing from the first to the last',
    art: 'An old street on a rainy night: a mosque, a Hindu temple, a church and a Chinese temple behind, and at the end a shop with no sign, its lights on and its door ajar',
    footer: 'The Eightieth Door is a work of fiction, not a translation of scripture. Lines with a dotted underline come from this site’s own translation (CC BY 4.0). All rights in the novel itself are reserved.',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const QUOTE = /\{\{(?:(\d):)?(\d+)\|([^{}]+)\}\}/g;
const plain = (s) => s.replace(/（[^（）]*）|\([^()]*\)/g, '').replace(/[「」“”"]/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').toLowerCase();

export function parseNovel(raw) {
  const [main, ...rest] = raw.split(/^== /m);
  const [head, ...body] = main.split(/\n\n/);
  const meta = Object.fromEntries(head.split('\n').filter(Boolean).map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  const notes = Object.fromEntries(rest.map((s) => [s.slice(0, s.indexOf('\n')).trim(), s.slice(s.indexOf('\n') + 1).trim().split('\n')]));
  return { ...meta, paras: body.map((p) => p.trim()).filter(Boolean), canon: notes.canon, fiction: notes.fiction };
}

export function checkNovel(novel, verseText, label) {
  if (!novel.title || !novel.description || !novel.paras.length || !novel.canon?.length || !novel.fiction?.length) throw new Error(`${label} 缺标题、简介、正文或「原典 / 虚构」说明`);
  for (const p of novel.paras) {
    if (/—/.test(p)) throw new Error(`${label} 有破折号：${p.slice(0, 30)}`);
    for (const [, part = '1', v, q] of p.matchAll(QUOTE)) {
      const want = plain(q).replace(/[，。！？,.!?]+$/, '');
      if (!plain(verseText(+v, +part) ?? '').includes(want)) throw new Error(`${label}「${q}」不在${part === '1' ? '' : `第 ${part} 篇`}第 ${v} 节的译文里（书里的人只能说书里的话）`);
    }
  }
}

export function loadNovel(no, lang, book, parts) {
  const f = join(DIR, `${no}.${lang}.txt`);
  if (!existsSync(f)) return null;
  const novel = parseNovel(readFileSync(f, 'utf8'));
  const verseText = (v, part = 1) => {
    const verse = book.chapters[parts[part - 1]]?.verses[v - 1];
    return lang === 'en' ? verse?.en?.text : verse?.zh;
  };
  checkNovel(novel, verseText, `《第八十扇门》第 ${no} 章 ${lang}`);
  return { ...novel, verseText };
}

// 首屏：雨夜老街，街尾一间没有招牌的店。不画人、不写字；雨、灯光和门缝会动，减少动效时静止。
function streetArt(label) {
  let seed = 80;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rain = Array.from({ length: 70 }, () => {
    const x = Math.round(rnd() * 1640), y = Math.round(rnd() * 800), l = 18 + Math.round(rnd() * 26);
    return `M${x} ${y}l-${(l * 0.22).toFixed(1)} ${l}`;
  }).join('');
  const house = (x, w, top, tone) => {
    const bay = w / 3;
    const win = [0, 1, 2].map((k) => `<path d="M${x + bay * k + 16} ${top + 128}v-62a${bay / 2 - 16} 22 0 0 1 ${bay - 32} 0v62z" fill="#0b1220"/><path d="M${x + bay * k + 16} ${top + 84}h${bay - 32}M${x + bay * k + 16} ${top + 98}h${bay - 32}M${x + bay * k + 16} ${top + 112}h${bay - 32}" stroke="${tone}" stroke-width="3"/>`).join('');
    return `<g><path d="M${x} ${top + 14}h${w}v${640 - top - 14}h-${w}z" fill="${tone}"/><path d="M${x - 4} ${top}h${w + 8}v16h-${w + 8}z" fill="#33415c"/>${win}<path d="M${x} ${top + 152}h${w}v12h-${w}z" fill="#33415c"/><path d="M${x + 16} 640v-118a${w / 2 - 16} 66 0 0 1 ${w - 32} 0v118z" fill="#080d18"/></g>`;
  };
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs>
<linearGradient id="nv-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b16"/><stop offset=".7" stop-color="#182540"/><stop offset="1" stop-color="#25324c"/></linearGradient>
<radialGradient id="nv-glow"><stop offset="0" stop-color="#ffd48a" stop-opacity=".62"/><stop offset=".45" stop-color="#f2a64b" stop-opacity=".2"/><stop offset="1" stop-color="#f2a64b" stop-opacity="0"/></radialGradient>
<linearGradient id="nv-wet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf80" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf80" stop-opacity="0"/></linearGradient>
</defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-sky)"/>
<g class="nv-roofs" fill="#31436a" transform="translate(0 -46)">
<path d="M300 420v-190h14v-22q0-22 12-34 12 12 12 34v22h14v190z"/><path d="M372 420v-70q-18-52 48-92 66 40 48 92v70z"/><path d="M418 262v-24h4v24z"/>
<path d="M566 420l14-60h8l10-46h8l10-42h8l8-30h36l8 30h8l10 42h8l10 46h8l14 60z"/>
<path d="M930 420V292l34-92 34 92v128z"/><path d="M962 204v-34h-10v-6h10v-12h5v12h10v6h-10v34z"/>
<path d="M1096 420v-64q-34 0-62-26 62-4 92-42h116q30 38 92 42-28 26-62 26v64z"/>
</g>
${house(-20, 250, 296, '#1d2942')}${house(230, 250, 318, '#22304c')}${house(480, 200, 300, '#1b263d')}
${house(920, 200, 312, '#1b263d')}${house(1120, 250, 292, '#22304c')}${house(1370, 260, 316, '#1d2942')}
<path d="M680 346h240v294H680z" fill="#2b2f42"/><path d="M672 330h256v18H672z" fill="#46506b"/>
<g fill="#ffc977"><path d="M704 372h56v62h-56zM840 372h56v62h-56z" opacity=".5"/></g>
<path d="M732 372v62M868 372v62M704 403h56M840 403h56" stroke="#2b2f42" stroke-width="5"/>
<path d="M0 640h1600v120H0z" fill="#0a101d"/>
<ellipse class="nv-glow" cx="800" cy="560" rx="300" ry="230" fill="url(#nv-glow)"/>
<path d="M738 640V508a62 62 0 0 1 124 0v132z" fill="#ffd792"/>
<path class="nv-door" d="M738 640V508a62 62 0 0 1 62-62v194z" fill="#10131f"/><circle cx="790" cy="560" r="4" fill="#ffd792"/>
<path d="M724 640h152v8H724z" fill="#46506b"/>
<path d="M796 648h70l62 112H780z" fill="url(#nv-wet)"/>
<path d="M60 688h150M300 716h220M1010 694h190M1290 724h210" stroke="#2c3a57" stroke-width="3" stroke-linecap="round"/>
<g class="nv-rain" stroke="#a9bde0" stroke-width="1.6" stroke-linecap="round" opacity=".34"><path d="${rain}"/><path d="${rain}" transform="translate(0 -800)"/></g>
</svg>`;
}

// 第二章首屏：没有太阳的黄昏，大宅台阶上一排形状不同的灯，火一盏一盏传下去。
function lampsArt(label) {
  const win = [];
  for (let k = 0; k < 12; k++) if (k !== 5 && k !== 6) win.push(`<path d="M${226 + k * 98} 470v-92a34 34 0 0 1 68 0v92z"/>`);
  // [x, 底 y, 宽, 高, 火高, 火宽]：高的灯火瘦，扁的灯火胖，最后一盏漏风歪着
  const lamps = [[800, 560, 46, 74, 46, 20], [640, 590, 84, 30, 34, 34], [960, 590, 34, 96, 58, 14], [480, 626, 40, 84, 50, 16], [1120, 626, 92, 34, 32, 38], [330, 668, 96, 38, 36, 36], [1270, 668, 44, 88, 48, 18]];
  const lamp = ([x, y, w, h, fh, fw], k) => {
    const top = y - h;
    const lean = k === 6 ? ` transform="rotate(24 ${x} ${top})"` : '';
    return `<path d="M${x - w / 2} ${top}h${w}l-${w * 0.18} ${h * 0.62}h-${w * 0.64}z" fill="#6b5140"/><path d="M${x - w * 0.14} ${top + h * 0.6}h${w * 0.28}v${h * 0.3}h${w * 0.16}v${h * 0.1}h-${w * 0.6}v-${h * 0.1}h${w * 0.16}z" fill="#523d32"/>
<g class="nv-flame" style="--k:${k}"><ellipse cx="${x}" cy="${top - fh * 0.4}" rx="130" ry="110" fill="url(#nv-glow)"/><path${lean} d="M${x} ${top - fh}q${fw} ${fh * 0.62} 0 ${fh}q-${fw} -${fh * 0.38} 0 -${fh}z" fill="#ffd792"/></g>`;
  };
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0a1a"/><stop offset=".65" stop-color="#30234a"/><stop offset="1" stop-color="#5b3a55"/></linearGradient>
<radialGradient id="nv-glow"><stop offset="0" stop-color="#ffd48a" stop-opacity=".55"/><stop offset="1" stop-color="#f2a64b" stop-opacity="0"/></radialGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-dusk)"/>
<path d="M170 336h1260v224H170z" fill="#1d1730"/><path d="M140 314h1320v24H140z" fill="#2e2546"/>
<g fill="#0d0a18">${win.join('')}</g><path d="M716 560V432a84 84 0 0 1 168 0v128z" fill="#0d0a18"/>
<path d="M0 560h1600v200H0z" fill="#120e20"/>
<path d="M560 560h480v30H560z" fill="#4a3d63"/><path d="M400 590h800v36H400z" fill="#3e3356"/><path d="M240 626h1120v42H240z" fill="#332a49"/><path d="M60 668h1480v92H60z" fill="#282039"/>
${lamps.map(lamp).join('')}
</svg>`;
}

// 第三章首屏：早晨的鹿野苑。不画人，只摆六只碗；落叶里有几片已经被「蚀」成白色。
function groveArt(label) {
  let seed = 22;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const leaf = 'M0 -15q13 13 0 30q-13 -17 0 -30z';
  const crown = (cx, cy, r, fill) => Array.from({ length: 11 }, (_, k) => {
    const a = (k / 11) * Math.PI * 2;
    return `<circle cx="${(cx + Math.cos(a) * r * 0.95).toFixed(0)}" cy="${(cy + Math.sin(a) * r * 0.5).toFixed(0)}" r="${(r * (0.46 + rnd() * 0.16)).toFixed(0)}"/>`;
  }).join('').replace(/^/, `<g fill="${fill}"><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.6}"/>`) + '</g>';
  const trunk = (x, w, top, fill) => `<path d="M${x - w / 2} 640q${w * 0.3} -${(640 - top) / 2} ${w * 0.1} -${640 - top}h${w * 0.8}q-${w * 0.2} ${(640 - top) / 2} ${w * 0.1} ${640 - top}z" fill="${fill}"/>`;
  const bowl = (x, y) => `<ellipse cx="${x}" cy="${y + 25}" rx="34" ry="6" fill="#0b2019" opacity=".5"/><path d="M${x - 30} ${y}h60q-3 26 -30 26t-30 -26z" fill="#33261f"/><ellipse cx="${x}" cy="${y}" rx="30" ry="7" fill="#1b1410"/>`;
  const leaves = Array.from({ length: 16 }, (_, k) => {
    const x = 330 + Math.round(rnd() * 940);
    return `<g transform="translate(${x} 300)"><g class="nv-leaf" style="--k:${k};--dx:${Math.round(rnd() * 160 - 80)}px"><path d="${leaf}" transform="rotate(${Math.round(rnd() * 180)})" fill="${k % 4 === 0 ? '#ffffff' : '#e3b85c'}"/></g></g>`;
  }).join('');
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a2b"/><stop offset=".6" stop-color="#3f7160"/><stop offset="1" stop-color="#d9b56e"/></linearGradient>
<linearGradient id="nv-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8" stop-opacity="0"/><stop offset=".45" stop-color="#ffe6a8" stop-opacity=".3"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></linearGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-dawn)"/>
${[90, 300, 470, 1130, 1310, 1500].map((x, k) => trunk(x, 34 + (k % 3) * 8, 250, '#23493f') + crown(x, 270 + (k % 2) * 40, 130, '#1f443b')).join('')}
<path d="M0 620q400 -34 800 -14t800 -6v160H0z" fill="#1b3b2d"/>
${trunk(800, 96, 240, '#2c2119')}${crown(800, 250, 330, '#16352d')}
<g class="nv-beams" fill="url(#nv-beam)"><path d="M560 300h60l-120 440h-130z"/><path d="M760 320h50l-40 420h-120z"/><path d="M980 300h60l100 440h-140z"/></g>
${[620, 694, 768, 842, 916].map((x, k) => bowl(x, 628 + Math.abs(k - 2) * 4)).join('')}${bowl(768, 700)}
${leaves}
</svg>`;
}

// 第四章首屏：卡拉玛人的树林。不画人：几百双鞋围成半圈朝着树，树背后单独一双小鞋（林未坐到了老师背后）。
function sandalsArt(label) {
  let seed = 4;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pair = (x, y, s, rot, fill) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${fill}"><ellipse cx="-7" cy="0" rx="5.5" ry="13"/><ellipse cx="7" cy="1" rx="5.5" ry="13"/></g>`;
  const rows = [];
  for (let r = 0; r < 5; r++) {
    const ry = 120 + r * 46, n = 13 + r * 4, s = 1.1 + r * 0.32;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * (0.08 + 0.84 * (k + 0.5) / n);
      const x = 800 - Math.cos(a) * (360 + r * 150), y = 520 + Math.sin(a) * ry * 0.9;
      const rot = Math.round((Math.atan2(520 - y, 800 - x) * 180) / Math.PI - 90 + (rnd() * 16 - 8));
      rows.push(pair(Math.round(x), Math.round(y), s.toFixed(2), rot, ['#6e4a2c', '#5a3b24', '#7d5733', '#4d3220'][k % 4]));
    }
  }
  const leaves = Array.from({ length: 10 }, (_, k) => `<g transform="translate(${420 + Math.round(rnd() * 760)} 280)"><g class="nv-leaf" style="--k:${k};--dx:${Math.round(rnd() * 140 - 70)}px"><path d="M0 -13q11 11 0 26q-11 -15 0 -26z" fill="#d9a24a"/></g></g>`).join('');
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-noon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c26b"/><stop offset=".55" stop-color="#e8a65a"/><stop offset="1" stop-color="#c7844a"/></linearGradient>
<linearGradient id="nv-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf" stop-opacity="0"/><stop offset=".5" stop-color="#fff3cf" stop-opacity=".35"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></linearGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-noon)"/>
<g fill="#b77440">${[60, 220, 380, 1220, 1390, 1540].map((x, k) => `<ellipse cx="${x}" cy="${330 + (k % 2) * 30}" rx="150" ry="110"/><path d="M${x - 14} 620v-260h28v260z"/>`).join('')}</g>
<path d="M0 500q800 -40 1600 0v260H0z" fill="#a8683a"/>
<path d="M770 560q12 -150 0 -300h60q-12 150 0 300z" fill="#4a2e1c"/><ellipse cx="800" cy="250" rx="360" ry="190" fill="#7a4a2a"/><ellipse cx="660" cy="300" rx="200" ry="120" fill="#6d4126"/><ellipse cx="950" cy="290" rx="210" ry="120" fill="#6d4126"/>
<g class="nv-beams" fill="url(#nv-beam)"><path d="M600 330h50l-110 420h-120z"/><path d="M960 330h50l110 420h-130z"/></g>
<ellipse cx="800" cy="566" rx="120" ry="22" fill="#5a3a22" opacity=".45"/>
${rows.join('')}
${pair(800, 480, 0.95, 180, '#c8a27a')}
${leaves}
</svg>`;
}

// 第五章首屏：黄昏的院子，门口挂着白布；地上一排柴，火一根传一根（「指穷于为薪，火传也」）。
function fireArt(label) {
  const sticks = [300, 470, 640, 810, 980, 1150, 1320];
  const stick = (x, k) => `<g transform="rotate(${k % 2 ? -8 : 7} ${x} 640)"><path d="M${x - 70} 632h140v16h-140z" fill="${k < 4 ? '#2a1d18' : '#5a3d2a'}"/></g>
<g class="nv-flame" style="--k:${k}"><ellipse cx="${x}" cy="600" rx="120" ry="90" fill="url(#nv-glow)"/><path d="M${x} 560q22 40 0 72q-22 -32 0 -72z" fill="#ffd792"/></g>`;
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-eve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1526"/><stop offset=".6" stop-color="#4a3346"/><stop offset="1" stop-color="#8a5a4a"/></linearGradient>
<radialGradient id="nv-glow"><stop offset="0" stop-color="#ffd48a" stop-opacity=".55"/><stop offset="1" stop-color="#f2a64b" stop-opacity="0"/></radialGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-eve)"/>
<path d="M260 270l540 -120 540 120v300H260z" fill="#2a2030"/><path d="M220 280l580 -140 580 140v22l-580 -138 -580 138z" fill="#3b2d40"/>
<path d="M690 570V380h220v190z" fill="#120d16"/><ellipse class="nv-glow" cx="800" cy="520" rx="90" ry="60" fill="url(#nv-glow)"/>
<path d="M680 372h240v12h-240z" fill="#4a3a48"/>
<path d="M694 384h104v150l-10 6 -9 -4 -11 8 -10 -5 -12 7 -9 -4 -11 6 -10 -5 -12 6 -10 -4z" fill="#ece6da" opacity=".92"/>
<path d="M802 384h104v158l-9 -6 -12 5 -10 -7 -11 4 -9 -6 -12 6 -10 -5 -11 5 -9 -4 -11 4z" fill="#e4ddd0" opacity=".88"/>
<path d="M0 570h1600v190H0z" fill="#21181f"/>
${sticks.map(stick).join('')}
</svg>`;
}

// 第六章首屏：傍晚一条长路通到一间屋子，门没有关好，光从门缝漏出来。不画人。
function roadArt(label) {
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-dusk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22304a"/><stop offset=".6" stop-color="#7a5a6a"/><stop offset="1" stop-color="#e0a06a"/></linearGradient>
<radialGradient id="nv-glow"><stop offset="0" stop-color="#ffd48a" stop-opacity=".62"/><stop offset="1" stop-color="#f2a64b" stop-opacity="0"/></radialGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-dusk2)"/>
<path d="M0 470q300 -50 640 -20t960 -30v340H0z" fill="#5b4a52"/>
<path d="M0 520q400 -40 800 -10t800 -20v270H0z" fill="#3f3240"/>
<path d="M1060 480h300v130h-300z" fill="#2b2230"/><path d="M1040 482l170 -90 170 90z" fill="#382a3a"/>
<path d="M1100 520h40v30h-40zM1280 520h40v30h-40z" fill="#ffc977" opacity=".55"/>
<ellipse class="nv-glow" cx="1210" cy="600" rx="200" ry="130" fill="url(#nv-glow)"/>
<path d="M1186 610v-74h48v74z" fill="#ffd792"/><path class="nv-door" d="M1186 610v-74h40v74z" fill="#1a1420"/>
<path d="M1196 612h28L560 760H420z" fill="#c9a37a" opacity=".55"/>
<path d="M1206 612h8L760 760h-90z" fill="#ffd792" opacity=".35"/>
</svg>`;
}

// 第七章首屏：夜里的大宅，窗里是火光；门口三辆小车（羊车、鹿车、牛车）。不画人。
function houseArt(label) {
  const win = [380, 560, 1040, 1220].map((x, k) => `<g class="nv-flame" style="--k:${k}"><ellipse cx="${x + 40}" cy="${380}" rx="110" ry="80" fill="url(#nv-glow)"/></g><path d="M${x} 420v-80a40 40 0 0 1 80 0v80z" fill="#ff8a4a" opacity=".85"/>`).join('');
  const cart = (x, s, fill) => `<g transform="translate(${x} 640) scale(${s})" fill="${fill}"><path d="M-46 -40h92v26h-92z"/><path d="M46 -28h54v6h-54z"/><circle cx="-24" cy="-8" r="14" fill="#5a3424"/><circle cx="24" cy="-8" r="14" fill="#5a3424"/></g>`;
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-night7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140806"/><stop offset=".6" stop-color="#3a1a12"/><stop offset="1" stop-color="#6a2e1a"/></linearGradient>
<radialGradient id="nv-glow"><stop offset="0" stop-color="#ffb26b" stop-opacity=".6"/><stop offset="1" stop-color="#f2643b" stop-opacity="0"/></radialGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-night7)"/>
<path d="M300 300l500 -150 500 150v300H300z" fill="#2a1410"/><path d="M260 312l540 -170 540 170v22l-540 -166 -540 166z" fill="#43201a"/>
${win}
<path d="M730 600V470a70 70 0 0 1 140 0v130z" fill="#ffd792"/><path class="nv-door" d="M730 600V470a70 70 0 0 1 70 -70v200z" fill="#140806"/>
<path d="M0 600h1600v160H0z" fill="#1d0c09"/>
${cart(560, 0.9, '#8a6a4a')}${cart(800, 1, '#a08060')}${cart(1040, 1.1, '#c9b090')}
</svg>`;
}

// 第八章首屏：收割过的麦田，小路分岔：两行脚印往前（路得跟着拿俄米），一行往回（俄珥巴回娘家）。不画人。
function fieldArt(label) {
  let seed = 8;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const stubble = Array.from({ length: 140 }, () => {
    const x = Math.round(rnd() * 1600), y = 560 + Math.round(rnd() * 190);
    return `M${x} ${y}v-${6 + Math.round(rnd() * 8)}`;
  }).join('');
  const steps = (pts, fill) => pts.map(([x, y, r, s], k) => `<ellipse cx="${x + (k % 2 ? 7 : -7) * s}" cy="${y}" rx="${4 * s}" ry="${7 * s}" transform="rotate(${r} ${x} ${y})" fill="${fill}"/>`).join('');
  const line = (x0, y0, x1, y1, n, dx = 0) => Array.from({ length: n }, (_, k) => { const t = k / (n - 1); return [Math.round(x0 + (x1 - x0) * t + dx), Math.round(y0 + (y1 - y0) * t), Math.round(Math.atan2(x1 - x0, y0 - y1) * 57.3), 1.6 - t * 1.1]; });
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3018"/><stop offset=".6" stop-color="#a8864a"/><stop offset="1" stop-color="#e4c47a"/></linearGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-gold)"/>
<path d="M1120 470q60 -60 160 -60t160 60z" fill="#6a5430"/><path d="M1180 450h30v-30h-30zM1250 440h40v-36h-40z" fill="#4a3a20"/>
<path d="M0 470q800 -30 1600 0v290H0z" fill="#c9a45a"/>
<path d="M760 760l40 -180 -300 -110h30l300 100 340 -110h30l-330 130 -30 170z" fill="#b08a48"/>
<g stroke="#8a6a34" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="${stubble}"/></g>
${steps(line(760, 740, 1160, 480, 12), '#6a4e26')}${steps(line(790, 740, 1180, 482, 12, 6), '#6a4e26')}
${steps(line(800, 600, 520, 474, 7), '#7a5c30')}
</svg>`;
}

// 第九章首屏：天快亮的平原，两边远处各一排旗子；中间一辆空着的战车，缰绳垂着。不画人。
function chariotArt(label) {
  const banners = (x0, n, fill) => Array.from({ length: n }, (_, k) => `<path d="M${x0 + k * 46} 470v-70h3v70z" fill="#1a2a34"/><path d="M${x0 + k * 46 + 3} 400h24l-6 9 6 9h-24z" fill="${fill}"/>`).join('');
  const wheel = (x) => `<circle cx="${x}" cy="610" r="44" fill="none" stroke="#3a2a1a" stroke-width="10"/>${[0, 45, 90, 135].map((a) => `<path d="M${x} 566v88" stroke="#3a2a1a" stroke-width="5" transform="rotate(${a} ${x} 610)"/>`).join('')}`;
  return `<svg class="novel-art" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="nv-dawn9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1620"/><stop offset=".55" stop-color="#2e5870"/><stop offset="1" stop-color="#d9a26a"/></linearGradient></defs>
<path d="M0 0h1600v760H0z" fill="url(#nv-dawn9)"/>
<path d="M0 470h1600v290H0z" fill="#2a3a40"/>
${banners(40, 9, '#b8573a')}${banners(1150, 9, '#4f8fa8')}
<path d="M700 600h200l20 -70h-240z" fill="#6a4a2a"/><path d="M690 530h220v-12h-220z" fill="#8a6a3a"/><path d="M880 518l20 -90h8l-14 90z" fill="#5a3a1a"/>
${wheel(730)}${wheel(870)}
<path d="M900 560h180" stroke="#4a3220" stroke-width="8"/>
<path d="M904 540q60 70 120 20" fill="none" stroke="#d6c9a2" stroke-width="3"/>
<g fill="#ece6da"><ellipse cx="1150" cy="560" rx="70" ry="34"/><path d="M1200 548l40 -50h22l-20 60z"/><path d="M1100 586h12v64h-12zM1180 586h12v64h-12z"/></g>
</svg>`;
}

const BREAK = '<p class="novel-break" aria-hidden="true"><svg viewBox="0 0 34 44" width="22" height="28"><path d="M5 42V17a12 12 0 0 1 24 0v25zM17 5v37" fill="none" stroke="currentColor" stroke-width="2"/></svg></p>';

export function novelBody(novel, no, lang, chapterUrls) {
  const chapterUrl = chapterUrls[0];
  const { art, verse, book } = NOVEL_CHAPTERS.find((c) => c.no === no);
  const t = NOVEL_UI[lang];
  const para = (p) => {
    if (p === '***') return BREAK;
    let out = '';
    let at = 0;
    const text = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
    for (const m of p.matchAll(QUOTE)) {
      out += text(p.slice(at, m.index));
      out += `<a class="from-book" href="${chapterUrls[(m[1] ?? 1) - 1]}#v${m[2]}" data-verse="${esc(verse[lang](m[2], +(m[1] ?? 1)))}" data-full="${esc(novel.verseText(+m[2], +(m[1] ?? 1)))}">${esc(m[3])}</a>`;
      at = m.index + m[0].length;
    }
    return `<p>${out}${text(p.slice(at))}</p>`;
  };
  const len = novel.paras.join('').length;
  const minutes = Math.max(1, Math.round(lang === 'en' ? novel.paras.join(' ').split(/\s+/).length / 230 : len / 400));
  const chapterLink = (n, label, rel) => {
    if (!NOVEL_CHAPTERS.some((c) => c.no === n)) return '';
    const { title } = parseNovel(readFileSync(join(DIR, `${n}.${lang}.txt`), 'utf8'));
    return `<a rel="${rel}" href="${lang === 'en' ? '/en' : ''}/door-80/${n}/"><small>${label}</small>${esc(title)}</a>`;
  };
  const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  // 有 App 同步过来的画面就放「跟着字走」的画面：固定在上面，读到哪演到哪；没有 JS 时 hidden，照旧是首屏画
  const film = existsSync(join(DIR, `../../src/novel-film/ch${no}/index.js`));
  const stage = film ? `<div class="novel-stage" data-no="${no}" style="--night:${NIGHT[no] ?? '#10162a'}" role="img" aria-label="${esc(t.stage)}" hidden><div class="novel-frame"></div></div>\n<script type="module" src="/novel-stage.js"></script>\n` : '';
  return `<link rel="stylesheet" href="/novel.css">
${stage}<header class="novel-hero">${{ street: () => streetArt(t.art), lamps: () => lampsArt(t.lamps), grove: () => groveArt(t.grove), sandals: () => sandalsArt(t.sandals), fire: () => fireArt(t.fire), road: () => roadArt(t.road), house: () => houseArt(t.house), field: () => fieldArt(t.field), chariot: () => chariotArt(t.chariot) }[art]()}
  <div class="novel-title"><p>${t.kicker}</p><p class="novel-series">${t.series}</p><h1>${esc(novel.title)}</h1><p>${t.chapter(no)} · ${t.minutes(minutes)}</p></div>
</header>
<article class="novel">
  <p class="novel-hint">${t.hint}</p>
  ${novel.paras.map(para).join('\n  ')}
  <p class="novel-end">${t.end(no)}</p>
  <details class="novel-truth"><summary>${t.truth}</summary><h2>${t.canon}</h2>${list(novel.canon)}<h2>${t.fiction}</h2>${list(novel.fiction)}<p><a href="${chapterUrl}">${esc(t.readAll(book[lang]))} →</a></p></details>
  <nav class="novel-nav">${chapterLink(no - 1, t.prev, 'prev')}${chapterLink(no + 1, t.next, 'next')}</nav>
</article>
<dialog class="novel-verse" aria-labelledby="nv-ref"><p id="nv-ref"></p><blockquote></blockquote><div><a href="${chapterUrl}">${t.read} →</a><button type="button">${t.close}</button></div></dialog>
<script src="/novel.js" defer></script>`;
}

/** 小说搬家后的跳转页：脚本先跳（带上 # 和 ? 后面的东西），没有脚本靠 meta refresh，再不行有一行链接可点。 */
export const novelMovedPage = (no, lang) => {
  const to = `https://lalilulaping.com/${lang === 'en' ? 'en/' : ''}${no}/`;
  const t = lang === 'en'
    ? { html: 'en', title: 'The Eightieth Door has moved', text: 'The novel now lives at' }
    : { html: 'zh-Hans', title: '《第八十扇门》搬家了', text: '小说搬到了' };
  return `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<script>location.replace('${to}' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${to}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${to}">
</head>
<body><p>${t.text} <a href="${to}">${to.replace('https://', '')}</a></p></body>
</html>
`;
};
