import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { branchId, buildPrompt, checkStoryChapters, filmPaths, filmRoom, pickRound, filmTurn, inWindow, nightKey, pickNext } from '../scripts/daily-run.mjs';
import { allChapters, orderFilms } from '../scripts/film-next.mjs';

const queue = JSON.parse(readFileSync(new URL('../daily/queue.json', import.meta.url), 'utf8'));

test('每日书单：id 不重复、状态合法、该有的栏都有、只收用户定的三类', () => {
  const ids = new Set();
  for (const it of queue.items) {
    assert.ok(!ids.has(it.id), `重复的 id ${it.id}`);
    ids.add(it.id);
    assert.match(it.id, /^[a-z0-9-]+$/, it.id);
    assert.ok(['todo', 'done', 'skip'].includes(it.status), `${it.id} 状态 ${it.status}`);
    for (const k of ['lang', 'tradition', 'title', 'slug', 'part', 'source']) assert.ok(it[k], `${it.id} 缺 ${k}`);
    assert.ok(['lzh', 'sa', 'pi'].includes(it.lang), `${it.id} 原文 ${it.lang} 不在用户定的范围（文言、梵文、巴利文）`);
    if (it.status === 'skip') assert.ok(it.skipReason, `${it.id} 跳过了要写 skipReason`);
    if (it.status === 'done') assert.match(it.doneAt ?? '', /^\d{4}-\d{2}-\d{2}$/, `${it.id} done 要写 doneAt`);
  }
});

test('每日上新：取下一份、夜里时段、一晚的编号、分支名', () => {
  const q = { items: [{ id: 'a', status: 'done' }, { id: 'b', status: 'todo' }, { id: 'c', status: 'todo' }] };
  assert.equal(pickNext(q)?.id, 'b');
  assert.equal(pickNext(q, new Set(['b']))?.id, 'c');
  assert.equal(pickNext({ items: [] }), null);
  const at = (h, m) => new Date(2026, 11, 5, h, m);
  assert.equal(inWindow(at(1, 29), ['01:30', '05:00']), false);
  assert.equal(inWindow(at(1, 30), ['01:30', '05:00']), true);
  assert.equal(inWindow(at(5, 0), ['01:30', '05:00']), false);
  assert.equal(inWindow(at(23, 30), ['23:00', '02:00']), true);
  assert.equal(nightKey(at(2, 0)), '2026-12-04');
  assert.equal(nightKey(at(13, 0)), '2026-12-05');
  assert.equal(branchId('feat/20261205-daily-zhuangzi-1'), 'zhuangzi-1');
  assert.equal(branchId('feat/20261205-quiet-reading'), null);
  const p = buildPrompt('说明', { id: 'x' }, '/w', 'feat/b');
  assert.match(p, /"id": "x"/);
  assert.match(p, /worktree.*\/w/);
});

const films = JSON.parse(readFileSync(new URL('../daily/films.json', import.meta.url), 'utf8'));

test('补画面看额度：平时一晚一小份，用得比进度快就停，重置前才放开，读不到就不做', () => {
  const H = 3600_000; const now = Date.UTC(2026, 11, 22); const left = (h) => now + h * H;
  const room = (used, h, start) => filmRoom(films, { used, resetsAt: left(h) }, now, start);
  assert.equal(room(9, 100).ok, true);
  assert.equal(room(9, 100).stop, 9 + films.nightPct);
  assert.equal(room(9.1 + films.nightPct, 100, 9).ok, false); // 今晚的份额用完
  assert.equal(room(60, 100).ok, false); // 过了四成时间就用了 60%：留给用户
  assert.equal(room(71, 5).ok, true); // 快重置：剩下的不用也作废
  assert.equal(room(80, 5, 71).ok, true);
  assert.equal(room(90, 5).ok, false);
  for (const bad of [{ used: NaN, resetsAt: left(5) }, { used: 5, resetsAt: NaN }, { used: 5, resetsAt: left(-1) }, { used: 5, resetsAt: left(200) }]) assert.equal(filmRoom(films, bad, now).ok, false);
});

test('补画面排在上新后面：新书合并了才开始，等到四点为止，一晚一次', () => {
  const at = (h) => new Date(2026, 11, 22, h, 10); const n = '2026-12-21'; const win = ['01:30', '06:00'];
  const book = { night: n, outcome: 'done', pr: 1 };
  assert.equal(filmTurn([], n, at(2), null, win), 'no');
  assert.equal(filmTurn([book], n, at(2), 'OPEN', win), 'wait');
  assert.equal(filmTurn([book], n, at(2), 'MERGED', win), 'go');
  assert.equal(filmTurn([book], n, at(4), 'OPEN', win), 'go');
  assert.equal(filmTurn([{ night: n, outcome: 'skip' }], n, at(2), null, win), 'go');
  assert.equal(filmTurn([book, { night: n, kind: 'films' }], n, at(5), 'MERGED', win), 'no');
  assert.equal(filmTurn([book], n, at(7), 'MERGED', win), 'no');
});

test('补画面的先后：新上的书 → 清单 → 从短到长；古兰经不做，做过的不重做；清单里的章都存在', async () => {
  const all = await allChapters();
  for (const x of films.first) assert.ok(all.some((c) => c.slug === x || `${c.slug}/${c.no}` === x), `films.json 的 ${x} 对不上章节`);
  const q = orderFilms(all, films, { done: new Set(['heart-sutra-1']), fresh: ['ruth'] });
  assert.equal(q[0].slug, 'ruth');
  assert.equal(q[4].id, 'tao-te-ching-1');
  assert.ok(!q.some((c) => c.slug === 'quran' || c.id === 'heart-sutra-1'));
  assert.ok(q.at(-1).verses >= q.at(-20).verses);
});

test('补画面：中英故事版都要交，别的章一个字不许变', () => {
  assert.ok(filmPaths('ruth', 'ruth-1').includes('translations/story/en/ruth.json'));
  const old = { chapters: [{ no: 1, scenes: ['a'] }] };
  const two = { chapters: [...old.chapters, { no: 2, scenes: ['b'] }] };
  checkStoryChapters(null, two, 2, '英文故事版');
  checkStoryChapters(old, two, 2, '英文故事版');
  assert.throws(() => checkStoryChapters(old, null, 2, '英文故事版'), /没有交英文故事版/);
  assert.throws(() => checkStoryChapters(old, old, 2, '英文故事版'), /没有交英文故事版/);
  assert.throws(() => checkStoryChapters(old, { chapters: [{ no: 1, scenes: ['x'] }, two.chapters[1]] }, 2, '英文故事版'), /动了第 1 章/);
  assert.throws(() => checkStoryChapters(old, { chapters: [two.chapters[1]] }, 2, '英文故事版'), /动了第 1 章/);
});

test('补画面一轮同时做几章：照先后，一本书一轮只取一章', () => {
  const q = [{ slug: 'a', id: 'a-1' }, { slug: 'a', id: 'a-2' }, { slug: 'b', id: 'b-1' }, { slug: 'c', id: 'c-1' }, { slug: 'd', id: 'd-1' }];
  assert.deepEqual(pickRound(q, 3).map((c) => c.id), ['a-1', 'b-1', 'c-1']);
  assert.deepEqual(pickRound(q, 1).map((c) => c.id), ['a-1']);
  assert.deepEqual(pickRound([], 4), []);
  assert.ok(films.parallel >= 1 && films.maxPerNight >= films.parallel);
});
