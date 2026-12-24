// 《申命记》第 18 章故事版的画面：祭司和利未人的份；不学占卜通灵的事；上帝兴起一位像摩西的先知；怎样分辨先知的话。
// 光色照第 1、12 章：百姓 蓝白，祭司、利未人 米白，外族和擅自说话的先知 暗红，摩西 金光带杖。上帝没有样子，只有上面来的光和光点连成的话。
// 占卜的东西只画器物（箭、油碗、鸟、小坑），不画鬼魂。经过火那一条：火离得远，孩子的光被领着走开。
import { GOLD, L, LAMP, PALE, R, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, LEAF, MUD, PRIEST, SAND, WOOD, lawland } from './deuteronomy-12.js';

const RND = (() => { const r = seeded(1801); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '利未支派没有分到地', set: 'noland', dur: 7.5, p: {} },
  { at: '有人宰牲献祭', set: 'share', dur: 7.5, p: {} },
  { at: '住在别的城里的利未人', set: 'equal', dur: 7.5, p: {} },
  { at: '进了那地，不可学当地人', set: 'fire', dur: 7.5, p: {} },
  { at: '占卜的、看兆头的', set: 'omens', dur: 8, p: {} },
  { at: '那些民族听的就是这些人', set: 'whole', dur: 7, p: {} },
  { at: '那么听谁的呢', set: 'like', dur: 7.5, p: {} },
  { at: '这是他们自己求过的', set: 'horeb', dur: 8, p: {} },
  { at: '上帝说：「他们说得好', set: 'words', dur: 8, p: {} },
  { at: '要是有先知，上帝没有吩咐', set: 'false', dur: 7.5, p: {} },
  { at: '看他说的话。要是', set: 'dry', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, seg, sky } = K, W = lawland(K), { M, J, O, S, bend, fade, field, glow, hands, holy, one, quad, shape } = W;
  /** 一堆剪下来的羊毛 */
  const fleece = (x, y, k) => { for (let n = 0; n < 11; n++) { const u = (n % 5 - 2) * 8 + (n > 4 ? 4 : 0), v = -5 - Math.floor(n / 5) * 7; ell(x + u * k, y + v * k, 7.4 * k, 6 * k); fill('#ddd6c8'); ink('255,250,238', 0.8, 1); } };
  const rays = (x, y, now, a) => { for (let n = 0; n < 22; n++) { const t = (now * 0.2 + n / 22) % 1; ell(x + Math.sin(n * 7.1) * 10 * (1 - t), lerp(-6, y - 10, t), 2.3, 2.3); fill(`rgba(255,232,172,${a * Math.sin(Math.PI * t) ** 0.5})`); } };
  return {
    noland({ s, now }) {
      // 从高处看：地一块块分给各支派，都亮了；米白的光没有一块，他们走到中间帐幕跟前，光照着他们
      const k = ramp(s, 0.2, 4.4), q = ramp(s, 3.4, 6.4); J.day(0.2); M.earth(-60, '#22323a', PALE, 0.2); const c = ['#5e6a3a', '#6a5a34', '#3f6650', '#54603c', '#6a6440', '#466a5a']; for (let n = 0; n < 15; n++) { const col = n % 5, row = Math.floor(n / 5); if (row === 1 && col === 2) continue; const x = 20 + col * 90, y = 44 + row * 92, p = ramp(k * 14, n, n + 1); quad([[x - 40, y + 36], [x - 38, y - 34], [x + 39, y - 36], [x + 41, y + 35]], '#2a3a3e', PALE, 0.3, 1); if (p > 0) fade(p, () => { quad([[x - 40, y + 36], [x - 38, y - 34], [x + 39, y - 36], [x + 41, y + 35]], c[n % 6], SAND, 0.9, 1.2); for (let m = 1; m < 5; m++) seg(x - 38 + m * 16, y - 33, x - 40 + m * 16, y + 34, SAND, 0.25, 1); O.home(x - 6, y + 18, 0.4, { lit: 0.8 }); hands([[x + 22, y + 20, 5], [x + 30, y + 26, 4]], now); }); } for (const e of [-1, 1]) for (let r = 0; r < 3; r++) quad([[200 + e * 240 - 40, 80 + r * 92], [200 + e * 240 - 40, 8 + r * 92], [200 + e * 240 + 40, 8 + r * 92], [200 + e * 240 + 40, 80 + r * 92]], c[(r + 2) % 6], SAND, 0.7, 1.2); if (q > 0) glow(200, 130, 90, 0.8 * q, GOLD); J.tabernacle(204, 148, 0.36, now, { fence: 0, glow: 0.3 + 0.6 * q }); for (let n = 0; n < 7; n++) { const a = n / 7 * 6.283; one(lerp(-30 - n * 14, 200 + Math.cos(a) * 34, q), lerp(262 - n * 3, 158 + Math.sin(a) * 9, q), PRIEST, 4.8, 1, now); }
    },
    share({ s, now }) {
      // 坛边的席子上，一样一样放到祭司面前：一盘肉、一袋粮食、一罐酒、一罐油、一堆羊毛
      field(now, { gy: 146, k: 0.4 }); J.tabernacle(70, 172, 0.7, now, { fence: 0, glow: 0.6 }); J.stoneAltar(306, 184, 0.8, now, { fire: 1 }); O.mat(200, 232, 130, 17); const it = [[96, (x, y) => W.roast(x, y, 0.9)], [152, (x, y) => J.sack(x, y, 1.05)], [200, (x, y) => J.jar(x, y, 42)], [244, (x, y) => O.pot(x, y, 34)], [298, (x, y) => fleece(x, y, 1.05)]]; it.forEach(([x, f], n) => { const p = ramp(s, 0.4 + n * 1.1, 1.8 + n * 1.1); if (p > 0) fade(p, () => f(lerp(420, x, p), 232 - Math.sin(Math.PI * p) * 24)); }); one(120, 202, PRIEST, 7.6, 1, now); one(146, 206, PRIEST, 6, 1, now); hands([[352, 226, 6.6], [368, 240, 5.4]], now);
    },
    equal({ s, now }) {
      // 一个利未人离开远处的小城，沿路上山；山上的席前空着一个位置，他坐下，面前的饼和别人的一样多
      const k = ramp(s, 0.2, 4.8), q = ramp(s, 5, 6.2); field(now, { gy: 140, k: 0.42 }); J.town(24, 188, 0.55, now, 0.7); W.mesa(236, 120, 320, 260, 330, '#2f5040'); glow(250, 74, 150, 0.5, GOLD); J.tabernacle(250, 136, 0.62, now, { fence: 0, glow: 0.8 }); J.stoneAltar(334, 142, 0.46, now, { fire: 1 }); O.mat(248, 206, 104, 13); for (let n = 0; n < 5; n++) { const x = 176 + n * 36, on = n === 0 ? q : 1; if (n) one(x, 180, PRIEST, 6.2, 1, now); if (on > 0) for (let m = 0; m < 3; m++) fade(on, () => { ell(x + (m - 1) * 8, 206 - (m === 1 ? 5 : 0), 6.6, 3.6); fill('#d0a060'); ink('255,232,180', 1, 1); }); } const P = bend([[34, 206], [60, 240], [110, 246], [140, 206], [176, 180]]); M.prints(P, 1, SAND, 0.9, 0.06); const [x, y] = P(k); one(x, y, PRIEST, 6.4, 1, now);
    },
    fire({ s, now }) {
      // 远处两排石柱当中一堆大火，外族的光围着；近处一大一小两点光停住，掉头，走回亮着灯的家
      const k = ramp(s, 1.4, 6.4); J.day(0.12); J.ridge(140, 50, { seed: 5 }); M.earth(142, '#2c2a36', SAND, 0.4); glow(320, 130, 130, 0.5, '255,140,70'); for (const [x, y, z] of [[270, 168, 0.8], [290, 158, 0.6], [350, 158, 0.6], [372, 168, 0.8]]) J.stele(x, y, z, 1); J.stoneAltar(320, 178, 0.95, now, { fire: 1.5, smoke: 0.8 }); hands([[286, 184, 5.4, FOE], [304, 190, 5, FOE], [338, 190, 5.4, FOE], [356, 184, 5, FOE]], now); O.home(48, 222, 1.05, { lit: 0.4 + 0.6 * k }); glow(48, 206, 90, 0.5 * k, GOLD); const x = s < 1.4 ? lerp(190, 218, ramp(s, 0, 1.2)) : lerp(218, 104, k); M.prints((t) => [lerp(222, x + 12, t), 244], ramp(k, 0.02, 0.1), LAMP, 0.9, 0.12); one(x, 230, LAMP, 7, 1, now); one(x - 15, 236, LAMP, 4, 1, now);
    },
    omens({ s, now }) {
      // 夜里一座暗棚子，地上摆着几样东西：一把箭、一碗油、一个小坑、笼着的鸟；一样一样暗下去、收走，只剩空地
      const k = ramp(s, 1.8, 7) * 5; sky(0.7); J.ridge(140, 40, { seed: 12 }); M.earth(142, '#26222e', MUD, 0.5); glow(200, 180, 160, 0.4 * (1 - ramp(k, 3, 5)), '210,90,90'); M.longTent(196, 192, 2.1, 0.3); const o = (n, f) => { const a = 1 - ramp(k, n, n + 0.8); if (a > 0) fade(a, f); }; o(0, () => { for (let n = 0; n < 5; n++) at(80 + n * 5, 236, -0.35 + n * 0.17, () => { seg(0, 0, 0, -46, WOOD, 1, 1.8); shape([[-3.4, -45], [0, -56], [3.4, -45]]); g.closePath(); fill('#a8a0b8'); for (const e of [-1, 1]) seg(0, -4, e * 4, 3, '230,214,200', 1, 1.4); }); }); o(1, () => { O.bowl(154, 226, 0.62, 1, '#4a3a1c'); for (let n = 0; n < 3; n++) { ell(146 + n * 8, 211 + (n % 2) * 2, 3.4, 1.3); fill('#e0b44c'); } }); o(2, () => { ell(222, 236, 25, 8); fill('#0a0810'); ink(MUD, 1, 1.6); for (let n = 0; n < 9; n++) S.stone(222 + Math.cos(n * 0.7) * 31, 240 + Math.sin(n * 0.7) * 10, 5, n); }); o(3, () => { for (const [x, y] of [[292, 226], [334, 244], [268, 246]]) O.dove(x, y, 0.62, x > 320 ? -1 : 1, now, 'dark'); }); o(4, () => hands([[118, 204, 7, FOE], [262, 200, 5.4, FOE], [284, 206, 6.4, FOE]], now)); hands([[24, 246, 6], [42, 254, 5]], now); one(376, 250, LAMP, 6, 1, now);
    },
    whole({ s, now }) {
      // 左边一群红光抬头跟着乱飞的鸟；右边蓝白的一群不看，朝着一道稳稳的光走，光越走越亮
      const k = ramp(s, 0.4, 6); field(now, { gy: 150, k: 0.36 }); J.ground(196, '#2f4a3a'); for (let n = 0; n < 7; n++) { const w = now * (0.7 + RND[n] * 0.5) + n * 2; O.bird(70 + Math.cos(w) * 66 - 60 * k, 78 + Math.sin(w * 1.4) * 34, 0.5, now * 6 + n); } M.mass(40 - 100 * k, 222, 70, 20, 16, { r: 4.6, c: FOE, seed: 3, now }); W.beam(350, 220, now, 0.35 + 0.65 * k, 34); glow(350, 210, 110, 0.35 + 0.5 * k, GOLD); M.mass(lerp(196, 322, k), 226, 44, 15, 18, { r: 4.8, seed: 9, now }); M.prints((t) => [lerp(170, lerp(180, 280, k), t), 246], 1, GOLD, 0.9 * k, 0.12);
    },
    like({ s, now }) {
      // 摩西拿着杖站在弟兄前头；人群里一点普通的光被上面来的光照着，一点点变成和他一样的金色，走了出来
      const k = ramp(s, 1.4, 5); M.plains(now, { k: 0.22 }); M.moses(96, 208, 1.5); for (let n = 0; n < 24; n++) { const x = 200 + (n % 8) * 24 + (Math.floor(n / 8) % 2) * 10, y = 214 + Math.floor(n / 8) * 17; if (n === 11) continue; one(x, y, LAMP, 5.2, 1, now); } const x = lerp(272, 150, ramp(s, 4, 7)), y = lerp(231, 212, ramp(s, 4, 7)); W.beam(x, y, now, k, 22); glow(x, y, 54, 0.8 * k, GOLD); light(x, y, lerp(5.2, 9, k), k > 0.55 ? '255,214,130' : k > 0.25 ? '255,236,190' : LAMP, 1);
    },
    horeb({ s, now }) {
      // 从前：山上大火和密云，声音像一串串光点压下来；山脚的人群往后退，远远站住，只有摩西留在原地
      const k = ramp(s, 1.6, 5.4); sky(0.6); M.X.sinai(200, 176, 330, 150, now, { cloud: 0.9, fire: 1, smoke: 0.9, bolts: 0.5, warm: 0.7 }); M.earth(176, '#33282e', SAND, 0.5); for (let n = 0; n < 34; n++) { const t = (now * 0.24 + RND[n]) % 1; ell(200 + (RND[n + 40] - 0.5) * 320 * t, lerp(60, 196, t), 2.2, 2.2); fill(`rgba(255,226,158,${0.9 * Math.sin(Math.PI * t) * (1 - 0.6 * k)})`); } M.mass(200, lerp(204, 250, k), lerp(100, 210, k), lerp(14, 10, k), 40, { r: lerp(4, 4.8, k), seed: 6, now }); M.moses(200, 202, 1.2); M.recall(s, now);
    },
    words({ s, now }) {
      // 话从上面一点点落进那点金光里；再从他那里一样一样分给每一个人；边上一个背过身的，光照到他身上停住
      const a = ramp(s, 0.2, 1.4), k = ramp(s, 2.6, 6.4); M.plains(now, { k: 0.18 }); glow(200, -10, 160, 0.7, GOLD); rays(200, 150, now, a); glow(200, 150, 70, 0.4 + 0.5 * a, GOLD); light(200, 150, 9.6, '255,214,130', 1); const Q = []; for (let n = 0; n < 15; n++) Q.push([24 + (n % 8) * 50 + (n > 7 ? 25 : 0), n > 7 ? 246 : 218]); Q.forEach(([x, y], n) => { const p = ramp(k * 15, n * 0.8, n * 0.8 + 2.4); if (p > 0) M.words(200, 154, x, y - 6, now, '255,226,158', p * 0.85, 9, 5); one(x, y, p > 0.9 && n !== 7 ? '255,240,206' : LAMP, 5.4, 1, now); }); const z = ramp(s, 5.8, 7.2); if (z > 0) W.beam(374, 218, now, z, 16);
    },
    false({ s, now }) {
      // 一个人站在高石头上对众人说话，上面没有光；话都从他自己那里来，是暗红的；他的光灭了，剩一个圈
      const k = ramp(s, 0.2, 2.4), z = ramp(s, 4.6, 6); field(now, { gy: 150, k: 0.3 }); W.level(200, 204, 150, 1); if (z < 1) one(200, 166, FOE, 9, 1 - z, now); if (z > 0) M.gone(200, 166, 9, z); for (let n = 0; n < 16; n++) { const x = 30 + (n % 8) * 49, y = n > 7 ? 250 : 226; if (z < 1 && n % 2 === 0) M.words(200, 170, x, y - 6, now, FOE, k * (1 - z), 9, 6); one(x + (n > 7 ? 10 : 0), y, LAMP, 5.4, lerp(0.6, 1, z), now); } J.stele(330, 188, 0.7, 1);
    },
    dry({ s, now }) {
      // 他指着天说会下雨；一天天过去，太阳照旧，田还是裂的，罐子还是空的；众人不再看他，转身去干活
      const d = (Math.min(3.999, ramp(s, 0, 6) * 4)) % 1, e = s >= 6 ? 0.55 : d, k = ramp(s, 5, 7.4); J.day(0.55); J.sun(lerp(40, 360, e), 90 - Math.sin(Math.PI * e) * 54, 13, now); J.ridge(140, 40, { seed: 8 }); M.earth(142, '#6a5236', SAND, 0.6); for (let n = 0; n < 26; n++) { const x = L + ((n * 97) % (R - L)), y = 160 + ((n * 41) % 100); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y + 5); g.lineTo(x + 30, y - 2); g.moveTo(x + 16, y + 5); g.lineTo(x + 20, y + 16); ink('44,32,26', 0.9, 1.7); } for (const x of [150, 188, 226]) { O.pot(x, 214, 30); ell(x, 185, 5, 1.8); fill('#140f14'); } one(74, 206, FOE, 8, lerp(1, 0.45, k), now); for (let n = 0; n < 18; n++) { const t = (now * 0.12 + n / 18) % 1, x = 74 + t * 190, y = 200 - Math.sin(t * 2.2) * 110; const q = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1; ell(x, y, 2.2, 2.2); fill(`rgba(${FOE},${q * (1 - 0.75 * k) * 0.9})`); } for (let n = 0; n < 9; n++) one(lerp(112 + (n % 5) * 22, 250 + (n % 5) * 34, k), 234 + (n > 4 ? 14 : 0), LAMP, 5.6, 1, now); if (k > 0) J.spring(372, 196, 0.7, now, k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
