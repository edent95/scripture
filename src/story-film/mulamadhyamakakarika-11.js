// 《中论颂》第 11 品的画面：找不到最早的那一端。零件与光色照第 1 品（mula）。
// 出生 = 刚冒出来的稻苗，老死 = 枯黄、倒下去的稻子（照全书「种子和芽」的说法）；轮回 = 绕着湖、翻过一座又一座山的脚印和光。
import { GOLD, JADE, L, LAMP, OCHRE, PALE, R, RND, TAU, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '没有起点，也没有终点', set: 'back', dur: 8, p: {} },
  { at: '既没有开头，也没有末尾', set: 'lake', dur: 8, p: {} },
  { at: '哪里会有中间', set: 'middle', dur: 8, p: {} },
  { at: '不死的东西也会出生', set: 'birth', dur: 8, p: {} },
  { at: '那老死就没有原因了', set: 'death', dur: 7, p: {} },
  { at: '正在出生的同时就在死', set: 'once', dur: 7, p: {} },
  { at: '人们为什么还要铺展出', set: 'vines', dur: 8, p: {} },
  { at: '被标示的东西和标记', set: 'pairs', dur: 8, p: {} },
  { at: '一切东西都没有最早的一端', set: 'chain', dur: 9, p: {} },
];

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, soil, grain, rice, plain, road, feet, who, ask, stand, smoke, vine } = M;
  const { veil, hills, flood, glow, enthroned, tree } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]];
  /** 连着根和种子的一棵稻子 */
  const plant = (x, y, k, st, o = {}) => { M.roots(x, y + 20 * k, k, 1); grain(x, y + 20 * k, 1.3 * k, { fade: 0.5 }); seg(x, y + 20 * k, x, y, o.dry ? '190,160,104' : JADE, 1, 2.4 * k); rice(x, y, k, st, o); };
  /** 路边的一块大石头 */
  const marker = (x, y, k = 1) => M.boulder(x, y, 0.92 * k);
  const scenes = {
    // 佛的话；一条来路翻过一座又一座山，山后面还有更早的光走过来
    back: (t) => {
      sky(1); hills(120); flood('#1a2438', 122); const u = t(0.1, 0.95);
      const P = [[214, 262, 17], [150, 236, 13], [214, 208, 10], [284, 186, 7.5], [236, 166, 5.4], [190, 150, 3.6], [218, 136, 2.2], [240, 124, 1.2]];
      for (const [y, c] of [[136, '#1c283c'], [158, '#1f2c3c'], [184, '#22303c'], [216, '#26343a']]) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, y + Math.sin(x * 0.013 + y) * 7); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); K.fill(c); K.ink(PALE, 0.4, 0.9); }
      const at0 = (q) => { const f = cl(q) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), v = f - i, e = v * v * (3 - 2 * v); return [lerp(P[i][0], P[i + 1][0], e), lerp(P[i][1], P[i + 1][1], v), lerp(P[i][2], P[i + 1][2], v)]; };
      const l = [], r = []; for (let q = 0; q <= 1.001; q += 0.02) { const [x, y, w] = at0(q); l.push([x - w * 1.5, y]); r.unshift([x + w * 1.5, y]); } path([[200, 330], ...l, ...r, [252, 330]]); g.closePath(); K.fill('#5a4736'); K.ink(OCHRE, 0.6, 1);
      for (let n = 0; n < 8; n++) { const [x, y, w] = at0(0.04 + n * 0.133); light(x, y - w * 0.3, Math.max(1.6, w * 0.44), LAMP, cl(u * 9 - n)); }
      enthroned(66, 190, 74, 1);
    },
    // 绕着湖走，一圈又一圈，脚印叠着脚印
    lake: (t) => {
      sky(1); hills(140); flood('#26342e', 144); const u = t(0, 1), cx = 200, cy = 218, W = 138, H = 46, rim = (a, d) => { const q = 1 + Math.sin(a * 3 + 0.4) * 0.09 + Math.sin(a * 2 + 2) * 0.07 + Math.sin(a * 5) * 0.03; return [cx + Math.cos(a) * (W + d) * q, cy + Math.sin(a) * (H + d * 0.5) * q]; };
      const loop = (d) => { g.beginPath(); for (let n = 0; n < 48; n++) g.lineTo(...rim(n / 48 * TAU, d)); g.closePath(); };
      loop(24); K.fill('#5a4736'); K.ink(OCHRE, 0.6, 1); g.save(); loop(-14); K.fill('#16305a'); K.ink(PALE, 0.8, 1.1); g.clip(); for (let n = 0; n < 11; n++) { const y = cy - 38 + n * 8, x = cx + Math.sin(n * 2.3) * 60 + Math.sin(T.now * 0.4 + n) * 6, w = 16 + RND[n] * 26; seg(x - w, y, x + w, y, PALE, 0.35, 0.8); } g.restore();
      for (let n = 0; n < 7; n++) { const [x, y] = rim(2.2 + n * 0.17, -14); M.reedy(x, y, n % 2 ? 1 : -1, 24, '#2f6a4a'); }
      const turns = 0.12 + u * 2.6; for (let n = 0; n < turns * 25; n++) { const a = -n / 25 * TAU + 1.2, z = Math.floor(n / 25), e = (n % 2 ? 2.5 : -2.5) + z * 7 - 8, [X, Y] = rim(a, 5 + e), [X1, Y1] = rim(a - 0.05, 5 + e); at(X, Y, Math.atan2(Y1 - Y, X1 - X), () => { ell(0, 0, 4, 2); K.fill('rgba(34,24,20,0.85)'); ell(4.6, 0, 1.8, 2); K.fill('rgba(34,24,20,0.85)'); }); }
      for (const [x, y, k] of [[-60, 190, 0.8], [460, 196, 0.85], [-220, 210, 1], [600, 214, 1], [372, 158, 0.42], [30, 158, 0.42]]) tree(x, y, k);
      const [X, Y] = rim(-turns * TAU + 1.2, 5); who(X, Y - 5, 1, 5.6);
    },
    // 三块路石：头一块、末一块找不到了，中间那一块也不成其为中间
    middle: (t) => {
      plain(170, '#22302e'); for (const [x, k] of sides) tree(x, 182, k); road(230, 24); const a = t(0.12, 0.36), b = t(0.34, 0.58), c = t(0.66, 0.95);
      faint(a, () => marker(72, 214, 1.4)); faint(b, () => marker(328, 214, 1.4)); faint(c, () => marker(200, 214, 1.4)); lean(92, 184, 182, 184, 1 - a, 10, 16); lean(308, 184, 218, 184, 1 - b, 10, 16); const u = t(0.02, 0.6); feet(40, lerp(60, 266, u), 236, 0.8); who(lerp(74, 282, u), 230, 1, 5.2);
    },
    // 一片稻子都枯了，只有一棵永远是绿的
    birth: (t) => {
      sky(1); hills(140); moon(lerp(50, 350, t(0, 1)), 60 - 24 * Math.sin(Math.PI * t(0, 1)), 1); soil(206); const u = t(0.05, 0.4), d = t(0.45, 0.72);
      for (let n = 0; n < 26; n++) { const x = -390 + n * 46 + RND[n] * 10; if (Math.abs(x - 200) < 34) continue; const k = 0.66 + RND[n + 40] * 0.14, st = lerp(1.6, 4.8, u), w = (n % 2 ? 1 : -1) * (0.55 + RND[n + 9] * 0.65) * d; veil(1 - d, () => rice(x, 208, k, st)); veil(d, () => rice(x, 208, k, 4.8, { dry: 1, tilt: w })); }
      glow(200, 130, 90, JADE, 0.22 * d); plant(200, 206, 1, lerp(1.4, 4.6, u));
    },
    // 枯掉的稻子站在那里，土里却没有种子
    death: (t) => {
      sky(1); hills(140); soil(196); const k = t(0.25, 0.6);
      for (const x of [-260, -120, 540, 660]) plant(x, 196, 0.8, 8);
      rice(206, 198, 1.2, 4.8, { dry: 1, tilt: 0.42 }); rice(194, 198, 0.9, 4.4, { dry: 1, tilt: -0.75 }); veil(1 - k, () => { M.roots(200, 218, 1.1, 1); grain(200, 220, 1.9); }); if (k > 0.01) { faint(1, () => grain(200, 224, 2.6), k); motes(200, 226, 30, 24, t(0.6, 1), 24); }
    },
    // 同一棵：一半正在冒芽，一半正在枯掉；两边土里都没有种子
    once: (t) => {
      sky(1); hills(140); soil(196); const k = t(0.1, 0.75);
      for (const x of [-260, -120, 540, 660]) plant(x, 196, 0.8, 8);
      rice(204, 198, 1.1, 4.8, { dry: k > 0.25 ? 1 : 0, tilt: 1.0 * k + 0.1 }); rice(194, 198, 1.1, lerp(0.7, 4.2, k), { tilt: -0.1 });
      for (let n = 0; n < 7; n++) { const v = (T.now * 0.16 + n / 7) % 1; ell(226 + n * 11 + Math.sin(v * 6 + n) * 8, 130 + v * 62, 3.4, 1.4, v * 5 + n); K.fill(`rgba(190,160,104,${k * 0.9 * Math.sin(Math.PI * v)})`); }
      veil(t(0.5, 0.85), () => faint(1, () => { grain(160, 226, 2.1); grain(242, 226, 2.1); }, 1));
    },
    // 问的人身边长出藤，越铺越开，把一棵苗和一棵枯稻都缠住了
    vines: (t) => {
      plain(170, '#22302c'); for (const [x, k] of sides) tree(x, 182, k); const u = t(0.05, 0.95); rice(120, 236, 1.05, 2.6); rice(280, 236, 1.05, 4.8, { dry: 1, tilt: 0.3 }); ask(40, 256);
      const V = [[[46, 246], [96, 262], [126, 214], [108, 150]], [[46, 250], [150, 282], [214, 196], [150, 128]], [[60, 256], [220, 284], [250, 176], [300, 130]], [[60, 258], [300, 286], [356, 190], [276, 92]], [[70, 262], [330, 292], [410, 230], [340, 160]]];
      V.forEach((p, n) => vine((q) => { const e = 1 - q, w = Math.sin(q * 17 + n) * 9 * Math.sin(Math.PI * q), B = (d) => e * e * e * p[0][d] + 3 * e * e * q * p[1][d] + 3 * e * q * q * p[2][d] + q * q * q * p[3][d]; return [B(0) + w, B(1) - w * 0.5]; }, cl(u * 1.7 - n * 0.16), { leaf: 13, w: 2.4 }));
    },
    // 三对：种子和稻子；火和认得出火的烟；灯的暖和靠着灯的人
    pairs: (t) => {
      sky(1); hills(166); flood('#2a2826', 172); seg(L, 172, R, 172, OCHRE, 0.6, 1); T.grass(182, 290, 80); for (const [x, k] of sides) tree(x, 182, k); const a = t(0.02, 0.25), b = t(0.3, 0.52), c = t(0.58, 0.82);
      ell(66, 236, 52, 12); K.fill('#4a3428'); K.ink(OCHRE, 0.8, 1); grain(40, 230, 2); rice(92, 236, 0.72, 9); lean(48, 220, 88, 200, a, 9, 16);
      M.logs(200, 240, 1.0); M.fire(200, 234, 0.95); smoke(200, 176, 110, 0.4 + 2 * b); lean(180, 226, 192, 150, b, 9, 14); lean(220, 226, 206, 150, b, 9, -14);
      stand(306, 246, 32, 1, 1.25); M.mat(368, 238, 16); who(368, 226, 1, 5.6); lean(326, 192, 362, 216, c, 9, 10);
    },
    // 稻子从种子来，种子又从稻子来：镜头一直往回走，前面总还有一粒
    chain: (t) => {
      sky(1); dawn(0.28 * t(0.4, 1)); hills(140); soil(206); const u = t(0, 1) * 330; g.save(); g.translate(u, 0);
      for (let n = -8; n < 7; n++) { const x = 60 + n * 150; if (x + u < L - 80 || x + u > R + 80) continue; grain(x, 232, 2.1); rice(x + 74, 208, 0.82, 9); M.roots(x + 74, 210, 0.9, 1); lean(x + 16, 228, x + 64, 212, 1, 8, 4); lean(x + 110, 158, x + 142, 222, 1, 8, -6); } g.restore();
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
