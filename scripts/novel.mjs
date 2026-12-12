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
const NOT_SELF = {
  slug: 'anattalakkhana', parts: [0],
  verse: { zh: (n) => `无我相经 第 ${n} 节`, en: (n) => `The Characteristic of Not-Self, verse ${n}` },
  book: { zh: '《无我相经》', en: 'The Characteristic of Not-Self' },
};
export const NOVEL_CHAPTERS = [
  { no: 1, ...KATHA, art: 'street' },
  { no: 2, ...KATHA, art: 'lamps' },
  { no: 3, ...NOT_SELF, art: 'grove' },
];

export const NOVEL_UI = {
  zh: {
    series: '第八十扇门', kicker: '长篇小说 · 试读', chapter: (n) => `第 ${n} 章`, minutes: (n) => `约 ${n} 分钟`,
    hint: '带虚线的话出自原典，点一下看那一节', truth: '哪些出自原典，哪些是虚构', canon: '出自原典', fiction: '小说虚构',
    read: '去读这一节', close: '关闭', readAll: (book) => `从头读${book}`, grove: '早晨的鹿野苑，大树下摆着六只碗，五只在一边，一只在对面，叶子一片片落下来，有几片是白的', end: (n) => `第 ${n} 章完`, next: '下一章', prev: '上一章', lamps: '没有太阳的天空下，一座大宅的台阶上摆着一排高矮不同的灯，火从第一盏传到最后一盏',
    art: '雨夜的老街：清真寺、印度庙、教堂和华人庙的屋顶在后面，街尾一间没有招牌的店亮着灯，门开着一条缝',
    footer: '《第八十扇门》是虚构小说，不是经文译本。文中带虚线的话取自本站的白话译文（CC BY 4.0）；小说本身保留所有权利。',
  },
  en: {
    series: 'The Eightieth Door', kicker: 'A novel · Preview', chapter: (n) => `Chapter ${n}`, minutes: (n) => `${n} min read`,
    hint: 'Lines with a dotted underline come from the scripture. Tap one to see its verse.', truth: 'What is scripture and what is invented', canon: 'From the scripture', fiction: 'Invented for the novel',
    read: 'Read this verse in place', close: 'Close', readAll: (book) => `Read ${book}`, grove: 'Morning in the Deer Park: six bowls under a great tree, five on one side and one across from them, with leaves coming down, a few of them white', end: (n) => `End of Chapter ${n}`, next: 'Next chapter', prev: 'Previous chapter', lamps: 'Under a sky with no sun, lamps of many shapes stand on the steps of a great house, the flame passing from the first to the last',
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
  return `<link rel="stylesheet" href="/novel.css">
<header class="novel-hero">${{ street: () => streetArt(t.art), lamps: () => lampsArt(t.lamps), grove: () => groveArt(t.grove) }[art]()}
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
