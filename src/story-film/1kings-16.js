// 《列王纪上》第 16 章故事版的画面：北国几次换王，暗利买山建撒玛利亚，亚哈娶耶洗别，立起巴力的殿和坛。
// 光：巴沙 = 砖红，以拉 = 浅珊瑚，心利 = 橄榄绿，暗利 = 琥珀，提比尼 = 浅薄荷，亚哈 = 紫，耶洗别 = 玫红；作王的都加窄金额带。先知耶户 = 淡绿白，撒玛 = 灰紫。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AHAB, IVORY, JEZEBEL, STONE, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';
import { BAASHA } from './1kings-15.js';

export const OMRI = '246,190,84';
const JEHU = '206,240,214', ELAH = '248,166,146', ZIMRI = '186,206,92', TIBNI = '150,226,190', SHEMER = '196,186,216', HIEL = '226,196,150', SON = '255,240,214';
const RND = (() => { const r = seeded(16016); return Array.from({ length: 1000 }, () => r()); })();

export const BEATS = [
  { at: '我把你从尘土里高举起来', set: 'dustking', dur: 7.5, p: {} },
  { at: '使你的家像尼八的儿子耶罗波安的家一样', set: 'same', dur: 7.5, p: {} },
  { at: '他的儿子以拉接着作王', set: 'elah', dur: 7, p: {} },
  { at: '在得撒管家的家里喝酒', set: 'drunk', dur: 7, p: {} },
  { at: '管一半战车的长官心利', set: 'zimri', dur: 7.5, p: {} },
  { at: '就杀了巴沙的全家', set: 'wiped', dur: 7.5, p: {} },
  { at: '心利只作了七天王', set: 'seven', dur: 7.5, p: {} },
  { at: '当天就在营里立他们的统帅暗利作王', set: 'camp', dur: 7.5, p: {} },
  { at: '放火烧了王宫', set: 'fire', dur: 8, p: {} },
  { at: '百姓分成了两半', set: 'halves', dur: 7, p: {} },
  { at: '跟随暗利的人胜了', set: 'won', dur: 7, p: {} },
  { at: '买下了一座山', set: 'buy', dur: 7.5, p: {} },
  { at: '他在山上建了城', set: 'built', dur: 8, p: {} },
  { at: '儿子亚哈接着作王', set: 'ahab', dur: 7, p: {} },
  { at: '西顿人的公主耶洗别', set: 'jezebel', dur: 7.5, p: {} },
  { at: '为巴力建了殿', set: 'baal', dur: 8, p: {} },
  { at: '希伊勒重建了耶利哥', set: 'jericho', dur: 8, p: {} },
  { at: '从前约书亚说过', set: 'joshua', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, palm, path, seg, sky } = K;
  const S = divided(K), { above, ashlar, bigAltar, box, chariot, coast, couch, crown, curve, day, doorway, dust, fade, fire, folks, haze, hut, idol, ivoryHall, king, land, one, out: ringOut, prints, pts, samaria, say, shape, smoke, spear, tomb, tower, village, vision, who, wild } = S;
  const baasha = (x, y, r, now, a = 1) => king(x, y, r, now, BAASHA, a), omri = (x, y, r, now, a = 1) => king(x, y, r, now, OMRI, a);
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.35 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  /** 额带从一处移到另一处；(x, y) 是光点中心，r 光点大小 */
  const pass = (x0, y0, x1, y1, r, k, a = 1) => crown(lerp(x0, x1, k), lerp(y0, y1, k) - r * 1.2 - Math.sin(k * Math.PI) * 30, r / 8.5, a);
  const dying = (x, y, r, now, c, k) => { if (k < 0.98) who(x, y, lerp(r, r * 0.5, k), now, c, 1 - k); if (k > 0.5) out(x, y, r * 0.82, c, (k - 0.5) * 2); };
  /** 秤：挂在一根横木上的两只浅盘，tilt 歪向哪边 */
  const scale = (x, y, k, tilt, left, right) => at(x, y, 0, () => { g.scale(k, k); shape([[-96, -88], [0, -96, 96, -88]]); ink(WOOD, 1, 6); for (const e of [-92, 92]) { shape([[e, -88], [e * 1.03, -40, e * 0.98, 30]]); ink(WOOD, 1, 5); } seg(0, -92, 0, -66, '236,206,160', 1, 1.8); const pan = (e, f) => { const u = e * 56 * Math.cos(tilt), v = -66 + e * 56 * Math.sin(tilt); for (const d of [-20, 0, 20]) seg(u, v, u + d, v + 48, '236,206,160', 0.9, 1.1); f(u, v + 46); shape([[u - 23, v + 47], [u - 14, v + 60, u, v + 60], [u + 14, v + 60, u + 23, v + 47]]); g.closePath(); fill('#7a5234'); ink('246,206,150', 1, 1.5); }; at(0, -66, tilt, () => { shape([[-60, -1], [0, -6, 60, -1], [0, 5, -60, -1]]); g.closePath(); fill('#8a6238'); ink(WOOD, 1, 1.4); }); pan(-1, left); pan(1, right); });
  const lumps = (x, y, n) => { for (let m = 0; m < n; m++) { const u = x + ((m * 7) % 29) - 14, v = y - Math.floor(m / 4) * 5; path([[u - 5, v + 1], [u - 4, v - 5], [u + 2, v - 7], [u + 6, v - 2], [u + 4, v + 1]]); g.closePath(); fill('#c3cde2'); ink('250,252,255', 1, 1); } };
  const palace = (x, y, k, now, lit, f = 0) => { S.cedarHouse(x, y, k, now, { lit: Math.max(lit, f * 0.9), win: Math.max(lit, f) }); if (f > 0.02) { for (const [u, v, z] of [[-60, -74, 1.5], [-14, -4, 1.7], [30, -114, 1.6], [66, -76, 1.4], [-34, -74, 1.8], [50, -46, 1.1]]) fire(x + u * k, y + v * k, z * k * f, now + u, f); smoke(x, y - 120 * k, 120, now, f, 1.8); } };
  return {
    dustking({ now, s }) {
      day(0.35); wild(158); const k = ramp(s, 1, 4.4); above(214, k, now); dust(214, 252, 90, now, 1 - 0.5 * k); for (let n = 0; n < 34; n++) { const q = (((now * 0.22 + RND[n]) % 1) + 1) % 1; ell(214 + (RND[n + 40] - 0.5) * 80, lerp(258, 180, q * k), 1.9, 1.5); fill(`rgba(214,176,130,${0.8 * k * Math.sin(Math.PI * q)})`); } const y = lerp(250, 196, k); who(214, y, lerp(8, 13, k), now, BAASHA, lerp(0.45, 1, k)); crown(214, y - 15.6, 1.53, ramp(s, 4, 5.4)); who(76, 236, 11, now, JEHU); say(76, 236, -0.15, now, JEHU, ramp(s, 0.4, 1.4), 80, 18, 0.4);
    },
    same({ now, s }) {
      sky(1); land(162); const k = ramp(s, 2, 6); S.cedarHouse(96, 214, 0.74, now, { lit: 0, win: 0 }); for (let n = 0; n < 6; n++) out(48 + n * 20, 232 + (n % 2) * 12, 4.6, '244,156,88', 0.8); S.cedarHouse(296, 214, 0.74, now, { lit: 1 - k, win: 1 - k }); for (let n = 0; n < 6; n++) { const q = ramp(s, 2 + n * 0.5, 3 + n * 0.5), x = 248 + n * 20, y = 232 + (n % 2) * 12; if (q < 0.98) one(x, y, BAASHA, lerp(6, 3, q), 1 - q, now); if (q > 0.5) out(x, y, 4.6, BAASHA, (q - 0.5) * 1.6); } baasha(238, 262, 12, now); who(160, 262, 11, now, JEHU); say(160, 262, 0, now, JEHU, 1 - 0.5 * k, 50, 16, 0.4);
    },
    elah({ now, s }) {
      day(0.2); land(156); S.hill(330, 116, 150, 200, '#223050'); village(330, 134, 0.56, 0.8, now, 0.3); const c = ramp(s, 1, 3), k = ramp(s, 3.2, 5.6); tomb(100, 236, 1); out(102, 218, 6.4, BAASHA); if (c > 0.01) tomb(100, 236, 1, { shut: c }); who(252, 246, 12, now, ELAH); pass(102, 186, 252, 246, 12, k); folks(pts(14, 330, 260, 60, 12, 5), now, { r: 5 });
    },
    drunk({ now, s }) {
      hut(now, 0.55); ell(210, 258, 116, 17); fill('#4a3a34'); ink(WOOD, 1, 1.4); for (const [x, y, k, r] of [[126, 262, 1.1, 0], [158, 254, 0.9, 0], [262, 256, 1, 0], [296, 262, 1.1, 0]]) S.flask(x, y, k, r); const t = ramp(s, 1.6, 3.2); at(214, 258, 1.35 * t, () => S.flask(0, 0, 0.9)); fade(t, () => { ell(246, 262, 26 * t, 5 * t); fill('#8c4468'); ink('240,170,206', 0.9, 1); }); for (let n = 0; n < 3; n++) { S.bowl(186 + n * 22 + (n > 1 ? 26 : 0), 266, 0.6, 0, 1); } const w = Math.sin(now * 1.7) * 14 * ramp(s, 1, 3), v = Math.sin(now * 2.6) * 4; king(206 + w, 214 + v, 13, now, ELAH, 0.8 + 0.2 * Math.sin(now * 3)); who(330, 226, 9, now, '196,196,176'); S.lamp(70, 210, now, 1, 1.6);
    },
    zimri({ now, s }) {
      sky(0.9); land(158); for (let n = 0; n < 4; n++) chariot(-60 + n * 94 - (n % 2) * 8, 196 + (n % 2) * 12, 0.6, now, { run: 0, c: '#46552c', line: ZIMRI, coat: ['#3c4350', LAMP, ZIMRI] }); S.house(312, 254, 1.3, now, { lit: 1 }); const t = ramp(s, 0.4, 3), k = ramp(s, 3.6, 5), u = ramp(s, 5.2, 6.8), x = lerp(60, 246, t); prints((q) => [lerp(60, 240, q), 268], t, ZIMRI, 1.1, 0.12); dying(312, 240, 11, now, ELAH, k); who(x, 254, 12, now, ZIMRI); pass(312, 240, x, 254, 12, u);
    },
    wiped({ now, s }) {
      const k = ramp(s, 0.6, 6); sky(1 - 0.2 * k); land(150); const H = [[56, 196, 0.72], [156, 186, 0.62], [250, 192, 0.68], [350, 200, 0.74], [470, 196, 0.7], [-60, 200, 0.74]]; H.forEach(([x, y, z], n) => { const q = ramp(s, 0.8 + n * 0.9, 1.8 + n * 0.9); S.house(x, y, z, now, { lit: 1 - q }); for (let m = 0; m < 3; m++) { const X = x - 22 + m * 22, Y = y + 13 + (m % 2) * 9; if (q < 0.98) one(X, Y, BAASHA, lerp(5.8, 3, q), 1 - q, now); if (q > 0.5) out(X, Y, 4.6, BAASHA, (q - 0.5) * 1.6); } }); const x = lerp(20, 360, ramp(s, 0.4, 6.4)); prints((q) => [lerp(20, x - 10, q), 258], 1, ZIMRI, 1.1, 0.07); king(x, 246, 12.5, now, ZIMRI);
    },
    seven({ now, s }) {
      const q = cl(s / 6.6) * 7, i = Math.min(6, Math.floor(q)), u = q >= 7 ? 1 : q - i; day(0.25 + 0.2 * Math.sin(u * Math.PI)); land(170); palace(200, 236, 1.1, now, 0.8); king(150, 256, 12.5, now, ZIMRI, 1 - 0.45 * ramp(s, 5, 7)); for (let n = 0; n < 7; n++) { const t = n / 6, x = lerp(20, 380, t), y = 116 - Math.sin(t * Math.PI) * 66; if (n < i || q >= 7) { fade(0.5, () => S.sun(x, y, 7, now)); } else if (n === i) { S.sun(x, y, 11, now); } }
    },
    camp({ now, s }) {
      day(0.35); wild(150); S.hebron(330, 168, 0.4, now, { lit: 0.6, gate: 0.1 }); for (const [x, y, k] of [[40, 190, 1.3], [110, 180, 1.1], [186, 184, 1.2], [-40, 196, 1.4], [262, 190, 1.1]]) S.booth(x, y, k * 1.15, 0.8); const k = ramp(s, 2.6, 5); folks(pts(48, 200, 246, 190, 32, 7).filter(([x, y]) => Math.hypot((x - 200) / 36, (y - 236) / 20) > 1), now, { r: 5.2 }); for (let n = 0; n < 12; n++) { const x = 30 + n * 31, y = 236 + (n % 3) * 12; if (Math.abs(x - 200) > 30) spear(x, y, lerp(28, 38, k), 1); } who(200, 234, 13, now, OMRI); crown(200, lerp(120, 218.4, k), 1.53, ramp(s, 2, 3)); haze(200, 230, 110, 60, k, OMRI);
    },
    fire({ now, s }) {
      sky(0.9); land(170); const f = ramp(s, 2.6, 5.2); haze(212, 130, 220, 140, 0.9 * f, '255,140,70'); palace(212, 216, 1.15, now, 0.6, f); if (s < 3.4) king(lerp(120, 196, ramp(s, 0.4, 2.6)), lerp(236, 206, ramp(s, 0.4, 2.6)), 11, now, ZIMRI, 1 - ramp(s, 2.6, 3.4)); if (f > 0.6) { ell(166, 158, 20, 18); fill(`rgba(16,10,20,${0.85 * cl((f - 0.6) * 3)})`); out(166, 158, 9.5, ZIMRI, (f - 0.6) * 2.5); } ashlar(L, 74, 244, 3, 11); ashlar(330, R, 244, 3, 11, 2); for (const e of [74, 330]) tower(e, 246, 26, 62); omri(lerp(-20, 110, ramp(s, 0, 2)), 272, 12, now); folks(pts(26, 240, 270, 150, 9, 4), now, { r: 5 }); for (let n = 0; n < 7; n++) spear(130 + n * 38, 274, 30, 1);
    },
    halves({ now, s }) {
      day(0.4); land(150); village(200, 170, 0.6, 0.7, now, 0.2); const k = ramp(s, 1.2, 5.6), P = pts(60, 200, 234, 90, 34, 7); folks(P.map(([x, y], n) => { const e = n % 2 ? 1 : -1; return [lerp(x, 200 + e * (92 + (x - 200) * 0.7 * e * (e > 0 === x > 200 ? 0.6 : -0.4)), k), y]; }), now, { r: 5.2 }); who(lerp(-20, 44, ramp(s, 0, 2)), 206, 12.5, now, TIBNI); who(lerp(420, 356, ramp(s, 0, 2)), 206, 12.5, now, OMRI);
    },
    won({ now, s }) {
      day(0.4); land(150); village(200, 170, 0.6, 0.7, now, 0.2); const k = ramp(s, 0.6, 4), d = ramp(s, 3, 4.6); const P = pts(60, 0, 234, 74, 34, 7); folks(P.map(([x, y], n) => n % 2 ? [x * 0.8 + 292, y] : [lerp(108, n % 6 === 0 ? 108 : 220, n % 6 === 0 ? 0 : k) + x * 0.7, y]), now, { r: 5.2 }); dying(44, 210, 12, now, TIBNI, d); who(lerp(356, 300, k), 208, 13.5, now, OMRI); crown(lerp(356, 300, k), 191.8, 1.59, ramp(s, 4.8, 6.4));
    },
    buy({ now, s }) {
      day(0.5); land(160); S.hill(206, 84, 220, 232, '#2a4456'); for (let n = 0; n < 22; n++) S.olive(60 + n * 14 + RND[n] * 10, 200 - Math.max(0, 74 - Math.abs(206 - 60 - n * 14) * 0.9) + RND[n + 30] * 22, 0.42, now); const w = ramp(s, 1.4, 4.4); scale(206, 262, 0.92, lerp(0.22, 0, w), (u, v) => lumps(u, v, Math.round(1 + w * 11)), (u, v) => { box(u - 12, v - 14, 24, 15, '#59607c', STONE, 1, 1.2); }); omri(52, 246, 12.5, now); who(362, 246, 11.5, now, SHEMER); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.8 + n * 0.5, 2.2 + n * 0.5); if (q > 0 && q < 1) at(lerp(64, 146, q), lerp(238, 238, q) - Math.sin(q * Math.PI) * 24, 0, () => lumps(0, 0, 1)); }
    },
    built({ now, s }) {
      day(0.45); land(170); const w = ramp(s, 0.4, 3.4), v = ramp(s, 2.6, 6.6); g.save(); g.beginPath(); g.rect(L, 234 - 1.28 * lerp(82, 190, Math.max(w * 0.3, v)), R - L, 600); g.clip(); samaria(206, 234, 1.28, now, { lit: 0.9 * ramp(s, 5, 7), ivory: v > 0.01 ? 1 : 0, wall: w }); g.restore(); for (let n = 0; n < 12; n++) { const q = s >= 8 ? n / 12 : (((s * 0.12 + n / 12) % 1) + 1) % 1, x = lerp(60, 170, q), y = lerp(238, 134, q); one(x, y, LAMP, lerp(5, 3.4, q), 1, now); if (n % 2) box(x + 4, y - 9, 9, 6, '#5b6482', IVORY, 1, 0.9); } omri(330, 252, 12.5, now); who(368, 258, 9, now, SHEMER, 0.8);
    },
    ahab({ now, s }) {
      ivoryHall(now, { win: 330, view: () => { sky(1); } }); couch(190, 242, 1.3); const k = ramp(s, 1, 2.8), u = ramp(s, 3.2, 5.6); dying(180, 180, 12, now, OMRI, k); who(296, 230, 12, now, AHAB); pass(180, 180, 296, 230, 12, u); haze(296, 230, 80, 60, 0.8 * ramp(s, 5, 6.6), AHAB);
    },
    jezebel({ now, s }) {
      day(0.5); coast(now, 168); S.zarephath(40, 206, 0.6, now, 0.8); samaria(330, 214, 0.62, now, { lit: 0.9 }); const P = curve([60, 214], [120, 280], [210, 262], [290, 236]), t = ramp(s, 0.4, 6.4); prints(P, t, JEZEBEL, 1.1, 0.05); for (let n = 5; n > 0; n--) { const q = t - n * 0.07; if (q > 0) { const [x, y] = P(q); if (n % 2) { S.donkey(x, y + 4, 0.6, 1, now, { walk: t < 0.99 ? 1 : 0 }); S.sack(x - 2, y - 14, 0.5); } else one(x, y, '244,170,190', 5.6, 1, now); } } const [x, y] = P(t); king(x, y - 8, 12, now, JEZEBEL); king(330, 238, 12, now, AHAB);
    },
    baal({ now, s }) {
      day(0.25); land(162); const a = ramp(s, 0.2, 2.8), b = ramp(s, 2.6, 4.4), c = ramp(s, 4.2, 5.8); { const h = Math.ceil(a * 9); ashlar(200, 344, 222, h, 11, 0, 2); if (a > 0.95) { box(192, 116, 160, 9, '#7a5a3a', WOOD, 1, 1.4); box(248, 158, 48, 64, '#0a1022', IVORY, 1, 2); haze(272, 196, 40, 44, 0.9 * b, '255,150,80'); S.idol(272, 218, 1.15, 1); for (const e of [240, 304]) { box(e - 5, 146, 10, 76, '#8a6a50', IVORY, 1, 1.2); box(e - 8, 141, 16, 6, '#8a6a50', IVORY, 1, 1.2); } } } fade(b, () => bigAltar(116, 240, 0.72, now, { fire: b, smoke: b })); at(374, 240, 0.9 * (1 - c), () => fade(c, () => idol(0, 0, 2, 2))); king(200, 252, 12, now, AHAB); king(232, 256, 11.5, now, JEZEBEL); folks(pts(18, 190, 278, 190, 6, 5), now, { r: 4.6 });
    },
    jericho({ now, s }) {
      day(0.35); wild(150); for (const [x, y, h] of [[24, 186, 66], [48, 194, 54], [378, 190, 64], [354, 182, 48], [-40, 190, 60], [450, 190, 60]]) palm(x, y, h, 0.95); const a = ramp(s, 0.2, 2.2), b = ramp(s, 2.6, 5), d1 = ramp(s, 1.6, 2.8), d2 = ramp(s, 5.4, 6.8); ashlar(96, 176, 222, Math.ceil(a * 1 + b * 5), 12); ashlar(228, 308, 222, Math.ceil(a * 1 + b * 5), 12, 1); if (b > 0.8) for (const e of [96, 178, 226, 308]) tower(e, 223, 24, 92 * ramp(b, 0.8, 1) + 1); if (b > 0.95) fade(ramp(s, 5, 6), () => { doorway(202, 222, 26, 62, 0.15); for (const e of [-1, 1]) box(202 + (e < 0 ? -12 : 1), 162, 11, 60, '#7a5638', WOOD, 1, 1.2); }); who(338, 246, 11.5, now, HIEL); dying(126, 244, 9, now, SON, d1); dying(204, 252, 7.5, now, SON, d2); // 立根基时灭了一盏，安城门时又灭了一盏
    },
    joshua({ now, s }) {
      sky(1); land(156); ashlar(96, 176, 206, 6, 9); ashlar(228, 308, 206, 6, 9, 1); for (const e of [96, 178, 226, 308]) tower(e, 207, 20, 72); doorway(202, 206, 26, 48, 0.2); for (const [x, y, h] of [[40, 180, 60], [364, 184, 58]]) palm(x, y, h, 0.95); who(338, 236, 11, now, HIEL, 0.7); out(126, 230, 7.4, SON); out(204, 238, 6.2, SON); const k = ramp(s, 0.4, 2.6), d = ramp(s, 3, 6); vision(200, 74, 150, 62, k, () => { g.fillStyle = '#3a3140'; g.fillRect(40, 96, 320, 40); seg(40, 96, 360, 96, STONE, 0.6, 1); palm(92, 104, 40, 0.8); palm(306, 104, 38, 0.8);  for (let n = 0; n < 24; n++) { const u = 200 + (RND[n + 200] - 0.5) * 150, y0 = 68 + RND[n + 230] * 20, v = lerp(y0, 98 + RND[n + 260] * 10, d); at(u, v, RND[n + 290] * 2 * d, () => box(-7, -5, 14, 9, '#5b6482', IVORY, 0.9, 1)); } who(118, 100, 7, now, '170,226,255'); say(118, 100, 0, now, '170,226,255', 1, 40, 10, 0.4); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
