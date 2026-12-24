// 《列王纪下》第 7 章故事版的画面：城门口的四个人、一夜走空的亚兰营、一路丢下的衣服、粮价。
// 光：以利沙 = 嫩绿，王约兰 = 紫（金额带），军官 = 金橙，四个患病的人 = 四点带灰斑的青灰光，亚兰人 = 红，城里百姓 = 暖白。
// 军官被踩倒：人群的光涌过城门，他的光熄成圈，不画伤。听见的声音 = 天边一道道声纹里隐约的车马。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ARAM, CAPTAIN, EARTH, JORAM, STONE, WOOD, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22007); return Array.from({ length: 900 }, () => r()); })(), FOLK = '244,222,196', FOUR = '176,206,204', RIM = '250,206,160', SILV = '214,224,244';

export const BEATS = [
  { at: '一细亚细面粉卖一舍客勒银子', set: 'tomorrow', dur: 7.5, p: {} },
  { at: '就算耶和华在天上开了窗户', set: 'windows', dur: 7.5, p: {} },
  { at: '城门口有四个长了皮肤病的人', set: 'four', dur: 7, p: {} },
  { at: '不如到亚兰人的营里去', set: 'choose', dur: 7.5, p: {} },
  { at: '那里一个人也没有', set: 'nobody', dur: 7.5, p: {} },
  { at: '一支大军的声音', set: 'sound', dur: 8, p: {} },
  { at: '就在黄昏逃跑', set: 'flee', dur: 7.5, p: {} },
  { at: '吃了喝了', set: 'eat', dur: 7, p: {} },
  { at: '去藏起来，又回来', set: 'hide', dur: 7.5, p: {} },
  { at: '我们这样做不对', set: 'wrong', dur: 7, p: {} },
  { at: '他们就去叫城门的守卫', set: 'call', dur: 7.5, p: {} },
  { at: '消息传进了王宫', set: 'palace', dur: 6.5, p: {} },
  { at: '埋伏在田野里', set: 'trap', dur: 7.5, p: {} },
  { at: '从城里剩下的马中取五匹', set: 'horses', dur: 6.5, p: {} },
  { at: '他们取了两辆战车', set: 'scouts', dur: 7, p: {} },
  { at: '整条路上满是衣服和器具', set: 'litter', dur: 8.5, p: {} },
  { at: '掠夺了亚兰人的营', set: 'plunder', dur: 7.5, p: {} },
  { at: '正如耶和华的话', set: 'price', dur: 7.5, p: {} },
  { at: '在城门口把他踩倒', set: 'trampled', dur: 7.5, p: {} },
  { at: '他亲眼看见了，却没有吃到', set: 'seen', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg } = K;
  const W = wonders(K), { booth, box, cakeOn, chariot, curve, day, donkey, elisha, fade, folks, gone, haze, house, hut, king, lamp, land, lit, mat, one, prints, pts, road, samaria, say, shape, spear, stillHorse, vision, wild } = W;
  const men = (P, now, a = 1, r = 5.6) => folks(P, now, { r, c: FOLK, a }), aram = (P, now, a = 1, r = 5.2) => folks(P, now, { r, c: ARAM, a }), cap = (x, y, r, now, a) => lit(x, y, r, now, CAPTAIN, a);
  /** 四个患病的人：每点光上几块灰斑，大小不一 */
  const four = (P, now, r = 8, a = 1) => P.forEach(([x, y], n) => { haze(x, y, r * 4, r * 3.4, 0.4 * a, FOUR); one(x, y, FOUR, r, a, now); const c = Math.cos(n * 1.9), d = Math.sin(n * 1.9); for (const [u, v, q] of [[0.52, 0.12, 0.2], [0.24, 0.42, 0.13], [0.66, -0.24, 0.11], [0.3, -0.06, 0.09], [0.5, 0.52, 0.1], [0.05, 0.68, 0.12]]) { ell(x + (u * c - v * d) * r, y + (u * d + v * c) * r, q * r * 0.9, q * r * 0.6, n + u * 4); fill(`rgba(104,126,134,${0.8 * a})`); } });
  const row4 = (x, y, d = 24) => [[x, y], [x + d, y + 7], [x + d * 2, y - 2], [x + d * 3, y + 6]];
  /** 近看的城门：两座石墩，木门关着几成 */
  const gate = (now, { open = 0, y = 214, lampA = 0.6 } = {}) => { for (const [x, w] of [[L, 160 - L], [240, R - 240]]) { box(x, 70, w, y - 70, '#36344f', STONE, 1, 1.5); for (let q = 0; q < 6; q++) for (let n = 0; n < 26; n++) { const u = x + n * 40 + (q % 2) * 18, v = 74 + q * 24; if (u + 36 < x + w && v < y - 14) { shape([[u, v + 3], [u, v, u + 4, v], [u + 34, v + 1], [u + 36, v + 1, u + 36, v + 5], [u + 35, v + 19], [u + 16, v + 22, u + 1, v + 19]]); g.closePath(); ink(STONE, 0.34, 1); } } } box(L, 62, R - L, 10, '#4a4866', STONE, 1, 1.2); box(152, 96, 96, 12, '#6a4a32', WOOD, 1, 1.4); box(160, 72, 80, 26, '#3c3a56', STONE, 1, 1.1); box(160, 108, 80, y - 108, '#0e0e1e'); if (open > 0) { g.save(); g.beginPath(); g.rect(160, 108, 80, y - 108); g.clip(); haze(200, 170, 60, 60, open * 1.2, '255,206,140'); g.restore(); } for (const e of [-1, 1]) { const w = 40 * (1 - open * 0.78), x = e < 0 ? 160 : 240 - w; box(x, 108, w, y - 108, '#5a3f2a', WOOD, 1, 1.4); for (let n = 1; n < 4; n++) if (n * 10 < w) seg(x + n * 10, 109, x + n * 10, y - 1, WOOD, 0.5, 1); } if (lampA) haze(200, 100, 90, 40, lampA * 0.6); };
  const flour = (x, y, k, a = 1, c = '#f1e6d2') => { shape([[x - 34 * k, y], [x - 14 * k, y - 26 * k, x, y - 30 * k], [x + 14 * k, y - 26 * k, x + 34 * k, y]]); g.closePath(); g.globalAlpha = a; fill(c); g.globalAlpha = 1; ink('255,250,236', a, 1.2); };
  const barley = (x, y, k, a = 1) => { flour(x, y, k, a, '#c9974a'); for (let n = 0; n < 40; n++) { const q = RND[n + 300], v = RND[n + 340] * 0.85; ell(x + (q - 0.5) * 62 * k * (1 - v), y - 2 - v * 26 * k, 2.4 * k, 1.1 * k, n); fill(`rgba(255,226,150,${0.9 * a})`); } };
  const silver = (x, y, k, count = 9) => { for (let n = 0; n < count; n++) { const row = n < 5 ? 0 : 1, u = x + (row ? n - 6.5 : n - 2) * 9 * k, v = y - row * 6 * k; path([[u - 6 * k, v], [u - 4 * k, v - 6 * k], [u + 2 * k, v - 7 * k], [u + 6 * k, v - 2 * k], [u + 5 * k, v]]); g.closePath(); fill(n % 3 ? '#9fabc6' : '#c3cce0'); ink(SILV, 1, 0.9); } };
  /** 丢在地上摊开的衣服：不规则的一片布，平贴地面 */
  const C = ['#7a3f52', '#3f6272', '#8a6a3a', '#56477c', '#4a6e52'];
  const cloth = (x, y, k, n, a = 1) => at(x, y, (RND[n + 10] - 0.5) * 0.7, () => { g.globalAlpha = a; path([[-20 * k, -8 * k], [12 * k, -10 * k], [24 * k, -1 * k], [18 * k, 9 * k], [-24 * k, 10 * k]]); g.closePath(); fill(C[n % 5]); path([[12 * k, -10 * k], [24 * k, -1 * k], [10 * k, -1 * k]]); g.closePath(); fill('rgba(250,226,200,0.55)'); g.globalAlpha = 1; path([[-20 * k, -8 * k], [12 * k, -10 * k], [24 * k, -1 * k], [18 * k, 9 * k], [-24 * k, 10 * k]]); g.closePath(); ink('244,216,190', 0.9 * a, 1); seg(-22 * k, 4 * k, 19 * k, 3.4 * k, '244,216,190', 0.7 * a, 1.1); seg(-22.6 * k, 6.6 * k, 18 * k, 6 * k, '244,216,190', 0.7 * a, 1.1); for (let q = 0; q < 8; q++) seg((-22 + q * 5.4) * k, 10 * k, (-23 + q * 5.4) * k, 14 * k, '244,216,190', 0.8 * a, 0.9); });
  const heap = (x, y, k, a = 1) => fade(a, () => { silver(x - 22 * k, y, 0.8 * k); for (let n = 0; n < 4; n++) { ell(x + 14 * k + n * 8 * k, y - 3 * k - (n % 2) * 4 * k, 5.4 * k, 2.8 * k); fill('#b98a34'); ink('255,220,130', 1, 0.9); } cloth(x + 4 * k, y - 14 * k, 0.8 * k, 3); });
  /** 亚兰营：一片帐篷，拴着的马和驴 */
  const T1 = [[-120, 176, 0.72], [-30, 170, 0.62], [58, 176, 0.72], [146, 168, 0.6], [236, 174, 0.7], [322, 168, 0.62], [408, 178, 0.74], [500, 172, 0.66]];
  const camp = (now, { lights = 0.8, beasts = 1, near = 1 } = {}) => { for (const [x, y, k] of T1) booth(x, y, k, lights); if (near) for (const [x, y, k] of [[-160, 244, 1.05], [330, 236, 1], [540, 246, 1.05]]) booth(x, y, k, lights); if (beasts) { stillHorse(96, 224, 0.62); donkey(158, 224, 0.62, -1, now, { walk: 0 }); seg(118, 204, 134, 224, RIM, 0.8, 1.1); seg(134, 206, 134, 228, WOOD, 1, 3); } };
  const thin = (x, y, k) => { stillHorse(x, y, k, ['#3c3648', '170,176,200', '190,180,170']); };
  return {
    tomorrow({ now, s }) {
      hut(now, 0.35); mat(110, 262, 130); elisha(84, 214, 15, now); king(318, 220, 13, now, JORAM); cap(354, 234, 11, now); men([[286, 250], [320, 262], [362, 262]], now, 0.6, 6.5); say(98, 210, 0, now, ELISHA_C, ramp(s, 0.2, 1), 80, 18, 0.35); const k = ramp(s, 3, 6); vision(212, 104, 142, 60, ramp(s, 1, 2.6), () => { box(80, 60, 34, 82, '#4a4866', STONE, 1, 1.1); box(310, 60, 34, 82, '#4a4866', STONE, 1, 1.1); flour(160, 140, 0.9 * k + 0.05, k); barley(226, 140, 0.95 * k + 0.05, k); silver(282, 140, 0.8, Math.max(1, Math.round(1))); });
    },
    windows({ now, s }) {
      // 他说的反话：天上开了窗，粮食往下掉
      const k = ramp(s, 1.4, 4), d = ramp(s, 5, 6.8); K.sky(0.8); land(180); W.ground(196, '#2a2841'); elisha(72, 232, 14, now); cap(300, 230, 13.5, now); king(344, 220, 12, now, JORAM); say(288, 224, Math.PI + 0.5, now, CAPTAIN, ramp(s, 0.2, 1) * (1 - ramp(s, 4, 5)), 60, 18, 0.35); { const a = k * (1 - 0.55 * d); fade(a, () => { path([[158, 34], [252, 30], [256, 80], [154, 82]]); g.closePath(); fill('#ffe9b4'); ink('255,246,214', 1, 3); path([[166, 41], [245, 38], [248, 73], [162, 75]]); g.closePath(); ink('214,160,84', 0.8, 1.2); for (const [a1, b1, c1] of [[156, 122, 0], [254, 290, 1]]) { path([[a1, 33], [b1, 22 + c1 * 2], [b1, 94], [a1, 81]]); g.closePath(); fill('#3a4574'); ink('255,226,160', 0.9, 1.4); path([[lerp(a1, b1, 0.22), 38], [lerp(a1, b1, 0.8), 32], [lerp(a1, b1, 0.8), 84], [lerp(a1, b1, 0.22), 78]]); g.closePath(); ink('255,226,160', 0.5, 1); } }); haze(206, 66, 110, 60, 1.2 * a, '255,226,150'); for (let n = 0; n < 70; n++) { const q = (((now * 0.24 + RND[n]) % 1) + 1) % 1, y = 78 + q * 110; ell(206 + (RND[n + 80] - 0.5) * (60 + q * 90), y, 2.8, 1.4, n); fill(`rgba(255,224,150,${0.95 * a * (1 - ramp(q, 0.7, 1))})`); } } say(86, 228, 0, now, ELISHA_C, d, 90, 18, 0.35); fade(d, () => { cakeOn(214, 270, 20); cakeOn(236, 274, 18); }); if (d > 0) { for (let n = 0; n < 9; n++) { ell(lerp(290, 246, n / 8), lerp(240, 264, n / 8), 1.8, 1.6); fill(`rgba(${CAPTAIN},${n < 5 ? d : 0})`); } }
    },
    four({ now, s }) {
      K.sky(0.6); gate(now, { open: 0, lampA: 0.25 }); W.ground(214, '#2a2841'); const P = row4(112, 250, 46); mat(180, 278, 210); four(P, now, 10.5, 0.55 + 0.45 * ramp(s, 0.4, 2.6)); for (const [n, d, o] of [[0, -0.15, 1.8], [2, Math.PI - 0.15, 3.4], [3, Math.PI, 4.8]]) say(P[n][0] + (n ? -12 : 12), P[n][1] - 6, d, now, FOUR, ramp(s, o, o + 0.7), 20, 12, 0.4); W.bowl(330, 278, 0.8, 0);
    },
    choose({ now, s }) {
      day(0.2); haze(330, 130, 160, 50, 0.8, '255,130,90'); land(150); samaria(48, 190, 0.6, now, { lit: 0.1 }); for (const [x, y, k] of [[296, 172, 0.5], [338, 180, 0.56], [380, 172, 0.5], [430, 180, 0.56]]) booth(x, y, k, 1); const a = ramp(s, 0.8, 2.2), b = ramp(s, 2.2, 3.4), c = ramp(s, 4, 6.8); road(curve([170, 262], [120, 240], [100, 210], [76, 190]), 12, 8, 0.6); road(curve([190, 262], [250, 262], [290, 230], [336, 190]), 14, 9, 0.8); fade(a, () => { gone(66, 176, 6, FOLK); gone(90, 200, 6, FOUR); }); fade(b * (1 - 0.4 * c), () => gone(148, 280, 6, FOUR)); const P = curve([190, 256], [250, 256], [290, 226], [330, 190]); [0, 1, 2, 3].forEach((n) => { const [x, y] = P(cl(c * 0.62 - n * 0.09)); const st = row4(158, 252, 22)[n]; const u = ramp(c, 0.05 + n * 0.09, 0.3 + n * 0.09); four([[lerp(st[0], x, u), lerp(st[1], y, u)]], now, 8.5); }); prints(P, c * 0.6, FOUR, 1, 0.07);
    },
    nobody({ now, s }) {
      day(0.12); haze(90, 130, 190, 50, 0.7, '255,120,90'); wild(150); camp(now, { lights: 0.9 }); W.fire(236, 268, 0.7, now, 0.6); W.jar(268, 270, 0.6); cakeOn(196, 274, 11); const t = ramp(s, 0.2, 3.4); four(row4(lerp(-130, 16, t), 262, 24), now, 8.5); prints((q) => [lerp(-100, 90, q), 280], t, FOUR, 1, 0.08); for (const [x, y, o] of [[58, 176, 3.4], [146, 168, 4], [236, 174, 4.6], [330, 236, 5.2]]) { const q = cl((s - o) / 1.4); ell(x, y - 6, 8 + 24 * q, 4 + 11 * q); ink(FOUR, (1 - q) * (s > o ? 1 : 0), 1.8); }
    },
    sound({ now, s }) {
      const k = ramp(s, 0.8, 3.4), f = ramp(s, 3.6, 6.4); day(0.1); wild(158); g.save(); for (const [x, y, d, sc, o] of [[40, 86, 1, 0.75, 0], [150, 66, 1, 0.65, 0.5], [262, 84, 1, 0.75, 0.9], [368, 64, 1, 0.65, 1.3], [-90, 70, 1, 0.7, 0.7], [490, 86, 1, 0.75, 1.1]]) fade(0.34 * ramp(s, 0.8 + o, 2.4 + o), () => chariot(x + ((now * 6) % 20), y, sc, now, { dir: d, run: 1 })); g.restore(); for (let n = 0; n < 8; n++) { const q = (((now * 0.22 + n / 8) % 1) + 1) % 1, y = 92 + q * 110; g.beginPath(); for (let m = 0; m <= 60; m++) { const x = L + (m / 60) * (R - L); g.lineTo(x, y + Math.sin(x * 0.06 + now * 5 + n) * (3 + 6 * (1 - q)) * Math.sin(x * 0.013 + n)); } ink('214,226,255', 0.85 * k * Math.sin(Math.PI * q), 1.7); } for (const [x, y, z] of T1) booth(x, y + 24, z, 0.9); for (const [x, y, z] of [[-130, 270, 1], [80, 262, 0.95], [330, 264, 1], [540, 270, 1]]) booth(x, y, z, 0.9); pts(34, 200, 250, 210, 34, 11).forEach(([x, y], n) => one(x + Math.sin(now * 7 + n * 2) * 5 * f, y + Math.cos(now * 6 + n) * 3 * f, ARAM, 5.6, 1, now));
    },
    flee({ now, s }) {
      day(0.1); haze(60, 130, 200, 50, 0.7, '255,120,90'); wild(150); camp(now, { lights: 0.9, beasts: 1 }); const t = cl(s / 6.4); for (let n = 0; n < 64; n++) { const x0 = RND[n + 400] * 420 - 20, y = 200 + RND[n + 480] * 84, q = cl(t * 1.7 - RND[n + 560] * 0.5); const x = x0 + q * q * 620; one(x, y, ARAM, 5.2, x > 780 ? 0 : 1, now); if (q > 0.02 && q < 1) seg(x - 18 * cl(q * 3), y, x - 7, y, ARAM, 0.5, 2); } for (let n = 0; n < 9; n++) cloth(40 + n * 42 + RND[n] * 14, 236 + (n * 37 % 44), 0.62, n, ramp(s, 2 + n * 0.3, 3 + n * 0.3)); W.dust(300, 288, 240, now, 0.8 * Math.sin(Math.PI * t));
    },
    eat({ now, s }) {
      // 帐篷里面：黑山羊毛的顶，两根柱
      K.sky(0.3); g.fillStyle = '#1d1826'; g.fillRect(L, 0, R - L, 320); shape([[L, 150], [-60, 96, 90, 58], [200, 92, 310, 58], [460, 96, R, 150], [R, -60], [L, -60]]); g.closePath(); fill('#2e2530'); ink(RIM, 0.9, 1.6); for (let n = 0; n < 22; n++) { const x = L + n * 56; shape([[x, 0], [x + 8, 40, x + 2, 78]]); ink(RIM, 0.16, 1); } for (const x of [90, 310]) seg(x, 58, x, 252, WOOD, 1, 5); W.ground(236, '#33283a'); mat(200, 270, 230); box(52, 224, 24, 22, '#5a3f2a', WOOD, 1, 1.2); lamp(64, 212, now, 1, 1.1); haze(200, 190, 170, 90, 0.8); const t = ramp(s, 0, 1.8), k = ramp(s, 2.2, 6); four([[lerp(-60, 124, t), 222], [lerp(-80, 164, t), 212], [lerp(480, 238, t), 212], [lerp(500, 280, t), 222]], now, 10.5); for (let n = 0; n < 9; n++) if (n / 9 >= k * 0.8) cakeOn(150 + (n % 5) * 24, 254 + Math.floor(n / 5) * 11, 12); W.jar(118, 272, 0.8); W.jar(290, 274, 0.8); for (const [x, o] of [[124, 2.4], [164, 3.2], [238, 4], [280, 4.8]]) { const q = cl((s - o) / 0.9); if (q > 0 && q < 1) cakeOn(lerp(200, x, q), lerp(254, 226, q) - Math.sin(q * Math.PI) * 14, 10); }
    },
    hide({ now, s }) {
      day(0.05); wild(150); booth(60, 214, 1.05, 0.9); booth(332, 214, 1.05, 0.9); shape([[150, 282], [162, 262, 200, 262], [238, 262, 250, 282]]); g.closePath(); fill('#141020'); ink(EARTH, 1, 1.4); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1; ell(200 + e * (54 + RND[n] * 18), 282 - RND[n + 20] * 10, 8, 4.6); fill('#5a4434'); ink(EARTH, 0.7, 0.9); } const a = cl((s - 0.4) / 2.6), b = cl((s - 3.6) / 2.6); heap(196, 278, 0.72, a >= 1 ? 1 : 0); heap(212, 270, 0.72, b >= 1 ? 1 : 0); if (a < 1) heap(lerp(74, 196, a), lerp(222, 272, a) - Math.sin(a * Math.PI) * 20, 0.72); if (a >= 1 && b < 1) heap(lerp(320, 212, b), lerp(222, 266, b) - Math.sin(b * Math.PI) * 20, 0.72, ramp(s, 3, 3.6)); const X = a < 1 ? lerp(74, 190, a) : s < 3.6 ? lerp(190, 306, ramp(s, 3, 3.6)) : lerp(306, 210, b); four([[X - 32, 236], [X - 10, 226], [X + 14, 228], [X + 36, 238]], now, 8.5); fade(ramp(s, 6.2, 7.2), () => { shape([[140, 286], [170, 272, 204, 272], [236, 272, 262, 286]]); g.closePath(); fill('#4a382c'); ink(EARTH, 1, 1.3); silver(196, 273, 0.6, 5); cloth(224, 276, 0.5, 3); });
    },
    wrong({ now, s }) {
      day(0.05); wild(150); booth(334, 214, 1.05, 0.8); shape([[40, 286], [70, 272, 104, 272], [136, 272, 162, 286]]); g.closePath(); fill('#4a382c'); ink(EARTH, 1, 1.3); silver(96, 273, 0.6, 5); cloth(124, 276, 0.5, 3); four([[196, 236], [232, 252], [262, 230], [298, 250]], now, 10.5); say(204, 226, -1.1, now, FOUR, ramp(s, 0.4, 1.2), 26, 14, 0.4); say(268, 222, -1.9, now, FOUR, ramp(s, 1.8, 2.6), 26, 14, 0.4); const k = ramp(s, 3, 5.6); vision(150, 96, 104, 54, ramp(s, 2.2, 3.6), () => { samaria(150, 144, 0.46, now, { lit: 0.05 + 0.9 * k }); men(pts(12, 150, 138, 74, 7, 7), now, 0.25 + 0.7 * k, 3.6); }); haze(238, 240, 100, 50, 0.7 * k);
    },
    call({ now, s }) {
      K.sky(0.8); gate(now, { open: 0, lampA: 0.4 }); W.ground(214, '#2a2841'); const t = ramp(s, 0, 2); four(row4(lerp(-120, 86, t), 252, 30), now, 9); men([[132, 54], [262, 54]], now, 1, 8); say(150, 240, -1.35, now, FOUR, ramp(s, 1.8, 2.6), 140, 24, 0.35); vision(312, 150, 82, 48, ramp(s, 3, 4.4), () => { for (const [x, y, k] of [[270, 146, 0.42], [312, 140, 0.4], [352, 148, 0.42]]) booth(x, y, k, 0.7); stillHorse(290, 178, 0.4); donkey(338, 178, 0.4, -1, now, { walk: 0 }); });
    },
    palace({ now, s }) {
      K.moon(60, 48, 12, 0.8); K.sky(1); land(170); samaria(210, 262, 1.15, now, { lit: 0.12 + 0.7 * ramp(s, 3.6, 5.6) }); const t = ramp(s, 0.4, 4.2), P = curve([210, 210], [150, 180], [256, 150], [210, 118]); for (let n = 0; n < 5; n++) { const q = cl(t * 1.3 - n * 0.09), [x, y] = P(q); one(x, y, FOLK, 6.4 - n * 0.7, 1 - n * 0.16, now); } for (let n = 0; n < 4; n++) { const q = cl((s - 0.4 - n * 0.9) / 1.6), [x, y] = P(cl(n * 0.3)); ell(x, y, 10 + q * 40, 5 + q * 16); ink('255,226,170', q > 0 ? (1 - q) : 0, 1.8); } king(210, 104, 12, now, JORAM, ramp(s, 3.8, 5)); men(row4(150, 278, 26).slice(0, 2), now, 0.6, 5);
    },
    trap({ now, s }) {
      W.ivoryHall(now, { lit: 0.35 }); king(92, 214, 15, now, JORAM); men([[52, 246], [92, 260], [134, 248]], now, 0.75, 7); say(106, 208, -0.2, now, JORAM, ramp(s, 0.2, 1), 36, 14, 0.4); const k = ramp(s, 2.6, 5); vision(258, 118, 128, 74, ramp(s, 0.8, 2.2), () => { box(130, 40, 260, 160, '#12142c'); samaria(200, 122, 0.34, now, { lit: 0.3 }); const P = [[208, 128], [224, 134], [238, 142], [250, 150]]; P.forEach(([x, y], n) => one(lerp(204, x, k), lerp(120, y, k), FOLK, 4.6, 1, now)); for (const [x, y, w] of [[316, 128, 30], [200, 172, 32], [322, 176, 34]]) { shape([[x - w, y], [x - w * 0.6, y - 17, x, y - 19], [x + w * 0.7, y - 15, x + w, y]]); g.closePath(); fill('#37334e'); ink(STONE, 1, 1.2); pts(7, x, y + 6, w * 0.8, 5, w).forEach(([u, v]) => one(u, v, ARAM, 4.4, 0.5 + 0.5 * k, now)); } });
    },
    horses({ now, s }) {
      K.sky(0.5); for (const [x, y, k] of [[-60, 172, 0.95], [48, 160, 0.85], [252, 156, 0.8], [354, 160, 0.85], [460, 172, 0.95]]) house(x, y, k, now, { lit: 0.12 }); W.ground(172, '#2d2b44'); const t = ramp(s, 1, 3.4); [[46, 226], [122, 250], [200, 226], [278, 250], [354, 228]].forEach(([x, y], n) => { haze(x, y - 20, 50, 34, 0.7 * ramp(s, 0.8 + n * 0.5, 1.6 + n * 0.5), LAMP); fade(0.45 + 0.55 * ramp(s, 0.8 + n * 0.5, 1.6 + n * 0.5), () => thin(x, y, 0.72)); }); lit(200, 274, 9, now, FOLK); say(212, 270, 0, now, FOLK, ramp(s, 0.2, 1), 34, 12, 0.4); seg(20, 262, 380, 262, WOOD, 0, 1); lit(64, 274, 6, now, FOLK, t); lit(336, 276, 6, now, FOLK, t);
    },
    scouts({ now, s }) {
      K.sky(0.7); land(150); samaria(60, 196, 0.75, now, { lit: 0.35 }); road(curve([80, 222], [170, 272], [280, 268], [R, 214]), 32, 28, 0.85); const t = ramp(s, 1, 6.6), go = t > 0 && t < 1 ? 1 : 0; king(48, 236, 12.5, now, JORAM); say(60, 232, 0, now, JORAM, ramp(s, 0, 0.8) * (1 - ramp(s, 2, 3)), 34, 14, 0.4); for (const [o, y] of [[0, 262], [-108, 268]]) { const x = lerp(170, 322, t) + o; chariot(x, y - 16 * t * (o ? 0.3 : 1), 0.88, now, { dir: 1, run: go }); lit(x - 14, y - 46 - 16 * t * (o ? 0.3 : 1), 8, now, FOLK); } W.dust(lerp(90, 200, t), 276, 130, now, go);
    },
    litter({ now, s }) {
      day(0.35 + 0.3 * ramp(s, 0, 7)); haze(330, 110, 160, 60, 0.8 * ramp(s, 2, 7), '255,190,130'); land(140); shape([[300, 140], [330, 154, 340, 176], [360, 200, 420, 214], [R, 236], [R, 140]]); g.closePath(); fill('#24598c'); ink('150,200,240', 0.9, 1.3); W.tufts(150, 60, now, 20, '140,170,120'); const P = curve([-120, 300], [120, 300], [90, 214], [350, 176]); road(P, 70, 18, 0.95); const t = ramp(s, 0.2, 7); for (let n = 0; n < 34; n++) { const q = 0.06 + n / 36, [x, y] = P(q), k = lerp(1.05, 0.34, q), a = ramp(t * 1.12, q - 0.02, q + 0.08), o = (RND[n + 200] - 0.5) * 66 * k; if (a < 0.01) continue; const u = x + o * 0.7, v = y + o * 0.35; if (n % 4 === 1) fade(a, () => W.shield(u, v, 0.5 * k)); else if (n % 4 === 3) at(u, v, 1.3 + RND[n] * 0.6, () => spear(0, 24 * k, 50 * k, a, 0)); else if (n % 8 === 2) fade(a, () => at(u, v, 1.4, () => W.jar(0, 0, 0.6 * k))); else cloth(u, v, 0.95 * k, n, a); } const [x, y] = P(cl(t * 0.94)), sc = lerp(0.8, 0.34, t); chariot(x, y - 4, sc, now, { dir: 1, run: t < 1 ? 1 : 0 }); lit(x - 12 * sc, y - 34 * sc, 8 * sc + 1.5, now, FOLK);
    },
    plunder({ now, s }) {
      day(0.75); land(150); samaria(20, 170, 0.5, now, { lit: 0.6 }); for (const [x, y, k] of [[190, 176, 0.66], [262, 170, 0.6], [334, 178, 0.68], [410, 172, 0.62], [300, 236, 1], [410, 246, 1]]) fade(1 - 0.8 * ramp(s, 1.5 + (500 - x) * 0.008, 3.5 + (500 - x) * 0.008), () => booth(x, y, k, 0.5)); const P1 = curve([50, 178], [70, 220], [140, 262], [290, 252]), t = cl(s / 7); road(P1, 16, 40, 0.8); for (let n = 0; n < 60; n++) { const q = (((t * 1.6 + n / 60) % 1) + 1) % 1, out = n % 2, [x, y] = P1(out ? q : 1 - q), a = ramp(t, 0, 0.08) * Math.min(1, q * 8, (1 - q) * 8), u = x + (RND[n + 100] - 0.5) * 22, v = y + (out ? -10 : 12) + (RND[n + 170] - 0.5) * 16; one(u, v, FOLK, 5, a, now); if (!out && a > 0.3) { if (n % 4 === 0) W.sack(u, v - 5, 0.36); else cloth(u, v - 9, 0.4, n); } } for (let n = 0; n < 8; n++) fade(ramp(s, 2 + n * 0.55, 2.8 + n * 0.55), () => (n % 2 ? W.sack(24 + (n % 4) * 26, 262 + Math.floor(n / 4) * 20, 0.6) : cloth(24 + (n % 4) * 26, 256 + Math.floor(n / 4) * 20, 0.7, n)));
    },
    price({ now, s }) {
      day(0.7); gate(now, { open: 1, lampA: 0 }); W.ground(214, '#3a3550'); const k = ramp(s, 0.4, 3.4); mat(200, 284, 280); flour(112, 276, 1.25 * k + 0.05, k); barley(212, 276, 1.4 * k + 0.05, k); W.basket(300, 280, 1.1 * k + 0.01); for (const [x, o] of [[112, 3.6], [212, 4.4]]) { const q = ramp(s, o, o + 1); if (q > 0) at(x + 48, lerp(214, 282, q), 0, () => silver(0, 0, 0.95, 1)); haze(x + 48, 278, 22, 14, q, SILV); } men(pts(24, 74, 232, 70, 12, 4).concat(pts(24, 326, 232, 70, 12, 8)), now, 1, 5.8); W.above(200, 0.6 * ramp(s, 4.6, 6.6), now, -10);
    },
    trampled({ now, s }) {
      day(0.6); gate(now, { open: 1, lampA: 0 }); W.ground(214, '#3a3550'); const t = cl(s / 7), k = ramp(s, 3, 4.4); if (k < 0.98) cap(200, 238, 13, now, 1 - k); if (k > 0.4) gone(200, 256, 13, CAPTAIN, (k - 0.4) * 1.7); for (let n = 0; n < 90; n++) { const q = Math.min(cl(t * 2.1 - RND[n + 300] * 0.95), 0.3 + RND[n + 610] * 0.7), x = lerp(200 + (RND[n + 390] - 0.5) * 50, 200 + (RND[n + 390] - 0.5) * 660, q ** 1.3), y = lerp(196, 300, q ** 0.8) - Math.abs(RND[n + 390] - 0.5) * 60 * q; const near = Math.hypot(x - 200, y - 256) < 32 && t > 0.8; if (q > 0.02 && !near) one(x, Math.min(y, 290), FOLK, 5.8, 1, now); }
    },
    seen({ now, s }) {
      day(0.6); gate(now, { open: 1, lampA: 0 }); W.ground(214, '#3a3550'); flour(276, 270, 1.05); barley(344, 274, 1.05); men(pts(18, 330, 232, 64, 12, 8), now, 1, 5.6); gone(92, 262, 9, CAPTAIN); const k = ramp(s, 1, 4); for (let n = 0; n < 10; n++) { const q = n / 9; if (q < k) { ell(lerp(108, 232, q), 262 - Math.sin(q * Math.PI) * 14, 2.4, 2); fill(`rgba(${CAPTAIN},${0.95 - 0.5 * q})`); } } cakeOn(300, 284, 12); vision(116, 116, 84, 46, ramp(s, 2.6, 4.4), () => { flour(160, 140, 0.5); elisha(74, 104, 11, now); cap(136, 130, 7.4, now); say(76, 106, 0.4, now, ELISHA_C, 1, 34, 12, 0.4); }); }
    ,
  };
};
const ELISHA_C = '150,230,150';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
