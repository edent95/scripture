// 《但以理书》第 3 章故事版的画面：平原上的金像、乐声一响、热七倍的炉子、火里的第四个人。
// 光的说法和布景从第 1、2 章来：三个同伴 = 淡绿，王 = 紫，控告他们的人 = 红，王手下的兵 = 橙。第四个只画成一团白金色的光，没有样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { FOE, KING, OFF, PAL, RND, SAND, court } from './daniel-1.js';
import { METAL, metals } from './daniel-2.js';

export const BEATS = [
  { at: '造了一座金像', set: 'raise', dur: 7, p: {} },
  { at: '各省所有的官员都召集来', set: 'gather', dur: 7, p: {} },
  { at: '传令官向各族', set: 'music', dur: 7, p: {} },
  { at: '凡是不俯伏敬拜的', set: 'warn', dur: 6, p: { heat: 0.35 } },
  { at: '各种乐器一响', set: 'fall', dur: 7, p: { down: 1 } },
  { at: '向王控告犹大人', set: 'accuse', dur: 6, p: { in: 1 } },
  { at: '然后他们说出三个名字', set: 'three', dur: 6.5, p: { point: 1 } },
  { at: '吩咐人把他们三个带来', set: 'brought', dur: 6, p: { in: 1 } },
  { at: '王再给他们一次机会', set: 'choice', dur: 6.5, p: {} },
  { at: '这件事他们没有必要回答王', set: 'able', dur: 7, p: {} },
  { at: '即使不是这样', set: 'ifnot', dur: 7, p: {} },
  { at: '比平常烧得热七倍', set: 'seven', dur: 7.5, p: { heat: 1 } },
  { at: '最有力气的人', set: 'bind', dur: 7, p: { tie: 1 } },
  { at: '把他们三个拉上去的人', set: 'ramp', dur: 7, p: {} },
  { at: '就落进了烧着火的炉子里', set: 'drop', dur: 5.5, p: {} },
  { at: '王惊奇起来', set: 'rise', dur: 6, p: { up: 1 } },
  { at: '我看见四个人', set: 'walk', dur: 9, p: {} },
  { at: '王走近炉子的门口', set: 'out', dur: 7.5, p: { heat: 0.5 } },
  { at: '头发没有烧焦', set: 'look', dur: 7, p: {} },
  { at: '的上帝是应当称颂的', set: 'praise', dur: 7, p: {} },
  { at: '凡是说话轻慢', set: 'order', dur: 7, p: {} },
  { at: '在巴比伦省得到高升', set: 'up', dur: 6.5, p: {} },
  { at: '写给住在全地', set: 'letters', dur: 7, p: {} },
  { at: '我乐意把它们说出来', set: 'signs', dur: 7, p: {} },
  { at: '世世代代长存', set: 'ages', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { warn: { heat: 0.35 }, fall: { down: 0 }, accuse: { in: 0 }, three: { point: 0 }, brought: { in: 0 }, seven: { heat: 0.15 }, bind: { tie: 0 }, rise: { up: 0 }, out: { heat: 0.5 } });

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, rage, ring, seg, sky } = K;
  const C = court(K), { box, crown, flame, foe, folk, gate, gone, ground, hall, haze, house, king, night, off, pal, rings, shape, shine, tablet, throne, wave } = C, { statue } = metals(K);
  /** 金像：连座子高宽十比一。底在 (x, y)，高 h */
  const idol = (x, y, h, now, { glow = 1, tilt = 0, a = 1 } = {}) => at(x, y, tilt, () => {
    const was = g.globalAlpha; g.globalAlpha = was * a; const w = h * 0.1, f = h * 0.42, b = h - f; if (glow) { haze(0, -h * 0.6, h * 0.55, h * 0.7, glow, '255,206,110'); }
    box(-w * 1.1, -h * 0.05, w * 2.2, h * 0.05, METAL.gold[0], METAL.gold[1], 1, 1.4); box(-w * 0.8, -h * 0.1, w * 1.6, h * 0.05, METAL.gold[0], METAL.gold[1], 1, 1.3); box(-w * 0.5, -b, w, b - h * 0.1, METAL.gold[0], METAL.gold[1], 1, 1.5); for (let v = h * 0.13; v < b; v += h * 0.045) seg(-w * 0.5, -v, w * 0.5, -v, METAL.gold[2], 0.7, 1); for (let v = h * 0.13, m = 0; v < b - 4; v += h * 0.045, m++) seg((m % 2 ? 0.16 : -0.16) * w, -v, (m % 2 ? 0.16 : -0.16) * w, -v - h * 0.045, METAL.gold[2], 0.6, 0.9); box(-w * 0.72, -b - h * 0.018, w * 1.44, h * 0.025, METAL.gold[0], METAL.gold[1], 1, 1.3);
    g.save(); g.translate(0, -b - h * 0.018); g.scale(0.62, 1); statue(0, 0, f / 204, { all: 'gold', now, glow: 0 }); g.restore(); g.globalAlpha = was; });
  const plain = (k = 0.35) => { sky(1 - k * 0.6); dawn(k); hills(188, L, R, 0.8); ground(192, '#1d2140'); };
  /** 大火：一排火舌。lean 往两边让开 */
  const blaze = (x0, x1, y, h, now, a = 1, gap = 17) => { const was = g.globalAlpha; g.globalAlpha = was * a; for (let n = 0, x = x0; x <= x1; x += gap, n++) { const r = RND[n % 300], q = h * (0.62 + r[0] * 0.5) * (0.9 + 0.12 * Math.sin(now * (4 + r[1] * 3) + n)), w = gap * (0.75 + r[2] * 0.4), sw = Math.sin(now * 3 + n * 1.3) * w * 0.35; for (const [k, c] of [[1, 'rgba(206,74,40,0.82)'], [0.7, 'rgba(244,150,62,0.88)'], [0.4, 'rgba(255,232,160,0.92)']]) { shape([[x - w * k, y], [x - w * k * 1.1, y - q * k * 0.5, x + sw * k, y - q * k], [x + w * k * 1.1, y - q * k * 0.5, x + w * k, y]]); g.closePath(); fill(c); } } g.globalAlpha = was; };
  const sparks = (x0, x1, y0, y1, now, n, a = 1) => { for (let m = 0; m < n; m++) { const r = RND[m + 170], q = (now * (0.2 + r[0] * 0.25) + r[1]) % 1; ell(lerp(x0, x1, r[2]) + Math.sin(q * 7 + m) * 9, lerp(y0, y1, q), 1.8 * (1 - q) + 0.5, 1.8 * (1 - q) + 0.5); fill(`rgba(255,206,130,${a * (1 - q)})`); } };
  /** 炉子：砖砌的圆窑，上口能扔东西进去，前面有门。heat 0–1 */
  const kiln = (x, y, k, heat, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -90, lerp(90, 250, heat), lerp(80, 210, heat), 0.5 + heat * 0.8, '244,130,60'); blaze(-22, 22, -124, lerp(22, 118, heat), now, 1, 11); sparks(-26, 26, -140, -260, now, Math.round(6 + heat * 26));
    shape([[-78, 0], [-80, -60, -56, -100], [-44, -120, -32, -130], [32, -130], [44, -120, 56, -100], [80, -60, 78, 0]]); g.closePath(); fill('#5a3428'); g.save(); g.clip(); for (let v = 0, m = 0; v < 132; v += 11, m++) { seg(-84, -v, 84, -v, '232,160,116', 0.45, 0.9); for (let u = -84 + (m % 2) * 11; u < 84; u += 22) seg(u, -v, u, -v - 11, '232,160,116', 0.4, 0.8); } g.restore(); shape([[-78, 0], [-80, -60, -56, -100], [-44, -120, -32, -130], [32, -130], [44, -120, 56, -100], [80, -60, 78, 0]]); g.closePath(); ink('255,200,140', 1, 2); ell(0, -130, 33, 7); fill('#ffb45c'); ink('255,230,170', 1, 1.8); blaze(-20, 20, -128, lerp(14, 84, heat), now + 3, 1, 10);
    const D = () => { g.beginPath(); g.moveTo(-24, 0); g.lineTo(-24, -34); g.arc(0, -34, 24, Math.PI, TAU); g.lineTo(24, 0); g.closePath(); }; g.save(); D(); fill('#7a2416'); D(); g.clip(); blaze(-26, 26, 3, lerp(30, 66, heat), now + 1, 1, 10); g.restore(); D(); ink('255,220,150', 1, 2.6); });
  /** 炉子里面：四面是砖，满地是火 */
  const inside = (now) => { const q = g.createLinearGradient(0, -80, 0, 270); q.addColorStop(0, '#2c1016'); q.addColorStop(0.6, '#6a2418'); q.addColorStop(1, '#b8481e'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); C.bricks(L, R, -90, 290, 0.22, '255,170,110', 34, 15); blaze(L, R, 262, 176, now, 0.55, 30); };
  /** 绑着的人：光外面缠三道绳子 */
  const bound = (x, y, r = 8, tie = 1) => { pal(x, y, 1, r); if (tie > 0.02) for (let n = -1; n <= 1; n++) { g.beginPath(); g.ellipse(x, y + n * r * 0.62, r * 1.45, r * 0.42, 0.18, 0.2, 0.2 + TAU * tie * 0.98); ink('92,60,34', 1, 3.4); g.beginPath(); g.ellipse(x, y + n * r * 0.62, r * 1.45, r * 0.42, 0.18, 0.2, 0.2 + TAU * tie * 0.98); ink('240,208,150', 1, 1.7); } };
  /** 帽子、内袍、裤子：缠头的软帽，长到小腿的宽袍，腰带和流苏边，底下露出扎口的裤脚 */
  const clothes = (x, y, k, a = 1) => at(x, y, 0, () => { g.globalAlpha = a; g.scale(k, k); const c = '#3f6a68', l = PAL; for (const e of [-1, 1]) { shape([[e * 3, 30], [e * 1, 46, e * 5, 58], [e * 13, 58], [e * 19, 44, e * 16, 30]]); g.closePath(); fill(c); ink(l, 1, 1.4); seg(e * 4, 54, e * 14, 54, GOLD, 1, 1.8); for (const q of [7, 11]) seg(e * q, 36, e * (q + 0.5), 51, l, 0.5, 0.8); }
    shape([[-8, -40], [0, -35, 8, -40], [20, -37, 34, -16], [38, -6, 36, 2], [24, 4], [22, -8, 16, -14], [18, 10, 25, 36], [0, 41, -25, 36], [-18, 10, -16, -14], [-22, -8, -24, 4], [-36, 2], [-38, -6, -34, -16], [-20, -37, -8, -40]]); g.closePath(); fill('#4b7a70'); ink(l, 1, 1.6); for (const e of [-1, 1]) { shape([[e * 6, -34], [e * 5, -10, e * 10, 32]]); ink(l, 0.5, 0.9); shape([[e * 12, -28], [e * 11, -6, e * 18, 32]]); ink(l, 0.4, 0.9); seg(e * 24, 0, e * 36, -2, GOLD, 1, 1.6); } shape([[-17, -6], [0, -1, 17, -6]]); ink(GOLD, 1, 3.6); shape([[5, -3], [9, 8, 6, 18]]); ink(GOLD, 1, 2.2); for (let n = -6; n <= 6; n++) seg(n * 3.9, 38 - Math.abs(n) * 0.25, n * 4.1, 43 - Math.abs(n) * 0.25, GOLD, 1, 1.1);
    shape([[-14, -48], [-15, -62, -3, -67], [10, -70, 15, -50]]); g.closePath(); fill(c); ink(l, 1, 1.5); for (const [u, v] of [[-47, 4], [-52, 0], [-57, -3]]) { shape([[-15, u], [0, u + 5, 15, u - 3]]); ink(l, 0.9, v > 0 ? 2.6 : 1.3); } g.globalAlpha = 1; });
  const GROUP = ['150,206,196', '236,158,96', '226,160,190', LAMP, '180,160,226', '222,200,120', '160,190,240'];

  /** 六样乐器：号角、笛子、弦琴、三角琴、大弦琴、双管笛 */
  const TOOL = [
    () => { shape([[-26, 8], [-6, 14, 12, 2], [24, -8, 26, -22], [34, -12, 28, 4], [16, 22, -26, 13]]); g.closePath(); fill('#a88a5c'); ink('255,236,190', 1, 1.6); for (const q of [-10, 4, 16]) seg(q, 9 - Math.max(0, q) * 0.5, q + 2, 15 - Math.max(0, q) * 0.5, '110,76,40', 1, 1.6); },
    () => at(0, 0, -0.4, () => { box(-30, -4, 60, 8, '#b98a4e', '255,236,190', 1, 1.5); for (let n = 0; n < 6; n++) { ell(-14 + n * 7, 0, 1.6, 1.6); fill('#3a2416'); } }),
    () => { shape([[-18, 22], [-24, -8, -18, -28]]); ink(GOLD, 1, 3.4); shape([[18, 22], [26, -8, 20, -30]]); ink(GOLD, 1, 3.4); seg(-24, -25, 26, -29, GOLD, 1, 3.4); box(-20, 10, 40, 16, '#7a4e30', GOLD, 1, 1.6); for (let n = 0; n < 5; n++) seg(-12 + n * 6, 12, -14 + n * 7.4, -26, LAMP, 1, 1); },
    () => { path([[-24, 24], [-20, -28], [24, 20]]); g.closePath(); ink(GOLD, 1, 3.6); for (let n = 1; n < 7; n++) { const q = n / 7; seg(lerp(-23, 24, q), lerp(24, 20, q), lerp(-20.5, 24, q), lerp(-26, 20, q), LAMP, 1, 1); } },
    () => { shape([[-22, 30], [-30, -12, -10, -36]]); ink(GOLD, 1, 5); shape([[-10, -36], [14, -34, 26, -20]]); ink(GOLD, 1, 3.4); shape([[-22, 30], [8, 34, 24, 28]]); ink(GOLD, 1, 5); for (let n = 0; n < 9; n++) seg(-18 + n * 5, 29, lerp(-8, 24, n / 8), lerp(-34, -21, n / 8), LAMP, 1, 1); },
    () => { for (const e of [-1, 1]) at(0, -26, e * 0.24, () => { box(-3, 0, 6, 54, '#b98a4e', '255,236,190', 1, 1.4); for (let n = 0; n < 4; n++) { ell(0, 18 + n * 8, 1.4, 1.4); fill('#3a2416'); } }); ell(0, -27, 5, 4); fill('#7a4e30'); ink(GOLD, 1, 1.2); },
  ];

  return {
    raise({ s, now }) {
      plain(0.3); const k = ramp(s, 0.6, 5.6), t = (1 - k) * 1.42; for (const [x, w, h] of [[-300, 40, 20], [-250, 34, 28], [610, 40, 24], [660, 34, 32]]) house(x, 196, w, h); idol(200, 238, 232, now, { tilt: t, glow: k }); // 大家拉着绳子把像立起来
      const px = 200 + Math.sin(t) * 130, py = 238 - Math.cos(t) * 130, r = 1 - ramp(s, 5.6, 6.8); for (let n = 0; n < 3; n++) { const x = 34 - n * 4, y = 240 + n * 8; if (r > 0) { seg(px, py + n * 6, x + 60, y, SAND, r, 1.5); } for (let m = 0; m < 6; m++) folk(x + 60 - m * 14 - Math.abs(Math.sin(s * 3)) * 3 * r, y, 1, 3.4); } king(66, 200, 1, 8); haze(66, 200, 50, 40, 0.6, KING);
    },
    gather({ s, now }) {
      plain(0.4); idol(200, 206, 200, now); // 各省的官一队一队来，站到像前面
      for (let n = 0; n < 7; n++) { const c = GROUP[n], e = n - 3, k = ramp(s, 0.2 + (n % 4) * 0.5, 4 + (n % 4) * 0.6), x1 = 200 + e * 54, y1 = 230 + (n % 2) * 8, x0 = 200 + e * 190 + Math.sign(e || 1) * 60, y0 = 270 - Math.abs(e) * 10; for (let q = 0; q < 1; q += 0.05) { ell(lerp(x0, x1, q), lerp(y0, y1 + 12, q), 1.5, 1); fill(`rgba(${SAND},0.5)`); } for (let m = 0; m < 11; m++) { const [a, b] = RND[n * 11 + m]; light(lerp(x0, x1, k) + (m % 4 - 1.5) * 11 + a * 4, lerp(y0, y1, k) + Math.floor(m / 4) * 10 + b * 3, 3.3, c, 1); } } king(290, 190, 1, 7.5); haze(290, 190, 46, 40, 0.6, KING);
    },
    music({ s, now }) {
      plain(0.4); for (let n = 0; n < 6; n++) { const x = 74 + (n % 3) * 126, y = 46 + Math.floor(n / 3) * 88, a = ramp(s, 0.2 + n * 0.7, 1.2 + n * 0.7); if (a <= 0) continue; g.globalAlpha = a; haze(x, y, 66, 56, 0.7); for (let m = 0; m < 3; m++) { const q = (now * 0.4 + m / 3 + n * 0.17) % 1; g.beginPath(); g.arc(x, y, 34 + q * 26, -0.9, 0.9); ink(GOLD, 0.9 * (1 - q) * a, 1.5); g.beginPath(); g.arc(x, y, 34 + q * 26, Math.PI - 0.9, Math.PI + 0.9); ink(GOLD, 0.9 * (1 - q) * a, 1.5); } at(x, y, Math.sin(now * 2 + n) * 0.04, () => { g.scale(1, 1); TOOL[n](); }); g.globalAlpha = 1; }
      light(200, 200, 7.5, OFF, 1); wave(200, 200, Math.PI / 2, now, OFF, 1, 4, 54, 1.25); for (let n = 0; n < 33; n++) light(16 + n * 11.6, 240 + (n % 3) * 9, 3, GROUP[n % 7], 1);
    },
    warn({ s, now, p }) {
      plain(0.15); idol(96, 218, 208, now, { glow: 0.7 }); kiln(290, 224, 1, p.heat, now); for (let n = 0; n < 12; n++) { const x = 34 + n * 11.5; light(x, 236 + (n % 2) * 8, 3.4, GROUP[n % 7], 1); ell(x, 244 + (n % 2) * 8, 6, 1.6); fill(`rgba(${GOLD},0.35)`); } const k = ramp(s, 1.4, 4.4); light(lerp(176, 262, k), lerp(238, 216, k) - Math.sin(Math.PI * k) * 26, 4.6, LAMP, 1 - ramp(k, 0.86, 1)); if (k > 0.96) gone(228, 240, 1, 8); g.setLineDash([3, 5]); shape([[176, 238], [220, 176, 264, 214]]); ink(FOE, 1, 2.6); g.setLineDash([]); path([[256, 208], [265, 217], [253, 219]]); ink(FOE, 1, 1.6);
    },
    fall({ s, now, p, B }) {
      plain(0.4); idol(200, 202, 197, now, { glow: 1.1 }); for (let n = 0; n < 5; n++) { const q = (now * 0.28 + n / 5) % 1; for (const e of [-1, 1]) { g.beginPath(); g.ellipse(200, 214, 40 + q * 440, 10 + q * 60, 0, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(GOLD, 0.7 * (1 - q), 1.6); } } // 乐声传到哪里，哪里的人就伏下去
      for (let n = 0; n < 130; n++) { const [a, b] = RND[n], x = -240 + a * 880, v = 216 + b * 46; if (Math.abs(x - 200) < 34 && v < 224) continue; const d = ramp(s, 0.6 + Math.abs(x - 200) / 130, 1.7 + Math.abs(x - 200) / 130), c = GROUP[n % 7]; ell(x, v + 3, lerp(3, 10, d), 1.9); fill(`rgba(${c},${0.25 + d * 0.55})`); light(x + 7 * d * (x > 200 ? -1 : 1), v - 11 * (1 - d), lerp(3.6, 2.8, d), c, 1); if (d < 0.9) seg(x, v - 8 * (1 - d), x, v + 2, c, 0.7 * (1 - d), 1.4); }
    },
    accuse({ s, now, p }) {
      hall(); throne(200, 112, 0.95); king(200, 98, 1, 9.5); haze(200, 98, 110, 90, 0.6, KING); const k = p.in; for (let n = 0; n < 5; n++) foe(lerp(440, 180 + n * 19, k) + (n % 2) * 3, 224 + (n % 2) * 9, 1, 5.6); wave(212, 212, -Math.PI / 2, now, FOE, k, 4, 66, 0.6); const a = ramp(s, 2, 3.6); tablet(312, 108, 1.1, { rows: 4, seed: 9, a, lit: a * 0.6 }); g.setLineDash([3, 5]); seg(256, 212, 304, 152, FOE, 0.9 * a, 1.4); g.setLineDash([]); // 把王的命令又举出来
      at(92, 118, 0, () => { g.globalAlpha = a; haze(0, 0, 54, 50, 0.6); TOOL[2](); g.globalAlpha = 1; });
    },
    three({ s, now, p }) {
      plain(0.4); idol(292, 206, 200, now, { glow: 0.8 }); for (let n = 0; n < 120; n++) { const [a, b] = RND[n], x = -220 + a * 840, v = 212 + b * 52; if (Math.abs(x - 134) < 62 && v < 250) continue; const c = GROUP[n % 7]; ell(x, v + 3, 9, 1.9); fill(`rgba(${c},0.6)`); light(x + 6, v, 2.5, c, 0.75); } const k = p.point; [96, 134, 172].forEach((x, n) => { haze(x, 206, 40, 54, 0.8, PAL); seg(x, 214, x, 240, PAL, 1, 2.4); pal(x, 206, 1, 8.5); ell(x, 242, 8, 2); fill(`rgba(${PAL},0.6)`); const q = ramp(s, 1 + n * 0.8, 2.6 + n * 0.8) * k; if (q > 0) { const x0 = 40 + n * 13; seg(x0, 128, lerp(x0, x - 4, q), lerp(128, 192, q), FOE, 1, 1.8); if (q > 0.95) ring(x, 206, 16, FOE, 1, 1.8); } }); for (let n = 0; n < 5; n++) foe(30 + n * 12, 122 - (n % 2) * 8, 1, 5); // 大家都伏着，只有三个人站着
    },
    brought({ s, now, p }) {
      hall(); throne(200, 108, 0.95); haze(200, 94, 170, 130, 1, '232,90,64'); king(200, 94, 1, 10); rage(200, 94, 1); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU, r = 32 + 9 * Math.abs(Math.sin(now * 4 + n)); seg(200 + Math.cos(t) * 24, 94 + Math.sin(t) * 24, 200 + Math.cos(t) * r, 94 + Math.sin(t) * r, '244,120,84', 1, 1.8); } const k = p.in; [170, 200, 230].forEach((x) => { const u = lerp(x - 260, x, k); haze(u, 214, 40, 36, 0.7, PAL); pal(u, 214, 1, 8); }); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = lerp(-260, 0, k) + 200 + e * (64 + n * 18), y = 218 + (n % 2) * 9; seg(x + 6, y + 6, x + 6, y - 42, SAND, 1, 1.8); path([[x + 6, y - 54], [x + 10, y - 43], [x + 6, y - 39], [x + 2, y - 43]]); g.closePath(); fill('#8693b4'); ink(LAMP, 1, 1); off(x, y, 1, 5); }
    },
    choice({ s, now }) {
      plain(0.1); idol(66, 214, 196, now, { glow: 0.8 }); kiln(318, 222, 0.78, 0.5, now); king(200, 40, 1, 9.5); haze(200, 40, 80, 60, 0.8, KING); for (const e of [-1, 1]) { const k = ramp(s, e < 0 ? 0.4 : 2.4, e < 0 ? 2.2 : 4.2), x1 = 200 + e * 104; path([[200 - 9, 236], [200 + 9, 236], [lerp(200, x1, k) + 5, lerp(236, 224, k)], [lerp(200, x1, k) - 5, lerp(236, 224, k)]]); for (let q = 0, m = 0; q < k; q += 0.17, m++) { ell(lerp(200 + e * 42, x1, q), 238 - q * 6 + (m % 2) * 6, 4, 2.2); fill(`rgba(${e < 0 ? GOLD : FOE},0.95)`); } g.setLineDash([3, 6]); seg(200 + e * 10, 50, lerp(200, 200 + e * 116, k), lerp(50, 92, k), e < 0 ? GOLD : FOE, 0.9, 1.5); g.setLineDash([]); } [178, 200, 222].forEach((x) => { haze(x, 218, 34, 30, 0.7, PAL); pal(x, 218, 1, 7.6); }); if (s > 0.6) for (let n = 0; n < 2; n++) { const q = (now * 0.4 + n / 2) % 1; g.beginPath(); g.arc(132, 150, 14 + q * 24, -0.7, 0.7); ink(GOLD, 1 - q, 1.4); } at(128, 150, 0, () => { g.scale(0.6, 0.6); TOOL[2](); });
    },
    able({ s, now }) {
      plain(0.05); kiln(96, 226, 1.05, 0.7, now); king(196, 58, 1, 8.5); const k = ramp(s, 0.8, 4.6); shine(292, 236, 62, 0.75 * k); for (let n = 0; n < 3; n++) { const x1 = 262 + n * 30, m = ramp(s, 0.6 + n * 0.4, 4 + n * 0.4), P = (q) => [lerp(96, x1, q), lerp(222, 236, cl(q * 3)) + n * 5 - 4]; for (let q = 0.04; q < m; q += 0.075) { const [x, y] = P(q); ell(x, y + (Math.round(q / 0.075) % 2) * 4, 3, 1.7); fill('rgba(255,236,180,0.95)'); } for (let v = 0; v < 2; v++) { const q = (now * 0.16 + v * 0.5 + n * 0.12) % 1, [x, y] = P(q), a = Math.sin(Math.PI * q) * k; haze(x, y - 16, 34, 30, 0.6 * a, PAL); light(x, y - 16, 6, PAL, 0.55 * a); ring(x, y - 16, 10, '255,236,180', 0.9 * a, 1.4); } haze(x1, 218, 36, 34, 0.8, PAL); pal(x1, 218, 1, 8.4); } // 有一条路能从火里出来，从王手里出来
    },
    ifnot({ s, now }) {
      plain(0.05); const k = ramp(s, 0.4, 2.8), m = ramp(s, 2.6, 5); idol(70, 214, 206, now, { glow: 0.7 * (1 - m), a: 1 - 0.35 * m }); kiln(330, 224, 0.8, 0.75, now); const P = (q) => { const u = 1 - q; return [u * u * 338 + 2 * u * q * 280 + q * q * 222, u * u * 190 + 2 * u * q * 90 + q * q * 200]; }; if (k < 1) { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push(P(q)); g.setLineDash([4, 5 + 14 * k]); path(pts); ink('255,236,180', 1 - k, 2.2); g.setLineDash([]); } // 那条路就算没有，他们也不往像那边走一步
      [178, 206, 234].forEach((x, n) => { haze(x, 212, 44, 60, 0.9, PAL); seg(x, 220, x, 246, PAL, 1, 3); pal(x, 212, 1, 9.4); rings(x, 212, m, now + n, PAL, 2, 16); ell(x, 247, 10, 2.4); fill(`rgba(${PAL},0.8)`); }); king(200, 70, 1, 8.5); wave(200, 200, -Math.PI / 2, now, PAL, 1, 3, 66, 0.5);
    },
    seven({ s, now, p }) {
      sky(1); hills(196, L, R, 0.6); ground(204, '#241a2c'); kiln(200, 224, 1.14, p.heat, now); // 一捆一捆柴送进去，七把火全点起来
      for (let n = 0; n < 7; n++) { const x = 44 + n * 52, a = ramp(s, 0.4 + n * 0.75, 1.3 + n * 0.75); path([[x - 13, 244], [x + 13, 244], [x + 8, 256], [x - 8, 256]]); g.closePath(); fill('#4a2c24'); ink('255,200,140', 1, 1.6); if (a > 0) { haze(x, 234, 34 * a, 34 * a, 1, '244,140,64'); flame(x, 244, 30 * a, now + n); } }
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, q = (s * 0.34 + n * 0.17) % 1, x = 200 + e * lerp(210, 104, q), y = 224; at(x - e * 9, y - 6, 0, () => { for (let m = 0; m < 3; m++) seg(-9, -m * 3.4, 9, -m * 3.4 - 1, '190,140,90', 1, 2.8); }); off(x, y, 1, 5); } king(344, 74, 1, 9); rage(344, 74, 1); haze(344, 74, 60, 50, 0.8, '232,90,64');
    },
    bind({ s, now, p }) {
      sky(1); hills(196, L, R, 0.5); ground(204, '#241a2c'); haze(420, 160, 200, 170, 0.9, '244,130,60'); [96, 200, 304].forEach((x, n) => { const q = p.tie >= 0.999 ? 1 : ramp(s, 0.4 + n * 1.2, 3 + n * 1.2); haze(x, 78, 60, 90, 0.5, PAL); clothes(x, 78, 1.2); bound(x, 212, 12, q); for (const e of [-1, 1]) { const u = x + e * lerp(46, 32, q), v = 222; off(u, v, 1, 5.6); seg(u - e * 5, v - 2, x + e * 17, 212, '240,208,150', q, 1.8); } }); // 衣服都穿着，绳子一道一道绕上去
    },
    ramp({ s, now }) {
      sky(1); hills(206, L, R, 0.5); ground(212, '#241a2c'); const X = 120; kiln(X, 230, 1.12, 1, now); path([[X + 36, 88], [X + 66, 88], [380, 232], [X + 64, 232]]); g.closePath(); fill('#4a3038'); ink('255,200,140', 1, 2); for (let n = 1; n < 11; n++) { const q = n / 11; seg(lerp(X + 66, 380, q), lerp(88, 232, q), lerp(X + 66, 380, q) - 14, lerp(88, 232, q), '255,200,140', 0.8, 1.2); } // 斜坡通到炉口
      const k = ramp(s, 0.2, 4), d = ramp(s, 4.2, 6); [0, 1, 2].forEach((n) => { const q = k * 0.86 - n * 0.13, x = lerp(384, X + 62, cl(q + 0.13)), y = lerp(228, 80, cl(q + 0.13)); bound(x, y, 7.5); for (const e of [-1, 1]) { const u = x + e * 13, v = y + e * 7 - 7; off(u, v, 1 - d, 5); if (d > 0) { const w = 26 + n * 36 + (e > 0 ? 16 : 0); gone(u + d * w, v + d * w * 0.8 + 3, d, 6); } } }); if (d > 0) { haze(X + 50, 70, 110, 90, d, '255,150,70'); for (const [t, h, w] of [[0.5, 74, 17], [0.95, 104, 20], [1.4, 96, 18], [1.75, 70, 14]]) at(X + 26, 78, t, () => { for (const [q, c] of [[1, 'rgba(206,74,40,0.8)'], [0.7, 'rgba(244,150,62,0.85)'], [0.38, 'rgba(255,232,160,0.9)']]) { const H = h * d * q * (1 + 0.08 * Math.sin(now * 6 + h)); shape([[-w * q, 4], [-w * q * 1.2, -H * 0.5, Math.sin(now * 4 + h) * 4, -H], [w * q * 1.2, -H * 0.5, w * q, 4]]); g.closePath(); fill(c); } }); [0, 1, 2].forEach((n) => { const q = k * 0.86 - n * 0.13; bound(lerp(384, X + 62, cl(q + 0.13)), lerp(228, 80, cl(q + 0.13)), 7.5); }); }
    },
    drop({ s, now }) {
      inside(now); path([[150, -300], [250, -300], [246, -20], [154, -20]]); g.closePath(); fill('#0c1226'); ell(200, -20, 47, 9); ink('255,220,150', 1, 2); for (let n = 0; n < 3; n++) { const t = cl((s - 0.2 - n * 0.5) / 1.7), y = lerp(-50, 214 - (n % 2) * 12, t * t), x = lerp(200, 120 + n * 80, t); if (t > 0 && t < 1) seg(x, y - 50, x, y - 16, PAL, 0.7, 2); haze(x, y, 60, 56, 0.9, PAL); bound(x, y, 12); if (t >= 1) { const q = ramp(s, 1.9 + n * 0.5, 3 + n * 0.5); ell(x, 230, 20 + q * 14, 4); ink('255,236,180', 1 - q, 2); } } blaze(L, R, 268, 74, now + 2, 0.95, 24); sparks(-100, 500, 240, -60, now, 50);
    },
    rise({ s, now, p }) {
      plain(0.05); kiln(316, 226, 0.98, 0.95, now); const k = p.up; throne(84, 160, 0.82); const x = lerp(84, 176, k), y = lerp(148, 214, k) - Math.sin(Math.PI * k) * 50; haze(x, y, 60, 50, 0.8, KING); king(x, y, 1, 10); for (let n = 0; n < 8; n++) { const t = -Math.PI / 2 + (n - 3.5) * 0.3; seg(x + Math.cos(t) * 32, y - 6 + Math.sin(t) * 32, x + Math.cos(t) * 42, y - 6 + Math.sin(t) * 42, LAMP, k, 1.8); } for (let n = 0; n < 7; n++) folk(40 + n * 16, 240 + (n % 2) * 9, 1, 4.6); const a = ramp(s, 2.4, 4); g.globalAlpha = a; for (let n = 0; n < 3; n++) { ring(146 + n * 36, 66, 17, PALE, 0.9, 1.3); bound(146 + n * 36, 66, 7); } for (const [u, v, r] of [[180, 98, 5], [178, 116, 3.6]]) ring(u, v + 6, r, PALE, 0.9, 1.2); g.globalAlpha = 1; // 扔进去的明明是三个
    },
    walk({ s, now }) {
      inside(now); const k = ramp(s, 0.2, 2.6), f = ramp(s, 2, 4.4), P = (n) => { const t = now * 0.42 + n * 1.7; return [[92, 196], [170, 218], [318, 206], [244, 186]][n].map((v, m) => v + (m ? Math.sin(t * 1.7) * 7 : Math.sin(t) * 24)); }; const [fx, fy] = P(3); haze(200, 200, 210, 100, 0.7 * k, '255,230,170'); haze(fx, fy, 170 * f, 150 * f, 1.3 * f, '255,246,220'); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU; seg(fx + Math.cos(t) * 20, fy + Math.sin(t) * 20, fx + Math.cos(t) * (n % 2 ? 34 : 46), fy + Math.sin(t) * (n % 2 ? 34 : 46), '255,250,232', f, 1.7); } light(fx, fy, 12, '255,250,236', f); // 绳子烧断了落在地上；三个人走来走去，多了一团光
      for (let n = 0; n < 3; n++) { const [x, y] = P(n); haze(x, y, 56, 52, 0.9, PAL); pal(x, y, 1, 11); ring(x, y, 19, PAL, 0.7, 1.3); const q = ramp(s, 0.2 + n * 0.3, 1.8 + n * 0.3), u = [70, 178, 338][n]; for (let m = 0; m < 3; m++) { shape([[u - 16 + m * 9, lerp(y - 6 + m * 7, 246, q)], [u - 9 + m * 9, lerp(y - 16 + m * 7, 238, q), u - 3 + m * 9, lerp(y - 6 + m * 7, 247, q)]]); ink('66,34,20', 1, 4); shape([[u - 16 + m * 9, lerp(y - 6 + m * 7, 246, q)], [u - 9 + m * 9, lerp(y - 16 + m * 7, 238, q), u - 3 + m * 9, lerp(y - 6 + m * 7, 247, q)]]); ink('246,214,156', 1, 2); } } blaze(L, 40, 268, 120, now, 0.9, 22); blaze(362, R, 268, 120, now + 4, 0.9, 22); blaze(50, 352, 270, 30, now + 2, 0.75, 20); sparks(-100, 500, 240, -60, now, 46);
    },
    out({ s, now, p }) {
      plain(0.1); kiln(128, 228, 1.2, p.heat, now); king(256, 208, 1, 9.5); haze(256, 208, 60, 50, 0.6, KING); wave(246, 208, Math.PI, now, KING, 1 - ramp(s, 2.6, 4), 3, 60, 0.5); for (let n = 0; n < 3; n++) { const k = ramp(s, 1.6 + n * 0.8, 4.6 + n * 0.8), x = lerp(128, 372 - n * 40, k), y = lerp(214, 240, cl(k * 2.4)); if (k <= 0) continue; for (let q = 0; q < k; q += 0.07) { ell(lerp(128, 372 - n * 40, q), lerp(226, 250, cl(q * 2.4)), 2, 1.2); fill(`rgba(${PAL},0.7)`); } haze(x, y, 46, 42, 0.9, PAL); pal(x, y, 1, 9.4); } for (let n = 0; n < 10; n++) folk(300 + n * 11, 196 + (n % 2) * 8, 1, 4); // 一个一个从门里走出来
    },
    look({ s, now }) {
      plain(0.45); [96, 200, 304].forEach((x, n) => { const a = ramp(s, 0.2 + n * 0.6, 1.8 + n * 0.6); haze(x, 78, 76, 100, 0.8 * a, PAL); clothes(x, 78, 1.2, a); pal(x, 206, 1, 11); rings(x, 206, 0.8, now + n, PAL, 2, 18); if (a > 0.9) for (let m = 0; m < 4; m++) { const [u, v] = RND[n * 4 + m + 20], q = (now * 0.5 + u) % 1, px = x - 34 + u * 68, py = 16 + v * 120, z = 5 * Math.sin(Math.PI * q); seg(px - z, py, px + z, py, '255,255,240', 1, 1.2); seg(px, py - z, px, py + z, '255,255,240', 1, 1.2); } }); // 帽子、内袍、裤子都和原来一样
      for (let n = 0; n < 44; n++) { const [a, b] = RND[n], e = n % 2 ? 1 : -1, k = ramp(s, 0.4 + a, 3 + a), x = 200 + e * lerp(330, 10 + Math.floor(n / 2) * 11, k); light(x, 238 + b * 20, 3.8, GROUP[n % 7], 1); } king(356, 200, 1, 8.5); haze(356, 200, 44, 38, 0.6, KING);
    },
    praise({ s, now }) {
      plain(0.05); const k = ramp(s, 0.4, 4); idol(52, 210, 196, now, { glow: 0, a: 1 - 0.55 * k }); shine(214, 226, 110, k); haze(214, -30, 200 * k, 120 * k, 1.1, '255,240,200'); for (let n = 0; n < 26; n++) { const a = Math.PI * ((n + 0.5) / 26); seg(214 + Math.cos(a) * 30, -50 + Math.sin(a) * 30, 214 + Math.cos(a) * (62 + (n % 2) * 30), -50 + Math.sin(a) * (62 + (n % 2) * 30), '255,240,200', k, 1.6); } const y = lerp(-20, 158, k); light(214, y, 10, '255,250,236', k); haze(214, y, 80, 80, k, '255,246,220'); for (const [x, v] of [[166, 216], [214, 226], [262, 216]]) { haze(x, v, 44, 40, 0.9, PAL); pal(x, v, 1, 9.6); seg(214, y + 8, x, v - 12, '255,246,220', 0.8 * k, 1.6); } king(334, 222, 1, 9.5); haze(334, 222, 50, 40, 0.7, KING); wave(334, 214, -Math.PI / 2, now, KING, 1, 4, 80, 0.6); // 像暗下去，光从天上下到三个人这里
    },
    order({ s, now }) {
      night(178, 0.15); for (const [x, w, h] of [[-300, 50, 50], [-230, 60, 40], [-150, 50, 60], [-70, 56, 44], [470, 56, 50], [540, 50, 60], [610, 60, 42], [690, 50, 56]]) house(x, 200, w, h); for (const [x, w, h] of [[24, 40, 50], [70, 34, 36], [336, 38, 44], [380, 34, 58]]) house(x, 200, w, h); king(200, 6, 1, 8.5); haze(200, 6, 70, 50, 0.7, KING); const k = ramp(s, 1.8, 4); // 骂的话到了这里都停住
      const y = lerp(20, 96, k); haze(200, y, 90, 80, 0.8 * k); tablet(200, y, lerp(0.5, 1.35, k), { rows: 5, seed: 3, a: cl(k * 3) }); [168, 200, 232].forEach((x, n) => { haze(x, 214, 40, 36, 0.8, PAL); pal(x, 214, 1, 8.6); }); g.beginPath(); g.ellipse(200, 214, 74, 34, 0, 0, TAU); ink(GOLD, k, 2.6); g.beginPath(); g.ellipse(200, 214, 82, 40, 0, 0, TAU); ink(GOLD, 0.5 * k, 1.1); for (const e of [-1, 1]) { const x = 200 + e * 152; for (let n = 0; n < 5; n++) light(x + e * n * 11, 216 + (n % 2) * 13, 4.4, n % 2 ? GROUP[n] : FOE, 1); if (k < 0.98) wave(x - e * 6, 216, e < 0 ? 0 : Math.PI, now, FOE, 1 - k, 5, 100, 0.34); else ring(x, 216, 11, FOE, 0.7, 1.3); }
    },
    up({ s, now }) {
      night(168, 0.4); gate(200, 180, 1.05); for (const [x, w, h] of [[-300, 60, 60], [-220, 50, 44], [-130, 60, 70], [-50, 50, 50], [30, 48, 62], [86, 40, 40], [314, 42, 44], [370, 48, 66], [450, 50, 50], [530, 60, 72], [610, 50, 46], [690, 60, 60]]) house(x, 180, w, h); const k = ramp(s, 0.4, 4); for (let n = 0; n < 4; n++) box(110 - n * 16, 200 + n * 13, 180 + n * 32, 13, ['#3a4478', '#333c6a', '#2c345e', '#262d52'][n], GOLD, 1, 1.4); [152, 200, 248].forEach((x, n) => { const q = ramp(s, 0.4 + n * 0.5, 3.6 + n * 0.5), y = lerp(246, 186 - (n === 1 ? 10 : 0), q); haze(x, y, 60, 54, 0.6 + q * 0.6, PAL); pal(x, y, 1, lerp(7, 11, q)); rings(x, y, q, now + n, PAL, 3, 18); }); king(200, 60, 1, 8); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (108 + Math.floor(n / 2) * 13), 226 + (n % 3) * 9, 1, 3.6); } // 一级一级走上去
    },
    letters({ s, now }) {
      sky(0.9); dawn(0.35); hills(150, L, R, 0.7); ground(156, '#18203e'); const G = [[44, 172, 0], [122, 196, 1], [286, 196, 2], [360, 172, 0], [60, 238, 2], [162, 250, 0], [250, 250, 1], [346, 238, 1], [-70, 190, 1], [-160, 230, 2], [470, 190, 2], [560, 230, 0]]; gate(200, 142, 0.62); king(200, 56, 1, 8.5); haze(200, 56, 70, 50, 0.8, KING); // 一块块泥板送到各族各国
      G.forEach(([x, y, kind], n) => { const c = GROUP[n % 7]; if (kind === 0) { shape([[x - 24, y], [x, y - 32], [x + 24, y]]); g.closePath(); fill('#22284a'); ink(c, 1, 1.4); seg(x, y - 32, x - 5, y, c, 0.8, 1); seg(x, y - 32, x + 5, y, c, 0.8, 1); } else if (kind === 1) for (const [e, h] of [[-17, 19], [0, 27], [17, 16]]) { box(x + e - 9, y - h, 18, h, '#22284a', c, 1, 1.2); box(x + e - 2, y - h + 5, 5, 6, `rgba(${GOLD},0.8)`, GOLD, 0, 1); } else for (const e of [-15, 14]) { g.beginPath(); g.arc(x + e, y, 14, Math.PI, TAU); g.closePath(); fill('#22284a'); ink(c, 1, 1.3); seg(x + e, y - 14, x + e, y, c, 0.5, 0.9); } for (let m = 0; m < 5; m++) light(x - 20 + m * 10, y + 7 + (m % 2) * 4, 2.8, c, 1); const t = ramp(s, 0.3 + (n % 6) * 0.6, 2.6 + (n % 6) * 0.6); if (t > 0) { const P = (q) => [lerp(200, x, q), lerp(70, y - 46, q) - Math.sin(Math.PI * q) * 34]; for (let q = 0; q < t; q += 0.08) { const [u, v] = P(q); ell(u, v, 1.2, 1.2); fill(`rgba(${GOLD},0.7)`); } tablet(...P(t), 0.26, { rows: 3, seed: n, lit: 0.6 }); } });
    },
    signs({ s, now }) {
      sky(1); hills(206, L, R, 0.6); ground(212, '#171f3e'); king(200, 222, 1, 10); haze(200, 222, 60, 50, 0.8, KING); wave(200, 212, -Math.PI / 2, now, KING, 1, 4, 70, 1); [[104, 82], [296, 82]].forEach(([x, y], n) => { const k = ramp(s, 0.6 + n * 1.8, 3 + n * 1.8), r = 78; if (k <= 0) return; g.globalAlpha = k; haze(x, y, 120, 120, 0.9); g.save(); ell(x, y, r, r); g.clip(); if (n) { g.fillStyle = '#5c2018'; g.fillRect(x - r, y - r, r * 2, r * 2); C.bricks(x - r, x + r, y - r, y + r, 0.25, '255,170,110', 22, 10); blaze(x - r, x + r, y + r, 86, now, 0.8, 18); for (const [u, v] of [[-42, 14], [-14, 26], [44, 16]]) pal(x + u, y + v, 1, 7.6); haze(x + 16, y + 2, 52, 50, 1.2, '255,246,220'); light(x + 16, y + 2, 9, '255,250,236', 1); } else { g.fillStyle = '#16244a'; g.fillRect(x - r, y - r, r * 2, r * 2); path([[x - 74, y + 60], [x - 40, y + 4], [x - 22, y - 14], [x, y - 50], [x + 18, y - 22], [x + 42, y + 2], [x + 76, y + 60]]); g.closePath(); fill('#4a5284'); ink('255,238,196', 1, 2); for (let m = 0; m < 6; m++) seg(x - 30 + m * 12, y - 4 + Math.abs(m - 2.5) * 10, x - 38 + m * 15, y + 44, LAMP, 0.5, 1.1); g.fillStyle = '#1f2648'; g.fillRect(x - r, y + 56, r * 2, 40); statue(x, y + 60, 0.58, { now, glow: 0.8 }); path([[x - 34, y + 60], [x - 38, y + 46], [x - 26, y + 38], [x - 14, y + 44], [x - 14, y + 58]]); g.closePath(); fill('#6d7190'); ink('255,238,196', 1, 1.8); for (let m = 0; m < 16; m++) { const [a, b] = RND[m + 50]; ell(x - 60 + a * 120, y + 60 + b * 9, 3.2, 2.6); fill(METAL[['gold', 'silver', 'bronze', 'iron'][m % 4]][0]); ink(METAL[['gold', 'silver', 'bronze', 'iron'][m % 4]][1], 1, 0.8); } } g.restore(); ell(x, y, r, r); ink(GOLD, 1, 2.4); g.globalAlpha = 1; for (let m = 1; m < 4; m++) { ell(lerp(200, x, m / 6), lerp(200, y + r, m / 4), 2.4, 2.4); fill(`rgba(${GOLD},${k})`); } }); // 他见过的两件事：山，和火里的四个人
      for (let n = 0; n < 22; n++) light(20 + n * 17.4 + (n > 10 ? 6 : 0), 246 + (n % 2) * 8, 3, GROUP[n % 7], 1);
    },
    ages({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 3); haze(200, 60, 400 * k + 60, 150 * k + 30, 1.3, '255,240,200'); for (let n = 0; n < 40; n++) { const a = Math.PI * (1 + (n + 0.5) / 40); seg(200 + Math.cos(a) * 70, 86 + Math.sin(a) * 50, 200 + Math.cos(a) * (70 + (n % 2 ? 330 : 480) * k), 86 + Math.sin(a) * (50 + (n % 2 ? 130 : 190) * k), GOLD, 0.45 * k, 1.3); } g.fillStyle = '#141b34'; g.fillRect(L, 86, R - L, 700); seg(L, 86, R, 86, '255,246,220', 0.4 + 0.6 * k, 2.6); // 一代一代的人，一排接一排亮起来；上面的光一直在
      for (let r = 0; r < 7; r++) { const y = 104 + r * r * 2.6 + r * 9, z = 1.6 + r * 0.55, a = ramp(s, 6 - r * 0.9, 7.4 - r * 0.9), n1 = 23 - r * 2, w = 300 + r * 90; for (let n = 0; n < n1; n++) light(200 + (n - (n1 - 1) / 2 + (RND[r * 23 + n][0] - 0.5) * 0.7) * (w / n1) * 1.5, y + (RND[r * 23 + n][1] - 0.3) * z * 2, z, GROUP[(n + r * 3) % 7], a * 0.95); seg(L, y + z * 3.4, R, y + z * 3.4, GOLD, 0.28 * a, 1); } for (let n = 0; n < 4; n++) { const q = (now * 0.1 + n / 4) % 1; g.beginPath(); g.ellipse(200, 86, 60 + q * 420, 40 + q * 150, 0, Math.PI, TAU); ink('255,240,200', 0.6 * Math.sin(Math.PI * q) * k, 1.5); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
