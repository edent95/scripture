import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { branchId, buildPrompt, inWindow, nightKey, pickNext } from '../scripts/daily-run.mjs';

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
