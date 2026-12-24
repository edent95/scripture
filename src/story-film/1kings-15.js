// 《列王纪上》第 15 章故事版的画面：南边亚比央、亚撒，北边拿答、巴沙；大卫家的一盏灯，亚撒烧掉木像，拉玛的石头被搬走。
// 光：亚比央 = 淡紫，亚撒 = 天青，约沙法 = 蓝，拿答 = 米黄，巴沙 = 砖红，玛迦 = 浅玫红，便哈达 = 深橙红；作王的都加窄金额带。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BENHADAD, IVORY, JEHOSHAPHAT, JEROBOAM, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';

export const ASA = '126,226,236', BAASHA = '224,122,96';
const ABIJAM = '206,178,250', NADAB = '250,206,120', MAACAH = '236,140,170';
const RND = (() => { const r = seeded(15015); return Array.from({ length: 1000 }, () => r()); })();

export const BEATS = [
  { at: '亚比央在南边的犹大作王三年', set: 'abijam', dur: 7, p: {} },
  { at: '在耶路撒冷给了他一盏灯', set: 'lamp', dur: 7.5, p: {} },
  { at: '儿子亚撒接着作王', set: 'asa', dur: 7, p: {} },
  { at: '他除掉了祖先所造的所有偶像', set: 'idols', dur: 7.5, p: {} },
  { at: '在汲沦溪边烧了', set: 'burn', dur: 7.5, p: {} },
  { at: '银子、金子和器皿都带进了殿', set: 'gifts', dur: 7, p: {} },
  { at: '在拉玛筑城', set: 'ramah', dur: 7.5, p: {} },
  { at: '都送给亚兰王便哈达', set: 'silver', dur: 7.5, p: {} },
  { at: '派兵攻下了以色列北边', set: 'north', dur: 7.5, p: {} },
  { at: '巴沙只好停工', set: 'stop', dur: 7, p: {} },
  { at: '把拉玛的石头和木头运走', set: 'carry', dur: 7.5, p: {} },
  { at: '脚上有病', set: 'aged', dur: 7.5, p: {} },
  { at: '拿答作了两年王', set: 'nadab', dur: 7, p: {} },
  { at: '正带兵围攻基比顿城', set: 'siege', dur: 7.5, p: {} },
  { at: '杀了耶罗波安的全家', set: 'wiped', dur: 7.5, p: {} },
  { at: '巴沙作王二十四年', set: 'baasha', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, moon, path, seg, sky } = K;
  const S = divided(K), { ashlar, above, box, calf, crown, curve, day, donkey, fade, fire, folks, haze, idol, jeru, king, land, mat, one, out: ringOut, plinth, prints, pts, road, shape, smoke, solTemple, spear, tomb, tower, veil, village, who, wild } = S;
  const asa = (x, y, r, now, a = 1) => king(x, y, r, now, ASA, a), baasha = (x, y, r, now, a = 1) => king(x, y, r, now, BAASHA, a);
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.35 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  const lampOn = (x, y, k, now, a) => { S.boulder(x + 5 * k, y + 14 * k, 0.5 * k); haze(x, y - 8 * k, 70 * k, 60 * k, a); S.lamp(x, y - 14 * k, now, a, 1.5 * k); };
  const block = (x, y, r = 0) => at(x, y, r, () => { box(-9, -10, 18, 10, '#5b6482', IVORY, 0.95, 1.1); });
  const beam = (x, y, w, r = 0) => at(x, y, r, () => { shape([[-w / 2, -3], [0, -5, w / 2, -3], [w / 2, 3], [0, 2, -w / 2, 3]]); g.closePath(); fill('#7a5638'); ink(WOOD, 1, 1.2); });
  /** 拉玛的工地：q 盖了几成。左边中间在 x，墙脚 y */
  const fort = (x, y, q) => { ashlar(x - 86, x + 86, y, Math.max(0, Math.ceil(q * 6)), 11, 0, 1.9); for (const [e, k] of [[-86, 0.9], [0, 0.75], [86, 1]]) if (q > 0.35) { const h = 84 * cl((q - 0.35) / 0.65) * k; if (h > 9) tower(x + e, y + 1, 30, h); } };
  return {
    abijam({ now, s }) {
      day(0.2 - 0.1 * ramp(s, 2, 6)); land(150); jeru(214, 226, 0.94, now, { lit: 1 - 0.6 * ramp(s, 2, 6) }); king(lerp(-20, 84, ramp(s, 0, 2.6)), 254, 12.5, now, ABIJAM, 1 - 0.3 * ramp(s, 3, 6)); fade(ramp(s, 2.4, 4.6), () => { idol(150, 262, 1, 1); idol(182, 264, 1.1, 2); }); folks(pts(18, 290, 262, 90, 12, 5), now, { r: 5 }); veil(0.14 * ramp(s, 3, 6));
    },
    lamp({ now, s }) {
      sky(1); land(156); jeru(240, 226, 0.94, now, { lit: 0.2 }); veil(0.3); const k = ramp(s, 0.6, 3.4); above(92, k * 0.8, now); lampOn(92, 236, 1.7, now, k); king(248, 256, 9.5, now, ABIJAM, 0.7); who(276, 258, 7.5, now, ASA, ramp(s, 3.6, 5.6));
    },
    asa({ now, s }) {
      sky(1); land(156); jeru(256, 196, 0.8, now, { lit: 0.8 }); const c = ramp(s, 0.8, 2.8), k = ramp(s, 3, 5.4); tomb(84, 240, 0.92); out(86, 224, 6, ABIJAM); if (c > 0.01) tomb(84, 240, 0.92, { shut: c }); who(226, 246, 12.5, now, ASA); crown(lerp(86, 226, k), lerp(174, 231, k) - Math.sin(k * Math.PI) * 24, 1.47, 1); lampOn(330, 250, 0.9, now, 1); folks(pts(12, 282, 266, 40, 8, 8), now, { r: 5 });
    },
    idols({ now, s }) {
      day(0.5); land(168); S.hill(80, 118, 130, 230, '#2a4456'); S.hill(290, 104, 150, 230, '#263c50'); const D = [[60, 122, 1.1, 1], [92, 122, 1, 0], [252, 108, 1.2, 2], [292, 108, 1.1, 1], [324, 109, 1, 0]]; D.forEach(([x, y, k, c], n) => { const q = ramp(s, 1 + n * 0.8, 2.2 + n * 0.8), e = n % 2 ? 1 : -1; at(x + e * 20 * q, y + 96 * q * q + 10 * q, e * 1.7 * q, () => idol(0, 0, k, c)); }); const t = ramp(s, 0, 2), k = ramp(s, 3, 6); asa(lerp(-20, 176, t), 246, 13, now); haze(176, 240, 120, 50, k, ASA); folks(pts(18, 200, 268, 170, 9, 4), now, { r: 5 });
    },
    burn({ now, s }) {
      sky(0.9); land(140); S.zion(330, 166, 0.5, now, { lit: 0.6 }); { const P = []; for (let x = L; x <= R; x += 14) P.push([x, 208 + Math.sin(x * 0.02) * 7]); path([...P, ...P.slice().reverse().map(([x, y]) => [x, y + 26])]); g.closePath(); fill('#245078'); path(P); ink(LAMP, 0.9, 1.3); path(P.map(([x, y]) => [x, y + 26])); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 24; n++) { const x = L + (((RND[n] + now * 0.03) % 1) + 1) % 1 * (R - L); shape([[x, 220 + Math.sin(x * 0.02) * 7], [x + 14, 217 + Math.sin(x * 0.02) * 7, x + 28, 220 + Math.sin(x * 0.02) * 7]]); ink(LAMP, 0.5, 1); } }
      const f = ramp(s, 0.4, 1.8), k = ramp(s, 2, 4), b = ramp(s, 3.6, 6.8); at(196, 196, 1.45 * f, () => idol(0, 0, 1.7 * (1 - 0.35 * b), 2)); if (k > 0.02) { fire(222, 200, 2 * k, now, 1); fire(186, 200, 1.4 * k, now, k); smoke(210, 150, 130, now, k, 1.4); } asa(96, 186, 13, now); who(lerp(304, 366, ramp(s, 1, 5)), 190, 11, now, MAACAH, 0.8); const u = ramp(s, 0.6, 2.4); if (u < 1) crown(lerp(304, 288, u), lerp(177, 252, u), 1.3, 1 - ramp(u, 0.7, 1)); fade(ramp(u, 0.7, 1), () => S.circlet(290, 264, 1.1));
    },
    gifts({ now, s }) {
      day(0.45); land(156); solTemple(300, 224, 1.4, now, 1); [[24, 120, 80], [90, 108, 70]].forEach(([x, t, w]) => { S.hill(x, t, w, 160, '#22384c'); S.highPlace(x, t + 2, 0.42, now); }); const P = curve([-60, 262], [80, 264], [200, 262], [296, 232]); prints(P, ramp(s, 0, 6), ASA, 1.1, 0.05); for (let n = 0; n < 7; n++) { const q = cl(ramp(s, 0, 7) * 1.1 - n * 0.12), [x, y] = P(q); if (q <= 0) continue; if (n === 0) { asa(x, y - 8, 12, now); continue; } haze(x, y - 16, 22, 20, 0.7); if (n % 3 === 0) { S.flask(x + 12, y + 4, 0.8); } else if (n % 3 === 1) { S.bowl(x + 12, y + 2, 1.1, 0, 1); ell(x + 12, y - 9, 9, 3); fill('#ffe08a'); } else { S.sack(x + 12, y + 4, 0.8); } one(x - 6, y, LAMP, 6, 1, now); }
    },
    ramah({ now, s }) {
      day(0.4); land(140); jeru(360, 186, 0.46, now, { lit: 0.8 }); road(curve([-120, 250], [60, 262], [220, 240], [350, 190]), 34, 8, 0.6); fort(150, 246, ramp(s, 0.4, 5.6)); baasha(56, 262, 12.5, now); const k = ramp(s, 4, 6.4); for (let n = 0; n < 6; n++) { const q = n < 3 ? cl(ramp(s, 1 + n * 0.5, 4 + n * 0.5) * (1 - 0.45 * k)) : 0; one(n < 3 ? lerp(350, 252, q) + n * 8 : 270 + (n - 3) * 13, n < 3 ? lerp(196, 236, q) : 246, LAMP, 5.4, 1, now); } asa(356, 212, 8.5, now); // 城堵在路中间
    },
    silver({ now, s }) {
      day(0.35); land(136); jeru(64, 196, 0.5, now); S.hebron(338, 158, 0.42, now, { lit: 0.8 }); king(338, 180, 11, now, BENHADAD); asa(56, 226, 11.5, now); const P = curve([70, 214], [150, 286], [250, 250], [322, 186]); road(P, 28, 12, 0.6); for (let n = 0; n < 4; n++) { const q = cl(ramp(s, 0.4, 7) * 1.12 - n * 0.13); if (q <= 0) continue; const [x, y] = P(q), k = lerp(1, 0.6, q); donkey(x, y, 0.72 * k, 1, now, { walk: s < 6.8 ? 1 : 0 }); at(x - 2 * k, y - 31 * k, 0, () => { g.scale(k, k); for (const e of [-10, 8]) { shape([[e - 9, 12], [e - 10, -2, e, -6], [e + 10, -2, e + 9, 12]]); g.closePath(); fill(e < 0 ? '#c9963e' : '#aeb8d2'); ink(e < 0 ? '255,236,170' : '240,246,255', 1, 1.2); } }); }
    },
    north({ now, s }) {
      day(0.2); land(96); S.hermon(206, 100, 0.95); g.fillStyle = '#263f42'; g.fillRect(L, 98, R - L, 400); const C = [[96, 150, 0.36], [226, 142, 0.34], [330, 164, 0.4], [152, 204, 0.44], [290, 222, 0.46]]; C.forEach(([x, y, k], n) => { const q = ramp(s, 1.4 + n * 1.05, 2.4 + n * 1.05); village(x, y, k, 1 - q, now, n * 0.17); if (q > 0.02) { fire(x - 14 * k * 2, y, 0.9 * k * 2 * q, now, q); smoke(x, y - 40 * k, 50, now, q * 0.8, 0.8); } }); for (let n = 0; n < 34; n++) { const c = C[n % 5], d = (n % 5) * 1.05, q = ramp(s, 0.2 + d * 0.8, 2.2 + d), x = lerp(180 + (n % 7) * 10, c[0] + (RND[n] - 0.5) * 60 * c[2] * 2.4, q), y = lerp(98 + (n % 3) * 4, c[1] + 8 + RND[n + 40] * 12, q); one(x, y, BENHADAD, lerp(3, 4.6, q), 1, now); if (n % 4 === 0) spear(x + 3, y, 20, 1); }
    },
    stop({ now, s }) {
      day(0.25); land(140); jeru(360, 186, 0.46, now, { lit: 1 }); road(curve([-120, 250], [60, 262], [220, 240], [350, 190]), 34, 8, 0.6); fort(190, 246, 0.8); const t = ramp(s, 0.8, 6.6), x = lerp(120, -10, t); prints((q) => [lerp(120, x + 12, q), 270], 1, BAASHA, 1.1, 0.12); baasha(x + 20, 258, 12.5, now, 1 - 0.2 * t); for (let n = 0; n < 14; n++) one(lerp(150 + (n % 7) * 16, x + 40 + (n % 7) * 12, ramp(s, 0.6 + RND[n], 6)), 262 + Math.floor(n / 7) * 9, LAMP, 5, 1, now); for (let n = 0; n < 5; n++) block(232 + n * 24, 264 + (n % 2) * 6, (RND[n + 30] - 0.5) * 0.5); beam(306, 252, 60, 0.12); // 石头丢在地上
    },
    carry({ now, s }) {
      const t = ramp(s, 0.6, 6.8); day(0.55); land(140); fort(70, 226, 0.8 * (1 - t)); for (const [x, y, d] of [[266, 178, 0], [358, 208, 0.3]]) { const q = ramp(t, 0.25 + d * 0.5, 0.7 + d); village(x, y - 16, 0.3, 0.9 * q, now, 0.3); ashlar(x - 40, x + 40, y, Math.ceil(q * 4), 8, 1, 2); if (q > 0.7) for (const e of [-40, 40]) tower(x + e, y + 1, 14, 40); } const P = curve([100, 240], [170, 284], [240, 262], [300, 218]); for (let n = 0; n < 16; n++) { const u = s >= 7.5 ? (n + 0.5) / 16 : (((s * 0.16 + n / 16) % 1) + 1) % 1, [x, y] = P(u), Y = y + (n % 3 - 1) * 9; if (n % 4 === 3) beam(x + 4, Y - 10, 34, -0.1); else block(x + 3, Y - 6); one(x - 9, Y, LAMP, 5.4, 1, now); } asa(214, 206, 12, now);
    },
    aged({ now, s }) {
      S.cedarRoom(now, { win: 76, view: () => { day(0.3); jeru(76, 132, 0.26, now); } }); const t = ramp(s, 0.4, 3.2), k = ramp(s, 4, 6); mat(176, 250, 124); const x = lerp(96, 172, t); asa(x, 226 + Math.abs(Math.sin(now * 1.6)) * 3 * (1 - t), 12, now, (s < 4 ? 1 : 1 - k)); if (k > 0.5) out(x, 226, 9.5, ASA, (k - 0.5) * 2); who(312, 226, 12, now, JEHOSHAPHAT); crown(lerp(x, 312, ramp(s, 5.2, 6.8)), 211.6 - Math.sin(ramp(s, 5.2, 6.8) * Math.PI) * 28, 1.41, ramp(s, 5, 5.2)); seg(206, 258, 262, 234, WOOD, 1, 4); seg(206, 258, 262, 234, '106,74,48', 1, 2); seg(262, 234, 268, 238, WOOD, 1, 3); // 拐杖搁在席边
    },
    nadab({ now, s }) {
      sky(1); land(156); plinth(300, 226, 1.15); haze(300, 170, 90, 70, 0.8); calf(300, 219, 1.1, { dir: -1, now }); out(56, 214, 9, JEROBOAM, 0.8); const t = ramp(s, 0.2, 5.4), P = curve([70, 238], [120, 262], [180, 262], [226, 236]); for (let n = 0; n < 9; n++) { const [x, y] = P(n / 9); ell(x, y + 5 + (n % 2) * 4, 3, 1.7); fill(`rgba(${JEROBOAM},0.6)`); } const [x, y] = P(t * 0.96); king(x, y - 8, 12, now, NADAB); // 踩着父亲的脚印，走到牛犊跟前
    },
    siege({ now, s }) {
      sky(0.8); wild(150); S.hebron(262, 206, 0.86, now, { lit: 0.7, gate: 0.2 }); folks(pts(40, 200, 256, 230, 18, 9), now, { r: 5 }); for (let n = 0; n < 9; n++) spear(10 + n * 46, 258 + (n % 3) * 6, 32, 1); const k = ramp(s, 3, 4.4), u = ramp(s, 4.6, 6.4); S.booth(78, 232, 1.9, 0.8 * (1 - k)); if (k < 0.98) who(78, 236, 11, now, NADAB, 1 - k); if (k > 0.5) out(78, 236, 9, NADAB, (k - 0.5) * 2); const x = lerp(-60, 126, ramp(s, 0.8, 3)); who(x, 240, 12, now, BAASHA); crown(lerp(78, x, u), lerp(222.8, 225.6, u) - Math.sin(u * Math.PI) * 22, 1.36, 1);
    },
    wiped({ now, s }) {
      const k = ramp(s, 0.8, 6); sky(1 - 0.3 * k); land(160); S.cedarHouse(214, 204, 1, now, { lit: 1 - k, win: 1 - k }); for (let n = 0; n < 13; n++) { const x = 92 + (n % 7) * 40 + (n > 6 ? 20 : 0), y = 228 + (n > 6 ? 26 : 0) + RND[n] * 8, q = ramp(s, 1 + n * 0.32, 1.9 + n * 0.32); if (q < 0.98) one(x, y, JEROBOAM, lerp(7, 3, q), 1 - q, now); if (q > 0.5) out(x, y, 5.6, JEROBOAM, (q - 0.5) * 1.6); } baasha(lerp(-20, 44, ramp(s, 0, 1.6)), 240, 13, now);
    },
    baasha({ now, s }) {
      const t = ramp(s, 0, 6.8); sky(1); land(156); plinth(320, 226, 1.15); haze(320, 170, 90, 70, 0.8); calf(320, 219, 1.1, { dir: -1, now }); moon(66, 56, 0.8); out(34, 208, 8, JEROBOAM, 0.7); out(66, 216, 8, NADAB, 0.7); const P = curve([80, 240], [130, 266], [190, 264], [244, 236]); for (const [c, d] of [[JEROBOAM, 0], [NADAB, 9]]) for (let n = 0; n < 10; n++) { const [x, y] = P(n / 10); ell(x + d * 0.6, y + d - 2 + (n % 2) * 4, 3, 1.7); fill(`rgba(${c},0.6)`); } const [x, y] = P(t * 0.98); baasha(x, y - 8, 12.5, now); folks(pts(16, 200, 280, 170, 5, 3), now, { r: 4.6 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
