import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fingerprint, loadPrevious, pageIndex } from '../scripts/page-index.mjs';
import { INDEXNOW_KEY, payload } from '../scripts/indexnow.mjs';

const html = (main, style = 'a') => `<title>T</title><meta name="description" content="D"><link href="${style}"><main>${main}</main>`;

test('内容没变的页沿用旧 lastmod，变了的和新的写今天并列进 changed', () => {
  const first = pageIndex([['/a/', html('1')], ['/b/', html('2')]], {}, '2026-12-01');
  assert.deepEqual(first.changed, ['/a/', '/b/']);
  const next = pageIndex([['/a/', html('1', 'new.css')], ['/b/', html('2 改')], ['/c/', html('3')]], first.index, '2026-12-22');
  assert.deepEqual(next.changed, ['/b/', '/c/']);
  assert.equal(next.index['/a/'][1], '2026-12-01');
  assert.equal(next.index['/b/'][1], '2026-12-22');
  assert.notEqual(fingerprint(html('1')), fingerprint(html('2')));
});

test('上一版抓不到或坏了都当成没有，不让构建失败', () => {
  assert.deepEqual(loadPrevious(undefined), {});
  assert.deepEqual(loadPrevious('/no/such/file.json'), {});
  assert.deepEqual(loadPrevious(new URL(import.meta.url).pathname), {});
});

test('IndexNow 密钥文件和脚本里的一致（不一致会 403）', () => {
  assert.equal(readFileSync(new URL(`../src/${INDEXNOW_KEY}.txt`, import.meta.url), 'utf8').trim(), INDEXNOW_KEY);
  assert.equal(payload(['/a/']).urlList[0], 'https://scripture.eden-tan.com/a/');
});
