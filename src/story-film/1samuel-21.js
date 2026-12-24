// 《撒母耳记上》第 21 章故事版的画面：大卫在挪伯拿了圣饼和歌利亚的剑，逃到迦特装疯。
// 光：大卫 金，约拿单 青绿，祭司亚希米勒 清蓝，多益 赭红、带一根牧杖，亚吉 红光戴羽冠、坐着，他的臣仆 小红光，扫罗 紫加冠。
// 挪伯在右（东）的山上，迦特在左（西）的平原，红砖城墙。敬拜的地方照第 1 章的会幕画。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { STONE, WOOD } from './1samuel-5.js';
import { FOE } from './1samuel-1.js';
import { SAUL, court } from './1samuel-18.js';

export const PRIEST = '146,184,255', DOEG = '206,124,88';
const LINEN = '226,230,246', CORD = '236,190,130', BRICK = '206,130,96';
const RND = (() => { const r = seeded(2121); return Array.from({ length: 500 }, () => r()); })();

export const BEATS = [
  { at: '约拿单也回城里去了', set: 'apart', dur: 6.5, p: {} },
  { at: '你为什么独自一人', set: 'alone', dur: 7, p: {} },
  { at: '不要让任何人知道', set: 'errand', dur: 7, p: {} },
  { at: '给我五个饼', set: 'five', dur: 6.5, p: {} },
  { at: '守住自己', set: 'only', dur: 7, p: {} },
  { at: '撤下来，换上热的', set: 'bread', dur: 7.5, p: {} },
  { at: '他名叫多益', set: 'doeg', dur: 7, p: {} },
  { at: '他什么武器都没带', set: 'bare', dur: 6.5, p: {} },
  { at: '它裹在布里', set: 'wrap', dur: 7, p: {} },
  { at: '没有能比它的', set: 'take', dur: 6.5, p: {} },
  { at: '逃到迦特王亚吉那里', set: 'flee', dur: 7, p: {} },
  { at: '这不是那地的王大卫吗', set: 'song', dur: 7.5, p: {} },
  { at: '非常怕亚吉', set: 'fear', dur: 6.5, p: {} },
  { at: '在城门的门扇上乱划', set: 'scratch', dur: 7, p: {} },
  { at: '让口水流到胡子上', set: 'drool', dur: 6.5, p: {} },
  { at: '为什么把他带到我这里来', set: 'mad', dur: 6.5, p: {} },
  { at: '这个人能进我的家吗', set: 'shut', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, path, ring, seg, sky } = K;
  const C = court(K), { bowl, box, cam, curve, david, day, fade, haze, house, inside, jon, lance, land, loaf, lord, olive, one, palace, prints, quad, spear, road, saul, say, seat, shape, sheep, stoneAltar, sword, tabernacle, town, tufts, village } = C;
  const foe = (x, y, r, now, a = 1) => one(x, y, FOE, r, a, now);
  /** 细麻布的以弗得，挂在横杆上：两条肩带、一幅布、一条束带 */
  const ephod = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); seg(-34, -78, 34, -78, WOOD, 1, 4); for (const e of [-1, 1]) { box(e * 14 - 4, -78, 8, 28, '#9aa4c4', LINEN, 1, 1.1); seg(e * 32, -78, e * 32, 8, WOOD, 1, 3.4); } shape([[-22, -52], [22, -52], [25, -20, 23, 0], [0, 5, -23, 0], [-25, -20, -22, -52]]); g.closePath(); fill('#7f8ab0'); ink(LINEN, 1, 1.4); for (const q of [-14, -5, 5, 14]) seg(q, -48, q * 1.1, 0, LINEN, 0.4, 0.8); box(-24, -34, 48, 6, '#8a5c30', GOLD, 1, 1.1); shape([[4, -28], [8, -16, 5, -6]]); ink(GOLD, 1, 2); }));
  /** 祭司：清蓝的光 */
  const priest = (x, y, r, now, a = 1) => { haze(x, y, r * 5, r * 4, 0.5 * a, PRIEST); one(x, y, PRIEST, r, a, now); };
  /** 多益：赭红的光，一根直的牧杖 */
  const doeg = (x, y, r, now, a = 1) => { haze(x, y, r * 5, r * 4, 0.5 * a, DOEG); one(x, y, DOEG, r, a, now); fade(a, () => { path([[x + r * 1.9, y + r * 2.6], [x + r * 1.9, y - r * 2]]); ink(WOOD, 1, 2.6);  }); };
  /** 陈设饼的桌子：十二个饼叠成两摞；hot 是热气，off 是已经撤下的层数（0 到 6） */
  const table = (x, y, k, now, { n = 12, hot = 0, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (const e of [-46, 40]) box(e, -34, 6, 34, '#6a4a2e', GOLD, 1, 1.1); quad([[-54, -34], [-44, -46], [44, -46], [54, -34]], '#8a6238', GOLD, 1, 1.4); box(-54, -34, 108, 6, '#6a4a2e', GOLD, 1, 1.2); for (let m = 0; m < n; m++) loaf((m % 2 ? 22 : -22), -40 - Math.floor(m / 2) * 6.4, 15); if (hot > 0.02) for (let m = 0; m < 6; m++) { const u = (now * 0.24 + m / 6) % 1; shape([[-30 + m * 12, -82 - u * 30], [-26 + m * 12, -88 - u * 30, -30 + m * 12, -94 - u * 30], [-34 + m * 12, -100 - u * 30, -30 + m * 12, -106 - u * 30]]); ink('240,236,226', 0.75 * hot * Math.sin(Math.PI * u), 1.8); } }));
  /** 包着布的剑：横放着，open 掀开多少 */
  const wrapped = (x, y, k, rot, open = 0) => at(x, y, rot, () => { g.scale(k, k); sword(0, 0, 1.6, 0); const top = lerp(-104, 14, open); g.save(); g.beginPath(); g.rect(-40, top, 80, 60 - top); g.clip(); shape([[-13, 42], [-17, 0, -14, -50], [-12, -90, -5, -108], [0, -112, 5, -108], [12, -90, 14, -50], [17, 0, 13, 42]]); g.closePath(); fill('#6d6480'); ink(LINEN, 1, 1.4); for (let n = 0; n < 8; n++) seg(-15, 30 - n * 18, 15, 20 - n * 18, LINEN, 0.55, 1.2); g.restore(); });
  /** 挪伯：山坡上几间屋，前面一座会幕 */
  const nob = (now, { open = 0.4 } = {}) => { day(0.5); land(150, 1); village(344, 168, 0.5, 0.7, now, 4); tufts(176, 90, now, 90); tabernacle(292, 212, 0.8, now, { open, glow: 1, fence: 0 }); };
  const shrine = (now, o = {}) => inside(now, { vx: null, lx: 350, ...o });
  /** 迦特的城门：两座门楼、两扇木门。shut 从 0（开）到 1（关）；门口在 (cx, 236)，宽 112 */
  const gateway = (now, cx, shut, marks = 0) => { sky(0.7); land(150, 1); g.fillStyle = '#4a3440'; g.fillRect(L, 74, cx + 110 - L, 162); for (let y = 82, m = 0; y < 236; y += 12, m++) { seg(L, y, cx + 110, y, BRICK, 0.28, 0.8); for (let x = cx + 110 - (m % 2) * 12; x > L; x -= 24) seg(x, y, x, y + 12, BRICK, 0.2, 0.7); } seg(L, 74, cx + 110, 74, BRICK, 1, 3); seg(cx + 110, 74, cx + 110, 236, BRICK, 1, 1.6); for (const e of [-1, 1]) { const x = cx + e * 78; box(x - 22, 44, 44, 194, '#5a4048', BRICK, 1, 1.6); for (let y = 54; y < 236; y += 12) seg(x - 22, y, x + 22, y, BRICK, 0.35, 0.8); seg(x - 27, 44, x + 27, 44, BRICK, 1, 3.4); } box(cx - 56, 92, 112, 146, '#0a1022'); haze(cx, 180, 60, 70, 1 - shut, '255,190,120'); box(cx - 62, 82, 124, 12, '#7a5a34', WOOD, 1, 1.6); for (const e of [-1, 1]) { const w = lerp(16, 55, shut), x = e < 0 ? cx - 56 : cx + 56 - w; box(x, 94, w, 143, '#5a3e26', WOOD, 1, 1.6); for (let n = 1; n < 5; n++) seg(x + (w * n) / 5, 96, x + (w * n) / 5, 236, WOOD, 0.4, 0.9); for (const y of [118, 206]) box(x, y, w, 7, '#8a5c30', CORD, 1, 1); } if (marks > 0) { g.save(); g.beginPath(); g.rect(cx - 55, 96, 110, 140); g.clip(); for (let n = 0; n < 9; n++) { const q = cl(marks * 9 - n); if (q <= 0) continue; const x = cx - 44 + (n % 3) * 34, y = 128 + Math.floor(n / 3) * 25 + (n % 2) * 9, a = -0.9 + RND[n] * 1.8, c = Math.cos(a), s = Math.sin(a); for (let m = 0; m < 3; m++) { const ox = x - s * m * 5, oy = y + c * m * 5, l = (26 + RND[n + m * 9] * 16) * q; shape([[ox, oy], [ox + c * l * 0.5 - s * 5, oy + s * l * 0.5 + c * 5, ox + c * l, oy + s * l]]); ink('34,22,14', 1, 3.4); ink('255,220,168', 0.9, 1.4); } } g.restore(); } };
  /** 装疯的光：左右乱晃，拖着歪歪扭扭的影子 */
  const wild = (x, y, r, now, a = 1) => { const f = (t) => [x + Math.sin(t * 7.3) * 11 * a + Math.sin(t * 17) * 4 * a, y + Math.sin(t * 9.1 + 1) * 8 * a]; for (let n = 7; n > 0; n--) { const [p, q] = f(now - n * 0.045); ell(p, q, r * 0.8, r * 0.8); fill(`rgba(${GOLD},${0.09 * a})`); } const [p, q] = f(now); david(p, q, r, now); for (let n = 0; n < 5; n++) { const t = n * TAU / 5 + now * 1.4, c = Math.cos(t), s = Math.sin(t); path([[p + c * r * 1.6, q + s * r * 1.6], [p + c * r * 2 - s * 5, q + s * r * 2 + c * 5], [p + c * r * 2.5 + s * 4, q + s * r * 2.5 - c * 4], [p + c * r * 3, q + s * r * 3]]); ink(GOLD, 0.85 * a, 1.8); } return [p, q]; };
  const achish = (x, y, r, now) => { haze(x, y, r * 6, r * 5, 0.6, FOE); seat(x, y + r * 3.7, r * 0.105); lord(x, y, r, now, 1); };
  return {
    apart({ now, s }) {
      const t = ramp(s, 0, 6); sky(0.8); dawn(0.4); land(140, 1); village(46, 172, 0.56, 0.7, now, 3); tufts(170, 96, now, 120); const P = curve([190, 240], [130, 256], [80, 236], [50, 184]), Q = curve([216, 240], [270, 256], [330, 226], [400, 170]); road((q) => P(1 - q), 9, 24, 0.8); road(Q, 24, 8, 0.8); const [a, b] = P(t * 0.9), [c, d] = Q(t * 0.72); prints(P, t * 0.9, '104,222,176', 1, 0.06); prints(Q, t * 0.72, GOLD, 1, 0.06); jon(a, b - 8, lerp(12, 6, t), now, 1 - 0.3 * t); david(c, d - 10, 12, now);
    },
    alone({ now, s }) {
      const t = ramp(s, 0.2, 2.8), k = ramp(s, 2.6, 5); nob(now, { open: 0.3 + 0.6 * k }); const X = lerp(0, 122, t); prints((q) => [lerp(L, X - 8, q), 256 - 8 * Math.sin(q * 3)], 1, GOLD, 1.1, 0.035); david(X, 234, 12, now); const w = Math.sin(now * 17) * 1.8 * k; priest(lerp(286, 206, k) + w, lerp(196, 222, k), lerp(8, 12, k), now, ramp(s, 1.6, 2.6)); say(lerp(286, 206, k), 222, Math.PI, now, PRIEST, k, 26, 17); // 身后只有一行脚印，没有随从
    },
    errand({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 3.2, 5.6); nob(now, { open: 0.8 }); david(142, 232, 12, now); priest(238, 226, 12, now); say(142, 232, 0, now, GOLD, 1, 34, 17); haze(92, 92, 96, 60, 0.6 * t, SAUL); g.save(); ell(92, 92, 84, 48); g.clip(); fade(t, () => { g.fillStyle = '#1c2140'; g.fillRect(0, 30, 200, 130); land(108, 0.4); fade(1 - k, () => { palace(66, 124, 0.42, now); saul(100, 116, 7, now); david(136, 118, 5, now); prints((q) => [lerp(110, 134, q), 126], 1, GOLD, 0.7, 0.24); }); fade(k, () => { palace(50, 124, 0.42, now); david(lerp(126, 158, (now * 0.3) % 1), 118, 5, now); const q = (now * 0.6) % 1; lance(34 + q * 26, 130, 34, 0.7, Math.PI / 2); }); }); g.restore(); // 嘴上说王派他来；心里是另一回事：王在后面追杀他
    },
    five({ now, s }) {
      const t = ramp(s, 0.8, 4.4); shrine(now); david(94, 224, 12, now); say(94, 224, 0, now, GOLD, 1 - 0.5 * t, 28, 17); priest(300, 212, 12, now); for (let n = 0; n < 5; n++) fade(ramp(t, n / 5, n / 5 + 0.2), () => { const x = 146 + n * 26, y = 172 - Math.sin((n + 0.5) / 5 * Math.PI) * 26 + Math.sin(now * 1.6 + n) * 2; haze(x, y, 20, 16, 0.7); ell(x, y, 11, 6); ink(GOLD, 0.95, 1.6); }); // 先是五个空圈：他要的五个饼
    },
    only({ now, s }) {
      const t = ramp(s, 0.4, 2.8), k = ramp(s, 3.2, 5.6); shrine(now); const cloth = 236; haze(cloth, 176, 90, 70, 0.9 * t); table(cloth, 236, 1.05, now, { n: 12 }); for (let n = 0; n < 14; n++) { const u = (now * 0.14 + RND[n]) % 1; ell(cloth + (RND[n + 30] - 0.5) * 100, lerp(70, 180, u), 1.6, 3.4); fill(`rgba(${GOLD},${t * Math.sin(Math.PI * u)})`); } bowl(124, 252, 1.5, 0); priest(314, 210, 12, now); say(314, 210, Math.PI + 0.3, now, PRIEST, t * (1 - k), 20, 17); david(74, 220, 12, now); say(74, 220, -0.1, now, GOLD, k, 40, 17); // 左边盛平常饼的碗是空的；右边只有圣饼
    },
    bread({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3.2, 5); shrine(now); haze(252, 176, 90, 70, 0.8); table(252, 236, 1.05, now, { n: Math.round(lerp(12, 0, t)) }); if (k > 0) { haze(252, 170, 70, 50, 0.7 * k, '255,170,100'); fade(k, () => at(0, -26 * (1 - k), 0, () => table(252, 236, 1.05, now, { n: 12, hot: k }))); } priest(lerp(312, 178, Math.sin(Math.PI * cl(t))), 218, 12, now); david(70, 222, 12, now); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.6 + n * 0.4, 1.8 + n * 0.4), x1 = 104 + (n % 3) * 20 + (n > 2 ? 10 : 0), y1 = 250 - (n > 2 ? 9 : 0); fade(cl(q * 6), () => loaf(lerp(240, x1, q), lerp(170, y1, q) - Math.sin(Math.PI * q) * 40, 15)); } haze(122, 246, 50, 20, 0.7 * t);
    },
    doeg({ now, s }) {
      const t = ramp(s, 0.6, 3.6); cam(lerp(1.05, 1.16, t), 200, 200, 200, () => { day(0.35); land(150, 1); tabernacle(196, 200, 0.86, now, { open: 0.7, glow: 1, fence: 0 }); david(174, 216, 9, now); priest(222, 212, 9, now); for (let n = 0; n < 5; n++) loaf(152 + n * 9, 236 - (n % 2) * 4, 8); const X = lerp(384, 326, t); for (const [x, y] of [[372, 262], [352, 244], [396, 246]]) sheep(x, y, 0.62, 0, 1); doeg(X, 214, 13, now); for (let n = 0; n < 10; n++) { const u = n / 10; if (u < t) { const q = (now * 0.4 + u) % 1; ell(lerp(X - 16, 240, q), 214 - Math.sin(q * Math.PI) * 5, 1.8, 1.8); fill(`rgba(${DOEG},${0.95 * Math.sin(Math.PI * q)})`); } } }); // 站在一边，全看在眼里
    },
    bare({ now, s }) {
      const t = ramp(s, 0.4, 3); shrine(now); david(150, 220, 13, now); priest(306, 214, 12, now); say(150, 220, 0, now, GOLD, 1, 60, 18); for (const [x, f] of [[72, 0], [112, 1]]) { fade(ramp(t, f * 0.4, f * 0.4 + 0.5), () => { g.setLineDash([5, 4]); if (f) { shape([[x - 6, 176], [x - 9, 140, x - 5, 118], [x, 104], [x + 5, 118], [x + 9, 140, x + 6, 176]]); g.closePath(); ink('176,188,210', 0.9, 1.5); path([[x - 4, 180], [x - 4, 198], [x + 4, 198], [x + 4, 180]]); ink('176,188,210', 0.9, 1.5); } else { path([[x - 2, 236], [x - 2, 116], [x - 8, 108], [x, 84], [x + 8, 108], [x + 2, 116], [x + 2, 236]]); ink('176,188,210', 0.9, 1.5); } g.setLineDash([]); }); } // 矛和剑只有虚线：他两手空空
    },
    wrap({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 3, 6); shrine(now, { lx: 372 }); haze(206, 170, 110, 90, 0.5 + 0.4 * k); wrapped(lerp(210, 146, t), lerp(214, 224, t), 1.05, lerp(0.05, -0.12, t), 0.55 * k); ephod(232, 236, 1.5); priest(312, 208, 12, now); say(312, 208, Math.PI, now, PRIEST, 0.6, 18, 17); david(64, 224, 12, now); // 以弗得后面，布里裹着那把剑
    },
    take({ now, s }) {
      const t = ramp(s, 0.4, 2.8); shrine(now, { lx: 372 }); ephod(300, 236, 1.05); priest(340, 214, 10.5, now); const X = lerp(214, 170, t); haze(X, 140, 80, 110, 0.9 * t); at(0, 0, 0, () => { shape([[196, 252], [204, 238, 222, 243], [240, 232, 256, 246], [262, 254, 250, 257], [220, 262, 196, 252]]); g.closePath(); fill('#6d6480'); ink(LINEN, 1, 1.4); shape([[206, 250], [222, 244, 246, 250]]); ink(LINEN, 0.5, 1); }); sword(X, lerp(214, 196, t), 2.1, lerp(1.2, 0, t)); david(lerp(96, X - 4, t), lerp(224, 236, t), 13, now);
    },
    flee({ now, s }) {
      const t = ramp(s, 0, 6.4); sky(1); land(146, 1); town(38, 178, 0.6, now, { seed: 2, lit: 0.9 }); palace(368, 166, 0.36, now, 0.6); saul(368, 176, 5.5, now, 0.9); tufts(176, 90, now, 120); olive(232, 182, 0.7, now); const P = curve([400, 206], [330, 262], [150, 262], [46, 190]); road(P, 22, 13); const h = lerp(0.12, 0.8, t); prints(P, h, GOLD, 1.1, 0.045); const [x, y] = P(h); david(x, y - 13, 11.5, now); sword(x + 16, y - 6, 0.62, 0.7); for (let n = 0; n < 4; n++) { const q = (now * 0.6 + n / 4) % 1; seg(x + 28 + q * 20, y - 20 + n * 5, x + 44 + q * 28, y - 20 + n * 5, GOLD, 0.9 * Math.sin(Math.PI * q), 1.4); }
    },
    song({ now, s }) {
      const t = ramp(s, 0.6, 2.6), k = ramp(s, 2.6, 6); gateway(now, 96, 0.1); achish(96, 184, 12, now); for (let n = 0; n < 5; n++) { const [x, y] = [[176, 214], [196, 244], [164, 254], [120, 250], [218, 222]][n]; foe(x, y, 7, now); if (n !== 3) say(x, y, 0, now + n, FOE, t, 14, 10); } david(296, 232, 12, now); // 歌里数的：扫罗一小堆，大卫一大堆
      haze(236, 104, 40, 40, 0.5 * k, SAUL); haze(338, 90, 74, 60, 0.7 * k); fade(k, () => saul(236, 92, 7, now)); for (let n = 0; n < 5; n++) fade(ramp(k, n / 14, n / 14 + 0.1), () => spear(222 + n * 5, 128 - (n % 2) * 4, 26, 1.2 + (n % 3) * 0.3, '206,130,96')); for (let n = 0; n < 52; n++) { const row = Math.floor(n / 13), x = 290 + row * 9 + (n % 13) * (6.4 - row * 1.2); fade(ramp(k, n / 80 + 0.2, n / 80 + 0.32), () => spear(x, 132 - row * 10 + (n % 3) * 2, 26, 1.15 + RND[n] * 0.8, '206,130,96')); } fade(ramp(k, 0.5, 0.9), () => david(338, 74, 9, now));
    },
    fear({ now, s }) {
      const t = ramp(s, 0.4, 3.6); cam(lerp(1, 1.15, t), 210, 206, 206, () => { gateway(now, 80, 0.1); haze(210, 220, 260, 120, 0.5 * t, '150,40,44'); achish(80, 184, lerp(12, 15, t), now); const w = Math.sin(now * 19) * 2.2 * t; for (let n = 0; n < 9; n++) { const a = lerp(2.2, -2.2, n / 8), r = lerp(118, 62, t); foe(246 + Math.cos(a) * r * 1.2, 222 + Math.sin(a) * r * 0.55, 7, now); } haze(246, 224, 40, 30, 0.6 * (1 - 0.5 * t)); david(246 + w, 226, lerp(12, 7.5, t), now, 1 - 0.15 * t); for (let n = 0; n < 3; n++) { const u = (now * 0.5 + n / 3) % 1; ell(246 + (n - 1) * 9, 238 + u * 12, 1.6, 2.6); fill(`rgba(170,206,255,${t * Math.sin(Math.PI * u)})`); } });
    },
    scratch({ now, s }) {
      const t = ramp(s, 0.4, 6); cam(1.1, 200, 190, 192, () => { gateway(now, 176, 1, t); for (let n = 0; n < 4; n++) foe(302 + (n % 2) * 30, 214 + Math.floor(n / 2) * 28, 7, now); wild(176 + Math.sin(s * 2.4) * 40, 178 + Math.cos(s * 3.1) * 18, 11, now, 1); }); // 光在门扇上乱窜，划出一道道印子
    },
    drool({ now, s }) {
      const t = ramp(s, 0.4, 3.4); cam(1.3, 214, 204, 200, () => { gateway(now, 130, 1, 1); for (let n = 0; n < 3; n++) foe(318, 176 + n * 32, 7, now); const x = 214 + Math.sin(now * 2.1) * 13 + Math.sin(now * 5.3) * 4, y = 196 + Math.sin(now * 3.4) * 6; haze(x, y, 70, 60, 0.8); david(x, y, 14, now); for (let n = 1; n < 9; n++) { const q = now - n * 0.09; ell(214 + Math.sin(q * 2.1) * 13 + Math.sin(q * 5.3) * 4, 196 + Math.sin(q * 3.4) * 6, 5 - n * 0.4, 5 - n * 0.4); fill(`rgba(${GOLD},${0.16 - n * 0.015})`); } const w = ramp(s, 1, 5); shape([[214 - 25 * w, 252], [214 - 20 * w, 247, 214 - 4 * w, 249], [214 + 12 * w, 246, 214 + 23 * w, 251], [214 + 28 * w, 256, 214 + 10 * w, 257], [214 - 12 * w, 260, 214 - 25 * w, 252]]); g.closePath(); fill('rgba(150,186,226,0.55)'); ink('214,234,255', 0.9 * w, 1.1); }); // 光歪歪斜斜地晃，门扇上留着乱划的长印，地上一小滩口水；光点上不画五官
    },
    mad({ now, s }) {
      const t = ramp(s, 0.4, 2.8); gateway(now, 86, 0.1); achish(86, 178, 14, now); say(86, 178, 0.1, now, FOE, t, 44, 24, 0.5); foe(lerp(330, 232, t), 212, 8, now); foe(lerp(376, 278, t), 250, 8, now); foe(lerp(384, 296, t), 206, 8, now); wild(lerp(356, 258, t), 230, 10.5, now, 1);
    },
    shut({ now, s }) {
      const t = ramp(s, 1.4, 3.6), k = ramp(s, 3.2, 7.2); gateway(now, 104, t, 0); if (t < 0.75) achish(104, 180, 12, now); else { haze(104, 176, 36, 50, 0.5, FOE); } if (t >= 0.75 && t < 1) seg(104, 96, 104, 236, '255,190,120', 1 - t, 3); for (const [x, y] of [[158, 252], [186, 236]]) foe(lerp(x + 40, x, t), y, 7, now); const X = lerp(236, 356, k), Y = 232 - 12 * k; prints((q) => [lerp(230, X - 8, q), 254 - 12 * q], k, GOLD, 1.1, 0.1); if (k < 0.12) wild(X, Y, 11, now, 1 - k / 0.12); else david(X, Y, 11, now); // 门关上了，正好放他走
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
