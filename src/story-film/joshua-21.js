// 《约书亚记》第 21 章故事版的画面：利未人的四十八座城和牧场；应许的话一句也没有落空。
// 利未人、祭司 PRIEST 米白；给出城的各支派用自己的颜色；迦勒 CALEB 浅橙。城在哪里只画个大概（按支派撒开），逃城大一点、灯更亮。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CALEB, ELEAZAR, MUD, PRIEST, STONE, TRIBE, WOOD } from './legacy/joshua-1.js';
import { landProps, regionAt } from './legacy/joshua-17.js';
import { speck } from './legacy/joshua-20.js';

const RND = (() => { const r = seeded(2121); return Array.from({ length: 4000 }, () => r()); })();
/** 在某个支派的地里撒 n 座城，彼此隔开；first 是第一座（逃城）的位置 */
const TOWNS = [];
const sow = (name, n, group, first = null) => { let m = 0; if (first) { TOWNS.push({ x: first[0], y: first[1], g: group, big: 1 }); m = 1; } for (let i = 0; i < 1900 && m < n; i++) { const x = 0.08 + RND[(i * 2 + name.length * 37) % 4000] * 0.82, y = RND[(i * 2 + 1 + name.length * 37) % 4000]; if (regionAt(x, y) !== name || [[0.012, 0], [-0.012, 0], [0, 0.012]].some(([a, b]) => regionAt(x + a, y + b) !== name) || TOWNS.some((q) => Math.hypot((q.x - x) * 1.1, q.y - y) < (i < 900 ? 0.055 : 0.034))) continue; TOWNS.push({ x, y, g: group, big: 0 }); m++; } };
sow('judah', 7, 0, [0.46, 0.27]); sow('simeon', 2, 0); sow('benjamin', 4, 0); sow('ephraim', 4, 1, [0.47, 0.535]); sow('dan', 4, 1); sow('manasseh', 2, 1); sow('emanasseh', 2, 2, [0.78, 0.8]); sow('issachar', 4, 2); sow('asher', 4, 2); sow('naphtali', 3, 2, [0.56, 0.9]); sow('zebulun', 4, 3); sow('reuben', 4, 3, [0.8, 0.31]); sow('gad', 4, 3, [0.8, 0.54]);
export const BEATS = [
  { at: '利未人（专管会幕里的事）没有分到地', set: 'come', dur: 7, p: {} },
  { at: '要给我们城居住', set: 'need', dur: 6.5, p: {} },
  { at: '从自己的产业里拿出一些城和牧场', set: 'give', dur: 7, p: {} },
  { at: '利未人分成四批', set: 'four', dur: 7.5, p: {} },
  { at: '第一个签是亚伦子孙的', set: 'aaron', dur: 7, p: {} },
  { at: '早已给了迦勒', set: 'hebron', dur: 7.5, p: {} },
  { at: '哥辖其余的家族分到十座', set: 'kohath', dur: 7, p: {} },
  { at: '革顺的子孙分到十三座', set: 'gershon', dur: 7, p: {} },
  { at: '米拉利的子孙分到十二座', set: 'merari', dur: 7, p: {} },
  { at: '利未人的城一共四十八座', set: 'all48', dur: 7, p: {} },
  { at: '每一座城的四周都有它的牧场', set: 'pasture', dur: 7, p: {} },
  { at: '向他们的祖先起过誓', set: 'sworn', dur: 7, p: {} },
  { at: '使他们四围得了安宁', set: 'rest', dur: 7, p: {} },
  { at: '没有一句落空，全都成了', set: 'words', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, light } = K, J = landProps(K), { T, above, city, day, elder, fade, haze, highland, joshua, knoll, mob, motes, one, prints, priest, quad, shape, sheep, terrain, spear, sun } = J, dot = speck(K);
  const HIGH = { az: 'S', l: [0.08, 1.0], d: [-0.02, 1.04], top: 112, amp: 32, c: 0.7 };
  /** 一批城在整片地上一座座亮 */
  const light4 = (now, view, group, k, lit, seen = () => 0) => { const P = terrain(now, view, { lit, houses: 0 }), D = TOWNS.map((t, i) => ({ ...t, i, p: P(t.x, t.y, 0.01) })).sort((a, b) => a.p[2] - b.p[2]); let m = 0; const own = new Map(TOWNS.filter((t) => t.g === group).sort((a, b) => b.big - a.big).map((t) => [t.x + ',' + t.y, m++])); D.forEach((t) => { const o = own.get(t.x + ',' + t.y), v = o === undefined ? seen(t.g) : cl(k * m - o); if (v <= 0) return; const [X, Y, q] = t.p; haze(X, Y - 5 * q, 34 * q + 8, 20 * q + 5, v * (t.big ? 1.5 : 1), t.big ? GOLD : PRIEST); dot(X, Y, q, v, PRIEST, now, (t.big ? 1.3 : 0.9) * (group === 9 ? 0.62 : 1), t.i); }); return P; };
  return {
    come({ s, now }) {
      // 米白的一队人带着包袱和羊走到帐幕前，以利亚撒、约书亚和首领们等在那里
      const t = ramp(s, 0, 4.8); J.shiloh(now, { at: [112, 196], z: 5.4, altar: 0, day: 0.42 }); one(178, 224, ELEAZAR, 7, 1, now); joshua(206, 214, 9, now); for (let n = 0; n < 6; n++) elder(150 + n * 15, 246 + (n % 2) * 9, 5); const x = lerp(520, 268, t); prints((q) => [lerp(620, x - 30, q), 262], 1, PRIEST, 1.1, 0.05); for (let n = 0; n < 12; n++) { priest(x + (n % 4) * 25 + RND[n] * 12, 226 + Math.floor(n / 4) * 17 + RND[n + 12] * 6 - Math.abs(Math.sin(now * 5 + n)) * 2 * (1 - t), n % 4 ? 4.8 : 6); if (n === 5 || n === 10) T.pot(x + (n % 4) * 25 + 14, 262 + (n - 5) * 2, 17); } sheep(x - 30, 274, 0.72, now * 3 * (1 - t), t); sheep(x + 104, 274, 0.72, now * 3 * (1 - t), t);
    },
    need({ s, now }) {
      // 他们身后的羊群没有草地，挤在帐棚边；话飘出去，远处山坡上显出一座城和一圈绿的牧场
      const t = ramp(s, 1.2, 5.4); day(0.4); highland(now, 164, { tops: [84, 104, 88], near: 0 }); haze(262, 170, 150, 60, 1.1 * t, '150,220,150'); fade(0.15 + 0.85 * t, () => { shape([[176, 190], [206, 166, 250, 172], [300, 158, 330, 176], [372, 180, 366, 204], [400, 226, 330, 226], [292, 240, 250, 224], [220, 236, 206, 214], [168, 212, 176, 190]]); g.closePath(); fill('rgba(74,124,82,0.6)'); J.tufts(184, 40, now, 60, '176,224,166'); city(262, 192, 0.4, now, { lit: t, open: t }); }); T.longTent(40, 226, 0.9, 0.7); [[78, 238], [100, 250], [62, 256], [28, 252], [120, 238], [86, 268]].forEach(([x, y], n) => sheep(x, y, 0.66, 1 + n, 0)); for (const [x, y] of [[140, 256], [156, 244], [152, 268], [172, 258]]) priest(x, y, 5.4); motes(170, 246, 10, 90, -0.95, -0.3, now, ramp(s, 0.2, 1.4), { n: 26, flow: 0.15, c: PRIEST });
    },
    give({ s, now }) {
      // 近看一座城：原来住的人带着东西从城门走出来，往右边自己的村子去；米白的人赶着羊从左边走进去，城和草地的光从橙金换成米白
      const t = ramp(s, 0, 4), u = ramp(s, 2.6, 6.4), [gx, gy] = J.gateOf(196, 188, 0.72); day(0.44); highland(now, 150, { tops: [70, 92, 78], near: 0 }); haze(196, 160, 150, 60, 1.2 * (1 - u), TRIBE.judah); haze(196, 160, 150, 60, 1.2 * u, PRIEST); J.hamlet(352, 206, 0.8, now, 0.4 + 0.6 * t, 3); haze(352, 200, 60, 30, t, TRIBE.judah); city(196, 188, 0.72, now, { lit: 1, open: 1, windows: u > 0.5 ? ['255,248,232'] : [TRIBE.judah] }); for (let n = 0; n < 9; n++) { const q = cl(t * 1.5 - n * 0.055), P = J.curve([gx, gy], [214, 250], [290, 262], [314 + (n % 3) * 24 + RND[n] * 16, 224 + Math.floor(n / 3) * 12 + RND[n + 20] * 9]), [x, y] = P(q); if (q > 0) light(x, y, 4.8, TRIBE.judah, 1); } for (let n = 0; n < 9; n++) { const q = cl(u * 1.4 - n * 0.05), P = J.curve([8 + (n % 3) * 26 + RND[n + 40] * 16, 234 + Math.floor(n / 3) * 13 + RND[n + 60] * 9], [90, 268], [170, 262], [gx - 16 + (n % 5) * 8, gy - 2 + (n % 3) * 5]), [x, y] = P(q); light(x, y, 4.8, PRIEST, 1); } for (const [x, y] of [[-8, 262], [96, 254], [40, 276]]) sheep(x + 40 * u, y, 0.7, u > 0 && u < 1 ? now * 3 : 1, u >= 1 ? 1 : 0);
    },
    four({ s, now }) {
      // 陶罐里跳出四颗白石子，四批米白的人各跟着一颗，各走一个方向
      const n = cl(s / 3.4) * 4, t = ramp(s, 3, 6.8); J.shiloh(now, { at: [104, 190], z: 5, altar: 0, day: 0.44 }); J.lots(200, 236, 1.05); [[52, 254, -1], [138, 276, -0.4], [262, 276, 0.4], [350, 252, 1]].forEach(([x, y, d], i) => { const v = cl(n - i); if (v <= 0) return; const X = lerp(200, x, v), Y = lerp(190, y, v) - Math.sin(Math.PI * v) * 24; haze(X, Y, 40, 24, 1.1, PRIEST); J.stoneOf(X, Y, 1.05, '250,238,216'); mob(x + d * 22 * t, y - 18 + 8 * t, 22, 8, [13, 10, 13, 12][i], PRIEST, { seed: i * 14, r: 3.8, a: 0.4 + 0.6 * v }); });
    },
    aaron({ s, now }) {
      // 南边的山地拉近：犹大、西缅、便雅悯的地里，十三座城一座座亮成米白
      day(0.42); light4(now, { az: 'S', l: [0.06, 0.86], d: [-0.02, 0.52], top: 108, amp: 40, c: 0.9 }, 0, cl(s / 6), { judah: 0.45, simeon: 0.45, benjamin: 0.55 });
    },
    hebron({ s, now }) {
      // 山上的希伯仑：城和贴着城的一圈草地是米白的人和羊；再往外的田和村庄亮成迦勒的浅橙
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 2.4, 5.6); day(0.46); J.far(140, 0.8); J.ground(142, '#2a3c3c', 0.4); shape([[L, 176], [-60, 160, 60, 172], [130, 150, 210, 158], [300, 150, 372, 172], [480, 162, R, 178], [R, 214], [440, 226, 350, 222], [300, 240, 230, 232], [150, 246, 86, 228], [-20, 224, L, 216]]); g.closePath(); fill(`rgba(82,132,86,${0.3 + 0.45 * a})`); J.tufts(168, 56, now, 60, '176,224,166'); haze(200, 176, 130, 50, 0.9 * a, PRIEST); city(200, 188, 0.62, now, { lit: a, open: a }); for (const [x, y, k] of [[40, 194, 0.6], [104, 214, 0.66], [296, 212, 0.66], [350, 192, 0.6], [246, 222, 0.66], [-30, 206, 0.66], [420, 204, 0.66]]) sheep(x, y, k, 1 + x, 0.5 + 0.5 * Math.sin(now * 0.6 + x)); for (const [x, y] of [[150, 214], [170, 220], [258, 214], [110, 206], [294, 204]]) priest(x, y, 4.6, 0.35 + 0.65 * a);
      [[-40, 250, 0.9], [24, 256, 0.9], [94, 270, 1], [214, 274, 1], [330, 266, 1], [400, 252, 0.9], [470, 264, 0.9], [-120, 262, 0.9], [560, 258, 0.9]].forEach(([x, y, k], n) => { const v = ramp(b, n * 0.08, n * 0.08 + 0.3); J.field(x, y, k * 0.86, 0.25 + 0.75 * v); if (n % 2) T.home(x + 40 * k, y - 2, 0.46 * k, { lit: v }); haze(x, y, 56 * k, 22 * k, v, CALEB); light(x - 8, y - 6, 4.6, CALEB, v); }); one(150, 254, CALEB, 7.6, b, now);
    },
    kohath({ s, now }) {
      // 从海上看中段山地：十座城从山顶一路亮到靠海的低处
      day(0.42); light4(now, { az: 'W', l: [0.22, 0.72], d: [0.08, 0.72], top: 116, amp: 44, c: 0.8 }, 1, cl(s / 5.8), { ephraim: 0.5, joshua: 0.5, dan: 0.5, manasseh: 0.45 });
    },
    gershon({ s, now }) {
      // 北边：从河东的高地，隔着湖，一直亮到海边
      day(0.42); light4(now, { az: 'S', l: [0.12, 0.98], d: [0.6, 1.04], top: 116, amp: 44, c: 0.7 }, 2, cl(s / 6), { emanasseh: 0.45, issachar: 0.5, asher: 0.5, naphtali: 0.45 });
    },
    merari({ s, now }) {
      // 从河东看：近处流便和迦得八座，隔着约旦河，西布伦还有四座
      day(0.42); light4(now, { az: 'E', l: [0.12, 0.88], d: [0.04, 0.78], top: 112, amp: 44, c: 0.9 }, 3, cl(s / 5.8), { reuben: 0.5, gad: 0.5, zebulun: 0.6 });
    },
    all48({ s, now }) {
      // 拉到最高：四批城一批接一批亮，整片地上到处是米白的光
      const n = cl(s / 5.6) * 4; day(0.45); light4(now, HIGH, 9, 0, Object.fromEntries(['judah', 'simeon', 'benjamin', 'ephraim', 'joshua', 'dan', 'manasseh', 'emanasseh', 'issachar', 'asher', 'naphtali', 'zebulun', 'reuben', 'gad', 'leshem'].map((k) => [k, 0.24])), (q) => cl(n - q));
    },
    pasture({ s, now }) {
      // 近看一座小城：门开了，牛羊从城里走到四周的草地上散开
      const t = ramp(s, 0, 5.6); day(0.58); J.far(132, 0.8); J.ground(134, '#2f5044', 0.4); J.tufts(150, 136, now, 170, '176,224,166'); city(206, 176, 0.78, now, { lit: 1, open: 1 }); const [gx, gy] = J.gateOf(206, 176, 0.78); [[54, 206, 0.8, 0], [104, 240, 1, 0], [30, 262, 1.1, 1], [176, 268, 1.1, 0], [250, 238, 0.95, 2], [330, 222, 0.85, 0], [366, 262, 1.1, 1], [296, 272, 1.1, 0], [-60, 230, 1, 0], [470, 236, 1, 0]].forEach(([x, y, k, w], n) => { const v = ease(cl(t * 1.5 - (9 - n) * 0.05)), X = lerp(gx, x, v), Y = lerp(gy, y, v), z = k * lerp(0.35, 0.86, v), st = v < 1 ? now * 3 : 0; if (w === 0) sheep(X, Y, z, st + n, v < 1 ? 0 : 0.5 + 0.5 * Math.sin(now * 0.5 + n)); else if (w === 1) J.ox(X, Y, z * 0.62, v < 1 ? now * 3 : 0); else J.goat(X, Y, z, 1, now, v < 1 ? 1 : 0); }); for (const [x, y] of [[140, 222], [222, 214], [300, 244]]) { const v = ramp(t, 0.3, 0.9); priest(lerp(gx, x, v), lerp(gy, y, v), 5.4); }
    },
    sworn({ s, now }) {
      // 左边是从前：帐棚前一点金光，满天星；右边是现在：一片亮着灯的村子和田。光从左边一路传到右边
      const t = ramp(s, 0.4, 5.8); day(0.12 + 0.26 * t); above(60, 0.8, now, -96); J.far(156, 0.7); J.ground(160, '#23323c', 0.4); T.longTent(44, 208, 0.86, 0.8); one(96, 222, GOLD, 7.8, 1, now); for (let n = 0; n < 9; n++) { const v = cl(t * 12 - n); light(116 + n * 13, 236 + Math.sin(n * 1.2) * 8, 3.4, n < 3 ? '255,220,160' : LAMP, v); } [[262, 196, 0.6], [330, 190, 0.6], [398, 198, 0.6], [240, 230, 0.8], [312, 232, 0.86], [384, 236, 0.86], [270, 270, 1], [360, 274, 1], [470, 214, 0.8], [480, 258, 1]].forEach(([x, y, k], n) => { const v = ramp(t, 0.4 + n * 0.05, 0.62 + n * 0.05); J.plot(x, y, k * 0.8, now, v, n % 3 ? GOLD : LAMP, n); light(x - 6, y - 4, 4, LAMP, v); });
    },
    rest({ s, now }) {
      // 傍晚：矛靠到墙上，火生起来，人围坐在屋前；四面山上的暗红都退走了
      const t = ramp(s, 0, 3.8), k = ramp(s, 2.4, 5.6); day(0.34); highland(now, 164, { tops: [84, 104, 88], near: 0 }); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1; J.foe(200 + e * (90 + RND[n] * 130 + 260 * t), 128 + RND[n + 14] * 30, 3.8, 1 - t); } T.home(118, 214, 1, { lit: 0.4 + 0.6 * k }); T.home(296, 212, 1, { lit: 0.4 + 0.6 * k }); T.home(-60, 220, 1, { lit: 1 }); T.home(470, 220, 1, { lit: 1 }); for (let n = 0; n < 5; n++) spear(lerp(190 + n * 12, 172 + n * 9, t), 226 + (n % 2) * 3, 44 + (n * 7) % 9, 1, lerp(0.02, -0.3 + n * 0.05, t), PALE); J.shield(244, 218, 0.8); J.fire(208, 256, 0.35 + 0.6 * k, now); for (const [x, y] of [[150, 250], [176, 264], [246, 270], [262, 246], [120, 262], [300, 258], [184, 240]]) { J.mat(x, y + 7, 18); light(lerp(200, x, 0.3 + 0.7 * t), lerp(230, y, 0.3 + 0.7 * t), 5, LAMP, 1); }
    },
    words({ s, now }) {
      // 一粒粒金光从上面落下来，每一粒落地就成了一样东西：井、屋、葡萄、麦子、羊、灯；没有一粒灭掉
      const n = cl(s / 5.6) * 9; day(0.4); above(200, 1, now); highland(now, 178, { tops: [98, 118, 100], near: 0 }); [[60, 214, 0], [142, 206, 1], [232, 210, 2], [326, 208, 0], [30, 262, 3], [112, 258, 2], [200, 262, 0], [288, 264, 1], [364, 258, 3]].forEach(([x, y, w], i) => { const v = cl(n - i), f = v ** 2, up = ramp(s - (i / 9) * 5.6, 0.55, 1.5); if (v <= 0) return; const Y = lerp(-30, y - 8, f); if (v < 1) for (let m = 1; m < 5; m++) { ell(x, Y - m * 9, 2.4 - m * 0.4, 2.4 - m * 0.4); fill(`rgba(255,226,158,${0.7 - m * 0.15})`); } light(x, Y, 5, GOLD, 1 - 0.7 * up); haze(x, y - 8, 54, 26, 1.2 * up); fade(up, () => { if (w === 0) T.home(x, y, 0.74, { lit: 1 }); else if (w === 1) J.olive(x, y + 6, 1.1, now); else if (w === 2) for (let m = 0; m < 22; m++) { const X = x - 32 + (m % 11) * 6.4 + (m > 10 ? 3 : 0), b = y + (m > 10 ? 6 : 0); seg(X, b, X + 1.5, b - 18, '236,196,110', 0.95, 1.3); ell(X + 2, b - 20, 1.7, 3.8); fill('rgba(244,206,120,1)'); } else { sheep(x, y, 0.9, 1, 0.5); sheep(x + 24, y + 6, 0.8, 2, 0); } }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
