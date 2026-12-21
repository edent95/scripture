// 连接我的设备：几台设备用同一个连接码，阅读进度放在 eden-tan 的 Realtime Database（规则在 Eden 仓库 database.rules.json 的 scriptureSync）。
// 没连接过的设备什么都不发。只传书的代号、章、段、时间。知道码的人就能看到和推进这份进度，所以码是 100 位随机数，放在网址 # 后面（不会发给服务器）。
import { changes, formatCode, fromRemote, merge, newCode, parseCode } from './sync-core.js';

const KEY = 'scripture.sync.v1'; // { code, at: 上次同步成功的时间 }
const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
// 本地预览不碰线上数据，用 scripts/serve.mjs 里的内存版
const DB = local ? '/__sync' : 'https://eden-tan-default-rtdb.asia-southeast1.firebasedatabase.app/scriptureSync';

const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const progress = () => ({ progress: read('scripture.progress.v1'), last: read('scripture.last.v1') });
let state = read(KEY);

async function pull(code) {
  const res = await fetch(`${DB}/${code}.json`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return fromRemote(await res.json());
}
// POST + 覆写成 PATCH：不用预检请求，关页面那一刻也送得出去
const push = (code, body) =>
  fetch(`${DB}/${code}.json?x-http-method-override=PATCH&print=silent`, {
    method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(body), keepalive: JSON.stringify(body).length < 60000,
  });

let failed = false;
let busy = null;
/** 拉下来合并、把本机新的送上去。回 true = 本机的进度因此变了 */
function sync() {
  if (!state.code) return Promise.resolve(false);
  return (busy ??= run().finally(() => { busy = null; }));
}
async function run() {
  const { code } = state;
  let changed = false;
  try {
    for (let i = 0; ; i++) {
      const remote = await pull(code);
      if (state.code !== code) return false;
      const mine = progress();
      const all = merge(mine, remote);
      if (JSON.stringify(all) !== JSON.stringify(mine)) {
        changed = true;
        if (!write('scripture.progress.v1', all.progress) || !write('scripture.last.v1', all.last)) throw new Error('storage');
      }
      const diff = changes(all, remote);
      if (!Object.keys(diff).length) break;
      const res = await push(code, diff);
      if (res.ok) break;
      // 刚好另一台先送了更新的，规则会拒绝：重新拉一次再送
      if (i >= 2) throw new Error(`HTTP ${res.status}`);
    }
    if (state.code !== code) return changed;
    state = { code, at: Date.now() };
    write(KEY, state);
    failed = false;
  } catch {
    failed = true;
  }
  paint();
  return changed;
}

// 首页与目录页打开时、从后台切回来时：有别台的新进度就重画（重新载入最稳，书架和按钮都由 app.js 按本机进度排）
const reader = document.body.dataset.ch != null;
let dirty = false;
const refresh = async () => {
  if (await sync()) dirty = true;
  if (dirty && !reader && !document.querySelector('dialog[open]')) location.reload();
};
let timer = 0;
addEventListener('scripture:progress', () => {
  if (!state.code || timer) return;
  timer = setTimeout(() => { timer = 0; sync(); }, 10000);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return void refresh();
  if (!timer || !state.code) return;
  clearTimeout(timer);
  timer = 0;
  // 正要离开：来不及先拉，把这本书的位置直接送出去；被拒绝也没关系，下次打开会补
  const { book, ch } = document.body.dataset;
  const all = progress();
  const one = changes({ progress: { [book]: { [ch]: all.progress[book]?.[ch] } }, last: all.last[book] ? { [book]: all.last[book] } : {} }, { progress: {}, last: {} });
  if (Object.keys(one).length) push(state.code, one).catch(() => {});
});
addEventListener('online', refresh);
addEventListener('pageshow', (e) => { if (e.persisted) refresh(); });

// 界面（只有首页有）
const open = document.querySelector('[data-sync-open]');
const dialog = document.getElementById('sync');
const $ = (name) => dialog?.querySelector(`[data-sync-${name}]`);
let invite = null;

function paint() {
  if (!open || !dialog) return;
  const on = Boolean(state.code);
  open.textContent = on ? open.dataset.on : open.dataset.off;
  $('off').hidden = on || Boolean(invite);
  $('on').hidden = !on || Boolean(invite);
  $('invite').hidden = !invite;
  const s = $('status');
  s.textContent = failed ? s.dataset.fail : state.at ? s.dataset.ok : s.dataset.wait;
  s.dataset.state = failed ? 'fail' : 'ok';
}
const link = () => `${location.origin}${location.pathname}#link=${state.code}`;
async function showCode() {
  $('code').textContent = formatCode(state.code);
  const { qrSvg } = await import('./qr.js');
  $('qr').innerHTML = qrSvg(link(), $('qr').dataset.label);
}
async function connect(code) {
  state = { code };
  write(KEY, state);
  invite = null;
  failed = false;
  paint();
  await showCode();
  if (await sync()) dirty = true;
}
function show() {
  paint();
  if (state.code) showCode();
  if (!dialog.open) dialog.showModal();
}

if (open && dialog?.showModal) {
  open.hidden = false;
  open.addEventListener('click', show);
  $('start').addEventListener('click', () => connect(newCode()));
  $('join').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = parseCode($('input').value);
    $('error').hidden = Boolean(code);
    if (code) connect(code);
  });
  $('accept').addEventListener('click', () => connect(invite));
  $('copy').addEventListener('click', async () => {
    const b = $('copy');
    try {
      await navigator.clipboard.writeText(link());
      b.textContent = b.dataset.done;
      setTimeout(() => { b.textContent = b.dataset.label; }, 2000);
    } catch { getSelection().selectAllChildren($('code')); }
  });
  $('leave').addEventListener('click', () => {
    state = {};
    try { localStorage.removeItem(KEY); } catch {}
    $('input').value = '';
    paint();
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    invite = null;
    paint();
    if (dirty) location.reload();
  });
  // 扫码或点链接进来：先问一声再连，免得点了别人的链接就把自己的进度并过去
  const fromLink = () => {
    if (!location.hash.startsWith('#link=')) return;
    const code = parseCode(location.hash);
    history.replaceState(null, '', location.pathname);
    if (code && code !== state.code) invite = code;
    show();
  };
  addEventListener('hashchange', fromLink);
  fromLink();
  paint();
}
refresh();
