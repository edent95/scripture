import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { changes, fromRemote, formatCode, merge, newCode, parseCode } from '../src/sync-core.js';
import { qrMatrix, MAX_BYTES } from '../src/qr.js';
import { startServer } from '../scripts/serve.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('同步合并：读过的取最远一段，停在哪取最新，谁先谁后结果一样，读完的不会退回', () => {
  const a = { progress: { mark: { 0: 45, 1: 3 } }, last: { mark: { ch: 1, v: 3, t: 100 } } };
  const b = { progress: { mark: { 0: 10, 1: 8 }, 'heart-sutra': { 0: 20 } }, last: { mark: { ch: 1, v: 8, t: 200 } } };
  const want = { progress: { mark: { 0: 45, 1: 8 }, 'heart-sutra': { 0: 20 } }, last: { mark: { ch: 1, v: 8, t: 200 } } };
  assert.deepEqual(merge(a, b), want);
  assert.deepEqual(merge(b, a), want);
});

test('只送本机比云端新的；坏数据不送；时钟快的按现在算', () => {
  const remote = fromRemote({ p: { mark: { c0: 45 } }, l: { mark: { ch: 0, v: 45, t: 500 } } });
  const local = {
    progress: { mark: { 0: 45, 1: 2 }, 'bad.slug': { 0: 3 } },
    last: { mark: { ch: 0, v: 9, t: 400 }, jonah: { ch: 0, v: 2, t: 9000 } },
  };
  assert.deepEqual(changes(local, remote, 1000), { 'p/mark/c1': 2, 'l/jonah': { ch: 0, v: 2, t: 1000 } });
  assert.deepEqual(fromRemote(null), { progress: {}, last: {} });
});

test('连接码：20 位，抄写时的大小写、横线、o 和 l 都认得，整条链接也认得，别的不收', () => {
  const code = newCode();
  assert.equal(parseCode(formatCode(code)), code);
  assert.equal(parseCode(`https://amitofa.com/en/#link=${code}`), code);
  assert.equal(parseCode('OOOOO-lllll-IIIII-abcde'), '000001111111111abcde');
  for (const bad of ['', '123', 'u'.repeat(20), '../../x']) assert.equal(parseCode(bad), null);
});

test('二维码放得下中英两版的连接链接', () => {
  const url = `https://amitofa.com/en/#link=${'z'.repeat(20)}`;
  assert.ok(url.length <= MAX_BYTES);
  const m = qrMatrix(url);
  assert.ok(m.length === 33 && m.every((r) => r.length === 33 && r.every((v) => typeof v === 'boolean')));
  assert.throws(() => qrMatrix('x'.repeat(MAX_BYTES + 1)));
});

test('本地替身照线上规则：能存能取，比已有的旧就拒绝', async () => {
  const server = await startServer(0);
  try {
    const url = `http://127.0.0.1:${server.address().port}/__sync/${newCode()}.json`;
    const post = (body) => fetch(`${url}?x-http-method-override=PATCH`, { method: 'POST', body: JSON.stringify(body) });
    assert.equal(await (await fetch(url)).json(), null);
    assert.equal((await post({ 'p/mark/c0': 5, 'l/mark': { ch: 0, v: 5, t: 10 } })).status, 204);
    assert.equal((await post({ 'p/mark/c0': 4 })).status, 401);
    assert.deepEqual(await (await fetch(url)).json(), { p: { mark: { c0: 5 } }, l: { mark: { ch: 0, v: 5, t: 10 } } });
  } finally { server.close(); }
});

test('app.js 写进度前先重读，不会用旧页面的数据盖掉同步进来的', () => {
  const js = read('src/app.js');
  assert.ok(js.includes("new Event('scripture:progress')"));
  assert.ok(!js.includes('JSON.stringify(store)') && !js.includes('JSON.stringify(last)'));
});

test('换了代号的书：云端按旧代号记的进度并到新代号上；本机那张表（app.js）和同步用的一样', async () => {
  const { RENAMED } = await import('../src/sync-core.js');
  const got = fromRemote({
    p: { lunyu: { c1: 9, c2: 4 }, analects: { c1: 3 }, mark: { c0: 5 } },
    l: { lunyu: { ch: 2, v: 4, t: 300 }, analects: { ch: 1, v: 3, t: 100 } },
  });
  assert.deepEqual(got, { progress: { analects: { 1: 9, 2: 4 }, mark: { 0: 5 } }, last: { analects: { ch: 2, v: 4, t: 300 } } });
  const inApp = read('src/app.js').match(/const RENAMED = (\{[^}]+\});/)[1];
  assert.deepEqual(new Function(`return ${inApp}`)(), RENAMED);
  for (const [old, to] of Object.entries(RENAMED)) assert.ok(!(to in RENAMED), `${old} → ${to} 不能连着改两次`);
});
