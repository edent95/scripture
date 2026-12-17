import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkNovel } from '../scripts/novel.mjs';

process.env.OUT_DIR = mkdtempSync(join(tmpdir(), 'novel-'));
const { build } = await import('../scripts/build.mjs');

test('小说：书里的人说的话必须出自那一节译文，改一个字就报错', () => {
  const base = { title: 't', description: 'd', canon: ['a'], fiction: ['b'] };
  const verse = (n) => (n === 4 ? '父亲（生气地）对他说：「我把你送给死神！」' : undefined);
  checkNovel({ ...base, paras: ['「{{4|我把你送给死神！}}」'] }, verse, 'ok');
  assert.throws(() => checkNovel({ ...base, paras: ['「{{4|我把你送给阎王！}}」'] }, verse, 'x'), /不在第 4 节/);
  assert.throws(() => checkNovel({ ...base, paras: ['「{{9|我把你送给死神！}}」'] }, verse, 'x'), /不在第 9 节/);
});

test('小说试读页：中英都有、不收录、不进 sitemap，引文链接指向存在的节，页脚不把小说标成 CC BY', () => {
  build();
  const read = (p) => readFileSync(join(process.env.OUT_DIR, p), 'utf8');
  for (const page of ['door-80/1', 'en/door-80/1', 'door-80/2', 'en/door-80/2', 'door-80/3', 'en/door-80/3', 'door-80/4', 'en/door-80/4', 'door-80/5', 'en/door-80/5', 'door-80/6', 'en/door-80/6', 'door-80/7', 'en/door-80/7', 'door-80/8', 'en/door-80/8', 'door-80/9', 'en/door-80/9']) {
    const html = read(`${page}/index.html`);
    assert.match(html, /name="robots" content="noindex"/);
    assert.ok(!html.includes('rel="license"'));
    assert.ok(!html.includes('{{'));
    const links = [...html.matchAll(/class="from-book" href="([^#]+)#(v\d+)"/g)];
    assert.ok(links.length >= 12);
    for (const [, path, id] of links) assert.ok(read(join(path, 'index.html')).includes(`id="${id}"`), `${path}#${id}`);
  }
  assert.ok(!read('sitemap.xml').includes('door-80'));
});

test('小说画面（从 App 同步）：每一刻中英都对得上网站正文里的一段、顺序和正文一样；网页播放器和设定都在', async () => {
  const { NOVEL_CHAPTERS } = await import('../scripts/novel.mjs');
  const { existsSync } = await import('node:fs');
  const ROOT = new URL('..', import.meta.url).pathname;
  assert.ok(existsSync(join(ROOT, 'src/novel-stage.js')));
  for (const { no } of NOVEL_CHAPTERS) {
    const dir = join(ROOT, `src/novel-film/ch${no}`);
    if (!existsSync(dir)) continue;
    const m = await import(join(dir, 'index.js'));
    const beats = m[`BEATS${no}`] ?? (await import(join(ROOT, 'src/novel-film/ch1/beats.js'))).BEATS1;
    for (const lang of ['zh', 'en']) {
      const raw = readFileSync(join(ROOT, `novel/door-80/${no}.${lang}.txt`), 'utf8').split(/^== /m)[0].split(/\n\n/).slice(1).map((p) => p.trim()).filter(Boolean);
      const plain = raw.map((p) => (p === '***' ? '' : p.replace(/\{\{(?:\d:)?\d+\|([^{}]+)\}\}/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/\s+/g, ' ')));
      let last = -1;
      beats.forEach((b, i) => {
        const w = b.at[lang], whole = plain.indexOf(w), at = whole >= 0 ? whole : plain.findIndex((x) => x.includes(w));
        assert.ok(at >= 0, `第 ${no} 章第 ${i} 刻（${lang}）「${w}」在网站正文里找不到：先跑 node scripts/sync-novel-film.mjs`);
        assert.ok(at >= last, `第 ${no} 章第 ${i} 刻（${lang}）顺序不对`);
        last = at;
      });
    }
  }
});
