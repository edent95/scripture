// 《中庸》第 7 章的画面：人人都说自己聪明，被赶进罗网、机关、陷阱也不躲；选了那条金线的路，却守不到一个月。
// 道 = 金线，别人 = 蓝白光，赶人的 = 红光。罗网是麻绳结的，机关是落下来的藤笼，陷阱是盖着树枝的坑；一个月用月亮的圆缺和三十片竹简数。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ORA, RIPE, RND, THATCH, tools } from './zhongyong-2.js';

export const BEATS = [
  { at: '人人都说『我聪明』', set: 'boast', dur: 6.5, p: {} },
  { at: '被人赶进罗网', set: 'drive', dur: 8, p: {} },
  { at: '却不知道躲开', set: 'pit', dur: 8, p: {} },
  { at: '选定了中庸', set: 'choose', dur: 7, p: {} },
  { at: '却连一整个月也守不住', set: 'month', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const F0 = 112, Y0 = (u) => F0 + 186 * u ** 1.25;
/** 三条路：左、中（金）、右。u 从岔口 0.72 往远处 0 */
const LANE = (d) => Array.from({ length: 25 }, (_, n) => { const u = 0.72 - n * 0.03, q = n / 24; return [200 + d * (150 * q ** 0.8) + (d ? 0 : Math.sin(q * 5) * 9), Y0(u), 2 + 22 * u]; });
const GREENS = (() => { const r = seeded(131), out = []; for (let t = 0; t < 4000 && out.length < 130; t++) { const u = 0.04 + r() * 0.96, x = L + r() * (R - L), q = cl((0.72 - u) / 0.72), near = u > 0.72 ? Math.abs(x - 200) : Math.min(...[-1, 0, 1].map((d) => Math.abs(x - 200 - d * 150 * q ** 0.8))); if (near > 14 + 26 * u && out.every((o) => Math.hypot((o.x - x) / 2, Y0(o.u) - Y0(u)) > 6 + 8 * u)) out.push({ u, x, tree: u < 0.6 && near > 30 && r() < 0.18 }); } return out.sort((a, b) => a.u - b.u); })();

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, path, seg, sky } = K;
  const { along, basket, glow, ground, hut, land, line, one, petty, slip, tree, tuft, village, way } = tools(K);
  /** 火把 */
  const torch = (x, y, h, now) => { seg(x, y, x, y - h, THATCH, 1, 2.6); glow(x, y - h - 6, 34, 34, ORA, 0.6); const w = Math.sin(now * 8 + x) * 2; g.beginPath(); g.moveTo(x - 4, y - h); g.quadraticCurveTo(x - 6, y - h - 9, x + w, y - h - 17); g.quadraticCurveTo(x + 6, y - h - 8, x + 4, y - h); g.closePath(); fill(`rgba(${ORA},1)`); };
  /** 月亮的圆缺：d 是初几（0 到 29.5），一开始右边亮，满月以后左边亮 */
  const phase = (x, y, r, d) => { const f = (d % 29.5) / 29.5, k = Math.cos(f * TAU), a = [], b = []; for (let n = 0; n <= 20; n++) { const t = -Math.PI / 2 + (n / 20) * Math.PI, c = Math.cos(t) * r, h = Math.sin(t) * r; a.push([x + (f < 0.5 ? c : -c), y + h]); b.push([x + (f < 0.5 ? k * c : -k * c), y + h]); } glow(x, y, r * 4, r * 4, GOLD, 0.5 * (1 - k) * 0.5); ell(x, y, r, r); fill('#16213f'); ink(PALE, 0.5, 0.9); path([...a, ...b.reverse()]); g.closePath(); fill('#e9d7a6'); };
  return {
    /** 人人都把自己抬得高高的：一个比一个高，一个比一个亮，都在喊 */
    boast({ s, now }) {
      const F = 214; land(F); village(F, now, 190); hut(74, F + 2, 1.05, 0.7); hut(330, F + 2, 1.05, 0.7); tree(140, F + 2, 1.05, now); tree(262, F + 2, 1, now);
      for (const row of [0, 1]) for (let n = row; n < 17; n += 2) { const x = 200 + (n - 8) * 45, k = ramp(s, 0.3 + RND[n][0] * 1.8, 3.6 + RND[n][0] * 2), H = 26 + ((n * 37) % 47), y = F + 28 + row * 18, top = y - H * k, w = 32; g.beginPath(); g.moveTo(x - w, y + 5); g.bezierCurveTo(x - w * 0.6, y, x - w * 0.5, top + 9, x - 9, top + 7); g.quadraticCurveTo(x, top + 4, x + 10, top + 8); g.bezierCurveTo(x + w * 0.45, top + 12, x + w * 0.7, y + 1, x + w, y + 5); g.closePath(); fill('#3a3342'); ink(THATCH, 0.75 * k, 1.1); for (let q = 0; q < 7; q++) { const u = RND[n * 7 + q][0], v = 0.3 + 0.7 * RND[n * 7 + q][1], X = x + (u - 0.5) * w * 1.1 * v; seg(X, top + 8 + (y - top - 6) * v, X + 6, top + 7 + (y - top - 6) * v, THATCH, 0.4 * k, 0.9); }
        glow(x, top, 34 * k, 34 * k, LAMP, 0.7); one(x, top, lerp(4.6, 8, k), 0.1); for (const e of [-1, 1]) for (let m = 0; m < 2; m++) { const t = (now * 0.4 + m / 2 + RND[n][1]) % 1, M = e > 0 ? 0 : Math.PI; g.beginPath(); g.arc(x, top, 11 + t * 11, M - 0.5, M + 0.5); ink(LAMP, 0.85 * k * Math.sin(Math.PI * t), 1.3); } }
    },
    /** 红光举着火把从左边赶，前面有好吃的引着；网、藤笼、坑，一个一个都收进去 */
    drive({ s, now }) {
      const F = 206, D = F + 58; land(F); village(F, now, 230, 0.25); for (const [x, k] of [[-30, 1.5], [-90, 1.2], [96, 1.45], [186, 1.45], [430, 1.4], [500, 1.6], [-160, 1.4], [580, 1.3]]) tree(x, F + 2, k, now);
      const net = ramp(s, 3, 3.7), cage = ramp(s, 4.4, 4.9), hole = ramp(s, 5.4, 5.8);
      // 坑：地面剖开
      path([[310, F + 14], [314, D], [378, D], [382, F + 14]]); g.closePath(); fill('#070b18'); ink(PALE, 0.8, 1.3); for (let n = 0; n < 7; n++) at(316 + n * 10, F + 14 + hole * (24 + (n % 3) * 9), hole * (RND[n][0] - 0.5) * 2.4, () => { seg(-9, 0, 9, (n % 2) * 2 - 1, THATCH, 1, 2); seg(0, 0, 4, -5, THATCH, 0.8, 1); });
      basket(141, F + 30, 7); for (const q of [-4, 0, 4]) { ell(141 + q, F + 21, 3, 2.6); fill(`rgb(${RIPE})`); } basket(248, F + 30, 7); for (const q of [-4, 0, 4]) { ell(248 + q, F + 21, 3, 2.6); fill(`rgb(${RIPE})`); } basket(346, F + 12, 7, 1 - hole);
      // 跑的人，每个陷阱收三个
      for (let n = 0; n < 9; n++) { const t = n % 3, m = Math.floor(n / 3), X = [128, 236, 332][t] + m * 13, q = ramp(s, 0.2 + m * 0.35, [2.9, 4.2, 5.4][t] + m * 0.12), x = lerp(58 - m * 16, X, q), fell = t === 2 ? ramp(s, 5.4 + m * 0.12, 6.1 + m * 0.12) : 0; one(x, F + 24 + (m % 2) * 9 - Math.abs(Math.sin(q * 26 + n)) * 5 * (1 - q) + fell * (18 - (m % 2) * 6), 5, 0.12, t === 2 ? 1 : 1); }
      // 罗网：先张在两棵树中间，后来罩下来
      { const T = lerp(F - 66, F - 2, net), B = lerp(F - 34, F + 40, net), X = (u, v) => lerp(lerp(101, 98, net), lerp(181, 184, net), u) + 0 * v, Y = (u, v) => lerp(T, B, v) + (net > 0.5 ? -14 * Math.sin(Math.PI * u) * (1 - v) : 12 * Math.sin(Math.PI * u)); for (let n = 0; n <= 9; n++) { const c = []; for (let v = 0; v <= 1.01; v += 0.25) c.push([X(n / 9, v), Y(n / 9, v)]); path(c); ink(THATCH, 0.9, 1); } for (let v = 0; v <= 1.01; v += 0.2) { const c = []; for (let u = 0; u <= 1.01; u += 0.1) c.push([X(u, v), Y(u, v)]); path(c); ink(THATCH, 0.9, 1); } seg(101, F - 66, 98, T, THATCH, 0.7, 1.2); seg(181, F - 66, 184, T, THATCH, 0.7, 1.2); }
      // 机关：藤编的大笼，用一根小棍撑着，棍子一倒就扣下来
      { const a = lerp(-0.62, 0, cage); at(212, F + 40, a, () => { const P = [[0, 0], [12, -40], [22, -50], [54, -50], [64, -40], [76, 0]]; path(P); g.closePath(); ink(THATCH, 1, 2.2); for (let n = 1; n < 8; n++) seg(n * 9.5, 0, 14 + n * 6, n % 7 ? -49 : -42, THATCH, 0.95, 1.3); for (const [q, x0, x1] of [[-12, 4, 72], [-25, 7.5, 68.5], [-38, 11.5, 64.5]]) seg(x0, q, x1, q, THATCH, 0.95, 1.4); }); const ex = 212 + 76 * Math.cos(a), ey = F + 40 + 76 * Math.sin(a); if (cage < 0.5) seg(ex - 6, F + 40, ex - 4, ey + 2, THATCH, 1, 2.6); else seg(292, F + 46, 326, F + 42, THATCH, 1, 2.6); }
      for (let n = 0; n < 3; n++) { const x = lerp(-6 - n * 34, 74 - n * 30, ramp(s, 0.4, 5.4)), y = F + 26 + (n % 2) * 12; torch(x + 11, y + 5, 34, now + n); petty(x, y, 7, now); }
    },
    /** 坑就在眼前，旁边有路绕过去，还是一个跟着一个往里走 */
    pit({ s, now }) {
      const F = 176, D = 262, by = (x) => F - 6 - 34 * Math.exp(-(((x - 210) / 92) ** 2)); sky(1); hills(F - 40, L, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(L, F - 40, R - L, 500); seg(L, F - 40, R, F - 40, PALE, 0.6, 1); for (const [x, k] of [[-120, 1], [-250, 1.1], [30, 0.8], [392, 0.85], [520, 1.05], [660, 0.95]]) tree(x, F - 36, k, now); hut(-190, F - 37, 0.8, 0.6); hut(590, F - 37, 0.8, 0.6);
      line(by, L, R, 0.75, 4.5); for (let n = 0; n < 60; n++) { const x = L + n * 21 + RND[n][2] * 9; tuft(x, by(x) + (n % 2 ? -5 : 15), 0.75, now); } // 绕过去的金路，一直都在
      path([[L, F + 10], [126, F + 10], [134, F + 44], [130, D - 16], [142, D], [278, D], [290, D - 18], [285, F + 40], [294, F + 10], [R, F + 10], [R, 500], [L, 500]]); g.closePath(); fill('#182242'); ink(PALE, 0.95, 1.6); for (let n = 0; n < 34; n++) { const x = L + n * 37 + RND[n][0] * 20; if (x > 116 && x < 296) continue; seg(x, F + 24 + RND[n][1] * 70, x + 8, F + 22 + RND[n][1] * 70, PALE, 0.35, 1); } path([[126, F + 10], [134, F + 44], [130, D - 16], [142, D], [278, D], [290, D - 18], [285, F + 40], [294, F + 10]]); g.closePath(); fill('#070b18'); ink(PALE, 0.9, 1.6);
      for (const e of [0, 1]) for (let n = 0; n < 4; n++) at((e ? 296 : 124) + (e ? 1 : -1) * n * 5, F + 8, (e ? 1 : -1) * (0.7 - n * 0.2), () => { seg(0, 0, 0, -13, THATCH, 0.95, 1.8); });
      for (let n = 0; n < 13; n++) { const lead = n < 3 ? 99 : s - 0.3 - (n - 3) * 0.72, slot = [158 + (n % 5) * 24 + (Math.floor(n / 5) % 2) * 11, D - 9 - Math.floor(n / 5) * 14]; if (lead > 1.6) { const q = cl((lead - 1.6) / 0.75), x = lerp(134, slot[0], q), y = lerp(F + 2, slot[1], q * q); one(x, y, 5.6, 0.05, 0.75); } else { const x = 134 + (lead - 1.6) * 27; if (x > L) one(x, F + 2 - Math.abs(Math.sin(now * 3 + n)) * 1.6, 5.6, 0.12); } }
    },
    /** 到了岔路口，看来看去，选定中间那条金的 */
    choose({ s, now }) {
      const k = ramp(s, 1.8, 5); sky(1); hills(F0, L, R, 0.9); ground(F0); const main = []; for (let u = 1.04; u >= 0.7; u -= 0.03) main.push([200, Y0(u), 2 + 22 * u]);
      for (const d of [-1, 1]) { const P = LANE(d); path([...P.map(([x, y, w]) => [x - w * 0.8, y]), ...[...P].reverse().map(([x, y, w]) => [x + w * 0.8, y])]); g.closePath(); fill(`rgba(${PALE},${lerp(0.24, 0.1, k)})`); for (const e of [-0.8, 0.8]) { path(P.map(([x, y, w]) => [x + e * w, y])); ink(PALE, lerp(0.6, 0.25, k), 1); } }
      way(main, lerp(0.25, 1, k)); way(LANE(0), lerp(0.25, 1, k)); glow(200, 170, 110 * k, 80 * k, GOLD, 0.4); for (const o of GREENS) { if (o.tree) tree(o.x, Y0(o.u), 0.4 + 0.7 * o.u, now); else tuft(o.x, Y0(o.u), 0.45 + 0.85 * o.u, now); }
      const mid = LANE(0); for (let n = 11; n >= 0; n--) { const a = ramp(s, 0, 1.4), q = ramp(s, 2 + n * 0.2, 5 + n * 0.17), end = 0.86 - n * 0.074, col = (n % 3) - 1, wx = 200 + col * 21 + (RND[n][0] - 0.5) * 6 + Math.sin(s * 2.4 + n) * 9 * a * (1 - q), wy = lerp(312, 252 + Math.floor(n / 3) * 13, a), [px, py] = along(mid, end * q); const h = cl(q * 3); one(lerp(wx, px + col * 5 * (1 - end * q), h), lerp(wy, py - 4, h), lerp(6, 6.6 - 3.8 * end, q), 0.2 + 0.8 * q); }
    },
    /** 月亮从初一走起，竹简一天亮一片；没到月底，路上的人已经走光了 */
    month({ s, now }) {
      const F = 206, d = 1 + 21 * cl((s - 0.4) / 7.4), f = (x) => F + 24 + Math.sin(x * 0.016) * 6; land(F); village(F, now, 165, 0.6); hut(66, F + 2, 0.95, 0.6); tree(130, F + 2, 1.05, now); tree(262, F + 2, 0.95, now); hut(330, F + 2, 1, 0.6);
      phase(200, 54, 25, d);
      // 三十片竹简编成一册，过一天亮一片
      for (let n = 0; n < 30; n++) { const on = cl((d - n) * 2); slip(54.5 + n * 10.03, 122 - on * 1.5, 7.4, 46, on); } for (const y of [109, 134]) { seg(46, y, 354, y, '20,24,40', 0.8, 2.6); seg(46, y, 354, y, PALE, 0.95, 1.2); } for (const y of [109, 134]) { g.beginPath(); g.moveTo(354, y); g.quadraticCurveTo(364, y + 4, 361, y + 15); ink(PALE, 0.9, 1.1); }
      line(f, L, R, lerp(0.95, 0.5, ramp(d, 8, 22)), 4);
      for (let n = 0; n < 18; n++) { const x0 = L + 30 + n * 70 + RND[n][0] * 16, quit = 4 + ((n * 7) % 16) + RND[n][1], q = ramp(d, quit, quit + 2.6), x = x0 + Math.min(d, quit) * 4 + q * (n % 2 ? 22 : -22), y = lerp(f(x) - 7, F + 58 + (n % 3) * 7, q); if (q > 0.1) for (let m = 1; m < 4; m++) { ell(lerp(x0 + quit * 4, x, m / 4), lerp(f(x) + 3, y, m / 4), 2, 1.3); fill(`rgba(${PALE},0.6)`); } one(x, y, 5.8, lerp(1, 0.08, q), lerp(1, 0.7, q)); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
