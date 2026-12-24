// 《列王纪下》第 6 章故事版的画面：浮起来的斧头、满山的火车火马、撒玛利亚围城。
// 光：以利沙 = 嫩绿，他的少年仆人 = 小的杏白，先知的门徒 = 天蓝白，亚兰王与亚兰兵 = 红，以色列王约兰 = 紫（金额带），城里百姓 = 暖白，喊冤的女人 = 浅粉。
// 眼睛昏花 = 光变暗、周围起雾；看见 = 雾散。围城里吃孩子那一段只画一口空锅和一个熄了的圈。王撕开的衣服平铺在城墙上，底下露出麻布。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ARAM, EARTH, ELISHA, IVORY, JORAM, SONS, STONE, WOOD, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22006); return Array.from({ length: 900 }, () => r()); })(), LAD = '255,214,170', FOLK = '244,222,196', WOMAN = '250,186,200', RIM = '250,206,160', IRON = '200,212,232';

export const BEATS = [
  { at: '大家一起住的地方太窄了', set: 'narrow', dur: 7, p: {} },
  { at: '他们到了约旦河', set: 'felling', dur: 7.5, p: {} },
  { at: '铁斧头掉进了水里', set: 'sunk', dur: 7, p: {} },
  { at: '铁斧头就浮起来了', set: 'float', dur: 8, p: {} },
  { at: '我要在某某地方扎营', set: 'plan', dur: 7, p: {} },
  { at: '不要经过这个地方', set: 'warned', dur: 7.5, p: {} },
  { at: '亚兰王心里大乱', set: 'troubled', dur: 6.5, p: {} },
  { at: '他把你在卧室里说的话', set: 'bedroom', dur: 7.5, p: {} },
  { at: '夜里把那座城围了起来', set: 'dothan', dur: 7.5, p: {} },
  { at: '我们怎么办', set: 'morning', dur: 6.5, p: {} },
  { at: '不要怕，因为跟我们在一起的', set: 'more', dur: 6.5, p: {} },
  { at: '满山都是火的马和战车', set: 'fire', dur: 9, p: {} },
  { at: '叫他们眼睛昏花', set: 'dim', dur: 7.5, p: {} },
  { at: '跟着我，我领你们', set: 'follow', dur: 7.5, p: {} },
  { at: '自己在撒玛利亚城中间', set: 'midst', dur: 7.5, p: {} },
  { at: '不可击杀', set: 'spare', dur: 7, p: {} },
  { at: '摆上饼和水', set: 'feast', dur: 7.5, p: {} },
  { at: '他们吃了喝了，就回去了', set: 'home', dur: 7, p: {} },
  { at: '上来围困撒玛利亚', set: 'siege', dur: 7.5, p: {} },
  { at: '一个驴头卖到八十舍客勒', set: 'price', dur: 7, p: {} },
  { at: '王在城墙上经过', set: 'wall', dur: 7, p: {} },
  { at: '从打谷场，还是从榨酒池', set: 'empty', dur: 7, p: {} },
  { at: '我们就煮了我的儿子', set: 'pot', dur: 7.5, p: {} },
  { at: '贴着身子穿着麻布', set: 'sackcloth', dur: 7.5, p: {} },
  { at: '以利沙的头今天还留在他身上', set: 'oath', dur: 6.5, p: {} },
  { at: '以利沙和长老们坐在屋里', set: 'elders', dur: 7.5, p: {} },
  { at: '他还在说话，使者就到了', set: 'arrive', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg } = K;
  const W = wonders(K), { above, booth, box, cakeOn, chariot, curve, day, elisha, fade, fireChariot, folks, gone, haze, house, hut, king, lamp, land, lit, mat, motes, one, prints, pts, road, samaria, say, shape, spear, town, tree, vision, wild } = W;
  const sons = (P, now, a = 1, r = 5.6) => folks(P, now, { r, c: SONS, a }), aram = (P, now, a = 1, r = 5.2) => folks(P, now, { r, c: ARAM, a }), men = (P, now, a = 1, r = 5.4) => folks(P, now, { r, c: FOLK, a });
  const lad = (x, y, r, now, a) => lit(x, y, r, now, LAD, a), mum = (x, y, r, now, a) => lit(x, y, r, now, WOMAN, a);
  /** 铁斧头：只有斧头，带一圈绑柄的孔；柄另画 */
  const axeHead = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-15, -6], [2, -5, 15, -16], [23, -6, 23, 0], [23, 6, 15, 16], [2, 5, -15, 6]]); g.closePath(); fill('#56607a'); ink(IRON, 1, 1.5); shape([[15, -16], [23, -6, 23, 0], [23, 6, 15, 16]]); ink('255,255,255', 0.9, 1.4); box(-17, -7, 10, 14, '#454d66', IRON, 1, 1.2); });
  const haft = (x, y, k, rot = 0) => at(x, y, rot, () => { box(-2.4 * k, -30 * k, 4.8 * k, 60 * k, '#7a5638', RIM, 1, 1.1); });
  /** 约旦河：右边是水，左岸长树 */
  const bank = (now) => { day(0.5); land(134); shape([[250, 134], [276, 160, 236, 190], [190, 230, 214, 310], [R, 310], [R, 134]]); g.closePath(); fill('#235684'); ink('150,200,240', 0.9, 1.4); for (let n = 0; n < 36; n++) { const x = 256 + RND[n + 40] * 540, y = 148 + RND[n + 90] * 142, w = 12 + RND[n] * 18, o = Math.sin(now * 0.8 + n) * 4; shape([[x + o, y], [x + w / 2 + o, y - 2, x + w + o, y]]); ink('170,214,246', 0.55, 1.1); } };
  const log = (x, y, w, rot = 0) => at(x, y, rot, () => { box(-w / 2, -5, w, 10, '#6a4a32', RIM, 1, 1.2); ell(w / 2, 0, 3.4, 5); fill('#b98a5c'); ink(RIM, 1, 1); for (let n = 1; n < 4; n++) seg(-w / 2 + n * w / 5, -2 + (n % 2) * 4, -w / 2 + n * w / 5 + 10, -2 + (n % 2) * 4, RIM, 0.45, 0.9); });
  /** 多坍：平地上一座小丘，丘顶是城 */
  const dothan = (x, y, k, now, lit = 0.7) => { shape([[x - 130 * k, y], [x - 92 * k, y - 34 * k, x - 66 * k, y - 38 * k], [x, y - 42 * k, x + 66 * k, y - 38 * k], [x + 92 * k, y - 34 * k, x + 130 * k, y]]); g.closePath(); fill('#2f2e4a'); ink(STONE, 0.9, 1.2); town(x, y - 36 * k, 0.6 * k, now, lit); };
  /** 城墙近景：大石砌的一段，y0 是墙头走道 */
  const rampart = (y0) => { g.fillStyle = '#2c2b44'; g.fillRect(L, y0, R - L, 320 - y0); for (let q = 0; q < 6; q++) { const y = y0 + q * 26; for (let n = 0; n < 26; n++) { const x = L + n * 50 + (q % 2) * 24 + RND[n + q * 26 + 200] * 8, w = 42 + RND[n + q * 26 + 380] * 6; shape([[x, y + 5], [x, y + 1, x + 5, y + 1], [x + w - 4, y + 2], [x + w, y + 2, x + w, y + 7], [x + w, y + 21], [x + w / 2, y + 26, x + 2, y + 23]]); g.closePath(); fill(q === 0 ? '#4a4866' : '#393753'); ink(STONE, q === 0 ? 0.9 : 0.45, 1); } } };
  const besiege = (now, a = 1) => { for (let n = 0; n < 15; n++) booth(-190 + n * 56 + RND[n + 700] * 14, 142 + (n % 2) * 10, 0.42 * a, 0.7); };
  const silver = (x, y, k, count = 12) => { for (let n = 0; n < count; n++) { const row = n < 8 ? 0 : n < 14 ? 1 : 2, base = [0, 8, 14][row], w = [3.5, 2.5, 1.5][row], u = x + (n - base - w) * 9 * k, v = y - row * 6 * k; path([[u - 6 * k, v], [u - 4 * k, v - 6 * k], [u + 2 * k, v - 7 * k], [u + 6 * k, v - 2 * k], [u + 5 * k, v]]); g.closePath(); fill(n % 3 ? '#9fabc6' : '#c3cce0'); ink('214,224,244', 1, 0.9); } };
  const fog = (x, y, rx, ry, a, now) => { for (let n = 0; n < 16; n++) { const o = Math.sin(now * 0.4 + n) * 12; haze(x + (RND[n + 620] - 0.5) * rx * 2 + o, y + (RND[n + 640] - 0.5) * ry * 2, 60, 18, a * 0.8, '190,200,220'); } };
  const door = (x, y, w, h, shut) => { box(x, y - h, w, h, '#0f1020', WOOD, 1, 1.6); if (shut > 0.01) { const u = w * shut; box(x, y - h, u, h, '#5a3f2a', WOOD, 1, 1.4); for (let n = 1; n < 5; n++) if (n * 12 < u) seg(x + n * 12, y - h + 1, x + n * 12, y - 1, WOOD, 0.6, 1); } };
  return {
    narrow({ now, s }) {
      hut(now, 0.6); box(96, 96, 10, 170, '#4a3a44', WOOD, 1, 1.2); box(294, 96, 10, 170, '#4a3a44', WOOD, 1, 1.2); g.fillStyle = 'rgba(10,10,24,0.72)'; g.fillRect(L, 60, 96 - L, 260); g.fillRect(304, 60, R - 304, 260); mat(200, 266, 176); const t = ramp(s, 0, 4); sons(pts(40, 200, 232, 78, 30, 5).slice(0, Math.round(8 + t * 32)), now, 1, 6.8); elisha(200, 170, 13.5, now); say(190, 206, -1.3, now, SONS, ramp(s, 3.6, 4.4), 20, 12, 0.4); vision(352, 110, 46, 40, ramp(s, 4.4, 6), () => { shape([[340, 70], [360, 110, 340, 150], [372, 150], [386, 110, 366, 70]]); g.closePath(); fill('#2f75ae'); ink('170,214,246', 1, 1.2); tree(326, 132, 0.4, now); });
    },
    felling({ now, s }) {
      bank(now); const f = ramp(s, 3, 5.4); for (const [x, y, k] of [[34, 178, 0.75], [170, 170, 0.62], [-70, 200, 0.9]]) tree(x, y, k, now); at(112, 232, -1.42 * f * f, () => tree(0, 0, 1.05, now)); const hit = Math.sin(s * 5) > 0.7 && s < 3.4 ? 1 : 0; at(138, 214, -0.5 + 0.7 * Math.abs(Math.sin(s * 2.5)) * (1 - ramp(s, 3, 3.6)), () => { haft(0, 0, 0.8, 0.7); axeHead(-20, -16, 0.7, Math.PI + 0.7); }); for (let n = 0; n < 6; n++) { ell(112 + (n - 3) * 7, 224 - RND[n] * 14, 2.4, 1.6); fill(`rgba(250,206,160,${0.9 * hit})`); } lit(156, 236, 9, now, SONS); sons([[30, 212], [48, 220], [14, 226], [188, 200], [176, 208], [70, 262], [92, 270]], now, 1, 6.4); log(60, 284, 74, 0.02); fade(ramp(s, 4, 5), () => log(150, 286, 66, -0.04)); elisha(210, 178, 12, now);
    },
    sunk({ now, s }) {
      bank(now); for (const [x, y, k] of [[34, 178, 0.75], [140, 170, 0.62], [-70, 200, 0.9]]) tree(x, y, k, now); const f = cl((s - 0.8) / 1.6), k = ramp(s, 2.4, 4.6), x = lerp(176, 292, f), y = lerp(196, 232, f) - Math.sin(f * Math.PI) * 54; lit(152, 232, 10, now, SONS); haft(172, 214, 0.85, 0.7 - 0.5 * f); if (f < 1) axeHead(x, y, 0.95, f * 7); else { fade(1 - 0.72 * k, () => axeHead(292, 236 + 28 * k, 0.95, 0.6)); for (let n = 0; n < 3; n++) { const q = cl((s - 2.4 - n * 0.5) / 2); ell(292, 234, 12 + q * 50, 3 + q * 12); ink('200,232,252', 1 - q, 1.7); } for (let n = 0; n < 5; n++) { const q = (((now * 0.5 + n * 0.2) % 1) + 1) % 1; ell(288 + n * 3, 262 - q * 26, 1.8, 1.8); ink('210,240,255', k * (1 - q), 1); } } say(164, 226, -0.3, now, SONS, ramp(s, 3, 3.8), 40, 16, 0.45); elisha(70, 236, 12, now);
    },
    float({ now, s }) {
      bank(now); for (const [x, y, k] of [[34, 178, 0.75], [140, 170, 0.62], [-70, 200, 0.9]]) tree(x, y, k, now); const f = cl((s - 0.8) / 1.4), k = ramp(s, 2.4, 4.6), p = ramp(s, 5.6, 7.2), ax = lerp(292, 244, p), ay = lerp(266, 230, k) + Math.sin(now * 2) * 1.6; elisha(120, 230, 13, now); at(lerp(134, 318, f), lerp(218, 238, f) - Math.sin(f * Math.PI) * 60 + (f >= 1 ? Math.sin(now * 1.6) * 1.5 : 0), f * 6.4, () => log(0, 0, 40)); haze(ax, ay, 60, 34, 1.3 * k, '210,240,255'); fade(0.28 + 0.72 * k, () => axeHead(ax, ay, 1.15, lerp(0.6, 0, k))); if (k > 0.5) { ell(ax, ay + 12, 26, 5); ink('210,240,255', k, 1.5); ell(ax, ay + 12, 40, 8); ink('210,240,255', 0.5 * k, 1.2); } lit(lerp(170, 204, p), lerp(238, 226, p), 10, now, SONS);
    },
    plan({ now, s }) {
      day(0.15); wild(150); at(0, 0, 0, () => { for (const [x, y, k] of [[60, 178, 0.7], [340, 178, 0.7], [-70, 184, 0.8], [470, 184, 0.8]]) booth(x, y, k, 0.8); }); king(148, 206, 14, now, ARAM); aram([[60, 236], [92, 258], [232, 250], [256, 228], [40, 262]], now, 1, 7); const k = ramp(s, 1.4, 4.4); say(162, 202, 0, now, ARAM, ramp(s, 0.4, 1.2), 40, 14, 0.4); vision(258, 98, 104, 54, ramp(s, 0.8, 2.2), () => { path([[150, 126], [184, 108], [206, 112], [236, 84], [252, 74], [276, 96], [300, 100], [330, 114], [370, 122], [370, 160], [150, 160]]); g.closePath(); fill('#3a3a58'); ink(EARTH, 0.9, 1.2); { g.beginPath(); for (let n = 0; n <= 20; n++) g.lineTo(166 + n * 9.4, 134 + Math.sin(n * 0.5) * 6); ink('230,206,160', 0.8, 3); } fade(k, () => { booth(250, 128, 0.42, 1); booth(280, 140, 0.42, 1); booth(300, 122, 0.34, 1); booth(232, 142, 0.34, 1); }); haze(266, 118, 44, 26, k, ARAM); });
    },
    warned({ now, s }) {
      day(0.5); wild(140); house(48, 196, 0.7, now, { lit: 0.8 }); elisha(56, 200, 11, now); const M = curve([84, 206], [150, 170], [210, 190], [262, 178]), m = ramp(s, 0.2, 1.8); if (m < 1) { const [x, y] = M(m); lit(x, y - 6, 6, now, LAMP); } for (const [x, y] of [[300, 262], [346, 250], [322, 282]]) booth(x, y, 0.5, 0.8); aram(pts(12, 330, 262, 44, 12, 6), now, 1, 4.6); road(curve([L, 262], [100, 262], [250, 262], [R, 262]), 18, 18, 0.55); const k = ramp(s, 1.8, 6.6), P = curve([20, 262], [180, 262], [190, 200], [400, 172]), X = P(k); men(pts(14, X[0] - 20, X[1], 30, 10, 7), now, 1, 5); king(X[0] + 14, X[1] - 6, 10.5, now, JORAM); prints(P, k, JORAM, 1, 0.05); haze(262, 262, 60, 24, 1.1 * ramp(s, 1.4, 2.4), '255,90,60');
    },
    troubled({ now, s }) {
      day(0.1); wild(150); for (const [x, y, k] of [[60, 178, 0.7], [340, 178, 0.7], [-70, 184, 0.8], [470, 184, 0.8]]) booth(x, y, k, 0.8); const T = Math.sin(s * 1.6) * 30; haze(200, 214, 120, 70, 0.9 * ramp(s, 0, 2), '240,80,60'); king(200 + T, 212, 15, now, ARAM); const k = ramp(s, 1.6, 4); aram([[200 - 70 - 40 * k, 236], [200 - 40 - 50 * k, 262], [200 + 40 + 50 * k, 262], [200 + 70 + 40 * k, 236], [200 - 90 - 40 * k, 262], [200 + 90 + 44 * k, 260]], now, 1, 7.5); say(200 + T, 226, 0.4, now, ARAM, ramp(s, 0.8, 1.6), 44, 16, 0.4); say(200 + T, 226, Math.PI - 0.4, now, ARAM, ramp(s, 1.6, 2.4), 44, 16, 0.4);
    },
    bedroom({ now, s }) {
      // 上半：王的寝室；右下：以利沙远远坐在自己屋里
      K.sky(1); land(196); at(-58, -34, 0, () => { box(76, 60, 164, 132, '#2a2038', IVORY, 0.9, 1.6); box(68, 52, 180, 10, '#4a3a44', WOOD, 1, 1.2); W.couch(176, 188, 0.9); lamp(100, 162, now, 1, 0.8); box(92, 172, 16, 18, '#5a3f2a', WOOD, 1, 1); king(166, 150, 11, now, ARAM); say(154, 148, Math.PI + 0.2, now, ARAM, ramp(s, 0.3, 1.1), 22, 10, 0.4); }); W.ground(218, '#242846'); house(330, 262, 1.05, now, { lit: 1 }); elisha(330, 250, 12, now); const P = curve([92, 108], [180, 40], [300, 90], [326, 224]); const t = ramp(s, 1.4, 4.8); for (let n = 0; n < 34; n++) { const q = n / 33; if (q < t) { const [x, y] = P(q); ell(x, y, 2.3, 2); fill(`rgba(${ARAM},${0.65 + 0.35 * Math.sin(now * 4 - n)})`); } } haze(330, 246, 60, 44, ramp(s, 4.4, 5.6), ELISHA); const u = ramp(s, 5.2, 6.8); samaria(120, 296, 0.3, now, { lit: 0.8 }); for (let n = 0; n < 9; n++) { const q = n / 9; if (q < u) { ell(lerp(290, 176, q), lerp(258, 266, q) + Math.sin(q * 3) * 8, 2.3, 2); fill(`rgba(${ELISHA},0.95)`); } }
    },
    dothan({ now, s }) {
      K.moon(330, 52, 14, 0.9); K.sky(1); land(150); dothan(200, 236, 1, now, 0.35); const t = ramp(s, 0.4, 5.6); for (let n = 0; n < 120; n++) { const T = Math.PI * (0.5 + (n % 2 ? 1 : -1) * ((Math.floor(n / 2) + 0.5) / 60)), w = RND[n + 500], q = cl(t * 1.6 - (1 - Math.sin(T)) * 0.25), rx = 146 + w * 60, ry = 34 + w * 34, x = 200 + Math.cos(T) * rx, y = 236 + Math.sin(T) * ry; one(lerp(x + (x > 200 ? 260 : -260), x, q), lerp(y + 10, y, q), ARAM, 4.8, 1, now); } const c = ramp(s, 1, 5); for (const [x, y, d] of [[60, 262, 1], [342, 262, -1]]) chariot(lerp(x - d * 200, x, c), y + 8, 0.62, now, { dir: d, run: c < 1 ? 1 : 0 });
    },
    morning({ now, s }) {
      day(0.6); haze(330, 120, 200, 70, 0.9 * ramp(s, 0, 3), '255,180,120'); aram(pts(80, 200, 158, 300, 12, 9), now, 1, 4.2); for (let n = 0; n < 24; n++) spear(-100 + n * 26, 158, 30, 0.9, 0.03); for (const [x, d] of [[60, 1], [330, -1]]) chariot(x, 172, 0.5, now, { dir: d, run: 0 }); rampart(196); const t = ramp(s, 0.4, 2.4); house(66, 0, 0.01, now); lad(lerp(40, 214, t), 184, 9.5, now); elisha(58, 180, 13, now); say(204, 182, Math.PI, now, LAD, ramp(s, 2.8, 3.6), 70, 16, 0.4); haze(214, 184, 40, 26, 0.8 * ramp(s, 2.4, 4), '20,20,40');
    },
    more({ now, s }) {
      day(0.6); aram(pts(80, 200, 158, 300, 12, 9), now, 1, 4.2); for (let n = 0; n < 24; n++) spear(-100 + n * 26, 158, 30, 0.9, 0.03); rampart(196); const k = ramp(s, 2, 5.4); lad(214, 184, 9.5, now); elisha(lerp(58, 172, ramp(s, 0, 1.8)), 180, 14, now); say(188, 172, -0.2, now, ELISHA, ramp(s, 1.2, 2) * (1 - ramp(s, 4, 5)), 16, 12, 0.4); path([[L, 124], [-180, 104], [-60, 100], [40, 70], [96, 76], [170, 48], [232, 42], [300, 72], [372, 80], [470, 104], [600, 100], [R, 120]]); ink('255,206,130', 0.9 * k, 1.6); for (let n = 0; n < 40; n++) { const x = -40 + RND[n + 300] * 480, y = 70 + RND[n + 350] * 60; ell(x, y, 1.8, 2.8); fill(`rgba(255,186,96,${k * (0.5 + 0.5 * Math.sin(now * 3 + n * 2))})`); } haze(200, 90, 240, 60, 0.9 * k, '255,170,90');
    },
    fire({ now, s }) {
      day(0.35); shape([[L, 210], [-60, 90, 60, 84], [150, 40, 236, 62], [340, 50, 440, 110], [560, 120, R, 206], [R, 310], [L, 310]]); g.closePath(); fill('#2f2c46'); ink(EARTH, 0.9, 1.4); W.ground(232, '#272842'); const F = [[96, 104, 0.4, 1], [214, 90, 0.4, -1], [330, 98, 0.42, -1], [20, 142, 0.52, 1], [150, 138, 0.52, 1], [286, 142, 0.54, -1], [388, 146, 0.52, -1], [-90, 150, 0.52, 1], [480, 150, 0.52, -1], [60, 194, 0.68, 1], [340, 196, 0.68, -1], [-60, 200, 0.66, 1], [500, 200, 0.66, -1]]; F.forEach(([x, y, k, d], n) => { const a = ramp(s, 1 + n * 0.32, 2.2 + n * 0.32); if (a > 0.01) { haze(x, y - 14 * k, 70 * k * 1.4, 46 * k * 1.4, 0.9 * a, '255,150,70'); fireChariot(x, y, k, now + n * 0.7, { dir: d, a }); } }); dothan(200, 272, 0.56, now, 0.7); elisha(200, 226, 11, now); lad(222, 230, 7.5, now); aram(pts(44, 200, 284, 180, 8, 9), now, 1 - 0.35 * ramp(s, 4, 8), 4.2);
    },
    dim({ now, s }) {
      day(0.45); land(150); dothan(330, 214, 0.75, now, 0.7); elisha(268, 210, 14, now); const t = ramp(s, 0, 2.4), k = ramp(s, 3, 5.6); above(260, 0.5 * ramp(s, 1.6, 3), now, -10); const P = pts(46, 0, 0, 90, 34, 5); P.forEach(([x, y], n) => { const w = k * (1 - 0), a = n * 2.4; one(lerp(-60, 108, t) + x + Math.cos(a + s) * 10 * w, 246 + y + Math.sin(a * 1.3 + s) * 5 * w, k > 0.5 ? '150,96,104' : ARAM, 5.4, 1 - 0.45 * k, now); }); fog(108, 240, 100, 34, k, now); for (let n = 0; n < 5; n++) W.spear(40 + n * 34, 280, 44, 1, 1.4 * k + 0.1);
    },
    follow({ now, s }) {
      day(0.5); land(150); samaria(330, 196, 0.75, now, { lit: 0.8 }); dothan(-10, 178, 0.4, now, 0.5); const P = curve([-120, 262], [80, 300], [220, 286], [318, 200]); road(P, 40, 16, 0.85); const t = ramp(s, 0, 6.6); for (let n = 0; n < 46; n++) { const [x, y] = P(cl(lerp(0.1, 0.8, t) - 0.06 - n * 0.0105)); one(x + (RND[n] - 0.5) * 20, y - 6 + (RND[n + 50] - 0.5) * 16, '170,104,108', 5, 0.7, now); } { const [x, y] = P(lerp(0.1, 0.8, t) - 0.28); fog(x, y - 6, 80, 14, 0.8, now); } const [x, y] = P(lerp(0.1, 0.8, t)); elisha(x + 4, y - 10, 13, now); prints(P, lerp(0.1, 0.8, t), ELISHA, 1, 0.05);
    },
    midst({ now, s }) {
      K.sky(0.5); for (const [x, y, k] of [[-60, 172, 0.95], [48, 160, 0.85], [150, 154, 0.8], [252, 154, 0.8], [354, 160, 0.85], [460, 172, 0.95]]) house(x, y, k, now, { lit: 0.9 }); W.ground(172, '#33314c'); const k = ramp(s, 1.8, 4.4); men(pts(26, 34, 220, 40, 44, 4).concat(pts(26, 368, 220, 40, 44, 6)), now, 1, 5.8); for (const x of [58, 78, 322, 342]) spear(x, 246, 56, 1, 0.02); P46.forEach(([x, y]) => one(200 + x, 234 + y, k > 0.4 ? ARAM : '170,104,108', 5.6, 0.55 + 0.45 * k, now)); fog(200, 230, 80, 30, 1 - k, now); if (k > 0) { ell(200, 234, 40 + 90 * k, 14 + 36 * k); ink('255,240,210', 0.8 * (1 - k), 2); } elisha(200, 184, 13, now); above(200, 0.5 * k, now, -10); king(300, 186, 12, now, JORAM);
    },
    spare({ now, s }) {
      K.sky(0.5); for (const [x, y, k] of [[-60, 172, 0.95], [48, 160, 0.85], [150, 154, 0.8], [252, 154, 0.8], [354, 160, 0.85], [460, 172, 0.95]]) house(x, y, k, now, { lit: 0.9 }); W.ground(172, '#33314c'); const k = ramp(s, 3.4, 5.4); P46.forEach(([x, y]) => one(120 + x * 0.9, 240 + y, ARAM, 5.4, 1, now)); king(322, 214, 14, now, JORAM); say(310, 210, Math.PI, now, JORAM, ramp(s, 0.2, 1) * (1 - ramp(s, 2.2, 3)), 34, 14, 0.4); elisha(234, 214, 14, now); say(246, 210, 0, now, ELISHA, ramp(s, 2.6, 3.4), 50, 16, 0.4); for (let n = 0; n < 5; n++) { const q = ramp(s, 0, 1.4); at(290 + n * 24, lerp(236, 278, k), lerp(-1.1 * q, -1.56, k), () => { seg(-24, 0, 24, 0, RIM, 1, 2.4); path([[24, -4], [38, 0], [24, 4]]); g.closePath(); fill('#8f9ab8'); ink(IRON, 1, 1); }); }
    },
    feast({ now, s }) {
      K.sky(0.4); for (const [x, y, k] of [[-60, 160, 0.95], [48, 150, 0.85], [150, 146, 0.8], [252, 146, 0.8], [354, 150, 0.85], [460, 160, 0.95]]) house(x, y, k, now, { lit: 1 }); W.ground(160, '#33314c'); mat(200, 256, 330); const t = ramp(s, 0, 1.4); for (let n = 0; n < 42; n++) { const top = n < 21, q = n % 21; one(18 + q * 18.2 + (RND[n] - 0.5) * 8, (top ? 194 : 272) + (RND[n + 60] - 0.5) * 10, ARAM, 5.8, t, now); } for (let n = 0; n < 22; n++) { const a = ramp(s, 1 + n * 0.12, 1.7 + n * 0.12), x = 62 + (n % 11) * 28, y = 226 + Math.floor(n / 11) * 18; if (a > 0.02) fade(a, () => (n % 3 === 1 ? W.jar(x, y + 6, 0.5) : cakeOn(x, y - 14 * (1 - a), 10))); } haze(200, 230, 200, 60, 0.8 * ramp(s, 2.6, 5)); king(352, 170, 11, now, JORAM); elisha(320, 172, 11, now);
    },
    home({ now, s }) {
      day(0.6); land(150); samaria(80, 196, 0.8, now, { lit: 0.9 }); const P = curve([90, 214], [150, 292], [280, 286], [R - 380, 190]), t = ramp(s, 0, 6.2); road(P, 26, 20, 0.85); for (let n = 0; n < 44; n++) { const q = cl(t * 1.1 - n * 0.013), [x, y] = P(q); if (q > 0) one(x + (RND[n] - 0.5) * 18, y - 6 + (RND[n + 50] - 0.5) * 14, ARAM, 5, q >= 1 ? 0 : 1, now); } men(pts(9, 60, 240, 40, 14, 4), now, 1, 5.4); elisha(118, 226, 11, now); fade(ramp(s, 4.4, 6), () => { at(210, 262, -1.5, () => spear(0, 24, 48, 1, 0)); at(232, 268, 1.62, () => spear(0, 24, 48, 1, 0)); }); W.tufts(236, 50, now, 26, '150,190,130');
    },
    siege({ now, s }) {
      K.sky(0.7); land(140); samaria(200, 222, 1, now, { lit: 0.45 }); const t = ramp(s, 0, 5.4); for (let n = 0; n < 130; n++) { const T = Math.PI * (0.5 + (n % 2 ? 1 : -1) * ((Math.floor(n / 2) + 0.5) / 65) * 0.98), w = RND[n + 500], q = cl(t * 1.7 - RND[n + 300] * 0.5), rx = 176 + w * 78, ry = 26 + w * 50, x = 200 + Math.cos(T) * rx, y = 222 + Math.sin(T) * ry; one(lerp(x + (x > 200 ? 280 : -280), x, q), lerp(y + 8, y, q), ARAM, 4.8, 1, now); } for (const [x, y, d] of [[8, 222, 1.2], [352, 246, 2], [58, 276, 2.6], [170, 262, 3], [306, 284, 3.4], [-60, 262, 2], [450, 270, 2.4]]) fade(ramp(s, d, d + 1), () => booth(x, y, 0.62, 0.9)); king(262, 276, 11.5, now, ARAM, ramp(s, 1, 2));
    },
    price({ now, s }) {
      K.sky(0.4); for (const [x, y, k] of [[48, 160, 0.85], [354, 160, 0.85], [-60, 172, 0.95], [460, 172, 0.95]]) house(x, y, k, now, { lit: 0.15 }); W.gateway(now, { lit: 0.3 }); W.ground(190, '#2d2b44'); const t = ramp(s, 0.4, 4); // 天平：一边一小把东西，一边一大堆银子
      const tilt = lerp(-0.12, 0.14, t); seg(200, 200, 200, 172, RIM, 1, 1.6); lit(200, 162, 10, now, FOLK, 0.8); const A = [200 - Math.cos(tilt) * 78, 200 - Math.sin(tilt) * 78], B = [200 + Math.cos(tilt) * 78, 200 + Math.sin(tilt) * 78]; seg(...A, ...B, WOOD, 1, 4); for (const [x, y] of [A, B]) { seg(x, y, x - 26, y + 38, RIM, 0.8, 1.1); seg(x, y, x + 26, y + 38, RIM, 0.8, 1.1); shape([[x - 30, y + 38], [x, y + 52, x + 30, y + 38]]); g.closePath(); fill('#6d4c34'); ink(RIM, 1, 1.3); } for (let n = 0; n < 5; n++) { ell(A[0] - 8 + n * 4, A[1] + 36 - (n % 2) * 3, 3, 2.3); fill('#a59a86'); ink('224,214,196', 1, 0.7); } silver(B[0], B[1] + 39, 0.72, Math.round(17 * t)); men(pts(7, 60, 246, 40, 22, 5).concat(pts(7, 344, 246, 40, 22, 9)), now, 0.42, 6);
    },
    wall({ now, s }) {
      K.sky(0.55); land(150); besiege(now); aram(pts(60, 200, 166, 320, 8, 9), now, 0.9, 3.6); rampart(196); W.ground(262, '#26243a'); const t = ramp(s, 0, 3); king(lerp(-20, 226, t), 180, 14, now, JORAM); men([[lerp(-60, 186, t), 184], [lerp(-80, 168, t), 184]], now, 0.8, 6); mum(110, 276, 12, now); say(118, 266, -0.75, now, WOMAN, ramp(s, 2.8, 3.6), 92, 20, 0.35); men(pts(8, 300, 278, 60, 8, 5), now, 0.4, 5.4);
    },
    empty({ now, s }) {
      K.sky(0.5); rampart(206); king(92, 190, 14, now, JORAM); mum(330, 266, 11, now); say(104, 194, 0.32, now, JORAM, ramp(s, 0, 0.8), 190, 18, 0.3); const a = ramp(s, 1, 2.4), k = ramp(s, 3, 5.4); vision(226, 96, 148, 66, a, () => { haze(226, 112, 120, 40, 0.5, '190,200,240'); ell(158, 122, 52, 13); fill('#7c664e'); ink(RIM, 1, 1.4); fade(1 - k, () => { for (let n = 0; n < 4; n++) W.sheaf(130 + n * 18, 124, 0.8); }); for (let n = 0; n < 12; n++) { ell(120 + RND[n] * 76, 116 + RND[n + 30] * 12, 2, 1); fill('rgba(230,200,130,0.8)'); } box(244, 104, 78, 26, '#66637f', STONE, 1, 1.4); box(251, 109, 64, 16, '#1a1828', STONE, 0.8, 1); fade(1 - k, () => { box(252, 113, 62, 12, '#7a2f52', '240,150,180', 1, 1); }); box(300, 130, 24, 12, '#33314c', STONE, 1, 1); });
    },
    pot({ now, s }) {
      hut(now, 0.12); const k = ramp(s, 2.4, 5); at(200, 250, 0, () => { for (const e of [-34, 0, 34]) { shape([[e - 11, 6], [e - 12, -8, e, -9], [e + 12, -7, e + 11, 6]]); g.closePath(); fill('#45405a'); ink(STONE, 1, 1); } shape([[-40, -58], [-36, -50, -46, -38], [-54, -12, -22, -8], [0, -4, 22, -8], [54, -12, 46, -38], [36, -50, 40, -58]]); g.closePath(); fill('#4a332c'); ink(RIM, 0.85, 1.6); ell(0, -58, 40, 9); fill('#0d0a12'); ink(RIM, 1, 1.4); }); for (let n = 0; n < 12; n++) { ell(180 + n * 4, 256 + (n % 3) * 2, 3, 1.7); fill('rgba(120,112,120,0.9)'); } haze(214, 256, 20, 9, 0.8 * (0.5 + 0.5 * Math.sin(now * 2)) * (1 - k), '255,120,60'); mum(76, 234, 12, now, 1 - 0.45 * k); mat(116, 262, 44); gone(116, 250, 8.5, '255,240,214', 0.9); lit(332, 226, 11.5, now, '200,180,236', 0.8); fade(ramp(s, 3.6, 5.4), () => { haze(372, 214, 26, 20, 0.6, '255,240,214'); one(382, 238, '255,240,214', 5.4, 0.85, now); box(344, 176, 22, 84, '#4a3528', WOOD, 1, 1.3); seg(351, 177, 351, 259, WOOD, 0.6, 1); seg(359, 177, 359, 259, WOOD, 0.6, 1); }); W.tears(80, 248, 284, now, k);
    },
    sackcloth({ now, s }) {
      K.sky(0.45); land(150); besiege(now); rampart(228); W.ground(280, '#26243a'); g.fillStyle = '#3b3957'; g.fillRect(L, 172, R - L, 56); seg(L, 172, R, 172, STONE, 0.7, 1.2); for (let n = 0; n < 15; n++) seg(L + n * 88, 172, L + n * 88 - 20, 228, STONE, 0.3, 1); king(66, 184, 15, now, JORAM); const t = ramp(s, 0.8, 3.4); path([[182, 178], [292, 178], [276, 222], [160, 222]]); g.closePath(); fill('#6e5a44'); ink('224,196,150', 1, 1.3); for (let n = 0; n < 9; n++) seg(180 - n * 2.4, 183 + n * 4.6, 290 - n * 1.7, 183 + n * 4.6, '224,196,150', 0.4, 1); for (let n = 0; n < 16; n++) seg(188 + n * 6.6, 179, 167 + n * 7, 221, '30,20,20', 0.45, 1); W.rent(226, 219, 1.4, t, '#54407e', JORAM); haze(226, 200, 80, 40, 0.5 * ramp(s, 3, 5), '236,206,160'); men(pts(18, 200, 284, 200, 6, 5), now, 0.75, 6); for (const x of [120, 290]) say(x, 272, -1.2, now, FOLK, ramp(s, 4, 5), 34, 14, 0.4);
    },
    oath({ now, s }) {
      K.sky(0.3); land(150); besiege(now, 1); rampart(196); const k = ramp(s, 1, 4.4); haze(110, 180, 110, 60, 1.2 * k, '240,90,70'); king(110, 180, 15, now, JORAM); say(124, 176, -0.2, now, JORAM, ramp(s, 0.4, 1.2), 50, 18, 0.4); vision(272, 96, 92, 50, ramp(s, 1.4, 2.8), () => { house(306, 128, 0.62, now, { lit: 0.8 }); elisha(306, 120, 9.5, now); at(lerp(190, 214, k), 92, 0, () => { path([[-20, -4], [2, -6], [24, 0], [2, 6], [-20, 4]]); g.closePath(); fill('#8f9ab8'); ink(IRON, 1, 1.2); box(-36, -3, 16, 6, '#6a4a32', RIM, 1, 1); ell(-37, 0, 4, 5); fill('#8a6a3a'); }); haze(214, 96, 40, 30, 0.8 * k, '240,90,70'); });
    },
    elders({ now, s }) {
      hut(now, 0.6); mat(150, 264, 190); elisha(104, 218, 14.5, now); lit(166, 238, 10, now, '226,214,190'); lit(196, 226, 10, now, '226,214,190'); lit(150, 256, 10, now, '226,214,190'); lit(206, 252, 10, now, '226,214,190'); lamp(60, 236, now, 1, 1); say(118, 212, 0, now, ELISHA, ramp(s, 0.2, 1), 46, 16, 0.4); const k = ramp(s, 4.6, 6.4); door(290, 250, 62, 104, k); box(282, 138, 78, 9, '#6a4a32', WOOD, 1, 1.3); if (k < 0.96) { g.save(); g.beginPath(); g.rect(290 + 62 * k, 146, 62 * (1 - k), 104); g.clip(); lit(lerp(420, 336, ramp(s, 1.6, 5)), 222, 8, now, LAMP); g.restore(); } const f = ramp(s, 2, 6); for (let n = 0; n < 5; n++) { const x = 366 + n * 14; ell(x, 264 + (n % 2) * 6, 4, 2.4); fill(`rgba(${JORAM},${cl(f * 5 - (4 - n)) * 0.9})`); } // 门外，主人的脚步声跟在后面
    },
    arrive({ now, s }) {
      K.sky(0.3); land(150); house(110, 236, 1.9, now, { lit: 1 }); elisha(110, 222, 12.5, now); const t = ramp(s, 0, 2.2), u = ramp(s, 1.2, 3.8); lit(lerp(420, 176, t), 246, 9, now, LAMP); king(lerp(460, 262, u), 236, 15, now, JORAM); prints((q) => [lerp(440, 276, q), 270], u, JORAM, 1.1, 0.09); say(248, 230, Math.PI, now, JORAM, ramp(s, 3.8, 4.6), 34, 18, 0.4); const k = ramp(s, 4.4, 6.6); haze(262, 236, 90, 60, 0.7 * k, '20,14,34'); samaria(330, 160, 0.42, now, { lit: 0.3 });
    },
  };
};
const P46 = (() => { const r = seeded(66), O = []; while (O.length < 46) { const x = (r() - 0.5) * 160, y = (r() - 0.5) * 72; if ((x / 80) ** 2 + (y / 36) ** 2 < 1 && O.every(([a, b]) => (a - x) ** 2 + (b - y) ** 2 > 110)) O.push([x, y]); } return O; })();

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
