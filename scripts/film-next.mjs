#!/usr/bin/env node
// 下一批要补画面的章（清单与规矩在 daily/films.json）。node scripts/film-next.mjs [--new <slug,slug>] [--skip <id,id>] [--limit 10] [--json]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

/** chapters: [{ slug, no, verses, opening }]，done: 已有画面的键。返回还没做的，按先后排好 */
export function orderFilms(chapters, conf, { done = new Set(), fresh = [], skip = new Set() } = {}) {
  const key = (c) => `${c.slug}-${c.no}`;
  const rank = (c) => {
    if (fresh.includes(c.slug)) return -1;
    const i = conf.first.findIndex((x) => x === c.slug || x === `${c.slug}/${c.no}`);
    return i < 0 ? conf.first.length : i;
  };
  return chapters
    .filter((c) => !c.opening && !conf.skip.includes(c.slug) && !done.has(key(c)) && !skip.has(key(c)))
    .map((c, i) => ({ ...c, id: key(c), r: rank(c), i }))
    .sort((a, b) => a.r - b.r || (a.r === conf.first.length ? a.verses - b.verses : 0) || a.i - b.i)
    .map(({ r, i, opening, ...c }) => c);
}

export async function allChapters() {
  const [{ loadBooks }, { chNo, isOpening, chapterPath }] = await Promise.all([import('./content.mjs'), import('./build.mjs')]);
  return loadBooks().flatMap((b) => b.chapters.map((ch, i) => ({ slug: b.slug, no: chNo(b, i), title: `${b.title} ${ch.title ?? ''}`.trim(), verses: ch.verses.length, path: chapterPath(b, i), opening: isOpening(b, i) })));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
  const { FILMS } = await import('../src/story-film/index.js');
  const conf = JSON.parse(readFileSync(new URL('../daily/films.json', import.meta.url), 'utf8'));
  const list = (x) => x.split(',').filter(Boolean);
  const all = orderFilms(await allChapters(), conf, { done: new Set(Object.keys(FILMS)), fresh: list(arg('--new')), skip: new Set(list(arg('--skip'))) });
  const out = all.slice(0, Number(arg('--limit') || 10));
  if (process.argv.includes('--json')) console.log(JSON.stringify({ left: all.length, next: out }));
  else console.log(`还有 ${all.length} 章没有画面，接下来：\n${out.map((c) => `  ${c.id}  ${c.title}（${c.verses} 节）`).join('\n')}`);
}
