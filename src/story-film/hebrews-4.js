// 《希伯来书》第 4 章的画面：安息之地的门还开着；上帝的话比两面开刃的剑锋利；大祭司懂得人的软弱，可以放胆到宝座前。
// 安息之地照第 3 章（heb3 的 rest）；约书亚 天蓝，大卫 金光带一条窄金额带。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, HOLY, RED, RND, SOIL, WARM, scatter } from './hebrews-1.js';
import { heb3 } from './hebrews-3.js';

/** 第 5–7 章也用：jar 敞口陶罐，lyre 里拉琴，sword 双刃短剑（剑尖朝下），plough 木犁，table 摆着饼的矮桌 */
export const heb4 = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K, H = heb3(K), { poly } = H;
  /** 陶罐，底在 (x, y)，高 h；full 里面有多少光，lid 盖着石头 */
  const jar = (x, y, h, { full = 0, lid = 0, c = '#6a4636', fc = '255,222,150' } = {}) => at(x, y, 0, () => { const w = h * 0.42, D = () => { g.beginPath(); g.moveTo(-w * 0.45, 0); g.bezierCurveTo(-w * 1.5, -h * 0.34, -w * 1.1, -h * 0.76, -w * 0.62, -h); g.lineTo(w * 0.62, -h); g.bezierCurveTo(w * 1.1, -h * 0.76, w * 1.5, -h * 0.34, w * 0.45, 0); g.closePath(); }; D(); fill(c); if (full > 0.01) { g.save(); D(); g.clip(); const q = g.createLinearGradient(0, 0, 0, -h * full); q.addColorStop(0, `rgba(${fc},0.95)`); q.addColorStop(1, `rgba(${fc},0.6)`); g.fillStyle = q; g.fillRect(-w * 2, -h * full, w * 4, h * full + 2); g.restore(); } D(); ink(CLAY, 1, 1.8); for (const v of [0.68, 0.74]) seg(-w * 0.98, -h * v, w * 0.98, -h * v, CLAY, 0.6, 1.1); ell(0, -h, w * 0.66, w * 0.17); fill('#1a1018'); ink(CLAY, 1, 1.8); if (lid) poly([[-w * 0.95, -h + 2], [-w * 0.8, -h - w * 0.3], [w * 0.1, -h - w * 0.42], [w * 0.9, -h - w * 0.2], [w * 0.95, -h + 3]], '#4a4a66', LAMP, 1, 1.6); });
  /** 里拉琴，底在 (x, y) */
  const lyre = (x, y, k, now, play = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-15, -12); g.quadraticCurveTo(-26, -32, -16, -52); ink(CLAY, 1, 4.4); g.beginPath(); g.moveTo(15, -12); g.quadraticCurveTo(28, -34, 20, -62); ink(CLAY, 1, 4.4); seg(-22, -50, 26, -62, CLAY, 1, 4.4); for (let n = 0; n < 8; n++) { const e = -10 + n * 2.9, b = Math.sin(now * 22 + n * 2) * play; g.beginPath(); g.moveTo(e, -6); g.quadraticCurveTo(e + 1 + b, -30, e * 1.35, -55 - n * 0.7); ink('255,240,204', 1, 0.9); } poly([[-19, -14], [19, -14], [22, 2], [14, 9], [-14, 9], [-22, 2]], '#6a4636', CLAY, 1, 1.6); });
  /** 两面开刃的短剑，剑尖在 (x, y)，朝下 */
  const sword = (x, y, k, a = 1) => at(x, y, 0, () => H.fade(a, () => { g.scale(k, k); H.haze(0, -50, 70, 0.8); path([[0, 0], [-10, -20], [-8, -46], [-10, -70], [10, -70], [8, -46], [10, -20]]); g.closePath(); fill('#a9b8dc'); ink('255,255,255', 1, 1.6); path([[0, -4], [8, -21], [6, -46], [8, -70], [0, -70]]); g.closePath(); fill('#74849f'); seg(0, -4, 0, -70, '255,255,255', 0.9, 1); g.beginPath(); g.moveTo(-12, -70); g.quadraticCurveTo(0, -82, 12, -70); g.closePath(); fill('#6a4a30'); ink(CLAY, 1, 1.3); H.box(-4, -98, 8, 21, '#d8cba8', CLAY, 1, 1.2); for (let n = 0; n < 3; n++) seg(-4, -93 + n * 5.5, 4, -93 + n * 5.5, CLAY, 0.9, 1); ell(0, -104, 8.5, 7.5); fill('#6a4a30'); ink(CLAY, 1, 1.3); }));
  /** 木犁，犁头在 (x, y) */
  const plough = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-30, -4], [-12, -3], [4, 3]]); ink(CLAY, 1, 5); path([[-24, -4], [-34, -22], [-40, -40]]); ink(CLAY, 1, 3.6); seg(-47, -40, -33, -41, CLAY, 1, 3); path([[-16, -4], [2, -26], [34, -34], [62, -36]]); ink(CLAY, 1, 4); });
  return { ...H, jar, lyre, sword, plough };
};

export const BEATS = [
  { at: '免得你们当中有人被看作没有赶上', set: 'late', dur: 7.5, p: {} },
  { at: '可是那些话他们听见了，却没有益处', set: 'jars', dur: 7.5, p: {} },
  { at: '我们这些信了的人，才进入那安息', set: 'enter', dur: 7.5, p: {} },
  { at: '从创造世界的时候就已经完成了', set: 'six', dur: 8.5, p: {} },
  { at: '第七天，上帝歇了', set: 'seventh', dur: 7.5, p: {} },
  { at: '所以还留着让一些人进去的余地', set: 'room', dur: 7.5, p: {} },
  { at: '他借着大卫', set: 'david', dur: 7.5, p: {} },
  { at: '当年约书亚', set: 'joshua', dur: 8, p: {} },
  { at: '像安息日那样', set: 'sabbath', dur: 7.5, p: {} },
  { at: '也放下自己的工作歇下来', set: 'laid', dur: 7.5, p: {} },
  { at: '我们要努力进入那安息', set: 'climb', dur: 7.5, p: {} },
  { at: '比任何两面开刃的剑都锋利', set: 'blade', dur: 7, p: {} },
  { at: '它能一直刺到最里面', set: 'split', dur: 7.5, p: {} },
  { at: '没有一样东西能在他面前藏起来', set: 'bare', dur: 7.5, p: {} },
  { at: '他已经穿过诸天', set: 'heavens', dur: 7.5, p: {} },
  { at: '并不是不懂我们的软弱', set: 'storm', dur: 7.5, p: {} },
  { at: '放胆来到施恩典的宝座前', set: 'throne', dur: 7.5, p: {} },
  { at: '帮助来得正是时候', set: 'help', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOLK = scatter(12, 50, 350, 226, 260, 53, 30);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky, water } = K, H = heb4(K), { P, S, C, T, land, son, high, fall, folk, walk, home, seat, bad, haze, box, poly, fade, rest, sun, river, tents, jar, lyre, sword, plough, skiff, rod } = H;
  /** 山口：两边是山，中间望见安息之地 */
  const pass = (now, a = 1) => { sky(0.6); haze(200, 120, 220, 0.9 * a); rest(96, 304, 172, now, a); S.earth(172, SOIL, CLAY, 0.4); for (const e of [-1, 1]) poly([[200 + e * 78, 204], [200 + e * 84, 140], [200 + e * 108, 84], [200 + e * 150, 40], [200 + e * 210, 14], [200 + e * 640, -20], [200 + e * 640, 204]], '#1a2444', PALE, 0.8, 1.7); };
  return {
    late({ s, now }) {
      // 山口开着，里面是亮的；一队人走过去了，最后一点光落在后头，坐在路边不动
      const k = ramp(s, 0, 6.6); pass(now); const F = (t) => [200 + Math.sin(t * 6) * 40 * (1 - t), lerp(286, 176, t)]; for (let n = 0; n < 26; n++) { const [a, b] = F(n / 26), z = lerp(1, 0.4, n / 26); ell(a, b, 20 * z, 6 * z); fill('rgba(240,196,140,0.16)'); } for (let n = 8; n >= 0; n--) { const t = 0.42 + k * 0.7 - n * 0.05; if (t > 1) continue; const [x, y] = F(t), z = lerp(1.2, 0.6, t); folk([[x + ((n * 7) % 5 - 2) * 5 * z, y - 6 * z - walk(now + n), n]], now, 0.3 + 0.6 * t, 6.6 * z); } S.rock(330, 250, 60, 13, '#4a4a66'); folk([[lerp(262, 284, ramp(s, 0, 2)), 250, 3]], now, 0, 7, 1 - 0.45 * k);
    },
    jars({ s, now }) {
      // 同样的话像光一样落下来：左边的罐子敞着口，慢慢装满；右边的罐子口上压着石头，光都弹走了
      const k = ramp(s, 0.6, 6); land(226, { clear: 0.8, hill: 0.6 }); high(200, 0, 180, 0.9); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) fall(200 + e * 60 + m * 8, 20, 200 + e * 92 + (m - 1) * 10, e < 0 ? 116 : 108, now, { n: 9, ph: m * 0.3, sp: 0.3, w: 3 }); haze(108, 176, 130, 0.8 * k); jar(108, 240, 116, { full: 0.92 * k }); jar(292, 240, 116, { lid: 1 }); for (let n = 0; n < 12; n++) { const t = (now * 0.6 + n / 12) % 1, e = n % 2 ? 1 : -1; ell(292 + e * (12 + t * 62), 106 - Math.sin(Math.PI * t) * 22 + t * t * 120, 2, 2); fill(`rgba(${WARM},${0.9 * (1 - t)})`); } for (const [x, z] of [[-60, 70], [-150, 84], [490, 74], [580, 88]]) jar(x, 236, z, { full: x < 0 ? 0.9 * k : 0, lid: x > 0 });
    },
    enter({ s, now }) {
      // 走进来了：在安息之地里面看，提着灯的人从左边的山口进来，走到屋前坐下，金光在那里等
      const k = ramp(s, 0.2, 5.6); sky(0.5); K.dawn(0.6); hills(170, L, R, 0.7); S.earth(186, '#2f5a48', '196,226,150', 0.8); poly([[L, 190], [L, 20], [-60, 40], [10, 96], [38, 150], [44, 190]], '#1a2444', PALE, 0.9, 1.7); for (const [x, y, z] of [[250, 196, 0.95], [352, 200, 0.9], [480, 196, 0.9], [610, 200, 0.95], [740, 196, 0.9]]) home(x, y, z, 1); palm(180, 204, 70, 1); palm(416, 206, 64, 1); palm(560, 206, 70, 1); for (let n = 0; n < 60; n++) P.wheat(70 + n * 13, 272 + (n % 3) * 8, 24, now, 1); son(296, 212, 13, now); for (let n = 0; n < 7; n++) { const q = cl(k * 1.35 - n * 0.055), X = [270, 240, 322, 214, 344, 188, 164][n], Y = [238, 226, 238, 240, 226, 230, 244][n]; folk([[lerp(-70, X, q), lerp(214, Y, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0), n]], now, 0.3 + 0.6 * q, 7); }
    },
    six({ s, now }) {
      // 一天做一样：先有光，再有天空和水，地和草木，日月，鱼和鸟，最后是牛羊和人
      const q = (n) => ramp(s, 0.1 + n * 1.05, 0.9 + n * 1.05); g.fillStyle = '#04050c'; g.fillRect(L, -400, R - L, 1100); high(200, 40, 300, q(0)); fade(q(1), () => { sky(0.7); high(200, 20, 220, 0.8); water(0, 9, 0.02, 176); }); fade(q(2), () => { poly([[L, 210], [L, 176], [-120, 158], [10, 170], [130, 176], [206, 206], [180, 240], [120, 300], [L, 300]], '#2f5a48', '196,226,150', 1, 1.6); palm(40, 196, 64, 1); palm(108, 204, 50, 1); palm(-90, 190, 60, 1); for (let n = 0; n < 24; n++) P.wheat(-300 + n * 17, 226 + (n % 3) * 9, 16, now, 1); }); fade(q(3), () => { haze(326, 46, 90, 0.8); ell(326, 46, 23, 23); fill('rgba(255,214,140,1)'); K.at(118, 98, 0, () => { g.scale(0.62, 0.62); moon(0, 0, 0.95); }); }); fade(q(4), () => { for (let n = 0; n < 5; n++) { const x = 246 + n * 30 + Math.sin(now + n) * 6, y = 204 + (n % 3) * 20; ell(x, y, 9, 3.4); fill('rgba(214,230,255,0.95)'); path([[x - 8, y], [x - 15, y - 5], [x - 15, y + 5]]); g.closePath(); fill('rgba(214,230,255,0.95)'); } for (let n = 0; n < 5; n++) { const x = [236, 262, 254, 296, 318][n], y = [132, 112, 148, 126, 104][n], f = Math.sin(now * 6 + n) * 5; path([[x - 10, y - f], [x, y], [x + 10, y - f]]); ink(LAMP, 1, 2); } }); fade(q(5), () => { T.ox(66, 240, 0.8, 0); S.sheep(18, 256, 0.8, 0, 1); folk([[126, 232, 1], [142, 238, 2]], now, 0.9, 6); });
    },
    seventh({ s, now }) {
      // 什么都有了，都安静下来：鸟落在树下，牛羊卧着，水面平了；高处的光盖住整片地，不再动工
      const k = ramp(s, 0.4, 5); sky(0.8); K.dawn(0.4 * (1 - k)); haze(200, 120, 420, 0.75 * k, HOLY); high(200, 20, 220, 0.6 + 0.4 * k); water(0, 9, 0.004, 186); haze(270, 220, 120, 0.7 * k, HOLY); poly([[L, 210], [L, 176], [-120, 158], [10, 170], [130, 176], [206, 206], [180, 240], [120, 300], [L, 300]], '#2f5a48', '196,226,150', 1, 1.6); palm(40, 196, 64, 1); palm(108, 204, 50, 1); palm(-90, 190, 60, 1); T.ox(66, lerp(240, 246, k), 0.8, 0); S.sheep(16, 258, 0.8, 0, 1); S.sheep(-40, 244, 0.8, 0, 1); folk([[126, 232, 1], [142, 238, 2]], now, 0.9, 6); for (let n = 0; n < 5; n++) { const x = lerp(200 + n * 40, 74 + n * 17, k), y = lerp(80 + (n % 2) * 14, 206 + (n % 2) * 6, k), f = Math.sin(now * 6 + n) * 5 * (1 - k); path([[x - 8, y - f - 1], [x, y + 2 * k], [x + 8, y - f - 1]]); ink(LAMP, 1, 2); } haze(200, 230, 300, 0.4 * k);
    },
    room({ s, now }) {
      // 安息之地里一张长席，摆着饼和灯，一个个位子都空着；镜头往左，门外才来了几个人
      const k = ramp(s, 1.4, 6); g.fillStyle = '#1c1a30'; g.fillRect(L, -400, R - L, 700); for (let r = 0; r < 18; r++) for (let n = 0; n < 40; n++) seg(L + n * 32 + (r % 2) * 16, r * 13 - 12, L + n * 32 + (r % 2) * 16, r * 13 + 1, CLAY, 0.1, 0.8); S.earth(206, '#33293a', CLAY, 0.7); haze(230, 180, 240, 0.8, '244,176,96'); box(16, 92, 62, 114, '#0c1226', CLAY, 1, 2); box(8, 80, 78, 12, '#6a4a3a', CLAY, 1, 1.4); for (const x of [140, 250, 360, 480, 620]) { poly([[x - 16, 110], [x + 16, 110], [x + 13, 116], [x - 13, 116]], '#5a4030', CLAY, 1, 1.1); P.lamp(x, 110, 0.8, now, 1); } poly([[110, 246], [128, 218], [640, 218], [660, 246]], '#7a4238', CLAY, 1, 1.6); for (let n = 0; n < 9; n++) { P.loaf(158 + n * 54, 236, 0.9); P.bowl(184 + n * 54, 242, 10, '122,40,60', 0.8); } for (let n = 0; n < 9; n++) poly([[134 + n * 54, 268], [140 + n * 54, 256], [174 + n * 54, 256], [180 + n * 54, 268]], '#3f5a78', LAMP, 0.9, 1.2); [[157, 252, 0], [211, 252, 0.16]].forEach(([x, y, d], n) => { const q = cl((k - d) / 0.8); folk([[lerp(44, x, q), lerp(190, y, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0), n]], now, 0.4 + 0.5 * q, 7); }); light(40, 180, 5, LAMP, 0.9 * (1 - k * 0.3));
    },
    david({ s, now }) {
      // 天快亮，大卫在屋顶上弹琴；琴声像光粒一样飘出去，越过许多年，飘到远处一间间屋子上，灯亮了
      const k = ramp(s, 0.4, 6); sky(1 - 0.5 * k); K.dawn(0.6 * k); hills(196, L, R, 0.7); S.earth(212, SOIL, CLAY, 0.6); box(-60, 146, 206, 130, '#2a2440', CLAY, 1, 1.8); for (let r = 0; r < 9; r++) for (let n = 0; n < 9; n++) seg(-52 + n * 23 + (r % 2) * 11, 150 + r * 13, -52 + n * 23 + (r % 2) * 11, 163 + r * 13, CLAY, 0.16, 0.8); box(-68, 138, 222, 10, '#4a4258', CLAY, 1, 1.6); lyre(112, 128, 1.1, now); light(58, 116, 12, GOLD, 1); haze(58, 116, 80, 0.6); g.beginPath(); g.moveTo(47, 110); g.quadraticCurveTo(58, 105, 69, 110); ink('255,226,158', 1, 2.4); [[236, 222, 0.7], [330, 214, 0.62], [286, 254, 0.8], [376, 256, 0.8], [480, 222, 0.7], [590, 250, 0.8], [700, 222, 0.7]].forEach(([x, y, z], n) => { const q = ramp(k, 0.3 + n * 0.09, 0.5 + n * 0.09); home(x, y, z, 0.08 + 0.92 * q); fall(130, 76, x, y - 30 * z, now, { n: 11, k: cl(k * 1.4 - n * 0.06), ph: n * 0.13, sp: 0.16, w: 8 }); });
    },
    joshua({ s, now }) {
      // 约书亚带百姓过河，进了那块地，盖了屋；可是山背后还有更亮的地方，天光从那里升起来
      const k = ramp(s, 0, 4), b = ramp(s, 3.6, 7); sky(1 - 0.4 * b); high(270, 96, 230, b); for (let n = 0; n < 15; n++) { const t = Math.PI * (1 + (n + 0.5) / 15); seg(270 + Math.cos(t) * 60, 124 + Math.sin(t) * 60, 270 + Math.cos(t) * lerp(62, 170, b), 124 + Math.sin(t) * lerp(62, 170, b), HOLY, 0.6 * b, 1.6); } poly([[L, 190], [-160, 130], [0, 146], [120, 112], [230, 92], [320, 108], [440, 130], [620, 108], [R, 150], [R, 190]], '#22385a', b > 0.4 ? HOLY : PALE, 0.9, 1.7); S.earth(188, '#2f5a48', '196,226,150', 0.8); [[240, 208, 0.7], [320, 202, 0.62], [380, 214, 0.7], [500, 206, 0.7], [620, 212, 0.7]].forEach(([x, y, z], n) => fade(ramp(s, 2 + n * 0.3, 3 + n * 0.3), () => home(x, y, z, 0.8))); palm(176, 206, 46, 1); g.beginPath(); g.moveTo(92, 189); g.bezierCurveTo(60, 206, 96, 226, 40, 320); g.lineTo(130, 320); g.bezierCurveTo(140, 226, 86, 206, 104, 189); g.closePath(); fill('#24508c'); ink(LAMP, 0.8, 1.3); for (let n = 0; n < 6; n++) seg(80 + (n % 2) * 8, 208 + n * 14, 100 + (n % 2) * 8, 208 + n * 14, LAMP, 0.6, 1.1); for (let n = 12; n >= 0; n--) { const q = cl(k * 1.5 - n * 0.045), x = lerp(-70 - n * 6, n ? 160 + (n % 6) * 38 : 232, q), y = lerp(232, 236 + (n % 3) * 11, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0); if (n) light(x, y, 5.6, LAMP, 1); else { haze(x, y, 60, 0.6, '120,186,255'); light(x, 226, 8.4, '120,186,255', 1); } }
    },
    sabbath({ s, now }) {
      // 傍晚，一家人放下活：织机停了，磨停了，桌上点起灯，摆两个饼，大家围过来
      const k = ramp(s, 0.4, 4.6); g.fillStyle = '#1c1a30'; g.fillRect(L, -400, R - L, 700); for (let r = 0; r < 18; r++) for (let n = 0; n < 40; n++) seg(L + n * 32 + (r % 2) * 16, r * 13 - 12, L + n * 32 + (r % 2) * 16, r * 13 + 1, CLAY, 0.1, 0.8); S.earth(222, '#33293a', CLAY, 0.7); haze(200, 160, 260, 0.35 + 0.6 * k, '244,176,96'); box(172, 52, 56, 46, '#3a4a7a', CLAY, 1, 1.8); haze(200, 76, 40, 0.8 * (1 - k)); ell(200, lerp(68, 92, k), 9, 9); g.save(); g.beginPath(); g.rect(173, 53, 54, 44); g.clip(); ell(200, lerp(66, 108, k), 9, 9); fill('rgba(255,190,110,1)'); g.restore(); for (const x of [40, 104]) seg(x, 110, x, 222, CLAY, 1, 4); seg(34, 112, 110, 112, CLAY, 1, 4.4); for (let n = 0; n < 11; n++) seg(46 + n * 5.2, 114, 46 + n * 5.2, 206, '232,222,206', 0.8, 0.9); box(45, 114, 55, 34, '#7a4238', CLAY, 1, 1); for (let n = 0; n < 11; n++) { ell(46 + n * 5.2, 209, 2.3, 3); fill('#8a6a4a'); } P.table(222, 214, 150, 34); P.loaf(192, 208, 1.3); P.loaf(232, 208, 1.3); P.lamp(276, 211, 1, now, k); [[150, 200, 60, 180], [172, 246, 128, 236], [222, 256, 330, 240], [276, 248, 372, 200], [314, 206, 388, 236]].forEach(([x, y, a, b], n) => folk([[lerp(a, x, k), lerp(b, y, k), n]], now, 0.2 + 0.7 * k, 7)); jar(-80, 226, 70); jar(-160, 226, 84); jar(480, 226, 76); jar(570, 226, 60);
    },
    laid({ s, now }) {
      // 田里，犁停在垄上，牛解了套去吃草，镰刀和麦捆放在一边；干活的人走到树下歇着
      const k = ramp(s, 0.6, 5.4); sky(0.8); K.dawn(0.45); hills(170, L, R, 0.7); S.earth(188, '#3a2c28', CLAY, 0.6); for (let n = 0; n < 7; n++) seg(L, 200 + n * 13, R, 200 + n * 13, '96,66,50', 1, 3); palm(330, 214, 90, 1); palm(376, 218, 76, 1); plough(176, 242, 1.25); T.ox(lerp(292, 56, k), 226 - 6 * k, 1.05, k > 0 && k < 1 ? now * 4 : 0, { flip: 1 }); for (const [x, y] of [[-60, 240], [-120, 226], [470, 230], [540, 244]]) { for (let n = 0; n < 9; n++) seg(x + (n - 4) * 2, y, x + (n - 4) * 4.4, y - 40, '238,196,104', 1, 1.6); seg(x - 9, y - 18, x + 9, y - 18, CLAY, 1, 3); } [[116, 214, 296, 240], [122, 246, 326, 246], [214, 252, 356, 238]].forEach(([a, b, x, y], n) => { const q = cl(k * 1.2 - n * 0.08); folk([[lerp(a, x, q), lerp(b, y, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0), n]], now, 0.8 * q, 7.4); }); haze(326, 230, 110, 0.6 * k);
    },
    climb({ s, now }) {
      // 一条陡路盘上山，山顶亮着；大家使劲往上走，一个滑了一下，旁边的停下来等他，再一起走
      const k = ramp(s, 0, 7), F = (t) => { const u = cl(t); return [200 + Math.sin(u * 9.4 + 3.6) * lerp(130, 12, u), lerp(276, 90, u)]; }; sky(0.7); high(200, 50, 190, 1); hills(214, L, R, 0.7); poly([[L, 300], [-160, 270], [-20, 236], [60, 170], [120, 112], [170, 84], [232, 84], [290, 126], [350, 190], [430, 244], [560, 276], [R, 300]], '#26304e', PALE, 0.9, 1.7); rest(150, 254, 88, now, 1, 0.8); const p = []; for (let t = 0; t <= 1.001; t += 0.02) p.push(F(t)); path(p); ink(CLAY, 0.7, 13); path(p); ink('74,64,82', 1, 10); for (let n = 0; n < 9; n++) { let t = k * 0.72 + 0.26 - n * 0.045, dx = 0, dy = 0; if (n === 4 || n === 5) { const w = ramp(s, 2, 2.6) * (1 - ramp(s, 4, 5)); if (n === 5) { dy = 16 * w; dx = -8 * w; } } const [x, y] = F(t); if (t < 1) folk([[x + dx, y - 7 + dy - walk(now + n), n]], now, 0.3 + 0.6 * t, 6); if (n === 5) for (let m = 0; m < 4; m++) { const q = ramp(s, 2.1 + m * 0.1, 4); if (q > 0 && q < 1) S.rock(x + 10 + m * 9, y + 10 + q * 60, 7, 6); } }
    },
    blade({ s, now }) {
      // 摊开的书卷上，字一行行亮起来；那些亮光聚成一把两面开刃的剑，立在书卷上方
      const k = ramp(s, 0.2, 3), b = ramp(s, 2.6, 5.4); land(232, { hill: 0.5 }); haze(200, 150, 220, 0.6 + 0.4 * b); P.scroll(200, 216, 240, 64, 1, 1); for (let n = 0; n < 60; n++) { const t = cl(b * 1.7 - RND[n] * 0.7), x0 = 96 + RND[n + 60] * 208, y0 = 196 + RND[n + 120] * 44, x1 = 200 + (RND[n + 180] - 0.5) * 14, y1 = 60 + RND[n + 240] * 96; if (t >= 1) continue; ell(lerp(x0, x1, t), lerp(y0, y1, t), 2, 2); fill(`rgba(${WARM},${k})`); } sword(200, 170, 1.25, ramp(b, 0.5, 1));
    },
    split({ s, now }) {
      // 剑落下来，一块看着完整的石头从中间分开；里面一层层都露出来，亮的和暗的分在两边
      const k = ramp(s, 0.8, 2.6), b = ramp(s, 2.4, 5.4), d = 44 * b; land(236, { hill: 0.4, clear: 0.8 }); haze(200, 180, 180, 0.7 * b); for (const e of [-1, 1]) { const X = (v) => 200 + e * (v + d); poly([[X(0), 238], [X(0), 118], [X(44), 124], [X(82), 156], [X(98), 200], [X(90), 238]], '#4a4a66', LAMP, 1, 1.9); for (let n = 0; n < 5; n++) seg(X(30 + n * 14), 150 + n * 12, X(38 + n * 12), 220, LAMP, 0.3, 1); if (b > 0.02) { const w = 26 * b; poly([[X(0), 238], [X(-w * 0.8), 234], [X(-w * 1.1), 200], [X(-w * 0.7), 166], [X(-w), 136], [X(0), 118]], e < 0 ? '#ffe2a0' : '#1c2648', e < 0 ? GOLD : PALE, 1, 1.5); for (let m = 0; m < 7; m++) { g.beginPath(); g.moveTo(X(0), 226 - m * 15); g.quadraticCurveTo(X(-w * 0.5), 220 - m * 15 + (m % 2) * 7, X(-w * 0.85), 222 - m * 13); ink(e < 0 ? '150,96,40' : PALE, 0.7, 1.2); }  }
      }
      sword(200, lerp(96, 232, k), 1.2, 1);
    },
    bare({ s, now }) {
      // 几间关着门的黑屋子；高处的光一照，墙像薄布一样透了，里面的东西全看得见：粮、罐、藏起来的银子，和缩在角落的人
      const k = ramp(s, 0.8, 5); land(226, { hill: 0.5 }); high(200, 0, 260, 0.2 + 0.9 * k); [[78, 0], [200, 1], [322, 2], [-60, 0], [-190, 1], [460, 2], [590, 0], [720, 1]].forEach(([x, t]) => { box(x - 50, 138, 100, 88, '#1a1220', CLAY, 1, 1.6); fade(k, () => { haze(x, 186, 80, 0.8); if (t === 0) { jar(x - 26, 224, 38, {}); jar(x + 2, 224, 30, {}); for (let n = 0; n < 7; n++) seg(x + 22 + n * 2, 224, x + 18 + n * 3.2, 188, '238,196,104', 1, 1.5); } else if (t === 1) { for (let n = 0; n < 10; n++) { ell(x - 26 + (n % 5) * 8, 221 - Math.floor(n / 5) * 5, 5, 2.4); fill('#c9d4ee'); ink('255,255,255', 1, 0.8); } jar(x + 24, 224, 30); } else { P.table(x - 14, 196, 44, 28); P.loaf(x - 14, 191, 0.8); } }); light(x + 34, 204, 6, t === 1 ? RED : LAMP, 0.15 + 0.85 * k); fade(1 - 0.92 * k, () => { box(x - 50, 138, 100, 88, '#2a2440', CLAY, 1, 1.6); box(x - 14, 176, 28, 50, '#0c1226', CLAY, 1, 1.4); for (let r = 0; r < 6; r++) for (let n = 0; n < 5; n++) seg(x - 44 + n * 20 + (r % 2) * 9, 140 + r * 14, x - 44 + n * 20 + (r % 2) * 9, 153 + r * 14, CLAY, 0.2, 0.8); }); box(x - 56, 128, 112, 11, '#4a4258', CLAY, 1, 1.6); });
    },
    heavens({ s, now }) {
      // 金光从地上往上升，穿过一层又一层的天：云层、星层、再上去的光；每穿过一层就开一个口，光从口子落到地上
      const k = ramp(s, 0.2, 6.2), y = lerp(222, 30, k); g.fillStyle = '#0a0f22'; g.fillRect(L, -400, R - L, 1100); high(200, -10, 260, 0.4 + 0.6 * k); [[170, '#1a2850', 10], [116, '#263a6c', 14], [62, '#3a5088', 12]].forEach(([h, c, w], i) => { const o = 34 * ramp(k, (222 - h) / 192 - 0.1, (222 - h) / 192 + 0.12); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200 + e * o, h); for (let x = 0; x <= 640; x += 16) g.lineTo(200 + e * (o + x), h - Math.abs(Math.sin(x * 0.045 + i + now * 0.2)) * w); g.lineTo(200 + e * 700, h + 30); for (let x = 640; x >= 0; x -= 16) g.lineTo(200 + e * (o + x), h + 22 + Math.sin(x * 0.03 + i) * 5); g.closePath(); fill(c); ink(i === 2 ? HOLY : LAMP, 0.8, 1.5); if (i === 1) for (let n = 0; n < 24; n++) { ell(200 + e * (o + 16 + n * 25), h + 8 + (n % 3) * 4, 1.6, 1.6); fill('rgba(255,250,236,0.95)'); } } }); S.earth(228, SOIL, CLAY, 0.8); home(50, 240, 0.8, 0.8); home(350, 240, 0.8, 0.8, 1); home(-90, 240, 0.8, 0.7); home(490, 240, 0.8, 0.7); folk([[150, 250, 1], [178, 258, 2], [222, 256, 3], [252, 248, 4]], now, k, 6.4); fall(200, y + 20, 200, 236, now, { n: 14, a: k, w: 4 }); son(200, y, 13, now);
    },
    storm({ s, now }) {
      // 风浪里一只小船，船上的人快撑不住；他的船就在旁边，同样的浪、同样的雨也打在他身上；两只船靠在一起
      const k = ramp(s, 1, 5.4); sky(0.4); S.cloud(110, 40, 130, 34, now, 0.1, 1, 34, 3); S.cloud(310, 34, 130, 34, now, 0.1, 1, 34, 40); S.cloud(-120, 40, 130, 34, now, 0.1, 1, 34, 50); S.cloud(540, 40, 150, 34, now, 0.1, 1, 34, 70); for (let n = 0; n < 90; n++) { const t = (now * 0.9 + RND[n]) % 1, x = L + RND[n + 90] * 1240 - t * 30, y = lerp(60, 230, t); seg(x, y, x - 6, y + 15, LAMP, 0.5, 1.1); } const W = (x, i) => 190 + i * 22 + Math.sin(x * 0.03 + now * 1.4 + i * 1.7) * 11 + Math.sin(x * 0.071 - now + i) * 4; const wave = (i, c) => { g.beginPath(); g.moveTo(L, 400); for (let x = L; x <= R; x += 8) g.lineTo(x, W(x, i)); g.lineTo(R, 400); g.closePath(); fill(c); ink(LAMP, 0.8, 1.4); }; wave(0, '#1b3560'); const a = 130, b = lerp(330, 236, k); for (const [x, me] of [[a, 0], [b, 1]]) { const y = W(x, 1); at(x, y, (W(x + 20, 1) - W(x - 20, 1)) / 40, () => { skiff(0, 0, 1.05, 0, 0); if (me) son(4, -28, 11, now, 1, 0.7); else folk([[-2, -24, 1]], now, 0.8 * k, 7.6, 0.5 + 0.5 * k); }); } wave(1.4, '#24508c'); wave(2.8, '#1d3f70');
    },
    throne({ s, now }) {
      // 高台上的宝座，门大开着；众人本来远远站着，现在一个接一个踏上台阶走近，金光坐在宝座旁边迎着
      const k = ramp(s, 0.4, 6); g.fillStyle = '#1c1a30'; g.fillRect(L, -400, R - L, 1100); haze(200, 110, 300, 0.6 + 0.4 * k, HOLY); high(222, 70, 150, 1); for (const x of [-250, -110, 20, 380, 510, 650]) { box(x - 11, -400, 22, 620, '#3a3450', CLAY, 0.9, 1.5); box(x - 16, 204, 32, 14, '#4a4258', CLAY, 0.9, 1.4); } S.earth(218, '#33293a', CLAY, 0.7); for (let n = 0; n < 7; n++) box(200 - (150 - n * 13), 236 - n * 12, 2 * (150 - n * 13), 12, n % 2 ? '#3b4a78' : '#33406a', '255,240,212', 0.7, 1.1); seat(222, 160, 0.95, 1); son(140, 142, 12, now); [[60, 262, 158, 176], [100, 256, 186, 188], [146, 264, 214, 200], [252, 262, 246, 186], [300, 256, 270, 200], [340, 262, 180, 212]].forEach(([a, b, x, y], n) => { const q = cl(k * 1.4 - n * 0.07); folk([[lerp(a, x, q), lerp(b, y, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0), n]], now, 0.9 * q, 7); });
    },
    help({ s, now }) {
      // 夜路上，一点光的灯快灭了，前面是断掉的桥；这时候光落下来，灯亮了，木板一块块接上，他走了过去
      const k = ramp(s, 0.6, 2.4), b = ramp(s, 1.8, 4.2), w = ramp(s, 3.8, 7); sky(0.7); hills(180, L, R, 0.6); high(200, -10, 200, 0.3 + 0.7 * k); for (const e of [-1, 1]) poly([[200 + e * 72, 206], [200 + e * 82, 240], [200 + e * 66, 320], [200 + e * 660, 320], [200 + e * 660, 200], [200 + e * 200, 202]], '#2a2f4c', PALE, 0.9, 1.7); for (let n = 0; n < 9; n++) { const q = ramp(b, n * 0.08, n * 0.08 + 0.34); fade(q, () => box(124 + n * 17, lerp(150, 201, q), 16, 7, '#6a4a30', CLAY, 1, 1.2)); } for (let m = 0; m < 3; m++) fall(180 + m * 20, 10, 128 + m * 72, 190, now, { n: 12, a: k, ph: m * 0.3 }); home(344, 204, 0.95, 0.4 + 0.6 * k, 1); home(500, 202, 0.9, 0.7, 1); const x = lerp(84, 300, w), y = 188 - walk(now, w > 0 && w < 1 ? 1 : 0); folk([[x, y, 1]], now, 0.9 * k, 7.6, 0.4 + 0.6 * k); P.lamp(x + 20, y + 10, 0.8, now, 0.08 + 0.92 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
