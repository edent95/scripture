// 希伯来文（带元音点的圣经希伯来文）-> 罗马转写，机械生成，给不认识希伯来字母的人照着念。
// 走的是通行的「简易转写」（接近今天的读法，不用学术符号）：
//   辅音：ב b / v（有没有中间的点），כ k / kh，פ p / f，ח ch，צ ts，ק q，שׁ sh，שׂ s，ו v；
//         א 不出声的不写，在词中间带元音时写 '；ע 词头不写，词中、词尾写 '；词尾不带点的 ה 不写。
//   元音：a e i o u 五个，不分长短；动的 sheva 写 e（词头、连着两个 sheva 的第二个、叠音字母底下、
//         两个相同字母的前一个、长元音带 meteg 之后），静的不写；וּ = u，וֹ = o，元音后面当拼写用的 י 不写。
//   叠音点（dagesh forte）把字母写两遍（hammayim），转写成两个字母的（sh、ts、ch）不重复。
//   词尾 ח ע הּ 底下的 a 先念（ruach、raqia'）。
//   qamats 一律写 a，只有这几种写 o：כָּל（kol，带前缀也算）、后面跟着 hataf qamats、
//         文件里 QATAN 表列的几个常见词（le'okhla、chokhma、qodsh-）。别的读 o 的 qamats 机械判断不出，照写 a。
//   上帝的名字 יהוה 底本配的是提醒人改读的元音，不照拼，写成 YHWH。
//   连字号 ־ 写 -，句末 ׃ 写句号；分段记号 פ、ס 和重音号不转写。
// 用法：import { heTranslit } from './he-translit.mjs'；传带重音号（te'amim）的文本判断得更准，只有元音点也行。

const CONS = {
  א: '', ב: 'v', ג: 'g', ד: 'd', ה: 'h', ו: 'v', ז: 'z', ח: 'ch', ט: 't', י: 'y', כ: 'kh', ל: 'l', מ: 'm', נ: 'n',
  ס: 's', ע: "'", פ: 'f', צ: 'ts', ק: 'q', ר: 'r', ש: 'sh', ת: 't',
};
const FINALS = { ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' };
const HARD = { ב: 'b', כ: 'k', פ: 'p' };
const VOWEL = { 'ֱ': 'e', 'ֲ': 'a', 'ֳ': 'o', 'ִ': 'i', 'ֵ': 'e', 'ֶ': 'e', 'ַ': 'a', 'ָ': 'a', 'ֹ': 'o', 'ֺ': 'o', 'ֻ': 'u', 'ׇ': 'o' };
const SHEVA = 'ְ';
const DAGESH = 'ּ';
const QAMATS = 'ָ';
const PATACH = 'ַ';
const METEG = 'ֽ';
const HOLAM = 'ֹ';
const LONG = new Set([QAMATS, 'ֵ', HOLAM]);
// 少数常见词里读 o 的 qamats（qamats qatan）：[带 a 记号的辅音骨架, 第几个辅音]
const QATAN = [['אaכלaה', 0], ['חaכמ', 0], ['קaדש', 0]];
const isAccent = (c) => c >= '֑' && c <= '֯';
const isLetter = (c) => c >= 'א' && c <= 'ת';

function parse(word) {
  const units = [];
  for (const ch of word) {
    if (isLetter(ch)) units.push({ c: FINALS[ch] ?? ch, v: '', dagesh: false, sin: false, meteg: false, accent: false });
    else if (!units.length) continue;
    else {
      const u = units.at(-1);
      if (ch === DAGESH) u.dagesh = true;
      else if (ch === 'ׂ') u.sin = true;
      else if (ch === METEG) u.meteg = true;
      else if (isAccent(ch)) u.accent = true;
      else if (ch === SHEVA || VOWEL[ch]) u.v = ch;
    }
  }
  return units;
}

const fullVowel = (u) => Boolean(u && u.v && u.v !== SHEVA);

function wordTranslit(word) {
  const units = parse(word);
  const skeleton = units.map((u) => u.c).join('');
  if (skeleton.endsWith('יהוה') && /^[ובלכמהש]*$/.test(skeleton.slice(0, -4))) {
    const n = units.length - 4;
    return n ? `${spell(units.slice(0, n), true)}-YHWH` : 'YHWH';
  }
  return spell(units, false);
}

function spell(units, prefixOnly) {
  const last = units.length - 1;
  // 哪些位置的 ו、י 只是元音的拼写
  const role = units.map((u, i) => {
    const prev = units[i - 1];
    if (u.c === 'ו' && u.dagesh && !u.v && (i === 0 || !prev.v)) return 'u';
    if (u.c === 'ו' && u.v === HOLAM && i > 0 && !prev.v && prev.c !== 'ו') return 'o';
    return '';
  });
  const hasVowel = (i) => fullVowel(units[i]) || (role[i + 1] === 'u' || role[i + 1] === 'o');
  const n = units.length;
  const kolAt = n >= 2 && units[n - 2].c === 'כ' && units[n - 1].c === 'ל' && !units[n - 1].v && units[n - 2].v === QAMATS && units.slice(0, n - 2).every((u) => 'ובלכמהש'.includes(u.c)) ? n - 2 : -1;
  const skel = units.map((u) => u.c + (u.v === QAMATS ? 'a' : '')).join('');
  const qatan = (i) => QATAN.some(([pat, at]) => { const k = skel.indexOf(pat); return k >= 0 && skel.slice(0, k).replace(/a/g, '').length + at === i; });
  const shevaVocal = (i) => {
    const u = units[i];
    if (i === last && !prefixOnly) return false;
    if (i === 0) return true;
    const prev = units[i - 1];
    if (role[i - 1] === 'u' && i === 1) return true;
    if (prev.v === SHEVA) return i < last;
    if (forte(i)) return true;
    if (units[i + 1] && units[i + 1].c === u.c && !u.dagesh) return true;
    if (prev.meteg && LONG.has(prev.v)) return true;
    return false;
  };
  const forte = (i) => {
    const u = units[i];
    if (!u.dagesh || i === 0 || role[i]) return false;
    if (u.c === 'ה') return false; // mappiq
    return hasVowel(i - 1) || Boolean(role[i - 1]);
  };
  let out = '';
  units.forEach((u, i) => {
    const prev = units[i - 1];
    const next = units[i + 1];
    if (role[i]) {
      out += role[i];
      return;
    }
    // 辅音
    let c = u.dagesh && HARD[u.c] ? HARD[u.c] : CONS[u.c];
    if (u.c === 'ש' && u.sin) c = 's';
    if (u.c === 'א') c = i > 0 && (fullVowel(u) || role[i + 1]) ? "'" : '';
    if (u.c === 'ע' && i === 0) c = '';
    if (u.c === 'ה' && i === last && !u.v && !u.dagesh && i > 0) c = '';
    if (u.c === 'י' && !u.v && !u.dagesh && prev) {
      // 元音后面当拼写用的 yod：i、e 之后不写；ָיו 结尾不写
      if (['ִ', 'ֵ', 'ֶ'].includes(prev.v)) c = '';
      else if (prev.v === QAMATS && next && next.c === 'ו' && !next.v && !next.dagesh && i + 1 === last) c = '';
    }
    if (forte(i) && c.length === 1) c += c;
    // 元音
    let v = '';
    if (u.v === SHEVA) v = shevaVocal(i) ? 'e' : '';
    else if (u.v) {
      v = VOWEL[u.v];
      if (u.v === QAMATS) {
        if (i === kolAt || (next && next.v === 'ֳ') || qatan(i)) v = 'o';
      }
    }
    const furtive = i === last && i > 0 && u.v === PATACH && (u.c === 'ח' || u.c === 'ע' || (u.c === 'ה' && u.dagesh));
    out += furtive ? `a${c}` : c + v;
  });
  return out;
}

export function heTranslit(text) {
  return text
    .normalize('NFD')
    .replace(/[\u200e\u200f\u202a-\u202e]/g, '')
    .split(/\s+/)
    .filter((w) => w && w !== 'פ' && w !== 'ס' && w !== '׀')
    .map((w) => {
      const end = w.endsWith('׃') ? '.' : '';
      return (
        w
          .replace(/׃/g, '')
          .split('־')
          .map((p) => (p ? wordTranslit(p) : ''))
          .join('-') + end
      );
    })
    .join(' ')
    .replace(/-+$/g, '')
    .trim();
}
