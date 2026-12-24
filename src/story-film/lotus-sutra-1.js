// 《法华经·开经》故事版的画面：只有经题和开头一句敬礼。布景和谁是哪种光照《序品》（lotus-sutra-2.js 开头）。
// 佛 = 莲花座上的金光；独觉 = 一个人坐在树下的淡黄光；声闻弟子 = 蓝白光；菩萨 = 白金光坐小莲花；念经行礼的人 = 暖白光。经写在贝叶上，叶上不画字。
import { GOLD, L, LAMP, PALE, R, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, JADE, OCHRE, PINK, RND, tools } from './lotus-sutra-2.js';

const WARM = '255,236,204';
export const BEATS = [
  { at: '这部经叫', set: 'title', dur: 7.5, p: { on: 1 } },
  { at: '白莲花长在泥水里', set: 'lotus', dur: 8.5, p: { on: 1 } },
  { at: '先行一个礼', set: 'bow', dur: 7.5, p: { on: 1 } },
  { at: '敬礼的有', set: 'three', dur: 9, p: { on: 1 } },
  { at: '最后是一切菩萨', set: 'all', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = tools(K), { sh, veil, box, flood, ground, hills, grass, glow, rays, lotus, buddha, enthroned, bodhi, monk, tree, crag, blossom, flowerRain, multitude } = T;
  const mist = (x, y, w, c = '#2c3a62') => { for (const [u, v, k] of [[-0.62, 0.1, 0.46], [0.6, 0.1, 0.5], [0, 0, 0.7]]) { ell(x + u * w, y + v * w, w * k, w * k * 0.3); fill(c); ink(PALE, 0.7, 1); } };
  /** 一片贝叶：长条，两头圆，两个穿绳的孔。不画字 */
  const leaf = (x, y, w, h, r = 0, lit = 0) => at(x, y, r, () => { g.beginPath(); g.roundRect(-w, -h / 2, w * 2, h, h * 0.45); fill(lit > 0.5 ? '#dcc083' : '#bd9a5e'); ink(GOLD, 1, 1.1); for (const e of [-0.42, 0.42]) { ell(e * w, 0, h * 0.16, h * 0.16); fill('#4a3422'); } seg(-w * 0.94, h * 0.26, w * 0.94, h * 0.26, '140,104,60', 0.5, 0.7); });
  /** 夹板：深色木头，刻一圈小花 */
  const board = (x, y, w, r = 0) => at(x, y, r, () => { g.beginPath(); g.roundRect(-w, -6, w * 2, 12, 4); fill('#6a4430'); ink(GOLD, 1, 1.4); for (let n = 0; n < 11; n++) blossom(-w * 0.86 + n * w * 0.172, 0, 4, n, n % 2 ? BODHI : OCHRE, 1); });
  /** 白莲花，(x, y) 花托底；o 0 花苞、1 全开；k 大小 */
  const white = (x, y, k, o, a = 1) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); const P = (t, len, wd, c) => at(0, 0, t, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-wd, -len * 0.3, -wd * 0.9, -len * 0.74, 0, -len); g.bezierCurveTo(wd * 0.9, -len * 0.74, wd, -len * 0.3, 0, 0); g.closePath(); fill(c); ink('170,180,206', 0.95, 0.9); for (const d of [-0.36, 0, 0.36]) { g.beginPath(); g.moveTo(0, -len * 0.12); g.quadraticCurveTo(wd * d * 1.3, -len * 0.5, wd * d * 0.4, -len * 0.84); ink('190,198,222', 0.7, 0.6); } }); for (const [n, sp, len, wd, c] of [[8, 1.36, 50, 11, '#c9d0e4'], [7, 1.06, 54, 12, '#dde2f0'], [6, 0.74, 56, 12.5, '#eceff8']]) { const s = lerp(0.1, sp, o); for (let q = 0; q < n; q++) P(((q / (n - 1)) * 2 - 1) * s, len, wd * lerp(0.8, 1, o), c); } if (o > 0.5) { const v = (o - 0.5) * 2; glow(0, -30, 40, GOLD, 0.6 * v); light(0, -27, 7 * v, GOLD, v); } for (let q = -1; q < 2; q++) P(q * lerp(0.05, 0.52, o), lerp(52, 30, o), 11, '#f8faff'); }));

  const all = {
    title({ s }) {
      sky(1); hills(196); ground(214, '#17303a'); const t = ramp(s, 1, 4), u = ramp(s, 3.2, 6.4), y0 = 208; glow(200, 170, 90 + 100 * u, GOLD, 0.16 + 0.4 * u);
      box(76, 218, 248, 12, '#5a3c30', GOLD, 1, 1.4); for (const e of [-1, 1]) { path([[200 + e * 112, 230], [200 + e * 96, 230], [200 + e * 100, 256], [200 + e * 116, 256]]); g.closePath(); fill('#5a3c30'); ink(GOLD, 1, 1.2); } sh('M66 214 L334 214 L346 224 L54 224 Z'); fill('#8a4452'); ink(GOLD, 1, 1.3); for (let n = 0; n < 24; n++) seg(58 + n * 12.4, 224, 57 + n * 12.4, 231, GOLD, 0.9, 1);
      board(200, y0, 112); for (let n = 0; n < 12; n++) leaf(200 + (RND[n + 20] - 0.5) * 7, y0 - 8.4 - n * 4.2 - u * n * 0.5, 108, 4.2, 0, (n % 2) * 0.6 + 0.4 * u); const top = y0 - 8 - 12 * 4.2;
      rays(200, 112, 100, 100 + 34 * u, 34, GOLD, 0.7 * u, 1.3);
      for (let n = 0; n < 3; n++) { const v = cl(u * 1.5 - n * 0.22); if (v > 0) leaf(200 + (n - 1) * 10 * v, lerp(top - 4, 126 - n * 17, v) + Math.sin(T.now * 1.2 + n) * 2, 92, 7, (n - 1) * 0.05 * v, 1); }
      if (u < 0.98) at(200 + 142 * t, lerp(top - 6, 164, t) - Math.sin(t * Math.PI) * 60, 1.2 * t, () => { board(0, 0, 112); }); else at(342, 164, 1.2, () => { board(0, 0, 112); });
      const c = 1 - ramp(s, 0.4, 1.2); for (const x of [153, 247]) { if (c > 0.02) for (const d of [-2, 2]) seg(x + d, y0 + 6, x + d, lerp(y0 + 6, top - 11, c), '214,92,80', 1, 2.4); else { g.beginPath(); g.moveTo(x, y0 + 6); g.bezierCurveTo(x - 16, 226, x + 14, 238, x - 6, 250); ink('214,92,80', 1, 2.4); } }
      for (let n = 0; n < 40 * u; n++) { const v = (RND[n] + s * 0.09) % 1; ell(200 + (RND[n + 50] - 0.5) * 260, 150 - v * 140, 1.6, 1.6); fill(`rgba(${GOLD},${Math.sin(v * Math.PI)})`); }
    },
    lotus({ s }) {
      const t = ramp(s, 0.3, 4.4), o = ramp(s, 4, 7.4), W = 146; sky(1); hills(W - 14); g.fillStyle = '#26505a'; g.fillRect(L - 300, W, R - L + 600, 80); const q = g.createLinearGradient(0, W, 0, 262); q.addColorStop(0, '#235664'); q.addColorStop(0.55, '#3a4a3c'); q.addColorStop(1, '#4c3a28'); g.fillStyle = q; g.fillRect(L - 300, W, R - L + 600, 200);
      for (let n = 0; n < 46; n++) { const x = L + n * 27 + Math.sin(s * 0.4 + n) * 12, y = 176 + RND[n] * 68; ell(x, y, 13 + RND[n + 60] * 20, 3 + RND[n + 90] * 4); fill(`rgba(92,72,46,${0.28 + 0.2 * RND[n + 30]})`); } // 混着泥的水
      { const a = []; for (let x = L; x <= R; x += 12) a.push([x, 246 + Math.sin(x * 0.045) * 5 + Math.sin(x * 0.11) * 3]); path([...a, [R, 640], [L, 640]]); g.closePath(); fill('#3a281c'); ink('156,116,76', 1, 1.4); for (let n = 0; n < 70; n++) { ell(L + n * 17.8, 262 + RND[n + 7] * 26, 5 + RND[n] * 6, 2 + RND[n + 3] * 2); fill('#54402c'); } } // 池底的烂泥
      for (const [x, k, d] of [[-250, 0.7, 0.4], [-90, 0.8, 0.2], [44, 0.62, 0.3], [356, 0.66, 0.1], [500, 0.8, 0.35], [660, 0.7, 0.2]]) { g.beginPath(); g.moveTo(x, 250); g.bezierCurveTo(x - 12, 210, x + 10, 180, x, W - 30 * k); ink('98,150,96', 1, 3); white(x, W - 28 * k, k * 0.62, cl(o * 1.3 - d)); }
      for (const [x, w] of [[118, 44], [290, 50], [-10, 38], [420, 40], [-180, 46], [590, 46]]) { g.beginPath(); g.moveTo(x, W + 2); g.quadraticCurveTo(x + 8, 206, x - 4, 250); ink('80,128,84', 0.9, 2.4); ell(x, W + 1, w, 7); fill('#2f6a50'); ink(JADE, 1, 1.2); for (let n = -3; n <= 3; n++) seg(x, W + 1, x + n * w * 0.28, W + 1 + (n % 2 ? 5 : -5), JADE, 0.5, 0.7); }
      const top = lerp(244, 92, t), F = (v) => [200 + Math.sin(v * 5) * 9 * (1 - v), lerp(250, top, v)]; const st = []; for (let v = 0; v <= 1.001; v += 0.05) st.push(F(v)); path(st); ink('60,104,66', 1, 7); path(st); ink('128,190,120', 1, 3); for (let n = 1; n < 9; n++) { const [x, y] = F(n / 9); seg(x - 3, y, x - 7, y - 2, '128,190,120', 1, 1); }
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(200, 250); g.quadraticCurveTo(200 + e * (14 + n * 10), 254, 200 + e * (26 + n * 14), 268 + n * 5); ink('150,120,84', 1, 2); }
      glow(200, top - 40, 120, GOLD, 0.34 * o); white(200, top + 4, lerp(0.5, 1.36, t), o); for (let n = 0; n < 24; n++) seg(L + n * 53, W + (n % 3) * 3, L + n * 53 + 26, W + (n % 3) * 3, LAMP, 0.4, 1);
      if (t > 0.6) for (let n = 0; n < 7; n++) { const v = (s * 0.32 + n / 7) % 1, x = 200 + (n - 3) * 17; if (v < 0.95) { ell(x, lerp(top + 6, W, v * v), 2.2, 3.2); fill(`rgba(${LAMP},${0.95 * (1 - o * 0.75)})`); } } // 水珠从花瓣上滚下去，一点泥也不沾
    },
    bow({ s }) {
      const t = ramp(s, 1.6, 4), u = ramp(s, 3.2, 6.4); sky(1); hills(150); for (const e of [-1, 1]) crag(200 + e * 280, 168, 220, 120, '#20243f'); ground(164, '#17303a'); grass(200, 268, 80);
      veil(0.55 + 0.45 * u, () => { enthroned(200, 158, 104); for (const [x, y, w] of [[84, 146, 54], [316, 146, 54], [-30, 150, 58], [430, 150, 58], [-160, 146, 54], [560, 146, 54], [-290, 150, 56], [690, 150, 56]]) enthroned(x, y, w); for (let n = 0; n < 22; n++) bodhi(L + 24 + n * 56, 178 + (n % 2) * 7, 3.8); });
      ell(200, 256, 50, 10); fill('#6a5a38'); ink(GOLD, 1, 1.1); for (let n = -4; n < 5; n++) seg(200 + n * 10, 248, 200 + n * 10.4, 264, GOLD, 0.4, 0.8);
      for (let n = 0; n < 4; n++) box(276, 250 - n * 4, 60 - (n % 2) * 3, 4, n % 2 ? '#a88650' : '#c6a468', GOLD, 0.95, 0.8); for (const x of [292, 320]) seg(x, 254, x, 238, '226,120,90', 1, 1.8); // 旁边放着一叠贝叶
      ell(112, 252, 22, 5); fill('#7a5a34'); ink(GOLD, 1, 1.1); for (let n = 0; n < 9; n++) blossom(98 + (n % 5) * 7, 248 - Math.floor(n / 5) * 5, 5, n, n % 2 ? PINK : BODHI, 1);
      const y = lerp(212, 246, t); glow(200, y, 50, WARM, 0.4); light(200, y, 8.6, WARM, 1); // 一点光低低地俯下去
      if (u > 0) for (let n = 0; n < 26; n++) { const v = cl(u * 1.8 - (n % 13) * 0.06), e = n % 2 ? 1 : -1, d = e * (6 + n * 7.4); if (v > 0.02) blossom(lerp(112, 200 + d, v), lerp(246, 168 + RND[n + 11] * 30, v) - Math.sin(v * Math.PI) * 44, 5, n + s * 0.4, n % 3 ? PINK : BODHI, 1); } // 花献到佛前
    },
    three({ s }) {
      const on = (a) => ramp(s, a, a + 1.4); sky(1); dawn(0.12); hills(212); ground(222, '#17303a');
      for (const [y, w, n0, a0] of [[60, 50, 6, 0.3], [106, 60, 5, 1], [158, 72, 4, 1.8]]) { const gap = y < 80 ? 78 : y < 120 ? 92 : 112; for (let n = -n0; n <= n0; n++) { const x = 200 + (n + (y === 106 ? 0.5 : 0)) * gap, k = on(a0 + Math.abs(n) * 0.12); mist(x, y + 4, w * 0.62); enthroned(x, y, w * 0.86, 0.12 + 0.88 * k); } } // 三排佛：过去、现在、未来，一排一排亮起来
      const v = on(3.8), f = on(5.2); crag(36, 246, 128, 40, '#2e3050'); tree(8, 236, 0.62); tree(-130, 240, 0.8); tree(-300, 244, 0.9); glow(64, 216, 44, OCHRE, 0.5 * v); light(64, 217, 6.6, '255,226,150', 0.15 + 0.85 * v); ell(64, 226, 15, 4); fill('#4a4030'); ink(GOLD, 0.8, 0.8); // 独觉：自己一个人坐在石上
      for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) { const x = 150 + n * 27 + r * 12, k = cl(f * 2 - n * 0.09); monk(x, 236 + r * 13, 3.8, 0.12 + 0.88 * k); } glow(300, 246, 130, LAMP, 0.16 * f);
    },
    all({ s }) {
      const t = ramp(s, 0.2, 4.4), u = ramp(s, 4, 7); sky(1); dawn(0.3 * u); hills(116); ground(130, '#1c3a4a'); multitude(132, 160, 0.9 * t, BODHI);
      for (let r = 0; r < 5; r++) { const y = [152, 168, 190, 218, 254][r], k = [2.2, 2.8, 3.7, 4.8, 6][r], gap = [24, 32, 44, 60, 82][r], m = Math.ceil(640 / gap); for (let n = -m; n <= m; n++) { const x = 200 + (n + (r % 2) * 0.5) * gap; if (x < L - 20 || x > R + 20) continue; bodhi(x, y, k, cl(t * 2.2 - r * 0.2 - Math.abs(x - 200) / 620), RND[(n + 40) * 5 + r] > 0.9 ? 'mai' : RND[(n + 40) * 5 + r] > 0.8 ? 'man' : ''); } }
      const y = 74; glow(200, y - 10, 90 + 60 * u, GOLD, 0.2 + 0.45 * u); at(200, y + 14, 0, () => { const Y = (n) => 12 - n * lerp(5, 15, u); for (let n = 0; n < 6; n++) leaf(Math.sin(T.now + n) * 1.4 * u, Y(n), 84, lerp(5, 9, u), Math.sin(T.now * 0.9 + n) * 0.012 * u, 1); for (const e of [-1, 1]) seg(e * 35.3, 18, e * 35.3, Y(5) - 8, '214,92,80', 1, 1.8); }); rays(200, y - 10, 98, 98 + 28 * u, 40, GOLD, 0.8 * u, 1.3); if (u > 0) flowerRain(0.5 * u, 50); // 礼敬完了，贝叶一片片展开，经从这里开始
    },
  };
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (o) => { T.now = o.now; f(o); }]));
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
