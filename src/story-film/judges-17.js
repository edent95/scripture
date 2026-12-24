// 《士师记》第 17 章故事版的画面：米迦的像，和他雇来的祭司。
// 光：米迦 = 琥珀，他母亲 = 淡粉，他的儿子 = 小一点的琥珀，银匠 = 灰蓝，少年利未人（第 18 章同一个人）= 天青，别的以色列人 = 蓝白。
// 像不画人形，只露出石座和银光（late 的 shrine）；家神像画成那时候人家里供的小陶龛，门洞是黑的。没有王 = 一张空着的椅子。
// 第 18 章共用：micah(K) 给出米迦的家、供神的屋子、小陶龛、箱子。
import { L, LAMP, PALE, R, TAU, lerp, makeFilm, ramp, seeded } from './kit.js';
import { GRAIN, MUD, STONE, WOOD } from './judges-1.js';
import { SILVER, late } from './judges-16.js';

export const MICAH = '244,176,92', MOTHER = '250,190,214', LEVI = '112,210,226', SMITH = '168,190,214';
const RND = (() => { const r = seeded(1717); return Array.from({ length: 900 }, () => r()); })();

export function micah(K) {
  const { at, ell, fill, g, ink, seg } = K;
  const S = late(K), { box, haze, house, one, quad, shape } = S;
  const mic = (x, y, r = 8.5, now = 0, a = 1) => one(x, y, MICAH, r, a, now), levi = (x, y, r = 8, now = 0, a = 1) => one(x, y, LEVI, r, a, now);
  /** 以弗得：祭司的麻布圣衣，对折了搭在木杆上，看得见一道道织的色带；底边中间在 (x, y)。lay 放在地上叠好的一叠 */
  const ephod = (x, y, k, lay = 0) => at(x, y, 0, () => { g.scale(k, k); const B = ['#8a3c4a', '#3f62a4', '#8a6c38', '#6a4a8e']; if (lay) { quad([[-30, 0], [-24, -16], [30, -16], [36, 0]], '#c3cbe4', '255,255,255', 1, 1.4); B.forEach((c, n) => quad([[-20 + n * 12, 0], [-15 + n * 12, -16], [-10 + n * 12, -16], [-14 + n * 12, 0]], c)); quad([[-30, 0], [36, 0], [36, 8], [-30, 8]], '#98a3c4', '255,255,255', 1, 1.2); return; } box(-30, -78, 60, 66, '#c3cbe4', '255,255,255', 1, 1.4); box(-24, -78, 60, 50, '#dbe1f2', '255,255,255', 1, 1.4); B.forEach((c, n) => box(-24, -68 + n * 9, 60, 5, c)); for (let n = 0; n < 13; n++) seg(-23 + n * 4.8, -28, -23 + n * 4.8, -21, ['190,110,130', '120,150,220', '231,191,106'][n % 3], 1, 1.7); });
  /** 小陶龛：一座陶做的小屋子，门洞是黑的，家神就供在里面 */
  const clay = (x, y, k, now, lit = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -16, 30, 24, 0.7 * lit); shape([[-13, 0], [-14, -26, -11, -34], [11, -34], [14, -26, 13, 0]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.5); box(-16, -38, 32, 5, '#9a6844', '244,196,146', 1, 1.3); box(-6.5, -24, 13, 24, '#120c12', '244,196,146', 1, 1.1); for (const e of [-9.5, 9.5]) { seg(e, -25, e, -2, '244,196,146', 0.8, 2); ell(e, -27, 2.4, 1.6); fill('rgb(244,196,146)'); } if (lit > 0.05) { ell(0, -3.4, 3.6, 1.6); fill('#6a4a30'); shape([[-1.6, -4], [0, -10 - Math.sin(now * 7 + x), 1.6, -4]]); fill(`rgba(255,226,158,${lit})`); } });
  /** 米迦的家：一座带楼上小屋的房子，旁边一间供神的小屋，门里有银光 */
  const home = (x, y, k, now, { lit = 1, god = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); house(0, 0, 1, now, { lit, stair: -1, up: 1 }); at(112, 4, 0, () => { box(-32, -40, 64, 40, '#33293a', MUD, 1, 1.4); for (let v = -32, r = 0; v < 0; v += 8, r++) { seg(-32, v, 32, v, MUD, 0.24, 0.7); for (let e = -28 + (r % 2) * 8; e < 32; e += 16) seg(e, v, e, Math.min(0, v + 8), MUD, 0.2, 0.7); } seg(-36, -40, 36, -40, MUD, 1, 3); box(-10, -28, 20, 28, '#0a0c18', WOOD, 1, 1.2); if (god > 0.02) { box(-10, -28, 20, 28, `rgba(${SILVER},${0.55 * god})`); haze(0, -12, 40, 28, 0.9 * god, SILVER); } }); });
  /** 芦苇编的大筐，盖子掀开靠在旁边 */
  const chest = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const C = '236,200,140'; ell(33, -11, 6, 15, 0.35); fill('#7a5e38'); ink(C, 1, 1.3); ell(33, -11, 3.4, 10, 0.35); ink(C, 0.5, 0.9); shape([[-24, -26], [-30, -10, -21, 0], [0, 5, 21, 0], [30, -10, 24, -26]]); g.closePath(); fill('#6a5030'); ink(C, 1, 1.5); for (let n = 0; n < 5; n++) { const v = -22 + n * 5; for (let e = -23 + (n % 2) * 4; e < 22; e += 8) seg(e, v + 1.4 - Math.abs(e) * 0.04, e + 4.4, v - 0.6 - Math.abs(e) * 0.04, C, 0.6, 1.4); } ell(0, -26, 24, 5.4); fill('#140e10'); ink(C, 1, 1.6); });
  /** 供神的屋子里面：石座、帘子、灯；god 帘子后面那点银光 */
  const chapel = (now, { lit = 1, x = 200, god = 1 } = {}) => { S.room(now, { FY: 178 }); S.lamp(x - 104, 112, now, lit); box(x - 117, 114, 30, 4, '#6a4e34', WOOD, 1, 1); S.shrine(x, 180, 1.12, now, { glow: god, empty: god < 0 }); box(x - 66, 178, 132, 10, '#39425f', STONE, 1, 1.4); };
  /** 一张空着的高背椅：没有王 */
  const empty = (x, y, k) => at(x, y, 0, () => { // 侧着放的高背椅：高靠背、实木侧板、坐垫、扶手、脚凳
    g.scale(k, k); quad([[-26, 0], [-24, -30], [24, -30], [26, 0]], '#4e3622', '236,190,130', 1, 1.4); for (const e of [-14, 0, 14]) seg(e, -4, e, -26, WOOD, 0.6, 1.2); quad([[-28, 0], [-34, -84], [-24, -90], [-16, -30], [-18, 0]], '#7a5634', '255,222,150', 1, 1.6); quad([[-24, -30], [-20, -40], [24, -39], [29, -30]], '#7a3f58', '255,196,206', 1, 1.4); seg(-22, -58, 20, -56, '236,190,130', 1, 4); seg(19, -56, 20, -38, '236,190,130', 1, 3.4); quad([[36, 0], [38, -11], [60, -11], [62, 0]], '#6a4a2e', '236,190,130', 1, 1.4); });
  return { ...S, empty, ephod, chapel, chest, clay, home, levi, mic };
}

export const BEATS = [
  { at: '有一个人，名叫米迦', set: 'hills', dur: 6, p: {} },
  { at: '那银子在我这里，是我拿的', set: 'owned', dur: 7, p: { back: 0 } },
  { at: '他就把银子还给了母亲', set: 'owned', dur: 7, p: { back: 1 } },
  { at: '她拿二百银子交给银匠', set: 'smith', dur: 7.5, p: {} },
  { at: '这像就放在米迦的家里', set: 'placed', dur: 6.5, p: {} },
  { at: '他又做了以弗得', set: 'made', dur: 7, p: {} },
  { at: '他委任自己的一个儿子做祭司', set: 'son', dur: 6.5, p: {} },
  { at: '以色列没有王', set: 'noking', dur: 7.5, p: {} },
  { at: '要找一个能住下来的地方', set: 'leave', dur: 6.5, p: {} },
  { at: '他一路走着', set: 'way', dur: 7.5, p: {} },
  { at: '你从哪里来', set: 'door', dur: 7, p: {} },
  { at: '一套衣服和吃的粮食', set: 'wage', dur: 7, p: {} },
  { at: '这少年就像他的一个儿子', set: 'meal', dur: 7, p: {} },
  { at: '这少年就做了他的祭司', set: 'install', dur: 7, p: {} },
  { at: '现在我知道耶和华一定善待我', set: 'sure', dur: 7, p: {} },
];
const START = { owned: { back: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, seg, sky } = K;
  const S = micah(K), { bowl, box, chapel, chest, clay, curve, day, ephod, fade, fire, folk, haze, highland, home, house, knoll, land, levi, loaf, mic, olive, one, prints, quad, road, sack, say, shape, silver, smoke, town } = S;
  const mum = (x, y, r = 8, now = 0, a = 1) => one(x, y, MOTHER, r, a, now);
  /** 一叠叠好的衣服 */
  const cloth = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); [['#7a3a50', '240,150,170'], ['#c3cbe4', '255,255,255'], ['#3f5a8e', '170,200,250']].forEach(([c, q], n) => { g.beginPath(); g.roundRect(-30 + n, -10 - n * 9, 60 - n * 2, 9, 4); fill(c); ink(q, 1, 1.3); seg(-26, -5 - n * 9, 22, -5 - n * 9, q, 0.6, 0.9); }); }));
  const peg = () => { seg(290, 106, 334, 106, WOOD, 1, 3); };
  return {
    hills({ now, s }) {
      day(0.55); highland(now, 188, { tops: [84, 96, 78], near: 0 }); const t = ramp(s, 0.4, 5); for (const [x, y, k] of [[56, 206, 0.6], [362, 208, 0.62], [-60, 214, 0.7], [490, 214, 0.7], [600, 206, 0.6]]) house(x, y, k, now, { lit: 0.4 }); home(158, 230, 1, now, { god: 0 }); S.tufts(234, 40, now, 40); prints((q) => [lerp(160, 206, q), lerp(236, 256, q)], t, MICAH, 1, 0.12); mic(lerp(158, 214, t), lerp(220, 248, t), 9.5, now, ramp(s, 0.2, 1));
    },
    owned({ now, s, p }) {
      const b = p.back > 0 ? 1 : 0; S.room(now, { FY: 172 }); S.lamp(200, 104, now); box(187, 106, 30, 4, '#6a4e34', WOOD, 1, 1); jar(14, 200, 54); jar(-16, 206, 46); chest(326, 212, 1.4); mum(262, 226, 10, now); const o = b ? 1 : ramp(s, 1.6, 4.2), go = b ? ramp(s, 1.2, 4.8) : 0; // 银子藏在墙角的陶罐中间，盖着的麻布掀开
      haze(76, 206, 80, 50, 0.9 * o * (1 - go), SILVER); silver(76, 220, 1.7, Math.round(19 * (1 - go)), now); { const x = 76 - o * 44, y = 226 + o * 18, h = 30 * (1 - o); shape([[x - 36, y], [x - 30, y - h - 6, x, y - h - 9], [x + 30, y - h - 6, x + 36, y]]); g.closePath(); fill('#5a4636'); ink(GRAIN, 1, 1.3); for (let n = -2; n <= 2; n++) seg(x + n * 9, y - 2, x + n * 8, y - 7 - h * 0.7, GRAIN, 0.4, 0.9); }
      const x = lerp(b ? 134 : 150, 214, go); mic(x, 226, 9.5, now); say(x, 224, 0, now, MICAH, b ? 0 : ramp(s, 3.8, 4.6), 70, 16); if (b) { say(262, 224, Math.PI, now, MOTHER, ramp(s, 0.1, 0.6) * (1 - ramp(s, 2.4, 3.2)), 80, 16); for (let n = 0; n < 7; n++) { const u = ramp(s, 1.2 + n * 0.45, 2.8 + n * 0.45); if (u > 0 && u < 1) silver(lerp(90, 324, u), lerp(214, 178, u) - Math.sin(Math.PI * u) * 26, 0.7, 5, now); } silver(326, 178, 1.1, Math.round(19 * ramp(s, 2.6, 5.8)), now); haze(300, 190, 90, 60, ramp(s, 3, 6) * 0.8, SILVER); }
    },
    smith({ now, s }) {
      day(0.2); land(150); S.ground(176, '#2b2c3a'); // 泥砌的炉子、羊皮风箱、陶坩埚、扎起来的石范（平放的石板，中间凿一个浅槽）
      silver(38, 238, 1.9, 19, now); silver(110, 250, 1, Math.round(6 * (1 - ramp(s, 0.4, 2))), now); mum(26, 196, 8.5, now); one(258, 238, SMITH, 9, 1, now); shape([[96, 206], [92, 160, 116, 150], [164, 150], [190, 160, 186, 206]]); g.closePath(); fill('#5a4038'); ink(MUD, 1, 1.6); shape([[122, 206], [124, 176, 141, 174], [158, 176, 160, 206]]); g.closePath(); fill('#2a120c'); ink(MUD, 0.8, 1.2); haze(141, 190, 60, 50, 1.4, '255,140,70'); fire(141, 204, 0.8, now, 1); smoke(141, 148, 90, now, 0.6, 0.7); const pf = Math.sin(now * 3) * 5; shape([[192, 200], [212, 186 - pf, 236, 194], [240, 204], [212, 210, 192, 204]]); g.closePath(); fill('#6a3f34'); ink('232,170,140', 1, 1.4); seg(174, 202, 194, 202, WOOD, 1, 4);
      const pour = ramp(s, 2.4, 3.4), on = pour * (1 - ramp(s, 5.6, 6.2)); quad([[272, 238], [292, 204], [350, 204], [368, 238]], '#5d6888', STONE, 1, 1.6); quad([[272, 238], [368, 238], [366, 250], [274, 250]], '#39425f', STONE, 1, 1.4); quad([[292, 231], [302, 212], [339, 212], [348, 231]], '#10142a', STONE, 1, 1.3); { const u = ramp(s, 3, 5.6); if (u > 0) quad([[292, 231], [lerp(292, 302, u), lerp(231, 212, u)], [lerp(348, 339, u), lerp(231, 212, u)], [348, 231]], '#ffe9c0', '255,255,255', 1, 1); } haze(317, 206, 70, 50, ramp(s, 3.4, 6), '255,220,170'); const m = ramp(s, 1, 2.6), hx = lerp(150, 290, m), hy = lerp(180, 160, m); at(hx, hy, pour * 0.95, () => { seg(-12, -2, -62, -10, WOOD, 1, 3.4); shape([[-15, -10], [-13, 11, 0, 12], [13, 11, 15, -10]]); g.closePath(); fill('#8a4a34'); ink('255,190,140', 1, 1.6); ell(0, -10, 15, 4.4); fill('#ffedc8'); ink('255,240,214', 1, 1); }); haze(hx, hy - 8, 36, 28, 1, '255,220,170'); if (on > 0.02) for (const [c, w] of [['255,236,196', 5], ['255,255,255', 1.8]]) { shape([[hx + 17, hy + 6], [319, 172, 319, 222]]); ink(c, on, w); }
    },
    placed({ now, s }) { const t = ramp(s, 0.6, 4.6); chapel(now, { lit: 0.2 + 0.8 * t, god: t }); mum(lerp(20, 128, t), 228, 8.5, now); mic(lerp(380, 276, t), 230, 9.5, now); haze(200, 150, 100, 70, t * 0.8, SILVER); for (let n = 0; n < 14; n++) { const u = (now * 0.2 + RND[n]) % 1; ell(174 + RND[n + 20] * 52, 142 - u * 18, 1.4, 1.4); fill(`rgba(255,255,255,${t * Math.sin(Math.PI * u)})`); } },
    made({ now, s }) {
      S.room(now, { FY: 182 }); S.lamp(344, 104, now); box(331, 106, 30, 4, '#6a4e34', WOOD, 1, 1); const t = ramp(s, 0.3, 2.4); seg(34, 86, 148, 86, WOOD, 1, 4); fade(t, () => ephod(91, 164, 0.98)); box(186, 166, 176, 9, '#6a4a2e', '236,190,130', 1, 1.5); for (const e of [196, 344]) box(e, 175, 8, 48, '#5c4028', WOOD, 1, 1.3); for (let n = 0; n < 4; n++) { const u = ramp(s, 2 + n * 0.8, 2.8 + n * 0.8); fade(u, () => clay(214 + n * 40, 166 - (1 - u) * 14, 1, now + n, u)); } mic(lerp(150, 274, ramp(s, 1.6, 3)), 234, 9.5, now);
    },
    son({ now, s }) {
      chapel(now); const t = ramp(s, 0.6, 4.2); peg(); ephod(311, 153, 0.6); mic(56, 220, 10, now); mum(28, 240, 7.5, now); for (const [x, y] of [[92, 250], [62, 254]]) one(x, y, MICAH, 4.6, 1, now); prints((q) => [lerp(96, 180, q), lerp(246, 224, q)], t, MICAH, 1, 0.1); say(56, 220, -0.2, now, MICAH, 1 - ramp(s, 1.6, 2.6), 60, 16); const k = ramp(s, 4, 5.4); bowl(238, 220, 0.9, 0); if (k) smoke(238, 208, 70, now, k, 0.5); haze(196, 214, 50, 34, k, MICAH); one(lerp(92, 196, t), lerp(238, 214, t), MICAH, lerp(5.5, 7, t), 1, now);
    },
    noking({ now, s }) {
      sky(1); S.far(130, 0.5); S.ground(140, '#24353c'); haze(200, 196, 80, 46, 0.35, PALE); ell(200, 216, 62, 13); fill('#39425f'); ink(STONE, 0.9, 1.3); S.empty(200, 218, 1.15); // 一张空椅子，各人朝各人的方向走
      const t = ramp(s, 0.2, 6.4); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + RND[n] * 0.5, b = a + (RND[n + 40] - 0.5) * 2.4, x0 = 200 + Math.cos(a) * (84 + RND[n + 80] * 40), y0 = 208 + Math.sin(a) * 30, x1 = x0 + Math.cos(b) * (70 + RND[n + 120] * 110), y1 = Math.max(150, Math.min(272, y0 + Math.sin(b) * 46)), mx = (x0 + x1) / 2 + (RND[n + 160] - 0.5) * 50, my = (y0 + y1) / 2 + (RND[n + 200] - 0.5) * 24, P = (q) => [(1 - q) ** 2 * x0 + 2 * q * (1 - q) * mx + q * q * x1, (1 - q) ** 2 * y0 + 2 * q * (1 - q) * my + q * q * y1]; prints(P, t, LAMP, 0.95, 0.08); const [x, y] = P(t); folk(x, y - 3, 4.4); }
    },
    leave({ now, s }) {
      day(0.5); highland(now, 184, { tops: [100, 90, 104], near: 0 }); town(120, 210, 1, now, 0.8); const Q = curve([120, 214], [150, 250], [250, 252], [440, 226]), t = ramp(s, 0.2, 6); road(Q, 18, 26, 0.9); for (const [x, y, k] of [[330, 206, 0.9], [270, 200, 0.7], [-120, 230, 1]]) olive(x, y, k, now); prints(Q, t * 0.72, LEVI, 1.2, 0.05); const [x, y] = Q(t * 0.72); levi(x, y - 6, 9.5, now); for (const [a, b] of [[88, 224], [104, 230], [148, 220]]) folk(a, b, 4);
    },
    way({ now, s }) {
      day(lerp(0.75, 0.25, ramp(s, 1, 7))); const t = ramp(s, 0, 6.6), X = t * 660; S.far(140, 0.7); for (const [x, w, y] of [[-260, 260, 84], [140, 240, 100], [520, 270, 76], [900, 260, 92], [1240, 280, 84]]) knoll(x - X * 0.6 + 100, y, w, 214, { terr: 5 }); S.ground(210, '#24353c'); road((q) => [lerp(L, R, q), 246], 30, 30, 0.8); for (const [x, y, k] of [[-100, 218, 0.9], [60, 214, 0.8], [250, 220, 1], [420, 212, 0.75], [700, 222, 1], [1090, 214, 0.8], [1200, 220, 0.9]]) olive(x - X, y, k, now); for (const [x, k] of [[150, 0.8], [540, 0.72]]) house(x - X, 222, k, now, { lit: 0.5 }); home(840 - X, 226, 1, now, { god: 0.8 }); const x = lerp(110, 150, t); prints((q) => [lerp(-300, x - 16, q), 252], 1, LEVI, 1.2, 0.03); levi(x, 242 - Math.abs(Math.sin(now * 5)) * (t < 1 ? 2 : 0), 9.5, now);
    },
    door({ now, s }) {
      day(0.2); S.far(180, 0.5); g.fillStyle = '#2c2838'; g.fillRect(214, -400, R, 630); for (let v = 30, r = 0; v < 226; v += 13, r++) { seg(214, v, R, v, MUD, 0.22, 0.8); for (let e = 214 + (r % 2) * 16; e < R; e += 32) seg(e, v, e, v + 13, MUD, 0.18, 0.8); } seg(214, -10, 214, 228, MUD, 1, 2); S.ground(228, '#24353c'); { const q = g.createLinearGradient(0, 100, 0, 228); q.addColorStop(0, '#2c2030'); q.addColorStop(1, '#6e4632'); box(256, 100, 76, 128, q); } for (const e of [250, 332]) box(e, 92, 9, 137, '#6a4a2e', '236,190,130', 1, 1.4); box(238, 84, 114, 11, '#6a4a2e', '236,190,130', 1, 1.6); quad([[250, 228], [340, 228], [352, 242], [238, 242]], '#4a5170', STONE, 1, 1.4); olive(56, 226, 1.3, now); const t = ramp(s, 0, 2); prints((q) => [lerp(-20, 134, q), 244], t, LEVI, 1.2, 0.08); levi(lerp(20, 146, t), 228, 10, now); mic(294, 212, 11, now); say(286, 212, Math.PI, now, MICAH, ramp(s, 1.6, 2.2) * (1 - ramp(s, 3.6, 4.2)), 96, 18); say(154, 228, -0.12, now, LEVI, ramp(s, 4.2, 4.8), 92, 16);
    },
    wage({ now, s }) {
      S.room(now, { FY: 160 }); S.lamp(60, 96, now); box(47, 98, 30, 4, '#6a4e34', WOOD, 1, 1); S.mat(204, 246, 158); const a = ramp(s, 0.4, 2), b = ramp(s, 2, 3.6), c = ramp(s, 3.6, 5.2); silver(104, 232, 1.5, Math.round(10 * a), now); cloth(194, 236 - (1 - b) * 20, 1.15, b); fade(c, () => { sack(282, 236 - (1 - c) * 20, 1.5); sack(318, 240 - (1 - c) * 20, 1.25); }); mic(144, 180, 9.5, now); levi(262, 180, 9.5, now); say(152, 180, 0, now, MICAH, 1 - ramp(s, 5.4, 6.4), 70, 16); // 十块银子、一套衣服、粮食
    },
    meal({ now, s }) {
      S.room(now, { FY: 160 }); S.lamp(200, 92, now, 1, 1.2); box(187, 97, 30, 4, '#6a4e34', WOOD, 1, 1); ell(200, 222, 84, 24); fill('#5a4636'); ink(GRAIN, 1, 1.4); for (const q of [0.8, 0.6]) { ell(200, 222, 84 * q, 24 * q); ink(GRAIN, 0.3, 0.9); } bowl(200, 230, 1.7, 1); for (const [x, y] of [[152, 220], [166, 230], [246, 222], [234, 231]]) loaf(x, y, 8); [[82, 214, MICAH, 10], [118, 190, MOTHER, 7.5], [176, 184, MICAH, 5.6], [232, 184, MICAH, 5.6], [98, 246, MICAH, 5]].forEach(([x, y, c, r]) => one(x, y, c, r, 1, now)); const t = ramp(s, 0.4, 3.6), k = ramp(s, 3.6, 5.6); haze(302, 218, 60, 40, k, MICAH); haze(190, 214, 190, 70, 0.5 * k, MICAH); levi(lerp(430, 302, t), lerp(210, 218, t), 8.5, now); say(82, 212, 0.05, now, MICAH, k, 60, 18);
    },
    install({ now, s }) {
      chapel(now); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3.2, 5.6); peg(); ephod(lerp(311, 268, k), lerp(153, 226, k), 0.6, k > 0.5); prints((q) => [lerp(360, 212, q), lerp(250, 232, q)], t, LEVI, 1, 0.09); haze(200, 214, 60, 40, k, LEVI); levi(lerp(366, 200, t), lerp(236, 220, t), 9, now); one(lerp(200, 100, t), lerp(214, 246, t), MICAH, 6.4, 1, now); mic(62, 222, 10, now); bowl(146, 222, 0.9, 0); if (k) smoke(146, 210, 80, now, k, 0.5);
    },
    sure({ now, s }) {
      sky(1); highland(now, 186, { tops: [96, 118, 90], near: 0 }); home(180, 226, 1.25, now, { god: 1 }); levi(318, 240, 7, now); const t = ramp(s, 0.4, 3); mic(lerp(180, 56, t), lerp(214, 250, t), 10.5, now); say(56, 248, -1.5, now, MICAH, ramp(s, 2.6, 3.4), 150, 18, 0.55); // 天上没有回音
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
