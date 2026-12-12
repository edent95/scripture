// 小说《第八十扇门》：原创虚构，和白话译文、「故事版」都分开放。正文在 novel/door-80/<章>.<语言>.txt。
// 书里的人说的话写成 {{节号|原句}}，必须在本站那一节的译文里逐字找得到（括号说明略去、英文不计大小写），对不上就抛错。
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '../novel/door-80');
// 每一章走进哪部书的哪一章（content/<slug>.json 的第几章，从 0 数）
export const NOVEL_CHAPTERS = [{ no: 1, slug: 'upanishads', chapter: 2 }];

export const NOVEL_UI = {
  zh: {
    series: '第八十扇门', kicker: '长篇小说 · 试读', chapter: (n) => `第 ${n} 章`, minutes: (n) => `约 ${n} 分钟`,
    hint: '带虚线的话出自原典，点一下看那一节', truth: '哪些出自原典，哪些是虚构', canon: '出自原典', fiction: '小说虚构',
    verse: (n) => `羯陀奥义书（上）第 ${n} 节`, read: '去读这一节', close: '关闭', readAll: '从头读《羯陀奥义书》', end: '第一章完',
    art: '雨夜的老街：清真寺、印度庙、教堂和华人庙的屋顶在后面，街尾一间没有招牌的店亮着灯，门开着一条缝',
    footer: '《第八十扇门》是虚构小说，不是经文译本。文中带虚线的话取自本站的白话译文（CC BY 4.0）；小说本身保留所有权利。',
  },
  en: {
    series: 'The Eightieth Door', kicker: 'A novel · Preview', chapter: (n) => `Chapter ${n}`, minutes: (n) => `${n} min read`,
    hint: 'Lines with a dotted underline come from the scripture. Tap one to see its verse.', truth: 'What is scripture and what is invented', canon: 'From the scripture', fiction: 'Invented for the novel',
    verse: (n) => `Katha Upanishad 1–3, verse ${n}`, read: 'Read this verse in place', close: 'Close', readAll: 'Read the Katha Upanishad', end: 'End of Chapter One',
    art: 'An old street on a rainy night: a mosque, a Hindu temple, a church and a Chinese temple behind, and at the end a shop with no sign, its lights on and its door ajar',
    footer: 'The Eightieth Door is a work of fiction, not a translation of scripture. Lines with a dotted underline come from this site’s own translation (CC BY 4.0). All rights in the novel itself are reserved.',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const QUOTE = /\{\{(\d+)\|([^{}]+)\}\}/g;
const plain = (s) => s.replace(/（[^（）]*）|\([^()]*\)/g, '').replace(/[「」“”]/g, '').replace(/\s+/g, ' ').toLowerCase();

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
    for (const [, v, q] of p.matchAll(QUOTE)) {
      const want = plain(q).replace(/[，。！？,.!?]+$/, '');
      if (!plain(verseText(+v) ?? '').includes(want)) throw new Error(`${label}「${q}」不在第 ${v} 节的译文里（书里的人只能说书里的话）`);
    }
  }
}

export function loadNovel(no, lang, book, chapter) {
  const f = join(DIR, `${no}.${lang}.txt`);
  if (!existsSync(f)) return null;
  const novel = parseNovel(readFileSync(f, 'utf8'));
  const verses = book.chapters[chapter].verses;
  const verseText = (v) => (lang === 'en' ? verses[v - 1]?.en?.text : verses[v - 1]?.zh);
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

const BREAK = '<p class="novel-break" aria-hidden="true"><svg viewBox="0 0 34 44" width="22" height="28"><path d="M5 42V17a12 12 0 0 1 24 0v25zM17 5v37" fill="none" stroke="currentColor" stroke-width="2"/></svg></p>';

export function novelBody(novel, no, lang, chapterUrl) {
  const t = NOVEL_UI[lang];
  const para = (p) => {
    if (p === '***') return BREAK;
    let out = '';
    let at = 0;
    const text = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
    for (const m of p.matchAll(QUOTE)) {
      out += text(p.slice(at, m.index));
      out += `<a class="from-book" href="${chapterUrl}#v${m[1]}" data-verse="${esc(t.verse(m[1]))}" data-full="${esc(novel.verseText(+m[1]))}">${esc(m[2])}</a>`;
      at = m.index + m[0].length;
    }
    return `<p>${out}${text(p.slice(at))}</p>`;
  };
  const len = novel.paras.join('').length;
  const minutes = Math.max(1, Math.round(lang === 'en' ? novel.paras.join(' ').split(/\s+/).length / 230 : len / 400));
  const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  return `<link rel="stylesheet" href="/novel.css">
<header class="novel-hero">${streetArt(t.art)}
  <div class="novel-title"><p>${t.kicker}</p><p class="novel-series">${t.series}</p><h1>${esc(novel.title)}</h1><p>${t.chapter(no)} · ${t.minutes(minutes)}</p></div>
</header>
<article class="novel">
  <p class="novel-hint">${t.hint}</p>
  ${novel.paras.map(para).join('\n  ')}
  <p class="novel-end">${t.end}</p>
  <details class="novel-truth"><summary>${t.truth}</summary><h2>${t.canon}</h2>${list(novel.canon)}<h2>${t.fiction}</h2>${list(novel.fiction)}<p><a href="${chapterUrl}">${t.readAll} →</a></p></details>
</article>
<dialog class="novel-verse" aria-labelledby="nv-ref"><p id="nv-ref"></p><blockquote></blockquote><div><a href="${chapterUrl}">${t.read} →</a><button type="button">${t.close}</button></div></dialog>
<script src="/novel.js" defer></script>`;
}
