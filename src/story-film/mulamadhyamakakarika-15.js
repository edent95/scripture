// 《中论颂》第 15 品的画面：自性、有和没有。零件与光色照第 1 品（mula）。
// 这一品的说法：河的这边和那边 = 自性和他性；整只的罐子 = 「有」，虚线的罐子 = 「没有」；从两边中间穿过去的路 = 两边都不靠。迦旃延 = 稍大的蓝白光。
import { GOLD, L, LAMP, OCHRE, PALE, R, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '就成了被造出来的东西', set: 'built', dur: 8, p: {} },
  { at: '因为自性本来就不是造出来的', set: 'rock', dur: 7, p: {} },
  { at: '别的东西的自性，才叫他性', set: 'banks', dur: 7.5, p: {} },
  { at: '把存在的东西变了样', set: 'shards', dur: 7, p: {} },
  { at: '只盯着自性和他性', set: 'fog', dur: 7.5, p: {} },
  { at: '佛有一次教导弟子迦旃延', set: 'katya', dur: 7.5, p: {} },
  { at: '它就不会变成不存在', set: 'bud', dur: 8, p: {} },
  { at: '以为东西永远不变', set: 'two', dur: 8, p: {} },
  { at: '所以，聪明的人不该依靠', set: 'way', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky, water, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, plain, rice, feet, who, ask, ans, clod, logs, pot, house, sheaf, waterlily } = M;
  const { veil, hills, flood, glow, enthroned, tree } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  /** 有棱有角的大石头，底在 (x, y) */
  const rock = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-38, 0], [-34, -16], [-20, -34], [-2, -40], [18, -33], [34, -14], [38, 0], [10, 5], [-20, 4]]); g.closePath(); M.fill('#50546a'); K.ink(PALE, 1, 1.2); path([[-2, -40], [-8, -22], [-34, -16], [-8, -22], [2, 4], [-8, -22], [16, -16], [18, -33], [16, -16], [34, -14]]); K.ink(PALE, M.dot ? 0.8 : 0.5, M.dot ? 1.4 : 0.9); });
  const scenes = {
    // 泥、木头、芦苇一样样过去，盖成一间屋子
    built: (t) => {
      plain(190, '#28282a'); trees(198); const u = t(0.15, 0.62), k = t(0.45, 0.9), x = (a) => lerp(a, 214, u), a = 1 - t(0.5, 0.75);
      veil(k, () => house(214, 238, 1.4, [1, 1, 1, 1, 1, 1].map((v, n) => cl(k * 2 - n * 0.15)), k)); veil(a, () => { at(x(60), 236, 0, () => clod(1.7)); at(x(108), 252, 0, () => clod(1.2)); logs(x(214), 250, 1.25); sheaf(x(338), 256, 96, 0.08, '#c8a45c', '150,116,60'); }); who(lerp(24, 92, u), 262, 1, 5.6);
    },
    // 石头离开了地，浮到半空：只剩一圈虚线
    rock: (t) => {
      plain(190, '#26302c'); trees(198); const k = t(0.12, 0.7), y = lerp(236, 128, k); ell(200, 236, 74, 12); K.fill('#17181c'); if (k < 0.99) lean(170, 238, 232, 238, (1 - t(0.1, 0.3)), 8, -6); faint(t(0.35, 0.75), () => rock(200, y, 1.9), 1); motes(200, 160, 60, 60, t(0.55, 1), 30); ans(66, 252); ask(334, 252);
    },
    // 一条河：这边的岸成了虚线，对岸也就不是对岸了
    banks: (t) => {
      sky(1); hills(146); water(0, 7, 0.03, 158); const a = t(0.15, 0.45), b = t(0.5, 0.85);
      const left = () => { path([[L, 196], [20, 190], [92, 196], [118, 216], [104, 300], [L, 300]]); g.closePath(); M.fill('#33423a'); K.ink(M.dot ? '200,224,206' : PALE, 1, M.dot ? 1.8 : 1.2); }, right = () => { path([[R, 196], [380, 190], [308, 196], [282, 216], [296, 300], [R, 300]]); g.closePath(); M.fill('#33423a'); K.ink(M.dot ? '200,224,206' : PALE, 1, M.dot ? 1.8 : 1.2); };
      faint(a, left, 1); faint(b, right, 1); veil(1 - 0.6 * a, () => { tree(46, 212, 0.95); tree(-120, 210, 1); tree(-260, 212, 0.9); }); veil(1 - 0.6 * b, () => { tree(352, 212, 0.95); tree(520, 210, 1); tree(660, 212, 0.9); }); lean(110, 190, 290, 190, 1 - t(0.12, 0.35), 18, 26); for (const [x, y, h] of [[178, 226, 26], [214, 244, 30], [236, 214, 20]]) waterlily(x, y, h, 0.9); who(88, 178, 1, 5.6);
    },
    // 罐子从石头上掉下来碎了：碎片都在，大家却说没有了
    shards: (t) => {
      plain(186, '#2a282c'); trees(194); rock(120, 228, 1.2); const f = t(0.1, 0.3), hit = t(0.28, 0.42), x = lerp(120, 214, f), y = lerp(184, 252, f * f);
      if (hit < 0.02) at(x, y, 0.9 * f, () => pot(0, 0, 66)); else { const P = [[[-14, -8], [2, -14], [16, -4], [8, 8], [-10, 8]], [[-12, 6], [-10, -10], [6, -12], [14, 4]], [[-9, 8], [-14, -4], [0, -12], [12, -6], [10, 8]], [[-8, 5], [-4, -9], [9, -5], [10, 6]], [[-16, 2], [-6, -8], [12, -8], [18, 3], [2, 9]], [[-7, 6], [-9, -4], [5, -8], [9, 5]]]; P.forEach((p, n) => at(214 + (n - 2.5) * 27 * hit, 252 + (n % 2 ? 12 : -4) - Math.sin(Math.PI * hit) * 26, n * 1.1 * hit, () => { g.scale(1.25, 1.25); path(p); g.closePath(); K.fill('#8a5434'); K.ink(GOLD, 1, 1.1); seg(p[0][0] + 4, p[0][1], p[2][0] - 3, p[2][1] + 4, GOLD, 0.6, 0.8); })); }
      const w = t(0.45, 0.65); veil(w, () => faint(1, () => pot(214, 214, 62), 1)); ask(334, 220); who(34, 246, w, 5.4); who(372, 258, w, 5);
    },
    // 低头盯着两只罐子的人；雾合拢过来，后面的莲花光看不清了
    fog: (t) => {
      sky(1); hills(170); flood('#24302c', 176); T.grass(186, 290, 90); trees(184); const k = t(0.1, 0.8); enthroned(284, 176, 100, 1 - 0.5 * k);
      for (let n = 0; n < 34; n++) { const s = RND[n + 5] > 0.5 ? 1 : -1, x = 284 + s * lerp(420, 20 + RND[n] * 210, k) + Math.sin(T.now * 0.3 + n) * 8, y = 104 + RND[n + 40] * 84; ell(x, y, 44 + RND[n + 80] * 34, 11 + RND[n + 90] * 8); K.fill('rgba(128,142,170,0.2)'); }
      pot(76, 250, 52); veil(1, () => faint(1, () => pot(180, 250, 52), 1)); who(128, 250, 1, 6); feet(300, 146, 266, 0.6);
    },
    // 佛在中间，迦旃延坐在前面；一边整只的罐子，一边虚线的罐子，都退开了
    katya: (t) => {
      sky(1); hills(160); flood('#24302c', 166); T.grass(176, 290, 90); trees(174); enthroned(200, 190, 118, 1); const k = t(0.4, 0.92), w = t(0, 0.35); M.mat(200, 256, 18); feet(-10, lerp(-10, 176, w), 272, 0.6); light(lerp(40, 200, w), lerp(276, 242, w * w), 6.6, LAMP, 1);
      pot(lerp(140, 44, k), 246, 62); veil(1 - 0.35 * k, () => faint(1, () => pot(lerp(260, 356, k), 246, 62), 1)); glow(200, 232, 70, GOLD, 0.3 * k); for (const d of [-1, 1]) motes(200 + d * lerp(80, 120, k), 240, 14, 40, k * 0.6, 10);
    },
    // 左边：固定成花苞的，月亮走了一趟也没开；右边：没有花苞，只有虚线。远处平常的荷花照样开
    bud: (t) => {
      sky(1); moon(lerp(60, 340, t(0, 1)), 66 - 24 * Math.sin(Math.PI * t(0, 1)), 1); hills(150); water(0, 7, 0.02, 160); const k = t(0.1, 0.9);
      const bud = (x, y, h) => { ell(x + 26, y + 2, 28, 7); M.fill('#2f6a4a'); K.ink('142,200,170', 0.9, 1.1); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 6, y - h / 2, x, y - h); K.ink('142,200,170', 1, 3.4); for (const d of [-1, 1, 0]) at(x, y - h, d * 0.16, () => { g.beginPath(); g.moveTo(0, 4); g.bezierCurveTo(-20, -8, -12, -40, 0, -52); g.bezierCurveTo(12, -40, 20, -8, 0, 4); g.closePath(); M.fill(d ? '#a85a78' : '#d08aa4'); K.ink('255,214,226', 1, 1.2); }); };
      bud(94, 250, 88); faint(1, () => bud(300, 250, 88), 1); motes(300, 150, 26, 60, k, 24);
      for (const [x, y, h, z, d] of [[196, 190, 22, 0.8, 0.1], [232, 212, 26, 0.95, 0.3], [170, 222, 26, 1, 0.5], [-90, 210, 40, 1.2, 0.2], [-220, 230, 50, 1.5, 0.4], [500, 214, 40, 1.2, 0.3], [640, 230, 50, 1.5, 0.1]]) { g.save(); g.translate(x, 0); g.scale(lerp(0.3, 1, t(d, d + 0.4)), 1); waterlily(0, y, h, z); g.restore(); }
    },
    // 左边：四周的稻子绿了又黄，罐子一直是那只罐子；右边：灯灭了，什么也不剩似的
    two: (t) => {
      plain(180, '#28282a'); const u = t(0.02, 0.45), d = t(0.5, 0.9); for (const [x, y, k] of [[24, 212, 0.5], [52, 206, 0.46], [146, 206, 0.46], [174, 212, 0.5]]) { veil(1 - d, () => rice(x, y, k, lerp(1.5, 9, u))); veil(d, () => rice(x, y, k, 4.8, { dry: 1, tilt: (x < 100 ? -0.8 : 0.8) * d })); } pot(100, 246, 86); glow(100, 206, 66, PALE, 0.22);
      const o = 1 - t(0.45, 0.6); M.lamp(302, 246, 2.3, o); M.smoke(322, 226, 100, t(0.45, 0.62) * (1 - 0.5 * t(0.85, 1))); veil(t(0.55, 0.8), () => M.unlit(323, 230, 46, 1)); for (const x of [-260, -130, 520, 650]) tree(x, 190, 0.85);
    },
    // 路从一座不动的石山和一道断崖中间穿过去，走向天亮的地方
    way: (t) => {
      sky(1); dawn(0.75 * t(0.1, 1)); glow(204, 150, 130, GOLD, 0.45 * t(0.2, 1)); hills(160); flood('#2c3632', 164); T.grass(174, 290, 80);
      const mid = (v) => [204 + Math.sin(v * 5.2 + 0.4) * lerp(26, 5, v), lerp(330, 165, Math.pow(v, 0.8)), lerp(46, 3.5, Math.pow(v, 0.7))], A = [], Z = []; for (let v = 0; v <= 1.001; v += 0.04) { const [x, y, w] = mid(v); A.push([x - w, y]); Z.unshift([x + w, y]); } path([...A, ...Z]); g.closePath(); K.fill('#7a6248'); K.ink(OCHRE, 0.9, 1.2);
      path([[L, 300], [L, 110], [-200, 96], [-60, 104], [20, 96], [66, 128], [92, 168], [112, 206], [104, 300]]); g.closePath(); K.fill('#3e4460'); K.ink(PALE, 0.9, 1.4); for (const [a, b, c, d] of [[20, 96, 30, 150], [30, 150, 14, 210], [66, 128, 70, 190], [-60, 104, -40, 170], [-200, 96, -180, 170], [70, 190, 56, 240], [-120, 130, -110, 220]]) seg(a, b, c, d, PALE, 0.4, 1);
      const lip = [[282, 330], [286, 262], [300, 226], [324, 206], [380, 197], [470, 192], [R, 188]], cliff = (dx, dy, c, a) => { path([...lip.map(([x, y]) => [x + dx, y + dy]), [R + dx, 400], [282 + dx, 400]]); g.closePath(); K.fill(c); K.ink(OCHRE, a, 1.3); };
      cliff(0, 0, '#5a4636', 1); cliff(12, 16, '#46362c', 0.7); cliff(26, 34, '#322822', 0.5); cliff(42, 54, '#1c1a20', 0.35); cliff(60, 76, '#0b0e1a', 0.2); for (let n = 0; n < 9; n++) { const v = (T.now * 0.03 + RND[n]) % 1; ell(392 + n * 46, 282 - v * 14, 40, 5); K.fill(`rgba(150,164,196,${0.14 * Math.sin(Math.PI * v)})`); }
      const u = lerp(0.28, 0.97, t(0.02, 0.92)); for (let v = 0.2, n = 0; v < u - 0.05; v += 0.045, n++) { const [x, y, w] = mid(v), z = w / 26; ell(x + (n % 2 ? 7 : -7) * z, y, 2.6 * z, 4.2 * z); K.fill('rgba(34,24,20,0.85)'); } const [x, y] = mid(u); who(x, y, 1, lerp(7.4, 4, u));
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
