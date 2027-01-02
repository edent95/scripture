// 《孝经》第 17 章的画面：君子怎样为君主做事。上朝尽忠，退下来补过失，好的帮着做成，不好的帮着改正，心里一直记着他。没有情节，只画经文说的关系。
// 君子 = 蓝白；君主 = 紫；百姓 = 小小的蓝白；忠心、做对的事 = 金光；过失、不好的地方 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LEAF, RED } from './classic-of-filial-piety-kit.js';
import { RND, TREES, WOOD, WOODLINE, tools } from './classic-of-filial-piety-14.js';

export const BEATS = [
  { at: '上朝见君主的时候', set: 'morning', dur: 7, p: {} },
  { at: '想着怎样尽自己的忠心', set: 'give', dur: 7.5, p: {} },
  { at: '想着怎样弥补过失', set: 'mend', dur: 8, p: {} },
  { at: '就帮着做成', set: 'bridge', dur: 8, p: {} },
  { at: '就帮着改正、制止', set: 'straight', dur: 8, p: {} },
  { at: '所以君主和臣子能互相亲近', set: 'near', dur: 7.5, p: {} },
  { at: '心里爱着他啊', set: 'far', dur: 8, p: {} },
  { at: '把他藏在心里', set: 'heart', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, tree, hut, hall, mat, rect, plain, who, king, flow, care, low, room, lamp, sun, dais, steps, say } = tools(K);

  return {
    morning({ s, now }) {
      const F = 196, up = ramp(s, 0, 6), go = ramp(s, 0.6, 6); sky(1 - 0.7 * up); dawn(0.75 * up); sun(58, lerp(212, 150, up), 9, now, up); hills(F - 8, L, R, 1); plain(F - 8); for (const [x, q] of TREES) tree(x, F, q, now);
      // 天刚亮，他沿着大路走进宫门，君主已经坐在殿上
      hall(200, F - 40, 1.25); rect(L, F - 40, R - L, 44, '#232e55', PALE, 0.85, 1.2); for (let y = F - 32; y < F; y += 9) seg(L, y, R, y, PALE, 0.15, 0.6); for (let n = 0; n < 5; n++) rect(170 - n * 4, F - 40 + n * 9, 60 + n * 8, 9, '#2f3a68', GOLD, 0.8, 1.1);
      path([[154, F + 4], [246, F + 4], [292, 300], [108, 300]]); g.closePath(); fill('#2a3862'); ink(PALE, 0.7, 1.1); for (const e of [-1, 1]) { rect(200 + e * 74 - 9, F - 78, 18, 82, '#2a3960', PALE, 0.95, 1.3); path([[200 + e * 74 - 18, F - 78], [200 + e * 74 - 10, F - 92], [200 + e * 74 + 10, F - 92], [200 + e * 74 + 18, F - 78]]); g.closePath(); fill('#1b2747'); ink(GOLD, 0.95, 1.3); }
      glow(200, F - 78, 70, 40, KING, 0.55); king(200, F - 78, 8, now); const y = lerp(268, F - 24, go), z = lerp(1.15, 0.85, go); steps([[200, 286], [200, y + 12]], 1, 1); glow(200, y, 50, 40, GOLD, 0.5); who(200, y, 8.6 * z, now, { gold: 0.6 });
    },

    give({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 3.6), all = ramp(s, 2.8, 6.6); room(now, { wood: false, win: false, warm: 0.1 + 0.4 * all }); dais(286, 196, 44, 3, 11, 12); mat(286, 192, 30); 
      // 他把心里的光全部拿出来，一点不留；殿里的灯，一盏一盏跟着亮
      [52, 122, 200].forEach((x, n) => lamp(x, F - 2, now, cl(all * 2.4 - n * 0.6), 74)); glow(110, 240, lerp(30, 90, k), lerp(24, 54, k), GOLD, 0.8 * k); for (let n = 0; n < 7; n++) flow(bez(110, 238, 170 + n * 4, 214 - n * 21, 284, 176 - n * 2, 28), cl(k * 1.5 - n * 0.07), now, 0.98 - n * 0.09, 2.1 - n * 0.16); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(110 + Math.cos(t) * 24, 238 + Math.sin(t) * 24, 110 + Math.cos(t) * (24 + 13 * k), 238 + Math.sin(t) * (24 + 13 * k), GOLD, 0.95 * k, 1.5); }
      low(110, 260, 1, 25); who(110, 238, 10, now, { gold: 0.2 + 0.8 * k }); king(286, 175, 9.4, now, all); ring(286, 175, 23, GOLD, all, 1.6);
    },

    mend({ s, now }) {
      const F = 214, k = cl((s - 1) / 6); room(now, { win: false, warm: 0.3 }); rect(286, 92, 62, 50, '#0b1226', PALE, 0.8, 1.1); g.save(); g.beginPath(); g.rect(286, 92, 62, 50); g.clip(); moon(317, 115, 1); g.restore(); for (const q of [306, 328]) seg(q, 92, q, 142, PALE, 0.5, 1.2); lamp(338, F + 6, now, 1, 48);
      // 夜里回到家，灯下把一天的事摊开来看：缺掉的、断掉的地方，一处一处补好
      const N = 13, X = 62, W = 14.4, bad = [2, 5, 6, 9, 11]; rect(52, 180, 206, 5, WOOD, WOODLINE, 0.95, 1.2); for (const x of [62, 248]) seg(x, 185, x, F + 6, WOODLINE, 0.95, 2.6); 
      for (let n = 0; n < N; n++) { const b = bad.indexOf(n), q = b < 0 ? 1 : ramp(k * 6.2 - b, 0, 1), x = X + n * W, body = (y, h, a) => { rect(x, y, W - 2, h, '#8a744e', '244,220,170', a, 1); for (let m = 0; m < Math.floor(h / 11); m++) seg(x + 3.6, y + 6 + m * 11, x + 6 + RND[n * 5 + m] * 3, y + 6 + m * 11 + (RND[n + m] - 0.5) * 3, '40,34,40', 0.95, 1.8); }; if (b < 0) body(96, 82, 0.95); else { const cut = 24 + (b % 3) * 12, d = (1 - q) * 9; body(96 - d * 0.4, cut, 0.95); body(96 + cut + 20 + d * 0.4, 82 - cut - 20, 0.95); rect(x, 96 + cut, W - 2, 20, q > 0.02 ? `rgba(214,170,84,${q})` : '#2a1018', q > 0.5 ? GOLD : RED, 1, 1.5); if (q > 0.6) for (const y of [102, 109]) seg(x + 3.6, y + cut, x + 8, y + cut, '40,34,40', 1, 1.8); glow(x + 6, 106 + cut, 20, 20, q > 0.5 ? GOLD : RED, 0.7); } } for (const y of [108, 166]) seg(X - 2, y, X + N * W, y, RED, 0.75, 1.3);
      const on = Math.min(4, Math.floor(k * 6.2)), tx = X + bad[on] * W + 6; care(160, 236, tx, 142, k < 0.99 ? 1 : 0, now, 12, 2, 0.95, 1.4); mat(160, 250, 30); glow(160, 236, 60, 40, GOLD, 0.4 + 0.3 * k); who(160, 236, 9, now, { gold: 0.4 + 0.6 * k });
    },

    bridge({ s, now }) {
      const F = 190, a = ramp(s, 0.2, 2.4), b = ramp(s, 2.6, 5), go = ramp(s, 4.8, 7.6); sky(1); hills(F - 20, L, R, 1); plain(F - 20); g.fillStyle = '#1d4472'; path([[112, F], [288, F], [330, 320], [70, 320]]); g.closePath(); g.fill(); ink('120,176,230', 0.9, 1.5); for (let n = 0; n < 30; n++) { const y = F + 5 + RND[n] * 100, x = 118 + RND[n + 40] * 160 + Math.sin(now + n) * 5; seg(x, y, x + 15, y, '150,200,245', 0.7, 1.1); }
      hall(346, F + 4, 0.8); for (const [x, q] of [[24, 1], [-46, 1.1], [-120, 1], [-200, 1.1], [-290, 1], [-370, 1.1], [462, 1], [540, 1.1], [620, 1], [700, 1.1], [780, 1]]) hut(x, F + 4, q, 0.4 + 0.6 * go);
      // 君主要修一座桥，从他那边起了一半；君子从这边接上另一半，桥通了，人走过去
      const yy = (x) => 222 - 20 * Math.sin((Math.PI * (x - 84)) / 232); const span = (x0, x1, c) => { if (Math.abs(x1 - x0) < 3) return; const A = [], B = []; for (let n = 0; n <= 16; n++) { const x = lerp(x0, x1, n / 16); A.push([x, yy(x)]); B.unshift([x, yy(x) + 15]); } path([...A, ...B]); g.closePath(); fill('#5a4640'); ink(c, 1, 1.6); for (let x = Math.min(x0, x1) + 6; x < Math.max(x0, x1); x += 8) seg(x, yy(x), x, yy(x) + 15, WOODLINE, 0.6, 1); for (let x = Math.min(x0, x1) + 12; x < Math.max(x0, x1); x += 26) { seg(x, yy(x) + 15, x, 268, WOODLINE, 0.95, 3.4); } };
      span(316, lerp(316, 200, a), KING); span(84, lerp(84, 200, b), GOLD); glow(200, 212, 150 * b, 40, GOLD, 0.5 * b); if (b > 0.97) { ell(200, yy(200) + 7, 6, 6); fill('#e7bf6a'); }
      king(lerp(330, 334, a), 214, 8.6, now, b); who(62, 216, 8.6, now, { gold: 0.3 + 0.7 * b }); if (a > 0.9) say(62, 214, 0, 1 - b, now, 30);
      if (go > 0.02) for (let n = 0; n < 7; n++) { const x = lerp(-30 - n * 22, 306 - n * 32, go); if (x > 82 && x < 318) light(x, yy(x) - 7, 4.6, LAMP, 1); else light(x, 236, 4.6, LAMP, 0.9); }
    },

    straight({ s, now }) {
      const F = 184, a = ramp(s, 0.2, 2.4), k = ramp(s, 2.4, 3.6), b = ramp(s, 3.8, 7); sky(1); hills(F - 12, L, R, 1); plain(F - 12); hall(66, F, 0.92); for (const x of [306, 372, 440, 508, 576, 644, 712, 780]) hut(x, F + 8, 1.05, 0.25 + 0.75 * b); for (const [x, q] of TREES.filter(([x]) => x < 0)) tree(x, F, q, now); for (const [x, y] of [[300, 206], [326, 214], [360, 208], [388, 216], [432, 210], [500, 212], [570, 208], [650, 212], [730, 210]]) light(x, y, 4, LAMP, 0.6 + 0.4 * b);
      // 君主那边走出来一条歪歪扭扭的红路，往百姓那边冲；君子站在前面拦住，把它扳直，变成一条金色的正路
      const P = [], far = lerp(78, 222, a) + (R - 222) * ramp(b, 0.4, 1); for (let n = 0; n <= 90; n++) { const x = lerp(66, Math.max(78, far), n / 90), u = cl((x - 66) / 44); P.push([x, lerp(F + 2, 240, u * u * (3 - 2 * u)) + (1 - b) * u * 12 * Math.sin((x - 110) * 0.1)]); } const good = b > 0.5; for (const [w, c, al] of [[34, good ? GOLD : RED, 0.16], [23, good ? GOLD : RED, 0.95], [19, good ? '64,58,74' : '92,24,36', 1]]) { path(P); ink(c, al, w); } if (good) steps(P.filter((_, n) => n > 8), ramp(b, 0.5, 1), 1); else for (const [x, y] of P.filter((_, n) => n % 9 === 5)) for (const e of [-1, 1]) seg(x, y + e * 11, x + 4, y + e * 17, RED, 0.9, 1.5);
      glow(66, F - 24, 60, 40, b > 0.5 ? GOLD : RED, 0.7); king(66, F - 25, 7.6, now, b); const y = lerp(240, 212, ramp(b, 0.2, 0.7)), x = lerp(262, 238, a); if (k > 0.02) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x, y, 17 + n * 7, Math.PI * 0.62, Math.PI * 1.38); ink(GOLD, k * (1 - b) * (0.98 - n * 0.2), 2.6 - n * 0.4); } glow(x, y, 54, 44, GOLD, 0.6 * k); who(x, y, 9.4, now, { gold: 0.3 + 0.7 * k });
    },

    near({ s, now }) {
      const F = 214, k = ramp(s, 0.8, 4.4), g1 = ramp(s, 4, 6.6); room(now, { wood: false, win: true, warm: 0.2 + 0.35 * g1 }); lamp(44, F + 4, now, 1, 56); lamp(356, F + 4, now, 1, 56);
      // 本来一个在高台上，一个远远在下面；高台降下来，两个人坐到同一张席子上
      const h = lerp(66, 3, k), kx = lerp(290, 236, k), ex = lerp(90, 164, k), ky = 236 - h; if (h > 6) for (let n = 0; n < 6; n++) { const y = 246 - h + (h * n) / 6; rect(kx - 32 - n * 6, y, 64 + n * 12, h / 6, '#2a2f58', PALE, 0.9, 1.1); }
      mat(200, 250, lerp(20, 82, k)); glow(200, 230, 120, 60, GOLD, 0.7 * g1); if (k < 0.98) for (let x = ex + 24; x < kx - 34; x += 10) seg(x, lerp(238, ky, (x - ex) / (kx - ex)), x + 4, lerp(238, ky, (x + 4 - ex) / (kx - ex)), PALE, 0.7 * (1 - k), 1.2); care(ex, 234, kx, ky - 2, g1, now, 24, 3, 1, 1.6); for (let n = 0; n < 2; n++) flow(bez(kx, 246, 200, 262 + n * 7, ex, 246, 20), g1, now, 0.9, 1.5, KING); who(ex, 236, 10, now, { gold: 0.4 + 0.5 * g1 }); king(kx, ky, 10, now, 0.4 * g1 + 0.2);
    },

    far({ s, now }) {
      const F = 222, k = ramp(s, 1, 4.6), sh = lerp(1, 0.42, ramp(s, 3.4, 7)); sky(1); moon(200, 22, 1); g.fillStyle = '#121b35'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.7, 1);
      // 中间隔着几重山；心意过去了，山就好像矮下来，那座宫殿就好像在眼前
      const ridge = (n, x) => (88 - n * 20) * sh * Math.exp(-(((x - 200 - (n - 1) * 34) / 104) ** 2)) * (0.78 + 0.22 * Math.sin(x * 0.07 + n * 2.3)) + 12 * sh * Math.max(0, Math.sin(x * 0.021 + n * 2)); for (let n = 0; n < 3; n++) { const A = []; for (let x = L; x <= R; x += 6) A.push([x, F - ridge(n, x)]); path([...A, [R, F], [L, F]]); g.closePath(); fill(['#1c2a50', '#18244a', '#141e3e'][n]); for (let m = 0; m < 4; m++) { path(A.map(([x, y]) => [x, Math.min(F, y + m * 5)])); ink(PALE, m ? 0.18 : 0.75, m ? 0.6 : 1.2); } }
      hut(48, F + 3, 1.15, 1); hall(352, F + 3, 0.62); for (const [x, q] of [[-20, 1.4], [-110, 1.7], [-210, 1.4], [-330, 1.8], [440, 1.4], [540, 1.7], [640, 1.4], [760, 1.8]]) tree(x, F + 4, q, now); for (let n = 0; n < 4; n++) flow(bez(76, 240, 200, lerp(24, 150, 1 - sh) - n * 12, 350, F - 20, 40), cl(k * 1.3 - n * 0.09), now, 0.98 - n * 0.18, 2 - n * 0.25); glow(352, F - 16, 60, 40, KING, 0.4 + 0.3 * k); king(352, F - 15, 6.6, now, k); glow(74, 242, 60, 40, GOLD, 0.7 * k); who(74, 242, 9.4, now, { gold: 0.3 + 0.7 * k });
    },

    heart({ s, now }) {
      const X = 200, Y = 164, k = ramp(s, 0.2, 3), t = 0.12 + cl(s / 8) * 1.7; sky(1); hills(232, L, R, 1); ground(236); const w = 0.5 + 0.5 * Math.cos(cl(s / 8) * TAU * 1); for (const [x, q] of [[122, 1.2], [278, 1.2], ...TREES]) { tree(x, 240, q, now, 0.35 + 0.65 * w); if (w < 0.9) for (let n = 0; n < 5; n++) { const u = (now * 0.2 + n / 5) % 1; ell(x + (RND[n + 20] - 0.5) * 50 + Math.sin(now + n) * 5, 178 + u * 62, 2.2, 1.4, now + n); fill(`rgba(${LEAF},${(1 - w) * Math.sin(Math.PI * u)})`); } }
      // 天上日月一轮一轮地过，树叶落了又长；他心里那一点紫光一直都在
      g.beginPath(); g.arc(X, 214, 176, Math.PI, TAU); ink(PALE, 0.5, 1.1); for (const [d, sunny] of [[0, 1], [0.9, 0], [-0.9, 0]]) { const v = t - 0.35 + d; if (v < 0.02 || v > 0.98) continue; const x = X - Math.cos(Math.PI * v) * 176, y = 214 - Math.sin(Math.PI * v) * 176, a = Math.sin(Math.PI * v) ** 0.5; if (sunny) sun(x, y, 9, now, a); else moon(x, y, a); }
      // 先看见他站在自己家门口；君主的那点紫光从远处的宫殿飞来，落进他心里，他就近在眼前
      const z = ramp(s, 1, 3.8), cx = lerp(96, X, z), cy = lerp(228, Y, z), r = lerp(9, 54, z); dim(1 - 0.55 * z, () => { hut(48, 240, 1.2, 1); hall(346, 240, 0.7); }); glow(cx, cy, r * 2.4 + 20, r * 2 + 18, GOLD, 0.4 + 0.2 * k); g.beginPath(); g.arc(cx, cy, r, 0, TAU); fill('#1c2a4c'); g.beginPath(); g.arc(cx, cy, r, 0, TAU); fill(`rgba(206,222,255,${lerp(0.95, 0.24, z)})`); ink(LAMP, 0.98, 2); glow(X, Y, 50 + Math.sin(now * 1.8) * 3, 50 + Math.sin(now * 1.8) * 3, GOLD, 0.7 * z);
      const f = ramp(s, 0.8, 3.6), kx = lerp(346, X, f), ky = lerp(222, Y, f) - Math.sin(Math.PI * f) * 46; glow(kx, ky, 60, 60, KING, 0.7); king(kx, ky, lerp(7, 11, f), now, 0.35 * k);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
