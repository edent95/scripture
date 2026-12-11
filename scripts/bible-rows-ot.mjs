// 准备一卷旧约的「原文与和合本」逐节对照(bible-add.mjs 的 --rows 文件),一章一份。
// 用法:node bible-rows-ot.mjs <底本卷名,如 Genesis> <维基文库页名,如 創世記> <输出目录> [--work <工作目录>] [--book <节号对照表里的卷名代码,如 GEN>]
// 工作目录里要有:
//   wlc/<卷名>.vowels.txt 和 wlc/<卷名>.accents.txt(https://tanach.us 的 Unicode/XML Leningrad Codex,
//     网址 Server.txt?<卷名>*&content=Vowels 与 content=Accents;底本声明可以不受限制地查看和复制);
//   cuv/<页名>.wiki(zh.wikisource.org「聖經 (和合本)/<页名>」的 action=raw,1919 年和合本,公有领域);
//   node_modules/opencc-js(繁转简;本仓库零依赖,所以装在仓库外)。
// 希伯来文显示的是底本「只带元音点」的那一档(he),经文不动,只去掉:排版用的方向控制符、校注记号([x])、
//   分段记号(单独成词的 פ、ס);写法与读法不同的地方(ketiv / qere,底本写成 *写法 **读法)留读法,并打印出来。
//   同一节带重音号的文本另存一栏(heAcc),只给转写脚本判断读音用,不显示。
// 两边节号对不上的地方不猜,打印出来给人看。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const wi = args.indexOf('--work');
const WORK = wi >= 0 ? args.splice(wi, 2)[1] : dirname(fileURLToPath(import.meta.url));
const bk = args.indexOf('--book');
const BOOK = bk >= 0 ? args.splice(bk, 2)[1] : '';
const [code, page, out] = args;
if (!out) throw new Error('用法:node bible-rows-ot.mjs <底本卷名> <维基文库页名> <输出目录> [--work <工作目录>]');
const OpenCC = createRequire(join(WORK, 'x.js'))('opencc-js');
const t2s = OpenCC.Converter({ from: 't', to: 'cn' });

const readHe = (kind) => {
  const map = new Map();
  for (const raw of readFileSync(join(WORK, 'wlc', `${code}.${kind}.txt`), 'utf8').split('\n')) {
    const line = raw.replace(/[\u200e\u200f\u202a-\u202e]/g, '').replace(/\u00a0/g, ' ').trim();
    const m = line.match(/^\s*(\d+)\s*׃(\d+)\s+(.*)$/);
    if (!m) continue;
    const key = `${m[2]}:${m[1]}`;
    let t = m[3].replace(/\[[^\]]\]/g, '');
    if (/\*/.test(t)) {
      if (kind === 'vowels') console.log(`! ${code} ${key} 写法与读法不同(留读法):${t.match(/\*\S+(?:\s+\*\*\S+)?/g).join(' ; ')}`);
      t = t.replace(/(?<!\*)\*(?!\*)(?:(?!\*\*)\S)*\s*/g, '').replace(/\*\*/g, '').replace(/־\s+/g, '־');
    }
    t = t.split(/\s+/).filter((w) => w && w !== 'פ' && w !== 'ס').join(' ');
    map.set(key, t.normalize('NFC'));
  }
  return map;
};
const he = readHe('vowels');
const heAcc = readHe('accents');

const strip = (s) => {
  let t = s.replace(/<sup>[\s\S]*?<\/sup>/g, '').replace(/^:\{\{Anchor[^\n]*$/gm, '').replace(/\{\{udots\|([^{}]*)\}\}/g, '$1');
  for (let prev; prev !== t; ) {
    prev = t;
    t = t.replace(/\{\{[^{}]*\}\}/g, '');
  }
  return t
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>|<[^>]+>/g, '')
    .replace(/^=+.*=+$/gm, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/__[A-Z]+__/g, '')
    .replace(/[\s　]+/g, '');
};
// 和合本的节号照英文圣经的分法，和希伯来文底本有系统的出入（章的分界差一两节、诗篇的标题在底本里算第 1 节）。
// 节号跟底本：用一份公开的对照表（Copenhagen Alliance versification-specification 的 eng.json，放在工作目录 eng-versification.json，
// --book 给它的卷名代码，如 GEN、PSA）把和合本的每一节挪到底本的节号上。诗篇标题在维基文库录成第 1 节开头的 {{-|…}}，这里当作第 0 节。
const cuvRaw = new Map();
const wiki = readFileSync(join(WORK, 'cuv', `${page}.wiki`), 'utf8')
  // 录文的几种小模板:{{!|罕用字|说明}} 留字;{{+|字}} 是牌上、碑上刻的字,留字;{{*|小字夹注}} 是和合本自己的夹注(「原文作…」「或作…」),留成（…）
  .replace(/\{\{!\|([^{}|]*)\|[^{}]*\}\}/g, '$1')
  .replace(/\{\{\+\|([^{}]*)\}\}/g, '$1')
  .replace(/\{\{\*\|([^{}]*)\}\}/g, '（$1）')
  .replace(/\{\{-\|([^{}]*)\}\}/g, '〔$1〕');
const parts = wiki.split(/\{\{verse\|(\d+)\|(\d+)\}\}/);
for (let i = 1; i < parts.length; i += 3) {
  let text = t2s(strip(parts[i + 2])).replace(/衞/g, '卫');
  const title = parts[i + 1] === '1' ? text.match(/^〔([^〕]*)〕/) : null;
  if (title) {
    cuvRaw.set(`${parts[i]}:0`, title[1]);
    text = text.slice(title[0].length);
  }
  cuvRaw.set(`${parts[i]}:${parts[i + 1]}`, text.replace(/〔([^〕]*)〕/g, '（$1）'));
}
const toHe = new Map();
if (BOOK) {
  const table = JSON.parse(readFileSync(join(WORK, 'eng-versification.json'), 'utf8')).mappedVerses;
  const span = (ref) => {
    const m = ref.match(/^\S+ (\d+):(\d+)(?:-(\d+))?$/);
    if (!m) throw new Error(`对照表里看不懂的写法:${ref}`);
    const out = [];
    for (let v = Number(m[2]); v <= Number(m[3] ?? m[2]); v += 1) out.push(`${m[1]}:${v}`);
    return out;
  };
  for (const [from, to] of Object.entries(table)) {
    if (!from.startsWith(`${BOOK} `)) continue;
    const a = span(from);
    const b = span(to);
    if (a.length === b.length) a.forEach((k, i) => toHe.set(k, b[i]));
    else if (b.length === 1) a.forEach((k) => toHe.set(k, b[0]));
    else throw new Error(`对照表两边长度不同:${from} => ${to}`);
  }
}
const cuv = new Map();
for (const [k, text] of cuvRaw) {
  let target = toHe.get(k) ?? k;
  if (target.endsWith(':0')) continue; // 没有标题的篇
  // 标题占底本两节的诗篇（如第 51 篇）：对照表把整个标题指到第 2 节，这里放在第 1 节，第 2 节留空
  if (k.endsWith(':0') && target.endsWith(':2')) target = target.replace(/:2$/, ':1');
  cuv.set(target, cuv.has(target) ? `${cuv.get(target)}${text}` : text);
}
const chapters = new Map();
for (const key of [...he.keys(), ...cuv.keys()]) {
  const [c, v] = key.split(':').map(Number);
  if (!chapters.has(c)) chapters.set(c, new Set());
  chapters.get(c).add(v);
}
mkdirSync(out, { recursive: true });
let total = 0;
for (const [c, set] of [...chapters].sort((a, b) => a[0] - b[0])) {
  const vs = [...set].sort((a, b) => a - b);
  vs.forEach((v, i) => {
    if (v !== i + 1) throw new Error(`${code} ${c} 章节号不连续:第 ${i + 1} 个是 ${v}`);
  });
  const rows = vs.map((v) => {
    const k = `${c}:${v}`;
    if (!he.has(k)) {
      console.log(`! ${code} ${k} 底本没有,和合本有:${cuv.get(k).slice(0, 40)}`);
      return { v, he: '—', cuv: cuv.get(k), omitted: true };
    }
    if (!cuv.has(k)) console.log(`! ${code} ${k} 和合本没有这个节号:${he.get(k).slice(0, 60)}`);
    return { v, he: he.get(k), heAcc: heAcc.get(k) ?? he.get(k), cuv: cuv.get(k) ?? '' };
  });
  total += rows.length;
  writeFileSync(join(out, `${c}.json`), `${JSON.stringify(rows, null, 1)}\n`);
}
console.log(`${code}: ${chapters.size} 章 ${total} 节 -> ${out}`);
