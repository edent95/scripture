// 故事版画面的逐刻检查，由 site.test.mjs 分给几个 worker 同时跑（章数多了，一个线程要好几分钟）。
import { workerData, parentPort } from 'node:worker_threads';
import assert from 'node:assert/strict';

// 假画布：收下所有画法；坐标出现 NaN 就报错
const grad = { addColorStop() {} }, calls = new Map(); // 每种画法只造一个函数，出错才拼那句话：一千多章要画几亿次
const ctx = new Proxy({}, {
  get(o, k) {
    if (k in o) return o[k];
    if (!calls.has(k)) calls.set(k, (...a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) throw new Error(`${String(k)} 收到 ${v}`); return grad; });
    return calls.get(k);
  },
  set: (o, k, v) => ((o[k] = v), true),
});
let id = '';
try {
  for (id of workerData) {
    const { createFilm, BEATS: beats } = await import(`../src/story-film/${id}.js`);
    for (const still of [false, true]) {
      const film = createFilm(ctx, { still });
      for (const n of [...beats.keys(), Math.min(3, beats.length - 1), 0, beats.length - 1]) {
        film.go(n);
        for (let t = 0; t < beats[n].dur + 0.5; t += 0.25) { film.step(0.25); film.paint(390, 330); }
        assert.equal(film.index, n);
        assert.ok(film.held, `第 ${n} 刻停不住`);
      }
    }
  }
  parentPort.postMessage({ done: workerData.length });
} catch (e) { parentPort.postMessage({ error: `${id}：${e.message}` }); }
