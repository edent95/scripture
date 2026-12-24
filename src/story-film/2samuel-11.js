// 《撒母耳记下》第 11 章故事版的画面：大卫派人把乌利亚的妻子接来，又写信要乌利亚死在城墙下。
// 光：大卫 金加王冠，拔示巴 淡粉，她丈夫乌利亚 陶土色，约押 暗玫红，以色列人和臣仆 蓝白，亚扪人 红；上帝不画样子，只有从上面来的金光。
// 洗澡只画远处一盆水和一盏光；接她来的是王派去的两个人，一前一后。乌利亚的死只画城墙下灭掉的一圈光，那一圈后面几刻一直在。
// 方位：王宫在左，她家在右（同一座城）；拉巴城在河东，路上往右走。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { STONE, WOOD } from './1samuel-5.js';
import { court } from './1samuel-18.js';
import { BATHSHEBA, HEIR, JOAB, URIAH } from './2samuel-7.js';
import { ammon } from './2samuel-10.js';

const RND = (() => { const r = seeded(2911); return Array.from({ length: 1000 }, () => r()); })();

export function palace(K) {
  const { g, at, ell, fill, ink, ring, seg } = K;
  const Z = ammon(K), { cedar, day, haze, house, land, man, one, shape } = Z, { arrow } = court(K);
  /** 王宫（左）和她家（右）在同一座城里。lit 她家的灯；屋顶高 138 */
  const street = (now, { k = 0.2, lit = 0.8, pal = 0.9, far = 0.4 } = {}) => { day(k); land(150); for (let n = 0; n < 9; n++) { const x = -330 + n * 118 + RND[n] * 30; if (x > 10 && x < 170) continue; house(x, 172 + RND[n + 9] * 6, 0.42, now, { stair: 0, lit: far * RND[n + 20] }); } house(326, 214, 0.8, now, { stair: 0, lit, c: BATHSHEBA }); cedar(100, 226, 0.95, now, { lit: pal }); };
  /** 灭掉的那一圈：陶土色 */
  const gone = (x, y, r, a = 1) => { ring(x, y, r, URIAH, 0.95 * a, 2); ring(x, y, r * 1.7, URIAH, 0.3 * a, 1); };
  /** 写在薄皮上的信：open 展开几成；没展开时对折两次、用细绳扎着。字从右往左写 */
  const letter = (x, y, k, open = 0, write = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); haze(0, 0, 40 + 40 * open, 34 + 22 * open, 0.6); if (open < 0.05) { shape([[-14, -8], [0, -10, 14, -8], [15, 0, 14, 8], [0, 9, -14, 8], [-15, 0, -14, -8]]); g.closePath(); fill('#c4ac80'); ink('255,240,204', 1, 1.3); for (const v of [-6.4, -4]) seg(-13, v, 13, v - 0.6, '120,86,54', 0.7, 0.9); seg(5, -9, 5, 9, '110,60,40', 1, 1.6); ell(5, 1, 4.4, 3.8); fill('#8a4a34'); ink('230,170,130', 1, 1); return; } const w = 14 + 26 * open, h = 9 + 31 * open; shape([[-w, -h], [-w * 0.4, -h - 4, 0, -h - 1], [w * 0.6, -h - 4, w, -h + 1], [w - 3, 0, w + 1, h], [w * 0.3, h + 3, -w * 0.3, h], [-w * 0.8, h + 3, -w + 1, h - 1], [-w + 3, 0, -w, -h]]); g.closePath(); fill('#bfa87c'); ink('255,240,204', 1, 1.4); for (let r = 0; r < 6; r++) { const q = cl(write * 6 - r); let u = 0; for (let m = 0; u < (w - 9) * 2 * q; m++) { const d = 3 + RND[r * 17 + m + 100] * 8; seg(w - 9 - u, -h + 9 + r * (h * 2 - 16) / 5.6, w - 9 - Math.min((w - 9) * 2 * q, u + d), -h + 9 + r * (h * 2 - 16) / 5.6, '82,58,36', 0.95, 1.9); u += d + 3.6; } } });
  const bath = (x, y, r = 11, now = 0, a = 1) => man(x, y, BATHSHEBA, r, now, a), uri = (x, y, r = 11, now = 0, a = 1) => man(x, y, URIAH, r, now, a);
  /** 一盆水：宽口的陶盆，水面有光 */
  const basin = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-26, -14], [-22, 0, -12, 3], [12, 3], [22, 0, 26, -14]]); g.closePath(); fill('#7a4e3a'); ink('236,176,130', 1, 1.5); shape([[-26, -14], [0, -21, 26, -14], [0, -8, -26, -14]]); g.closePath(); fill('#3a78a8'); ink('190,226,250', 1, 1.2); for (const d of [0, 1]) { const q = ((now * 0.25 + d * 0.5) % 1); seg(-14 * q - 2, -14 + d, 14 * q + 2, -14 + d, '220,240,255', 0.8 * (1 - q), 1); } });
  /** 当时的剑：叶子形的刃，短木柄，没有护手。尖朝下时尖在 (x, y) */
  const sword = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[0, 0], [-7, -12, -7, -26], [-3, -40, -4, -50], [4, -50], [3, -40, 7, -26], [7, -12, 0, 0]]); g.closePath(); fill('#5a6886'); ink('226,234,250', 1, 1.4); seg(0, -5, 0, -48, '226,234,250', 0.7, 0.9); shape([[-4, -50], [-3, -57, -3, -63], [0, -67, 3, -63], [3, -57, 4, -50]]); g.closePath(); fill('#5c4028'); ink(WOOD, 1, 1.3); for (const v of [54, 58, 62]) seg(-3, -v, 3, -v, WOOD, 0.9, 1); });
  return { ...Z, arrow, basin, bath, gone, letter, one, street, sword, uri };
}

export const BEATS = [
  { at: '围困亚扪人的京城拉巴', set: 'siege', dur: 7, p: {} },
  { at: '大卫却留在耶路撒冷', set: 'stay', dur: 6.5, p: {} },
  { at: '在王宫的平顶屋顶上走来走去', set: 'roof', dur: 8, p: {} },
  { at: '赫人乌利亚的妻子吗', set: 'who', dur: 7.5, p: {} },
  { at: '大卫派使者去把她取来', set: 'taken', dur: 8, p: {} },
  { at: '我怀孕了', set: 'child', dur: 7, p: {} },
  { at: '把赫人乌利亚送到我这里来', set: 'recall', dur: 7.5, p: {} },
  { at: '王的一份礼物', set: 'gift', dur: 7, p: {} },
  { at: '乌利亚却睡在王宫门口', set: 'door', dur: 7.5, p: {} },
  { at: '约柜和以色列、犹大都住在棚子里', set: 'booths', dur: 8, p: {} },
  { at: '我决不做这件事', set: 'oath', dur: 6.5, p: {} },
  { at: '把他灌醉了', set: 'drunk', dur: 8, p: {} },
  { at: '交在乌利亚手里带去', set: 'carry', dur: 7.5, p: {} },
  { at: '把乌利亚派到战事最猛烈的前面', set: 'read', dur: 7.5, p: {} },
  { at: '派在他知道有勇士的地方', set: 'place', dur: 7, p: {} },
  { at: '城里的人出来交战', set: 'fall', dur: 8, p: {} },
  { at: '王要是发怒', set: 'charge', dur: 7, p: {} },
  { at: '抛下一块上磨石', set: 'stone', dur: 7, p: {} },
  { at: '射箭的人从城墙上射下来', set: 'report', dur: 7.5, p: {} },
  { at: '刀剑吞吃人', set: 'sword', dur: 7.5, p: {} },
  { at: '就为他哀哭', set: 'mourn', dur: 7.5, p: {} },
  { at: '把她接到自己家里', set: 'home', dur: 7.5, p: {} },
  { at: '在耶和华眼中是件恶事', set: 'eyes', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, ring, seg, sky, jar } = K;
  const Z = palace(K), { ark, arrow, basin, bath, booth, bowl, cam, cedar, cedarRoom, city, crown, curve, dav, day, dots, fade, foe, folk, gone, haze, house, jordan, land, letter, man, mat, one, out, ph, prints, road, room, sack, say, seat, shape, spear, stones, street, sword, table, tears, troop, tufts, uri } = Z;
  /** 城墙底下：墙在右边，门在墙中间，墙头高 WY */
  const WX = 262, WY = 84;
  const wall = (now, gate = 0.4) => { day(0.3); land(168); g.fillStyle = '#4a2f34'; g.fillRect(WX, WY, R - WX, 128); for (let r = 0; r < 11; r++) { seg(WX, WY + 12 + r * 11, R, WY + 12 + r * 11, FOE, 0.28, 0.8); for (let n = 0; n < 28; n++) { const x = WX + n * 22 + (r % 2) * 11; seg(x, WY + 1 + r * 11, x, WY + 12 + r * 11, FOE, 0.22, 0.8); } } seg(WX - 5, WY, R, WY, '236,170,140', 1, 3); seg(WX, WY, WX, WY + 128, '236,170,140', 0.9, 1.4); const q = g.createLinearGradient(0, 150, 0, 212); q.addColorStop(0, `rgba(255,190,110,${0.3 * gate})`); q.addColorStop(1, `rgba(255,220,150,${gate})`); g.fillStyle = '#1a1018'; g.fillRect(306, 148, 44, 64); g.fillStyle = q; g.fillRect(306, 148, 44, 64); for (const e of [303, 353]) seg(e, 146, e, 212, WOOD, 1, 4); seg(298, 146, 358, 146, WOOD, 1, 5); };
  return {
    siege({ now, s }) {
      const t = ramp(s, 0.4, 5.6); day(0.6); land(150); ph.town(210, 206, 0.86, now, { lit: 0.7, gate: 1 - 0.85 * t }); for (let n = 0; n < 5; n++) { const q = ((now * 0.12 + n * 0.21) % 1); seg(92 + n * 60, 126 - q * 40, 95 + n * 60, 110 - q * 40, '170,160,170', 0.4 * (1 - q) * t, 5); } for (let n = 0; n < 34; n++) { const a = Math.PI * (-0.06 + 1.12 * (n / 33)), q = cl(t * 1.7 - (Math.abs(n - 17) / 17) * 0.7), x = lerp(-60, 206 + Math.cos(a) * 178, q), y = lerp(246, 206 + Math.sin(a) * 58 + (n % 2) * 9, q); folk(x, y, 5, cl(q * 3)); if (n % 2) spear(x + 6, y + 9, 26, cl(q * 3), (206 - x) / 700); } man(lerp(-40, 96, t), 262, JOAB, 11, now);
    },
    stay({ now, s }) {
      const t = ramp(s, 0.2, 5.4), P = curve([190, 214], [260, 246], [330, 226], [470, 236]); day(0.55); land(164); city(140, 216, 0.95, now, { lit: 0.7 }); road(P, 16, 30, 0.5); for (let n = 0; n < 12; n++) { const [x, y] = P(cl(0.3 + t * 0.9 - n * 0.045)); folk(x, y - 5, 4.4, 1); if (n % 2) spear(x + 5, y + 2, 22, 1, 0.12); } prints(P, 1, LAMP, 1.1, 0.06); dav(140, 142 - 4, 10, now); haze(140, 138, 70, 50, 0.8 * t); // 全军都走远了，王的光还在城里
    },
    roof({ now, s }) {
      const t = ramp(s, 0, 3.4), k = ramp(s, 2.8, 6.8), x = t < 1 ? lerp(34, 168, t) : 168; street(now, { k: 0.45 - 0.2 * k, lit: 0.5 }); prints((q) => [lerp(30, 160, q), 133], t, GOLD, 0.9, 0.1); dav(x - 4 * Math.sin(s * 1.6) * (1 - k), 122, 11.5, now); haze(284, 226, 40, 32, 0.9 * k, BATHSHEBA); basin(270, 236, 0.66, now); bath(294, 224, 5.4, now, 0.4 + 0.6 * k);
    },
    who({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.8, 6.4); street(now, { k: 0.15, lit: 0.8 }); dav(70, 122, 11.5, now); one(126, 126, LAMP, 7, 1, now); say(118, 124, Math.PI, now, LAMP, t * (1 - 0.5 * k), 36, 10); bath(302, 236, 8, now, 0.6 + 0.4 * t); gone(330, 236, 8, 0); ring(330, 236, 8, URIAH, 0.9 * t, 1.7); dots(curve([336, 230], [392, 206], [392, 146], [364, 108]), k, URIAH, 11, 2); fade(k, () => { ph.town(352, 96, 0.2, now, { lit: 0.6, gate: 0.4 }); for (let n = 0; n < 7; n++) folk(322 + n * 10, 104 + (n % 2) * 4, 2.6); }); uri(364, 110, 5.4, now, k); // 她的丈夫不在家，在远处围城
    },
    taken({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 7.2), P = curve([112, 236], [170, 272], [250, 268], [300, 238]); street(now, { k: 0.05, lit: 0.8 * (1 - k) }); road(P, 12, 14, 0.4); const q = k > 0 ? 1 - k : t; dav(74, 122, 11, now); dots((u) => [lerp(80, 108, u), lerp(134, 222, u)], ramp(s, 0, 1), GOLD, 7, 1.8); prints(P, t, LAMP, 1, 0.06); for (const d of [-0.11, 0.11]) { const [x, y] = P(cl(q * 0.86 + 0.09 + d)); one(x, y - 6, LAMP, 7, 1, now); } const [x, y] = P(q * 0.86 + 0.09); if (k > 0) bath(x, y - 6, 9, now); else bath(306, 236, 9, now); // 两个使者一前一后，把她带到王宫去；她家的灯灭了
    },
    child({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.4, 6.2); cam(1.25, 236, 210, 200, () => { street(now, { k: 0.5, lit: 0.8 }); bath(300, 238, 10.5, now); haze(322, 246, 34, 28, 0.9 * t, HEIR); one(320, 245, HEIR, 4.2, t, now); const [x, y] = [lerp(284, 128, k), 246 + Math.sin(k * 3) * 8]; one(x, y, LAMP, 6.4, 1, now); dots((q) => [lerp(288, 128, q), 246 + Math.sin(q * 3) * 8 - 12], k, BATHSHEBA, 12, 2.1); dav(100, 214, 11, now); });
    },
    recall({ now, s }) {
      const t = ramp(s, 0.2, 7), P = curve([350, 200], [280, 258], [180, 254], [86, 224]); day(0.6); land(150); jordan(224, 150, now, 24); city(66, 206, 0.56, now, { lit: 0.8 }); ph.town(358, 186, 0.4, now, { lit: 0.6, gate: 0.2 }); for (let n = 0; n < 9; n++) folk(306 + n * 13, 212 + (n % 2) * 7, 4); man(334, 226, JOAB, 8, now); road(P, 16, 18, 0.5); tufts(180, 80, now, 34); dav(56, 236, 11, now); const [x, y] = P(t); prints(P, t, URIAH, 1.1, 0.05); uri(x, y - 7, 10.5, now); spear(x + 14, y + 6, 36, 1, -0.05);
    },
    gift({ now, s }) {
      const t = ramp(s, 0.2, 6), P = curve([112, 240], [170, 262], [220, 262], [286, 248]); street(now, { k: 0.15, lit: 1 }); dav(74, 122, 11, now); bath(330, 206, 6, now); const at0 = (q) => P(cl(q)); { const [x, y] = at0(0.1 + t * 0.36); uri(x, y - 7, 10.5, now); } for (let n = 0; n < 3; n++) { const [x, y] = at0(t * 0.32 - n * 0.11 - 0.02); fade(cl(t * 8 - n * 1.6), () => { one(x, y - 5, LAMP, 5.6, 1, now); if (n === 1) sack(x + 1, y - 8, 0.55); else jar(x, y - 9, 18, 1); }); } dots((q) => at0(0.5 + q * 0.5), t, GOLD, 9, 1.8); haze(326, 214, 70, 50, 0.6 * t, BATHSHEBA);
    },
    door({ now, s }) {
      const t = ramp(s, 0.4, 4); cam(1.18, 180, 214, 206, () => { street(now, { k: 0, lit: 0.9, pal: 0.6 }); K.moon(250, 82, 1); for (const [x, y] of [[36, 238], [64, 250], [160, 250], [188, 238]]) { mat(x, y + 5, 26, 1); one(x, y - 3, LAMP, 5.4, 0.7, now); } mat(112, 248, 36, 1); uri(lerp(170, 112, t), lerp(262, 239, t), lerp(10.5, 9, t), now, lerp(1, 0.85, t)); prints((q) => [lerp(200, 122, q), lerp(270, 256, q)], t, URIAH, 0.9, 0.12); bath(330, 206, 6, now); });
    },
    booths({ now, s }) {
      const t = ramp(s, 0.2, 3.4), k = ramp(s, 3, 7); sky(1); land(166); booth(200, 214, 1.05, 1); haze(200, 196, 80, 60, 0.9 * t); ark(200, 208, 0.62, now, { glow: t }); for (const [x, y, z] of [[60, 206, 0.7], [336, 204, 0.72], [-50, 214, 0.8], [450, 214, 0.8], [118, 190, 0.46], [282, 188, 0.46]]) { booth(x, y, z, 1); for (const d of [-9, 9]) one(x + d * z, y - 5, LAMP, 4.4, t, now); } man(200, 254, JOAB, 10, now, 0.4 + 0.6 * k); for (let n = 0; n < 17; n++) { const x = 34 + n * 21 + RND[n] * 10, y = 246 + RND[n + 20] * 26; if (Math.abs(x - 200) > 18) one(x, y, LAMP, 4.6, k, now); } uri(24, 238, 10, now); // 约柜在棚子里，约押和兵就睡在野地上
    },
    oath({ now, s }) {
      const t = ramp(s, 0.4, 3.4); cedarRoom(now, { door: 352, open: 0.6, lampX: 186 }); seat(88, 254, 1.5); dav(88, 194, 14, now); uri(248, 226, lerp(11, 15, t), now); haze(248, 226, 100, 80, 0.8 * t, URIAH); for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ring(248, 226, 20 + q * 30, URIAH, 0.5 * (1 - q) * t, 1.2); } spear(276, 252, 58, 1, 0.02);
    },
    drunk({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.6, 7.2), w = Math.sin(s * 2.6); cedarRoom(now, { FY: 190, door: 332, open: 0.75, lampX: 60 }); table(124, 226, 92, now, 4); for (const [x, h] of [[182, 34], [204, 28]]) jar(x, 224, h, 1); bowl(154, 212, 1, 1, cl(1 - t + 0.3)); dav(92, 178, 12.5, now); const x = lerp(152, 300, k) + w * (3 + 7 * Math.sin(Math.PI * k)), y = lerp(180, 246, k) + Math.sin(Math.PI * k) * 10; prints((q) => [lerp(160, 290, q) + Math.sin(q * 14) * 8, lerp(236, 262, q)], k, URIAH, 1.1, 0.09); for (const [u, v] of [[262, 262], [348, 248], [374, 262]]) { mat(u, v + 5, 26, 1); one(u, v - 3, LAMP, 5.2, 0.8, now); } mat(304, 256, 34, 1); uri(x, y, 10.5, now, lerp(1, 0.75, t)); if (t > 0.1 && k < 0.2) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ell(152 + Math.sin(q * 6 + n) * 9, 160 - q * 26, 2, 2); fill(`rgba(200,90,110,${(1 - q) * t})`); }
    },
    carry({ now, s }) {
      const t = ramp(s, 0.8, 7), P = curve([88, 226], [170, 266], [250, 262], [332, 218]); day(0.75); land(150); jordan(206, 150, now, 24); city(62, 200, 0.56, now, { lit: 0.6 }); ph.town(356, 184, 0.4, now, { lit: 0.6, gate: 0.2 }); for (let n = 0; n < 8; n++) folk(316 + n * 13, 206 + (n % 2) * 6, 4); road(P, 16, 16, 0.5); tufts(180, 80, now, 34); dav(58, 230, 11, now); const [x, y] = P(t * 0.86); prints(P, t * 0.86, URIAH, 1.1, 0.05); uri(x, y - 8, 11, now); letter(x + 17, y - 14, 0.95, 0, 1, -0.1);
    },
    read({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 1.8, 6.4); sky(1); land(176); ph.town(330, 178, 0.42, now, { lit: 0.6, gate: 0.2 }); at(66, 238, 0, () => Z.tent(0, 0, 0.9, 0.6)); man(116, 200, JOAB, 13, now); letter(196, 206, lerp(1, 1.35, t), t, k); uri(332, 236, 11, now); spear(350, 254, 46, 1, 0.04); for (const [x, y] of [[366, 246], [380, 232]]) folk(x, y, 5); // 送信的人站在一边，不知道信里写的是他
    },
    place({ now, s }) {
      const t = ramp(s, 0.6, 5.4); wall(now, 0.5); for (let n = 0; n < 9; n++) { foe(276 + n * 13, WY - 7 + (n % 2) * 2, 6); if (n % 2) spear(281 + n * 13, WY + 2, 32, 1, 0); } haze(328, 180, 60, 50, 0.9, FOE); for (let n = 0; n < 5; n++) foe(312 + n * 8, 198 - (n % 2) * 14, 6.6); troop(70, 230, 100, 60, 17, { lean: 0.15, seed: 40 }); man(96, 198, JOAB, 12, now); dots((q) => [lerp(110, 258, q), 200 + q * 26], ramp(s, 0.2, 2), JOAB, 10, 2.1); const x = lerp(130, 262, t); uri(x, lerp(222, 232, t), 11, now); spear(x + 13, 250, 40, 1, 0.12); for (const d of [0, 1]) folk(x - 18 - d * 9, 240 + d * 12, 5); prints((q) => [lerp(134, 252, q), 252], t, URIAH, 1, 0.1);
    },
    fall({ now, s }) {
      const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.4, 6), d = ramp(s, 3.6, 5.4); wall(now, 0.6 * (1 - k * 0.5)); for (let n = 0; n < 8; n++) { foe(276 + n * 15, WY - 7, 5.6); const q = (s * 0.55 + n * 0.29) % 1, x0 = 274 + n * 15, x1 = 150 + ((n * 47) % 120), x = lerp(x0, x1, q), y = lerp(WY - 8, 250, q * q * 0.6 + q * 0.4); if (s < 6.4) arrow(x, y, 0.62, Math.atan2(258 - WY, x1 - x0) + 0.1, '255,226,170'); else arrow(x1, 252, 0.62, 1.9, '200,180,150'); } for (let n = 0; n < 9; n++) { const u = 330 - (n % 3) * 18 - t * 34 + k * 44, v = 214 + n * 6 + RND[n + 50] * 9; foe(u + RND[n + 70] * 13, v, 5.6, 1 - 0.6 * k); } troop(lerp(130, 44, k), 224, 90, 66, 15, { lean: lerp(0.2, -0.2, k), seed: 40, off: (m) => (m % 5 === 2 && k > 0.5 ? 1 : 0) }); for (const [x, y] of [[196, 256], [172, 236]]) { if (k > 0.6) out(x, y, 5.4, LAMP, 0.9); else folk(x, y, 5.6); } uri(236, 232, 11.5, now, 1 - d); gone(236, 232, 11.5, d); haze(236, 232, 60, 44, 0.5 * d, URIAH); // 城墙下，只剩他一个，光灭了
    },
    charge({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.4, 6.4); sky(0.8); land(166); ph.town(336, 172, 0.42, now, { lit: 0.5, gate: 0.2 }); gone(276, 200, 6, 1); man(110, 214, JOAB, 13, now); const x = lerp(190, 170, t); one(x, 224, LAMP, 8, 1, now); say(124, 216, 0.1, now, JOAB, t, 40, 14); fade(k, () => { haze(214, 96, 90 + 6 * Math.sin(now * 7), 60, 1, FOE); seat(214, 146, 1.2); dav(214, 98, 13, now); for (let n = 0; n < 3; n++) { const q = (now * 0.5 + n / 3) % 1; ring(214, 96, 26 + q * 40, '255,120,84', 0.6 * (1 - q), 1.8 - q); } }); dots((q) => [lerp(184, 206, q), lerp(210, 116, q)], k, LAMP, 8, 1.8); // 约押先替他想好：王要是发怒……
    },
    stone({ now, s }) {
      const t = cl((s - 0.7) / 1.7), q = t * t, d = ramp(s, 2.3, 3.6); sky(0.75); land(210); haze(200, 90, 130, 90, 0.6, STONE); stones(L, 142, 222, 5, 11, 70); stones(260, R, 222, 5, 11, 90); stones(140, 262, 222, 14, 11, 40); seg(134, 68, 268, 68, STONE, 1, 3); g.fillStyle = '#0a1022'; g.fillRect(190, 184, 22, 38); seg(186, 183, 216, 183, WOOD, 1, 4); one(236, 58, BATHSHEBA, 8, 0, now); one(236, 56, LAMP, 8.5, 1, now); const y = lerp(56, 238, q), x = lerp(258, 296, t); one(296, 240, FOE, 10, 1 - d, now); ring(296, 240, 10, FOE, 0.9 * d, 1.7); for (let n = 0; n < 6; n++) foe(330 + n * 14, 238 + (n % 3) * 12, 5, 0.8); at(lerp(x, 322, d), lerp(y, 258, d), t * 2.4 + d * 0.6, () => { shape([[-17, -2], [-15, -13, 0, -13], [15, -13, 17, 0], [15, 12, 0, 13], [-15, 13, -17, -2]]); g.closePath(); fill('#5c6684'); ink(STONE, 1, 1.8); ell(0, 0, 2.6, 2.6); fill('#141a30'); for (let n = 0; n < 6; n++) { const a = n * 1.047 + 0.3; seg(Math.cos(a) * 7, Math.sin(a) * 6, Math.cos(a) * 13, Math.sin(a) * 10, STONE, 0.5, 1); } });
    },
    report({ now, s }) {
      const t = ramp(s, 0.6, 2.6), k = ramp(s, 2.6, 6.4); cedarRoom(now, { lampX: 36 }); seat(76, 254, 1.4); dav(76, 200, 13, now); one(156, 236, LAMP, 8, 1, now); say(148, 232, Math.PI * 1.05, now, LAMP, t, 46, 12); fade(t, () => { g.save(); ell(284, 134, 104, 84); g.clip(); at(284 - 262 * 0.8, 134 - 168 * 0.8, 0, () => { g.scale(0.8, 0.8); wall(now, 0.4); for (let n = 0; n < 6; n++) { foe(276 + n * 16, WY - 7, 5.6); const q = cl(k * 1.6 - n * 0.1); if (q > 0) arrow(lerp(274 + n * 14, 172 + n * 17, q), lerp(WY - 8, 240 - (n % 2) * 16, q), 0.7, 2.2); } for (const [x, y] of [[192, 222], [214, 246], [250, 250]]) { if (k > 0.6) out(x, y, 5.6, LAMP, 1); else folk(x, y, 5.8); } uri(232, 226, 10, now, 1 - ramp(k, 0.5, 0.9)); gone(232, 226, 10, ramp(k, 0.5, 0.9)); }); g.restore(); for (let n = 0; n < 5; n++) { ell(284, 134, 104 - n * 1.6, 84 - n * 1.4); ink(LAMP, 0.4 - n * 0.07, 1.6); } });
    },
    sword({ now, s }) {
      const t = s / 6.6; sky(1); land(150); const ON = [3, 9, 1, 12, 6, 14]; for (let n = 0; n < 16; n++) { const x = 52 + (n % 8) * 43 + (n > 7 ? 20 : 0), y = 206 + (n > 7 ? 46 : 0) + RND[n] * 10, m = ON.indexOf(n), d = m < 0 ? 0 : ramp(t, 0.12 + m * 0.13, 0.2 + m * 0.13); if (n === 6) { uri(x, y, 8, now, 1 - d); gone(x, y, 8, d); } else { one(x, y, n % 3 === 0 ? FOE : LAMP, 7, 1 - d, now); if (d > 0) out(x, y, 7, n % 3 === 0 ? FOE : LAMP, 0.9 * d); } } const m = cl((t - 0.08) / 0.78) * 5, a = ON[Math.floor(m)], b = ON[Math.min(5, Math.floor(m) + 1)], X = (n) => 52 + (n % 8) * 43 + (n > 7 ? 20 : 0), Y = (n) => 206 + (n > 7 ? 46 : 0), f = ramp(m % 1, 0.4, 1); const sx = lerp(X(a), X(b), f), sy = lerp(Y(a), Y(b), f); sword(sx, sy - 6 - Math.sin(Math.PI * f) * 34, 1.5, 0.3 * Math.sin(f * Math.PI)); haze(sx, sy - 50, 40, 60, 0.5, FOE); // 刀剑一会儿落在这里，一会儿落在那里，不分两边
    },
    mourn({ now, s }) {
      const t = ramp(s, 0.4, 3); cam(1.4, 180, 210, 196, () => { room(now, { FY: 196 }); mat(196, 254, 90, 1); haze(176, 226, 90, 70, 0.7, BATHSHEBA); bath(176, 230, lerp(13, 11.5, t), now, lerp(1, 0.75, t)); for (const [e, d] of [[-9, 0], [3, 0.8]]) { g.save(); g.translate(172 + e, 238); g.scale(1.5, 1.5); tears(0, 0, 26, now + d, t); g.restore(); } gone(238, 226, 11.5, 1); Z.lamp(80, 190, now, 0.7); one(196, 246, HEIR, 3.6, 0.7, now); });
    },
    home({ now, s }) {
      const t = ramp(s, 0.4, 5), k = ramp(s, 4.6, 6.8), P = curve([306, 238], [250, 270], [170, 272], [118, 236]); street(now, { k: 0.6, lit: 0.8 * (1 - ramp(s, 0.4, 2)), pal: 1 }); road(P, 14, 12, 0.4); const [x, y] = P(t); bath(x, y - 8, 10, now); prints(P, t, BATHSHEBA, 1, 0.07); for (const d of [-0.1, 0.1]) { const [u, v] = P(cl(t + d)); one(u, v - 4, LAMP, 6, 1 - k, now); } dav(88, 214, 11.5, now); one(138, 240, HEIR, 6, k, now); haze(138, 240, 40, 32, 0.8 * k, HEIR); gone(336, 238, 8, 0.9);
    },
    eyes({ now, s }) {
      const t = ramp(s, 0.4, 5); sky(1); land(160); cedar(84, 214, 0.72, now, { lit: 0.7 - 0.6 * t, stair: 0 }); house(206, 206, 0.6, now, { stair: 0, lit: 0 }); ph.town(338, 200, 0.42, now, { lit: 0.3, gate: 0.1 }); dav(84, 206, 9, now, { a: lerp(1, 0.55, t) }); bath(112, 226, 7, now); one(124, 234, HEIR, 4, 1, now); { g.fillStyle = `rgba(6,8,20,${0.45 * t})`; g.fillRect(L, -400, R - L, 1100); } dots(curve([100, 238], [160, 268], [230, 262], [290, 236]), t, URIAH, 14, 2); letter(206, 250, 0.72, 0.5); one(302, 40, GOLD, 5, t, now); haze(302, 40, 90, 60, 0.9 * t); haze(302, 226, 90, 60, 1.1 * t); dots((q) => [302, lerp(58, 208, q)], ramp(s, 2.4, 6), GOLD, 11, 1.8); gone(302, 230, 11, 1); // 别处都暗下来，上面的光只落在城墙下那一圈上
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
