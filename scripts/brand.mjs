// 品牌指南 /brand/ 与 /en/brand/：给做画面、写文字的人看的活样张。封面、颜色、字体都直接用站上正在用的那一份，改了站这里就跟着变，不另画样子。
// 不收录、站内没有入口；正文的规矩在 AGENTS.md，画法在 src/cover-film/cover.js 开头。
import { TRADITIONS } from './content.mjs';
import { FOIL, INK, TONES } from '../src/cover-film/tones.js';

const PICK = ['heart-sutra', 'dhammacakkappavattana-sutta', 'bhagavad-gita', 'tao-te-ching', 'jonah', 'quran'];
const TEXT = {
  zh: {
    title: '品牌指南', lead: '一句话：让现代人看得懂以前的经书。', sub: '画面、颜色、文字拿不准时，都拿这一句来问。',
    covers: '封面', coversNote: '一本书一幕动画，讲这本书的一件事。同一个传统用同一种夜色。',
    parts: '封面怎么排', zones: [['天上', '书名、传统、编号', '约上面三成'], ['中间', '主角，一眼认得', '最窄的手机也要完整'], ['底下', '一句话说这本书讲什么', '中文 20 字以内']],
    night: '六种夜色', nightNote: '夜换色，金线不换。', names: ['底色', '天顶', '天边', '地面'],
    shared: '全站共用', gold: '金：线、光、主角', ink: '月白：封面上的字', ui: '页面颜色', uiNote: '浅色是白纸配夜蓝，深色是夜空配金。书里面的按钮跟着那本书的夜色走。', uis: { paper: '纸', ink: '字', soft: '浅底', muted: '次要的字', primary: '主按钮', action: '链接' },
    type: '字体', typeNote: '正文、标题、标签只用 MiSans。例外只给它缺字的文字。',
    rows: [['MiSans', '观自在菩萨', 'zh-Hans', ''], ['Inter（罗马转写）', 'Prajñāpāramitāhṛdaya', 'sa-Latn', 'var(--latn)'], ['MiSans Devanagari（梵文）', 'प्रज्ञापारमिता', 'sa', 'var(--deva)'], ['Frank Ruhl Libre（希伯来文）', 'בְּרֵאשִׁית', 'he', 'var(--hebrew)'], ['Amiri Quran（阿拉伯文）', 'بِسْمِ ٱللَّهِ', 'ar', 'var(--arabic)']],
    logo: '标志', logoNote: '天城体的顶线加三根竖笔，中间那根是金的。不改色、不拉伸、不加影子。',
    move: '动画', facts: [['8 秒', '一幕最长'], ['1 张', '手机同时在动'], ['2 张', '电脑同时在动'], ['1 遍', '横幅和说明图只演一遍']],
    moves: ['最后一幕就是平时的封面，要最好看、一眼认得。', '看得见的才演，轮流来；滑远了就清掉。', '首页可以停住动画；系统设了减少动效就不动。'],
    draw: '画什么', yes: '要', no: '不要', yess: ['夜空、金线', '一个人画成一点光', '经书里写到的东西', '古兰经只用几何纹样和光'], nos: ['人的脸和身体', '画里写字', '花纹章', '经文没写的情节'],
    words: '文字', say: ['像平常说话，没有背景也看得懂。', '说书里的话，不加评价，不比较哪个宗教高低。', '补进去的字放括号，和原文分开。'], good: '尽你的本分去做，不执着结果', bad: '探索永恒智慧，开启灵性之旅',
  },
  en: {
    title: 'Brand guide', lead: 'In one line: make old scriptures plain to people today.', sub: 'When a picture, a colour or a sentence is in doubt, ask that question.',
    covers: 'Covers', coversNote: 'One short film per book, about one thing the book says. Each tradition has its own night.',
    parts: 'How a cover is laid out', zones: [['Sky', 'Title, tradition, number', 'About the top third'], ['Middle', 'The subject, known at a glance', 'Whole on the narrowest phone'], ['Ground', 'One line on what the book says', 'Three lines at most']],
    night: 'Six nights', nightNote: 'The night changes colour. The gold line does not.', names: ['Base', 'Zenith', 'Horizon', 'Ground'],
    shared: 'Shared by all', gold: 'Gold: line, light, subject', ink: 'Moon white: words on covers', ui: 'Page colours', uiNote: 'Light mode is white paper with night blue; dark mode is night sky with gold. Inside a book, buttons take that book’s night.', uis: { paper: 'Paper', ink: 'Text', soft: 'Soft ground', muted: 'Quiet text', primary: 'Main button', action: 'Links' },
    type: 'Type', typeNote: 'Body, headings and labels use MiSans only. Exceptions are for scripts it lacks.',
    rows: [['MiSans', 'Form is emptiness', 'en', ''], ['Inter (romanized)', 'Prajñāpāramitāhṛdaya', 'sa-Latn', 'var(--latn)'], ['MiSans Devanagari (Sanskrit)', 'प्रज्ञापारमिता', 'sa', 'var(--deva)'], ['Frank Ruhl Libre (Hebrew)', 'בְּרֵאשִׁית', 'he', 'var(--hebrew)'], ['Amiri Quran (Arabic)', 'بِسْمِ ٱللَّهِ', 'ar', 'var(--arabic)']],
    logo: 'Mark', logoNote: 'The Devanagari headline with three strokes, the middle one gold. Never recolour, stretch or shadow it.',
    move: 'Motion', facts: [['8 s', 'longest film'], ['1', 'moving at once on a phone'], ['2', 'moving at once on a computer'], ['1×', 'banners and diagrams play once']],
    moves: ['The last frame is the everyday cover, so it must be the best one.', 'Only covers in view play, in turn. Far ones are cleared.', 'The home page has a pause button, and reduced motion stops everything.'],
    draw: 'What to draw', yes: 'Do', no: 'Do not', yess: ['Night sky, gold line', 'A person is a point of light', 'Things the scripture names', 'For the Quran, only geometry and light'], nos: ['Faces or bodies', 'Words inside the picture', 'Rosette emblems', 'Events the text does not tell'],
    words: 'Words', say: ['Plain speech that needs no background.', 'Say what the book says. No praise, no ranking of religions.', 'Added words go in brackets, apart from the original.'], good: 'Do what is yours to do, and let go of the result', bad: 'Unlock timeless wisdom on your spiritual journey',
  },
};

export function brandPage(lang, books, coverOf, esc) {
  const t = TEXT[lang], pick = PICK.map((s) => books.find((b) => b.slug === s));
  const chip = (c, name, code = c) => `<li><i style="background:${c}"></i><b>${esc(name)}</b>${code ? `<code>${code}</code>` : ''}</li>`;
  const list = (rows) => `<ul>${rows.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  return { title: t.title, description: t.lead, body: `<div class="brandbook">
<section class="hero"><h1>${esc(t.title)}</h1><p class="brand-lead">${esc(t.lead)}</p><p class="meta">${esc(t.sub)}</p></section>
<section><h2>${t.covers}</h2><p>${esc(t.coversNote)}</p><div class="brand-covers">${pick.map((b) => coverOf(b)).join('')}</div></section>
<section><h2>${t.parts}</h2><div class="brand-parts">${coverOf(pick[4])}<ol>${t.zones.map(([a, b, c]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span><small>${esc(c)}</small></li>`).join('')}</ol></div></section>
<section><h2>${t.night}</h2><p>${esc(t.nightNote)}</p><div class="brand-nights">${Object.entries(TONES).map(([k, v]) => `<div style="--a:${v.top};--b:${v.mid};--c:${v.low}"><h3>${esc(TRADITIONS[k][lang])}</h3><dl>${['bg', 'top', 'mid', 'low'].map((x, i) => `<dt>${t.names[i]}</dt><dd><i style="background:${v[x]}"></i>${v[x]}</dd>`).join('')}</dl></div>`).join('')}</div>
<h3>${t.shared}</h3><ul class="brand-chips">${chip(FOIL, t.gold)}${chip(INK, t.ink)}</ul>
<h3>${t.ui}</h3><p>${esc(t.uiNote)}</p><ul class="brand-chips">${Object.entries(t.uis).map(([k, n]) => chip(`var(--${k})`, n, `--${k}`)).join('')}</ul></section>
<section><h2>${t.type}</h2><p>${esc(t.typeNote)}</p><div class="brand-type">${t.rows.map(([n, x, l, f]) => `<div><small>${esc(n)}</small><p lang="${l}"${['he', 'ar'].includes(l) ? ' dir="rtl"' : ''}${f ? ` style="font-family:${f}"` : ''}>${x}</p></div>`).join('')}</div></section>
<section><h2>${t.logo}</h2><div class="brand-logo"><img src="/favicon.svg" alt="${esc(t.logo)}" width="120" height="120"><img src="/favicon.svg" alt="" width="48" height="48"><img src="/favicon.svg" alt="" width="24" height="24"><p>${esc(t.logoNote)}</p></div></section>
<section><h2>${t.move}</h2><dl class="brand-facts">${t.facts.map(([n, x]) => `<div><dt>${esc(x)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>${list(t.moves)}</section>
<section><h2>${t.draw}</h2><div class="brand-two"><div><h3>${t.yes}</h3>${list(t.yess)}</div><div class="no"><h3>${t.no}</h3>${list(t.nos)}</div></div></section>
<section><h2>${t.words}</h2>${list(t.say)}<div class="brand-two"><div><h3>${t.yes}</h3><p>${esc(t.good)}</p></div><div class="no"><h3>${t.no}</h3><p>${esc(t.bad)}</p></div></div></section>
</div>
<script type="module" src="/cover-stage.js"></script>` };
}
