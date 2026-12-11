// 准备一卷新约的「原文与和合本」逐节对照(bible-add.mjs 的 --rows 文件),一章一份。
// 用法:node bible-rows.mjs <SBLGNT 卷名,如 1Cor> <维基文库页名,如 哥林多前書> <输出目录> [--work <工作目录>]
// 工作目录里要有:sblgnt/<卷名>.txt(https://github.com/LogosBible/SBLGNT data/sblgnt/text,CC BY 4.0)、
//   cuv/<页名>.wiki(zh.wikisource.org「聖經 (和合本)/<页名>」的 action=raw,1919 年和合本,公有领域)、
//   node_modules/opencc-js(繁转简;本仓库零依赖,所以装在仓库外)。
// 希腊文只去掉校勘符号(U+2E00–2E05),经文不动;和合本去掉模板、串珠注和「　神」前的空格,繁转简,旧式标点照录。
// 两边节号对不上的地方不猜:底本没有、和合本有的节标 omitted(原文栏「—」);底本有、和合本没有的节 cuv 留空;都打印出来给人看。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const wi = args.indexOf('--work');
const WORK = wi >= 0 ? args.splice(wi, 2)[1] : dirname(fileURLToPath(import.meta.url));
const [code, page, out] = args;
if (!out) throw new Error('用法:node bible-rows.mjs <SBLGNT 卷名> <维基文库页名> <输出目录> [--work <工作目录>]');
const OpenCC = createRequire(join(WORK, 'x.js'))('opencc-js');
const t2s = OpenCC.Converter({ from: 't', to: 'cn' });

const grc = new Map();
for (const line of readFileSync(join(WORK, 'sblgnt', `${code}.txt`), 'utf8').split('\n')) {
  const m = line.match(/^\S+ (\d+):(\d+)\t(.*)$/);
  if (m) grc.set(`${m[1]}:${m[2]}`, m[3].replace(/[⸀-⸅]/g, '').replace(/\s+/g, ' ').trim());
}

const strip = (s) => {
  // 串珠注:正文里的 <sup>[[#1a|〡]]</sup> 记号,和章末以「:{{Anchor|…}}」开头的出处行;{{udots|字}} 是译者补的字(原书加点),留字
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
const cuv = new Map();
const wiki = readFileSync(join(WORK, 'cuv', `${page}.wiki`), 'utf8');
const parts = wiki.split(/\{\{verse\|(\d+)\|(\d+)\}\}/);
for (let i = 1; i < parts.length; i += 3) cuv.set(`${parts[i]}:${parts[i + 1]}`, t2s(strip(parts[i + 2])).replace(/衞/g, '卫'));

const chapters = new Map();
const add = (key) => {
  const [c, v] = key.split(':').map(Number);
  if (!chapters.has(c)) chapters.set(c, new Set());
  chapters.get(c).add(v);
};
[...grc.keys(), ...cuv.keys()].forEach(add);
mkdirSync(out, { recursive: true });
let total = 0;
for (const [c, set] of [...chapters].sort((a, b) => a[0] - b[0])) {
  const vs = [...set].sort((a, b) => a - b);
  vs.forEach((v, i) => {
    if (v !== i + 1) throw new Error(`${code} ${c} 章节号不连续:第 ${i + 1} 个是 ${v}`);
  });
  const rows = vs.map((v) => {
    const k = `${c}:${v}`;
    if (!grc.has(k)) {
      console.log(`! ${code} ${k} 底本没有,和合本有:${cuv.get(k).slice(0, 40)}`);
      return { v, grc: '—', cuv: cuv.get(k), omitted: true };
    }
    if (!cuv.has(k)) console.log(`! ${code} ${k} 和合本没有这个节号:${grc.get(k).slice(0, 60)}`);
    return { v, grc: grc.get(k), cuv: cuv.get(k) ?? '' };
  });
  total += rows.length;
  writeFileSync(join(out, `${c}.json`), `${JSON.stringify(rows, null, 1)}\n`);
}
console.log(`${code}: ${chapters.size} 章 ${total} 节 -> ${out}`);
