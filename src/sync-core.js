// 跨设备同步的纯计算部分（不碰浏览器，测试直接引）。本机的两份进度：
//   progress { 书: { 章: 读到过的最远一段 } }   last { 书: { ch, v, t } }
// 云端一组设备一份：{ p: { 书: { c章: 段 } }, l: { 书: { ch, v, t } } }。章前面加 c：纯数字的键会被 Realtime Database 当成数组。
// 合并规矩：读过的取最远一段，停在哪取时间最新的；只增不减，所以先后顺序、重复上传都不影响结果。
const ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz'; // 去掉 i l o u，免得抄错
export const CODE_LENGTH = 20;

// 2027-01-02 有 19 本书换了网址里的代号（旧 → 新），好让网址一眼看得出是哪本书。读者本机和云端按旧代号记的进度照下面这张表
// 并到新代号上（src/app.js 开头有同一张表管本机，测试核对两张一样）；scripts/renamed.mjs 照它给旧网址留跳转页。以后再改名就加一行，不要删旧的。
export const RENAMED = {
  'lunyu': 'analects',
  'zhongyong': 'doctrine-of-the-mean',
  'daxue': 'great-learning',
  'xiaojing': 'classic-of-filial-piety',
  'larger-sukhavati': 'infinite-life-sutra',
  'medicine-buddha': 'medicine-buddha-sutra',
  'salistamba': 'rice-seedling-sutra',
  'bhadracari': 'samantabhadra-vows',
  'middle-way-verses': 'mulamadhyamakakarika',
  'gateway-to-logic': 'nyayapravesa',
  'thirty-verses': 'trimsika',
  'twenty-verses': 'vimsatika',
  'adittapariyaya': 'fire-sermon',
  'anattalakkhana': 'anattalakkhana-sutta',
  'dhammacakka': 'dhammacakkappavattana-sutta',
  'alagaddupama': 'alagaddupama-sutta',
  'sigalovada': 'sigalovada-sutta',
  'anapanasati': 'anapanasati-sutta',
  'satipatthana': 'satipatthana-sutta',
};

const SLUG = /^[a-z0-9-]{1,60}$/;
const int = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
const okP = (book, ch, n) => SLUG.test(book) && /^\d{1,3}$/.test(ch) && int(n, 1, 9999);
const okL = (book, x) => SLUG.test(book) && x && int(x.ch, 0, 999) && int(x.v, 1, 9999) && int(x.t, 1, 9e12);

export function newCode(random = (a) => crypto.getRandomValues(a)) {
  return [...random(new Uint8Array(CODE_LENGTH))].map((b) => ALPHABET[b % 32]).join('');
}
/** 把人抄的码（大小写、空格、横线、o/i/l 混淆，或整条链接）还原；不像连接码就回 null */
export function parseCode(input) {
  const raw = String(input ?? '').trim();
  const s = (raw.match(/#link=([^&\s]+)/)?.[1] ?? raw).toLowerCase().replace(/[\s-]/g, '').replace(/o/g, '0').replace(/[il]/g, '1');
  return s.length === CODE_LENGTH && [...s].every((c) => ALPHABET.includes(c)) ? s : null;
}
export const formatCode = (code) => code.toUpperCase().match(/.{1,5}/g).join('-');

export function fromRemote(remote) {
  const out = { progress: {}, last: {} };
  for (const [name, chs] of Object.entries(remote?.p ?? {})) {
    const book = RENAMED[name] ?? name; // 云端还留着旧代号的，并到新代号上，取最远
    for (const [k, n] of Object.entries(chs ?? {})) {
      const ch = k.slice(1);
      if (k[0] === 'c' && okP(book, ch, n) && n > (out.progress[book]?.[ch] ?? 0)) (out.progress[book] ??= {})[ch] = n;
    }
  }
  for (const [name, x] of Object.entries(remote?.l ?? {})) {
    const book = RENAMED[name] ?? name;
    if (okL(book, x) && x.t > (out.last[book]?.t ?? 0)) out.last[book] = { ch: x.ch, v: x.v, t: x.t };
  }
  return out;
}

export function merge(a, b) {
  const progress = structuredClone(a.progress ?? {});
  const last = structuredClone(a.last ?? {});
  for (const [book, chs] of Object.entries(b.progress ?? {})) {
    for (const [ch, n] of Object.entries(chs)) if (n > (progress[book]?.[ch] ?? 0)) (progress[book] ??= {})[ch] = n;
  }
  for (const [book, x] of Object.entries(b.last ?? {})) if (x.t > (last[book]?.t ?? 0)) last[book] = { ...x };
  return { progress, last };
}

/** 本机比云端新的部分，写成一次多路径更新 { 'p/书/c章': 段, 'l/书': {…} } */
export function changes(local, remote, now = Date.now()) {
  const out = {};
  for (const [book, chs] of Object.entries(local.progress ?? {})) {
    for (const [ch, n] of Object.entries(chs)) if (okP(book, ch, n) && n > (remote.progress[book]?.[ch] ?? 0)) out[`p/${book}/c${ch}`] = n;
  }
  for (const [book, x] of Object.entries(local.last ?? {})) {
    if (!okL(book, x)) continue;
    // 设备时钟快了的话按现在算，否则这一条会一直压着别台的新位置
    const t = Math.min(x.t, now);
    if (t > (remote.last[book]?.t ?? 0)) out[`l/${book}`] = { ch: x.ch, v: x.v, t };
  }
  return out;
}
