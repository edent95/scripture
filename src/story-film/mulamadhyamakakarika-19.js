// 《中论颂》第 19 品（观时品）的画面。零件照第 1 品的 mula。
// 过去 = 路上有脚印的一段，现在 = 光脚下那一小段金色，未来 = 还没踩过的一段（浅浅的空脚印）。
import { BODHI, GOLD, L, LAMP, PALE, PINK, R, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '时间分成三段', set: 'three', dur: 7, p: {} },
  { at: '就应该在过去的时间里', set: 'inside', dur: 7, p: {} },
  { at: '两边挨不着', set: 'apart', dur: 7, p: {} },
  { at: '这两者就无法成立', set: 'neither', dur: 7.5, p: {} },
  { at: '换成以现在作依据', set: 'turns', dur: 8, p: {} },
  { at: '上、下、中', set: 'heights', dur: 7, p: {} },
  { at: '它要是一直在走', set: 'stream', dur: 7, p: {} },
  { at: '它要是停下来', set: 'still', dur: 7, p: {} },
  { at: '时间依靠事物而有', set: 'season', dur: 8, p: {} },
  { at: '任何事物都不存在', set: 'field', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, seg, sky } = K;
  const M = mula(K), { T, faint, lean, motes, stand, smoke, unlit, bowl, rice, plain, furrows, road, boulder, who, pot } = M, { veil, hills, flood, glow } = T;
  /** 一步步的脚印：大一点、隔得开，才不像路上的标线 */
  const sole = (x, y, d) => at(x, y, d < 0 ? Math.PI : 0, () => { g.beginPath(); g.moveTo(-7, 0); g.bezierCurveTo(-7, -4, -1, -2.4, 3, -3.6); g.bezierCurveTo(9, -4.6, 9, 4.2, 3, 3.4); g.bezierCurveTo(-1, 2.6, -7, 4, -7, 0); g.closePath(); });
  const feet = (x0, x1, y, a = 1) => { const d = Math.sign(x1 - x0) || 1; for (let k = 0, x = x0; (x1 - x) * d > 0; x += d * 27, k++) { sole(x, y + (k % 2 ? 9 : -8) + RND[k + 9] * 3, 1); K.fill(`rgba(30,20,16,${0.85 * a})`); } };
  /** 还没踩的脚印：只有浅浅的轮廓 */
  const ahead = (x0, x1, y, a) => { for (let k = 0, x = x0; x < x1; x += 27, k++) { sole(x, y + (k % 2 ? 9 : -8) + RND[k + 60] * 3, 1); ink(PALE, 0.8 * a, 0.9); } };
  /** 正踩着的那一小段 */
  const now = (x, y, a = 1) => { g.save(); g.translate(x, y); g.scale(1, 0.42); glow(0, 0, 58, GOLD, 0.95 * a); glow(0, 0, 40, BODHI, 0.5 * a); g.restore(); sole(x - 8, y - 6, 1); K.fill(`rgba(120,74,30,${a})`); sole(x + 12, y + 7, 1); K.fill(`rgba(120,74,30,${a})`); };
  const cut = (x0, x1, f) => { g.save(); g.beginPath(); g.rect(x0, 0, x1 - x0, 400); g.clip(); f(); g.restore(); };
  /** 一条溪：d 走了多远；stop 停住变虚 */
  const brook = (d, stop = 0) => {
    flood('#143050', 172); const lines = () => { for (let n = 0; n < 9; n++) { g.beginPath(); const y = 180 + n * 8 + n * n * 0.5; for (let x = L; x <= R; x += 8) g.lineTo(x, y + Math.sin((x - d) * 0.035 + n * 1.7) * (2 + n * 0.35) + Math.sin((x - d * 1.2) * 0.013 + n) * 2); if (M.dot) ink(n % 3 ? PALE : LAMP, 0.8, 1.4); else ink(n % 3 ? PALE : LAMP, 0.55, 1); } };
    faint(stop, lines, 0.7);
  };
  /** 一片掉下来的荷花瓣 */
  const petal = (r) => { g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(-r * 0.2, -r * 0.62, r, -r * 0.1); g.quadraticCurveTo(r * 0.1, r * 0.5, -r, 0); g.closePath(); };
  const petals = (d) => { for (let n = 0; n < 22; n++) { const x = L + ((((n * 61 + RND[n] * 30 + d) % 1340) + 1340) % 1340); at(x, 192 + RND[n + 30] * 52, Math.sin(d * 0.01 + n) * 0.5 + n % 3 - 1, () => { petal(11 + RND[n + 60] * 5); K.fill(n % 3 ? '#d88aa4' : '#e8cfd4'); ink('255,226,234', 1, 0.9); }); } };
  const near = () => { flood('#1b2a2c', 268); };
  return M.stage({
    // 有脚印的一段、光脚下的一段、还没踩的一段
    three: (t) => {
      plain(176); road(218, 24); const x = lerp(96, 200, t(0, 0.4)), k = t(0.4, 0.75);
      feet(x - 24, L, 218); now(x, 218); ahead(x + 44, R, 218, t(0.3, 0.5)); who(x, 200, 1, 6.5);
      lean(182, 196, 60, 200, k, 14, 30); lean(330, 204, 78, 196, t(0.6, 0.95), 24, 62);
    },
    // 硬把现在和没走的路塞进走过的那一段：光倒回来，压在旧脚印上；前面的路空了
    inside: (t) => {
      plain(176); const k = t(0.1, 0.75), x = lerp(200, 74, k), edge = lerp(840, 168, k);
      cut(L, edge, () => road(218, 24)); veil(k, () => cut(edge, R, () => faint(1, () => road(218, 24), 0.8)));
      feet(170, L, 218); ahead(lerp(244, 92, k), lerp(600, 160, k), 218 + 6 * k, 1); now(x, 218, 1); who(x, 200, 1, 6.5);
    },
    // 中间隔着一道水：两边挨不着，金点走到半路就断
    apart: (t) => {
      sky(1); hills(172); flood('#143050', 176); for (let n = 0; n < 8; n++) { g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, 184 + n * 13 + Math.sin(x * 0.04 + n + T.now) * 2); ink(PALE, 0.5, 0.9); }
      const w = 72 * t(0.05, 0.45), a = 168 - w, b = 168 + w, land = (x0, x1, d) => { g.beginPath(); g.moveTo(d < 0 ? L - 40 : R + 40, 186); g.lineTo(d < 0 ? x1 + 26 : x0 + 40, 186); g.quadraticCurveTo(d < 0 ? x1 - 4 : x0 + 2, 214, d < 0 ? x1 - 34 : x0 - 30, 330); g.lineTo(d < 0 ? L - 40 : R + 40, 330); g.closePath(); K.fill('#1c2a30'); ink(PALE, 0.8, 1.2); g.save(); g.clip(); road(222, 24); if (d < 0) feet(x1 - 24, L, 222); else ahead(300, R, 222, 1); g.restore(); };
      land(L, a, -1); land(b, R, 1); now(268, 222); who(268, 204, 1, 6.5);
      const k = t(0.5, 0.75) * (1 - 0.35 * t(0.8, 1)); for (let n = 0; n < 10; n++) { const v = (T.now * 0.2 + n / 10) % 1, X = lerp(252, 168, v), Y = 200 - 14 * Math.sin(v * 2) + v * v * 44; ell(X, Y, 1.7, 1.7); K.fill(`rgba(${GOLD},${k * (1 - v)})`); }
    },
    // 过去那一段化成虚线，现在和未来跟着站不住；山、草、光都还在
    neither: (t) => {
      plain(176); const a = t(0.08, 0.4), b = t(0.45, 0.85);
      cut(L, 160, () => { faint(a, () => road(218, 24), 0.9); feet(150, L, 218, 1 - a); });
      cut(160, R, () => faint(b, () => road(218, 24), 0.9)); ahead(244, R, 218, 1 - 0.6 * b); now(200, 218, 1 - b); if (b > 0) veil(b, () => { g.setLineDash([2, 3.4]); sole(192, 212, 1); ink(GOLD, 1, 1.5); sole(212, 225, 1); ink(GOLD, 1, 1.5); g.setLineDash([]); });
      lean(182, 200, 70, 204, 1 - a, 14, 24); lean(320, 206, 80, 198, 1 - a, 22, 50); who(200, 198, 1, 6.5);
    },
    // 三盏灯：烧过的、亮着的、还没点的。轮流拿掉一盏，另外两盏也站不住
    turns: (t) => {
      sky(1); hills(182); flood('#22263a', 186); seg(L, 186, R, 186, PALE, 0.5, 1);
      const X = [82, 200, 318], q = [t(0.05, 0.2), t(0.36, 0.5), t(0.68, 0.82)], back = [t(0.28, 0.36), t(0.6, 0.68), 0], off = q.map((v, n) => v * (1 - back[n]));
      const all = Math.max(...off); X.forEach((x, n) => { const o = off[n], rest = cl(all - o) * 0.62; faint(Math.max(o, rest), () => { stand(x, 236, 40, n === 1 ? (1 - rest) * (1 - o) : 0, 1.9); }, 0.95); if (n === 0) smoke(x + 16, 184, 56, 1 - o); if (n === 2) unlit(x + 17, 184, 34, 1); });
      for (let n = 0; n < 3; n++) { const m = (n + 1) % 3; lean(X[n] + 10, 178, X[m] + 10, 178, (1 - all) * 1, n === 2 ? 26 : 14, n === 2 ? 54 : 18); }
    },
    // 高、中、低三根石柱。高的低的一虚，中间那根就谈不上「中」
    heights: (t) => {
      plain(196, '#232a34'); const k = t(0.2, 0.5), m = t(0.6, 0.92), pile = (x, n, c) => { for (let q = 0; q < n; q++) boulder(x + (q % 2 ? 4 : -3), 240 - q * 34, 1.25 - q * 0.16, c); pot(x, 243 - n * 34, 32); };
      faint(k, () => pile(84, 4, '#444a66'), 0.95); faint(k, () => pile(316, 1, '#4c4258'), 0.95); faint(m, () => pile(200, 2, '#4a4a5e'), 0.95); lean(180, 158, 106, 92, 1 - k, 12, 8); lean(220, 160, 298, 192, 1 - k, 12, 8);
    },
    // 溪水不停，花一朵朵漂过去；岸上的碗伸过去，总是慢了一步
    stream: (t, s) => {
      sky(1); hills(168); const d = T.now * 34; brook(d); petals(d); near(); const k = t(0.1, 0.4) * (1 - 0.5 * t(0.7, 0.95)); bowl(lerp(130, 176, k), lerp(272, 226, k), 1.25, 0); who(lerp(104, 144, k), lerp(256, 226, k), 1, 6.5); void s;
    },
    // 溪水停住：水纹和花都定在原处，变成虚线
    still: (t) => {
      sky(1); hills(168); const e = t(0, 0.4), d = 260 + 90 * e; brook(d, t(0.35, 0.85)); const k = t(0.45, 0.9);
      veil(1 - k, () => petals(d)); veil(k, () => { g.setLineDash([1.8, 2.6]); for (let n = 0; n < 22; n++) { const x = L + ((n * 61 + RND[n] * 30 + d) % 1340), y = 192 + RND[n + 30] * 52, r = 11 + RND[n + 60] * 5; at(x, y, Math.sin(d * 0.01 + n) * 0.5 + n % 3 - 1, () => { petal(r); ink(PINK, 1, 1.4); }); } g.setLineDash([]); });
      near(); bowl(152, 250, 1.25, 0); who(118, 240, 1, 6.5);
    },
    // 稻子从芽长到结谷，月亮跟着从左走到右：一季过去了
    season: (t) => {
      furrows(176); const k = t(0.05, 0.92), mx = lerp(50, 350, k), my = 92 - Math.sin(Math.PI * k) * 50; moon(mx, my, 1);
      for (const [x, y, q] of [[-330, 214, 0.8], [-230, 226, 0.95], [-120, 212, 0.8], [-40, 222, 0.9], [440, 214, 0.85], [530, 226, 0.95], [640, 212, 0.8], [740, 224, 0.9]]) rice(x, y, q, 0.6 + 8.4 * k);
      rice(150, 226, 0.95, 0.6 + 8.2 * k); rice(250, 224, 0.92, 0.5 + 8.3 * k); rice(200, 232, 1.05, 0.7 + 8.3 * k); lean(mx, my + 24, 200, 150, t(0.3, 0.6), 14, 0);
    },
    // 稻子变虚，月亮走过的那条弧也跟着变虚；田还在，月光还在
    field: (t) => {
      furrows(176); const k = t(0.12, 0.5), m = t(0.5, 0.9); moon(350, 92, 1);
      for (const [x, y, q] of [[-330, 214, 0.8], [-230, 226, 0.95], [-120, 212, 0.8], [-40, 222, 0.9], [440, 214, 0.85], [530, 226, 0.95], [640, 212, 0.8], [740, 224, 0.9], [150, 226, 0.95], [250, 224, 0.92], [200, 232, 1.05]]) faint(k, () => rice(x, y, q, 9), 0.9);
      const arc = (a, dash) => { g.beginPath(); for (let u = 0; u <= 0.94; u += 0.03) g.lineTo(lerp(50, 350, u), 92 - Math.sin(Math.PI * u) * 50); if (dash) g.setLineDash([2, 5]); ink(GOLD, a, dash ? 1.6 : 1.8); g.setLineDash([]); }; arc(0.9 * (1 - m), 0); arc(0.95 * m, 1);
      motes(200, 220, 90, 110, k, 40); lean(150, 190, 250, 190, t(0.6, 0.95), 12, 24); lean(-120, 180, 150, 190, t(0.6, 0.95), 16, 24); lean(250, 190, 440, 184, t(0.6, 0.95), 16, 24);
    },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
