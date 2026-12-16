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
  for (const page of ['door-80/1', 'en/door-80/1', 'door-80/2', 'en/door-80/2', 'door-80/3', 'en/door-80/3', 'door-80/4', 'en/door-80/4', 'door-80/5', 'en/door-80/5', 'door-80/6', 'en/door-80/6']) {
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
