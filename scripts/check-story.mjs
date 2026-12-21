// 故事版交稿检查:node scripts/check-story.mjs <故事版.json> [slug]
// 文件格式同 translations/story/<slug>.json({ slug, chapters: [{ no, scenes: [{ from, to, title, paras }] }] });分段交的稿没有 slug 时在命令行给。
// 查的和构建时一样(scripts/build.mjs 的 checkScenes):各幕接起来盖满整章;引号里的每一句都在那几节的白话里;没有英文、破折号、半角括号。
import { readFileSync } from 'node:fs';
import { loadBooks } from './content.mjs';
import { checkScenes, checkScenesEn, chNo, retellOf } from './build.mjs';

const en = process.argv.includes('--en'); // 英文故事版：和中文那份比幕数、段数，引号对英译
const [file, slugArg] = process.argv.slice(2).filter((x) => x !== '--en');
const d = JSON.parse(readFileSync(file, 'utf8'));
const slug = slugArg ?? d.slug;
const b = loadBooks().find((x) => x.slug === slug);
if (!b) throw new Error(`没有这部书:${slug}`);
const errs = [];
let scenes = 0;
let chars = 0;
for (const c of d.chapters) {
  const ch = b.chapters.find((x, i) => chNo(b, i) === c.no);
  if (!ch) { errs.push(`没有第 ${c.no} 章`); continue; }
  try { if (en) checkScenesEn(b, ch, c.scenes, retellOf(b, ch)); else checkScenes(b, ch, c.scenes); } catch (e) { errs.push(e.message); }
  scenes += c.scenes.length;
  chars += c.scenes.reduce((n, s) => n + s.paras.join('').length, 0);
}
console.log(errs.length ? `✖ ${errs.length} 个错误\n${errs.join('\n')}` : `✓ ${slug}:${d.chapters.length} 章 ${scenes} 幕 ${chars} 字`);
process.exit(errs.length ? 1 : 0);
