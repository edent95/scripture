// 《列王纪下》第 3 章故事版的画面：三个王去打摩押，干河谷里灌满了水。
// 光：约兰 = 蓝紫加窄金额带，约沙法 = 蓝加额带，以东王 = 土橙加额带，摩押王米沙与摩押人 = 红；以利沙 = 嫩绿，以利亚 = 金，兵 = 蓝白，弹琴的人 = 暖白。
// 方位：以东在右边，水从右边流过来；摩押人在河谷对面（画面上方）。
// 打仗只画人群往后退、石头落在田里。城墙上那件事只画一堆火和一圈熄了的光。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { JEHOSHAPHAT } from './1kings-17.js';
import { EARTH, ELISHA, JORAM, STONE, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22003); return Array.from({ length: 900 }, () => r()); })(), EDOM = '240,170,96', MOAB = '236,104,84', HEIR = '255,190,170', PLAYER = '255,236,200';

export const BEATS = [
  { at: '他除掉了他父亲做的巴力的石柱', set: 'pillar', dur: 7, p: {} },
  { at: '耶罗波安使以色列人犯的', set: 'calf', dur: 7, p: {} },
  { at: '十万只羊羔', set: 'tribute', dur: 7.5, p: {} },
  { at: '点了全以色列的人数', set: 'muster', dur: 7.5, p: {} },
  { at: '我和你一样，我的百姓', set: 'ally', dur: 7.5, p: {} },
  { at: '三个王一起出发', set: 'edom', dur: 7, p: {} },
  { at: '他们绕了七天的路', set: 'seven', dur: 8, p: {} },
  { at: '是要把我们交在摩押手里', set: 'alas', dur: 7, p: {} },
  { at: '在以利亚手上倒过水的人', set: 'poured', dur: 7.5, p: {} },
  { at: '去找你父亲的先知', set: 'three', dur: 7, p: {} },
  { at: '给我找一个弹琴的来', set: 'fetch', dur: 7, p: {} },
  { at: '弹琴的人一弹琴', set: 'play', dur: 7.5, p: {} },
  { at: '把这条干河谷挖满沟', set: 'dig', dur: 8, p: {} },
  { at: '这条河谷却会灌满水', set: 'norain', dur: 7.5, p: {} },
  { at: '还要把摩押交在他们手里', set: 'light', dur: 7.5, p: {} },
  { at: '有水从以东的方向流来', set: 'water', dur: 8, p: {} },
  { at: '他们从对面看见水红得像血', set: 'red', dur: 7.5, p: {} },
  { at: '现在去抢东西吧', set: 'spoil', dur: 7, p: {} },
  { at: '他们来到以色列的营地', set: 'fight', dur: 7.5, p: {} },
  { at: '甩石的兵绕着它攻打', set: 'stones', dur: 8, p: {} },
  { at: '带着七百个拔刀的人', set: 'break', dur: 7.5, p: {} },
  { at: '在城墙上献为燔祭', set: 'wall', dur: 7.5, p: {} },
  { at: '于是大怒临到以色列', set: 'leave', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg } = K;
  const W = wonders(K), { above, booth, calf, curve, day, donkey, eli, elisha, fade, fire, folks, haze, hebron, king, land, lit, lyre, one, plinth, prints, pts, road, rock, samaria, say, shape, sheep, sun, tree, vision, wild } = W;
  const joram = (x, y, r, now, a) => king(x, y, r, now, JORAM, a), josh = (x, y, r, now, a) => king(x, y, r, now, JEHOSHAPHAT, a), edomK = (x, y, r, now, a) => king(x, y, r, now, EDOM, a), mesha = (x, y, r, now, a) => king(x, y, r, now, MOAB, a);
  const PITS = Array.from({ length: 34 }, (_, n) => { const q = Math.floor(n / 9), y = 186 + q * 27 + (RND[n] - 0.5) * 9; return [L + 60 + ((n % 9) + 0.5 + (q % 2) * 0.45 + (RND[n + 40] - 0.5) * 0.3) * 128, y, lerp(30, 50, q / 3), n]; }).concat(Array.from({ length: 11 }, (_, n) => [58 + (n % 4) * 88 + (n % 3) * 16, 194 + Math.floor(n / 4) * 30, 34 + Math.floor(n / 4) * 5, n + 40])).sort((a, b) => a[1] - b[1]);
  /** 干河谷：dug 挖了几成沟，wet 水从右边（以东）流到哪，red 朝阳照红了几成 */
  const valley = (now, { dug = 0, wet = 0, red = 0, dusk = 0.45 } = {}) => {
    day(dusk); land(132); path([[L, 160], [-120, 150], [60, 158], [220, 148], [400, 156], [600, 146], [R, 154], [R, 700], [L, 700]]); g.closePath(); fill('#4a3b45'); path([[L, 160], [-120, 150], [60, 158], [220, 148], [400, 156], [600, 146], [R, 154]]); ink(EARTH, 0.8, 1.3);
    for (let n = 0; n < 60; n++) { const x = L + RND[n + 80] * (R - L), y = 168 + RND[n + 150] * 124; if (n % 3) { path([[x, y], [x + 10, y + 3], [x + 18, y]]); ink('24,16,24', 0.7, 1.2); } else { ell(x, y, 4, 2.4); fill('#6a5a62'); ink(STONE, 0.5, 0.8); } }
    const col = `rgb(${Math.round(lerp(42, 196, red))},${Math.round(lerp(112, 62, red))},${Math.round(lerp(168, 66, red))})`, line = red > 0.5 ? '255,196,150' : LAMP;
    PITS.forEach(([x, y, w, n]) => { const a = cl(dug * 1.6 - ((x - 0) / 400) * 0.35 - RND[n + 220] * 0.25); if (a < 0.02) return; fade(a, () => { const Q = () => { shape([[x - w, y], [x - w * 0.9, y - 7, x, y - 6.5], [x + w * 0.95, y - 7, x + w, y], [x + w * 0.9, y + 8, x, y + 7], [x - w * 0.95, y + 8, x - w, y]]); g.closePath(); }; Q(); fill('#150f1a'); ink('220,180,140', 0.9, 1.4); for (let m = 0; m < 5; m++) { ell(x - w * 0.8 + m * w * 0.4, y - 10 - (m % 2) * 2, w * 0.2, 4); fill('#6e5650'); } const f = cl((wet * 1.5 - (1 - (x + 100) / 600)) * 2.6); if (f > 0.02) { g.save(); Q(); g.clip(); ell(x + w * (1 - f), y + 2, w * 1.2 * f, 9); fill(col); for (let m = 0; m < 3; m++) seg(x - w * 0.6 + m * w * 0.4 + Math.sin(now + m + n) * 4, y - 1 + m * 2.4, x - w * 0.3 + m * w * 0.4 + Math.sin(now + m + n) * 4, y - 1 + m * 2.4, line, 0.8 * f, 1.3); g.restore(); } }); });
    if (wet > 0.02) for (let n = 0; n < 5; n++) { const y = 176 + n * 27, x1 = lerp(R, L, cl(wet * 1.3 - n * 0.03)), P = []; for (let x = R; x > x1; x -= 16) P.push([x, y + Math.sin(x * 0.03 + n * 2) * 4]); if (P.length > 2) { path(P); ink(red > 0.5 ? '206,70,70' : '52,124,184', 0.95, 7); path(P); ink(line, 0.55, 1.1); } }
  };
  const army = (cx, cy, n, now, seed, c = LAMP, r = 4.6, rx = 60, ry = 22) => { const P = pts(n, cx, cy, rx, ry, seed); P.forEach(([x, y], m) => { if (m % 7 === 0) W.spear(x + 5, y + 6, 30, 0.9); }); folks(P, now, { r, c }); };
  const moabCity = (x, y, k, now, lit = 0.6) => { rock([[x - 260 * k, y + 40], [x - 190 * k, y - 10], [x - 130 * k, y - 34 * k], [x + 130 * k, y - 34 * k], [x + 190 * k, y - 10], [x + 270 * k, y + 40]], { c: '#4a3440', n: 18 }); hebron(x, y - 32 * k, k * 0.72, now, { lit }); };
  return {
    pillar({ now, s }) {
      day(0.35); land(156); samaria(80, 216, 0.55, now, { lit: 0.7 }); const f = cl((s - 2.6) / 1.4), t = ramp(s, 0, 2.2); plinth(264, 254, 1.3); at(292, 244 + 12 * f * f, 1.5 * f * f, () => { shape([[-62, 0], [-58, -34], [-48, -58], [-45, -106], [-22, -92], [-10, -66], [-2, -50], [4, 0]]); g.closePath(); fill('#5b6482'); ink(STONE, 1, 1.8); for (const [a, b, c, d] of [[-45, -106, -32, -52], [-32, -52, -38, 0], [-10, -66, -18, -34]]) seg(a, b, c, d, STONE, 0.4, 1); }); if (f > 0.9) W.dust(330, 246, 60, now, 1 - ramp(s, 4, 6.6)); joram(lerp(60, 184, t), 236, 13, now); folks(pts(6, lerp(120, 230, t), 262, 26, 9, 5), now, { r: 5.4, a: 1 });
    },
    calf({ now, s }) {
      day(0.2); land(150); const t = ramp(s, 0.6, 4.4); haze(250, 170, 150, 90, 0.9); W.box(170, 232, 170, 22, '#4b536f', STONE, 1, 1.4); W.box(186, 214, 138, 18, '#56607e', STONE, 1, 1.4); calf(254, 214, 1.05); haze(lerp(60, 146, t), 238, 60, 40, 0.6, JORAM); joram(lerp(20, 142, t), 234, 13, now); folks(pts(18, lerp(10, 80, t), 270, 60, 12, 5), now, { r: 5 });
    },
    tribute({ now, s }) {
      day(0.55); land(140); moabCity(356, 176, 0.62, now, 0.8); samaria(10, 208, 0.5, now, { lit: 0.6 }); const P = curve([330, 200], [270, 262], [170, 256], [66, 216]); road(P, 40, 20, 0.7); for (let n = 0; n < 26; n++) { const q = cl(lerp(-0.62, 0.36, ramp(s, 0, 7.2)) + n * 0.024, 0.02, 1), [x, y] = P(q); if (q > 0.021) at(x, y + 4 + (RND[n] - 0.5) * 34 * (1 - q * 0.5), 0, () => { g.scale(-1, 1); sheep(0, 0, 0.5, now * 6 + n, 0); }); } for (let n = 0; n < 4; n++) { const q = cl(lerp(-0.3, 0.62, ramp(s, 0, 7.2)) + n * 0.1, 0.02, 1); if (q > 0.021) { const [x, y] = P(q); donkey(x, y + 2, 0.42, -1, now, { walk: 1 }); for (const [a, b] of [[-5, -20], [6, -21], [0, -27]]) { ell(x + a, y + b, 8, 6); fill('#d9d6e4'); ink('255,255,255', 0.9, 0.9); } } }
    },
    muster({ now, s }) {
      day(0.5); land(150); samaria(200, 190, 0.66, now, { lit: 0.8 }); joram(200, 212, 12, now); const t = s / 6.6; for (let n = 0; n < 96; n++) { const k = ramp(t, (n / 96) * 0.8, (n / 96) * 0.8 + 0.2); if (k < 0.02) continue; const q = n % 8, b = Math.floor(n / 8), x = 30 + (b % 6) * 68 + (q % 4) * 10 + RND[n] * 22 - 8, y = 236 + Math.floor(b / 6) * 28 + Math.floor(q / 4) * 9 + RND[n + 100] * 16 - 4; one(lerp(200, x, k), lerp(200, y, k), LAMP, 4.4, k, now); if (q === 0) W.spear(x + 48, y + 8, 28, k); }
    },
    ally({ now, s }) {
      day(0.5); land(150); samaria(62, 196, 0.46, now, { lit: 0.7 }); W.zion(352, 196, 0.42, now, { lit: 0.7, house: 1 }); const t = ramp(s, 0, 2), k = ramp(s, 3, 6.4); lit(lerp(120, 288, t), 214, 6.4, now); const X = lerp(70, 150, k), Y = lerp(340, 250, k); army(X - 40, 254, 26, now, 4, LAMP, 4.6, 46, 18); army(Y + 40, 254, 26, now, 4, LAMP, 4.6, 46, 18); W.stillHorse(X - 10, 288, 0.5); at(Y + 12, 288, 0, () => { g.scale(-1, 1); W.stillHorse(0, 0, 0.5); }); joram(X + 12, 222, 12, now); josh(Y - 12, 222, 12, now); say(Y - 16, 220, Math.PI, now, JEHOSHAPHAT, ramp(s, 2, 2.8), 36, 14, 0.4);
    },
    edom({ now, s }) {
      day(0.6); haze(200, 120, 220, 70, 0.7, '255,176,110'); wild(146); for (const [x, w, h] of [[-40, 90, 60], [110, 60, 44], [330, 90, 70], [470, 90, 56], [-220, 110, 70], [640, 110, 74]]) rock([[x - w, 178], [x - w * 0.7, 178 - h * 0.7], [x - w * 0.3, 178 - h], [x + w * 0.4, 178 - h * 0.94], [x + w * 0.8, 178 - h * 0.5], [x + w, 178]], { c: '#5a3a40', n: 7 }); const t = ramp(s, 0, 6.4); army(lerp(-60, 70, t), 252, 30, now, 4, LAMP, 4.4, 58, 20); army(lerp(-10, 196, t), 262, 26, now, 6, '190,210,255', 4.4, 46, 18); army(lerp(460, 324, t), 250, 26, now, 9, '236,200,160', 4.4, 46, 18); joram(lerp(10, 116, t), 214, 12, now); josh(lerp(60, 200, t), 220, 12, now); edomK(lerp(420, 284, t), 212, 12, now);
    },
    seven({ now, s }) {
      const d = cl(s / 7.2) * 7, u = d >= 7 ? 0.62 : d % 1; day(0.25 + 0.5 * Math.sin(u * Math.PI)); wild(136); sun(lerp(-20, 420, u), 110 - Math.sin(u * Math.PI) * 76, 13, now); for (let n = 0; n < 40; n++) { const x = L + RND[n + 250] * (R - L), y = 160 + RND[n + 300] * 130; path([[x, y], [x + 12, y + 5], [x + 22, y], [x + 36, y + 5]]); ink('20,12,20', 0.9, 1.5); }
      const P = curve([20, 172], [-60, 250], [120, 296], [226, 262]), Q = curve([226, 262], [360, 220], [330, 172], [210, 178]), F = (q) => (q < 0.5 ? P(q * 2) : Q(q * 2 - 1)), t = cl(d / 7); for (let n = 0; n < 7; n++) if (d >= n + 0.95) { const [x, y] = F(((n + 1) / 7) * 0.98); W.booth(x - 18, y + 4, 0.62, 0.7); } prints(F, t, '236,210,170', 1.1, 0.025); for (let n = 0; n < 34; n++) { const [x, y] = F(cl(t * 0.98 - n * 0.007)); one(x + (RND[n + 340] - 0.5) * 20, y + (RND[n + 380] - 0.5) * 14 - 4, LAMP, 4, lerp(1, 0.45, t), now); } for (const [q, c] of [[0.99, JORAM], [0.965, JEHOSHAPHAT], [0.94, EDOM]]) { const [x, y] = F(cl(t * q)); king(x, y - 12, 7, now, c, lerp(1, 0.75, t)); } { const [x, y] = F(cl(t * 0.98 - 0.2)); donkey(x, y + 4, 0.5, d < 3.5 ? 1 : -1, now, { down: t > 0.96 ? 1 : 0 }); } // 七天，七处过夜的帐棚
    },
    alas({ now, s }) {
      valley(now, { dusk: 0.5 }); for (const [x, y, r] of [[60, 254, 0.5], [330, 262, -0.4]]) at(x, y, 1.5 * Math.sign(r), () => W.pot(0, 14, 32)); joram(180, 214, 13.5, now); josh(262, 226, 12, now, 0.85); edomK(108, 228, 12, now, 0.85); army(200, 268, 34, now, 3, LAMP, 4, 150, 14); say(180, 204, -Math.PI / 2, now, JORAM, ramp(s, 0.3, 1.2), 44, 16, 0.5); vision(214, 74, 96, 46, ramp(s, 2, 3.6), () => { haze(214, 90, 90, 40, 0.8, MOAB); folks(pts(40, 214, 88, 74, 18, 6), now, { r: 4.4, c: MOAB }); mesha(214, 58, 8, now); });
    },
    poured({ now, s }) {
      valley(now, { dusk: 0.35 }); josh(286, 240, 13, now); joram(340, 252, 11, now, 0.8); lit(214, 254, 8, now); say(222, 252, 0, now, LAMP, ramp(s, 0.2, 1), 34, 14, 0.4); vision(150, 104, 122, 76, ramp(s, 1, 2.4), () => { eli(210, 82, 11, now); elisha(76, 92, 9.5, now); const t = ramp(s, 2.4, 3.6); at(128, 78, 1.15 * t, () => W.pot(0, 22, 40)); if (t > 0.8) { for (let n = 0; n < 4; n++) { shape([[150 + n * 2, 90], [164 + n * 2, 98, 168 + n * 1.6, 146]]); ink('170,220,255', 0.95 * ramp(s, 3.4, 3.9), 2.2); } } W.bowl(168, 160, 2, 0, 1); if (t > 0.8) { ell(168, 142.5, 23 * ramp(s, 3.8, 6), 4); fill('#4d9ad6'); } });
    },
    three({ now, s }) {
      day(0.35); wild(150); W.house(330, 224, 1.2, now, { lit: 0.9 }); const t = ramp(s, 0, 2.8), k = ramp(s, 4, 5.6); edomK(lerp(-120, 26, t), 246, 11, now); josh(lerp(-80, 82, t), 226, 12, now); joram(lerp(-30, 146, t) - 14 * k, 246, 12.5, now); elisha(256, 238, 14, now); say(248, 236, Math.PI, now, ELISHA, ramp(s, 3, 4), 66, 18, 0.4); vision(160, 96, 116, 54, ramp(s, 4, 5.4), () => { at(108, 140, 0, () => { g.scale(1.1, 1.1); path([[-17, 0], [-15, -16], [-10, -27], [-8, -50], [3, -43], [9, -31], [14, -24], [19, 0]]); g.closePath(); fill('#5b6482'); ink(STONE, 1, 1.5); path([[-8, -50], [-2, -24], [-6, 0]]); ink(STONE, 0.4, 0.9); path([[9, -31], [4, -17], [8, 0]]); ink(STONE, 0.3, 0.9); }); W.box(151, 72, 13, 68, '#7a5236', '232,172,112', 1, 1.5); for (let n = 0; n < 4; n++) { shape([[151, 86 + n * 13], [157.5, 92 + n * 13], [164, 86 + n * 13]]); ink('232,172,112', 0.8, 1.1); } for (const e of [-1, 1]) for (const [u, v] of [[14, 2], [10, -9]]) { shape([[157.5, 72], [157.5 + e * u * 0.6, 62 + v * 0.6, 157.5 + e * u, 70 + v]]); ink('150,196,140', 1, 2); } folks(pts(16, 218, 118, 34, 18, 3), now, { r: 5, c: MOAB }); });
    },
    fetch({ now, s }) {
      day(0.25); wild(150); W.house(330, 224, 1.2, now, { lit: 0.9 }); const t = ramp(s, 1.8, 5.6); joram(40, 250, 11, now, 0.5); edomK(20, 226, 10, now, 0.6); haze(112, 224, 60, 40, 0.8, JEHOSHAPHAT); josh(112, 226, 13.5, now); elisha(216, 238, 14, now); say(208, 236, Math.PI, now, ELISHA, ramp(s, 0.2, 1) * (1 - ramp(s, 1.8, 2.6)), 60, 18, 0.4); const x = lerp(440, 320, t); lit(x, 250, 10, now, PLAYER); lyre(x - 36, 272, 0.9, now, 0);
    },
    play({ now, s }) {
      day(0.1); wild(150); const t = ramp(s, 0.3, 1.6), k = ramp(s, 3, 6); lit(312, 244, 11, now, PLAYER); lyre(262, 268, 1.7, now, t); for (let n = 0; n < 34; n++) { const q = (((now * 0.14 + n / 34) % 1) + 1) % 1; ell(lerp(250, 110, q) + Math.sin(q * 9 + n) * 16, 226 - Math.sin(q * 3.1) * (24 + RND[n + 420] * 46), 2, 1.8); fill(`rgba(${PLAYER},${0.9 * t * Math.sin(Math.PI * q)})`); } above(106, k, now); haze(106, 226, 80, 64, 1.2 * k); elisha(106, 236, lerp(13, 15.5, k), now);
    },
    dig({ now, s }) {
      const t = ramp(s, 0.8, 7.2); valley(now, { dug: t, dusk: 0.3 }); for (let n = 0; n < 46; n++) { const [x, y, w] = PITS[(n * 7) % PITS.length]; one(x + (RND[n + 460] - 0.5) * w * 1.6, y - 12 - 5 * Math.abs(Math.sin(s * 5 + n * 1.7)), LAMP, 4, 1, now); } elisha(56, 130, 12, now); say(64, 134, 0.5, now, ELISHA, 1 - ramp(s, 2, 3), 50, 16, 0.4);
    },
    norain({ now, s }) {
      valley(now, { dug: 1, dusk: 0.2 }); elisha(60, 128, 12, now); K.moon(352, 40, 1); vision(196, 92, 118, 58, ramp(s, 0.4, 1.8), () => { const k = ramp(s, 2.6, 5.4); g.fillStyle = '#4a3b45'; g.fillRect(60, 104, 280, 60); ell(196, 120, 76, 15); fill('#150f1a'); ink('220,180,140', 1, 1.5); if (k > 0.02) { ell(196, 121, 72 * k, 12.5 * k); fill('#2f7cb8'); for (let n = 0; n < 4; n++) seg(150 + n * 24 + Math.sin(now + n) * 3, 118 + (n % 2) * 5, 166 + n * 24 + Math.sin(now + n) * 3, 118 + (n % 2) * 5, LAMP, k, 1.3); donkey(130, 112, 0.62, 1, now, { down: 0 }); at(270, 114, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.8, 0, 1); }); for (const [x, y, r] of [[176, 98, 6], [212, 94, 6.6], [238, 100, 5.6]]) lit(x, y, r, now, LAMP, k); } });
    },
    light({ now, s }) {
      valley(now, { dug: 1, dusk: 0.2 }); elisha(60, 128, 12, now, 0.9); const k = ramp(s, 2, 6.4); vision(214, 104, 164, 84, ramp(s, 0.2, 1.4), () => { g.fillStyle = '#3c3440'; g.fillRect(30, 118, 360, 90); hebron(214, 118, 0.42, now, { lit: 1 - k }); if (k < 0.98) tree(110, 130, 1, now, 1 - k); if (k > 0.1) fade(k, () => at(110, 140, 1.4, () => tree(0, 0, 0.9, now, 1))); ell(214, 156, 24, 7); fill('#2f7cb8'); ink(LAMP, 1, 1.3); for (let n = 0; n < 24; n++) { const a = ramp(s, 2.4 + RND[n] * 3, 3 + RND[n] * 3), x = n < 9 ? 196 + n * 4.6 : 266 + RND[n + 480] * 90, y = n < 9 ? 155 + (n % 3) * 3 : 130 + RND[n + 520] * 40; if (a > 0.01) { ell(x, lerp(y - 60, y, a), 6.6, 4.8); fill('#565e78'); ink(STONE, 1, 1); } } for (let n = 0; n < 5; n++) seg(262, 132 + n * 9, 356, 128 + n * 9, '170,200,130', 0.8 * (1 - k), 2); });
    },
    water({ now, s }) {
      const t = ramp(s, 0.4, 7.2); valley(now, { dug: 1, wet: t, dusk: 0.6 }); haze(300, 110, 180, 60, 0.9 * t, '255,190,120'); folks(pts(30, 60, 132, 90, 9, 6), now, { r: 4.4 }); joram(120, 124, 9, now); josh(148, 128, 9, now); edomK(176, 124, 9, now); elisha(24, 122, 9.5, now); const k = ramp(s, 5, 7); donkey(lerp(-20, 66, k), 262, 0.62, 1, now, {}); at(lerp(430, 330, k), 266, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.8, 0, 1); });
    },
    red({ now, s }) {
      const t = ramp(s, 0.6, 4.6); valley(now, { dug: 1, wet: 1, red: t, dusk: 0.7 }); sun(200, lerp(130, 84, t), 16, now); haze(200, 160, 260, 70, 1.1 * t, '255,120,80'); for (let n = 0; n < 90; n++) { const x = -130 + n * 7.4 + RND[n] * 5, y = 136 + RND[n + 90] * 14; if (n % 9 === 0) W.spear(x, y + 6, 30, 1); one(x, y, MOAB, 4.6, 1, now); } mesha(264, 118, 10, now);
    },
    spoil({ now, s }) {
      valley(now, { dug: 1, wet: 1, red: 1 - 0.95 * ramp(s, 3.4, 6.4), dusk: 0.65 }); const t = ramp(s, 1.2, 6.6); vision(300, 66, 88, 44, ramp(s, 0, 1) * (1 - ramp(s, 3.4, 4.6)), () => { for (const [x, y, c] of [[250, 62, JORAM], [292, 76, JEHOSHAPHAT], [350, 66, EDOM]]) for (let n = 0; n < 6; n++) W.gone(x + (n % 3 - 1) * 15 + (RND[n + x % 50] - 0.5) * 9, y - 6 + Math.floor(n / 2) * 13 + (RND[n + 40 + x % 50] - 0.5) * 9, n ? 3.6 : 6, c); }); for (let n = 0; n < 90; n++) { const x = -130 + n * 7.4 + RND[n] * 5, y = 136 + RND[n + 90] * 14, k = cl(t * 1.6 - RND[n + 180] * 0.6); one(lerp(x, 40 + (x - 60) * 0.72, k), lerp(y, 214 + RND[n + 270] * 66, k), MOAB, lerp(4.6, 5.6, k), 1, now); } say(196, 128, 1.57, now, MOAB, ramp(s, 0.2, 1) * (1 - ramp(s, 3, 4)), 40, 14, 0.4);
    },
    fight({ now, s }) {
      day(0.45); land(144); for (const [x, y, k] of [[40, 216, 1.1], [110, 232, 1.2], [-40, 230, 1.2], [68, 262, 1.3], [-120, 220, 1.1], [160, 256, 1.1], [-190, 250, 1.3]]) booth(x, y, k, 0.7); const a = ramp(s, 0, 1.8), b = ramp(s, 2.2, 6.8); for (let n = 0; n < 50; n++) { const x = lerp(440, 232, a) + RND[n + 330] * 120 + b * (60 + RND[n + 380] * 80), y = 178 + RND[n + 430] * 96; one(x, y, MOAB, 4.8, 1, now); } for (let n = 0; n < 60; n++) { const x = 30 + RND[n + 480] * 150 + b * (60 + RND[n + 530] * 50), y = 176 + RND[n + 580] * 100, k = ramp(s, 1.6, 2.4); if (k > 0.02) { if (n % 5 === 0) W.spear(x + 6, y + 6, 34, k, 0.5 * b); one(x, y, LAMP, 4.8, k, now); } } if (b > 0.05) W.dust(300, 268, 160, now, b * 0.7);
    },
    stones({ now, s }) {
      day(0.35); land(150); moabCity(200, 168, 1, now, 0.7); path([[L, 214], [200, 206], [R, 214], [R, 700], [L, 700]]); g.closePath(); fill('#463a42'); ink(EARTH, 0.7, 1.2); for (let n = 0; n < 5; n++) seg(L, 226 + n * 15, R, 224 + n * 15, '150,170,110', 0.35, 1.6); for (let n = 0; n < 70; n++) { const a = ramp(s, 0.2 + RND[n + 30] * 4, 0.9 + RND[n + 30] * 4), x = -120 + RND[n + 600] * 640, y = 222 + RND[n + 680] * 66, r = 4 + RND[n + 760] * 5; if (a > 0.01) { const v = lerp(y - 90, y, a); path([[x - r, v], [x - r * 0.5, v - r * 0.8], [x + r * 0.6, v - r * 0.7], [x + r * 1.1, v]]); g.closePath(); fill('#5c647e'); ink(STONE, 0.9 * a, 1); } } for (const [x, y, e] of [[42, 226, 1], [360, 232, -1]]) at(x, y, 1.45 * e * ramp(s, 1, 2.4), () => tree(0, 0, 0.95, now, 1));
      const A = Array.from({ length: 16 }, (_, n) => { const e = n % 2 ? 1 : -1; return [200 + e * (70 + (n >> 1) * 18), 206 - (n >> 1) * 3 + RND[n] * 6, e]; }); A.forEach(([x, y, e], n) => { one(x, y, LAMP, 5, 1, now); const q = (((now * 0.7 + n * 0.31) % 1) + 1) % 1; ell(lerp(x, 200 + e * 40, q), lerp(y - 6, 128, q) - Math.sin(q * Math.PI) * 44, 2.8, 2.6); fill(`rgba(220,224,240,${Math.sin(Math.PI * q)})`); });
    },
    break({ now, s }) {
      day(0.3); land(150); moabCity(90, 190, 0.8, now, 0.5); const t = ramp(s, 0.4, 2.8), k = ramp(s, 3.6, 6.2), b = Math.sin(Math.PI * ramp(s, 2.6, 4)) * 10; army(366, 236, 34, now, 6, '236,200,160', 4.8, 44, 40); edomK(384, 194, 11, now); for (let n = 0; n < 30; n++) { const y = 184 + (n / 29) * 96; one(290 + (n % 3) * 11 + (RND[n + 20] - 0.5) * 9 + b, y, LAMP, 4.6, 1, now); if (n % 4 === 0) W.spear(284 + b, y + 8, 36, 1, -0.5); } const X = lerp(lerp(96, 236, t), 158, k); pts(40, X - 20, 236, 50, 26, 3).forEach(([x, y], n) => { if (n % 6 === 0) W.sword(x + 8, y - 6, 0.36, 0.9); one(x, y, MOAB, 5, 1, now); }); mesha(X + 26, 214, 11, now);
    },
    wall({ now, s }) {
      K.sky(0.8); land(170); const t = ramp(s, 0, 2), k = ramp(s, 2.6, 5.4); for (let r = 0; r < 7; r++) W.courses(-420 + (r % 2) * 7, 820, 300 - r * 17, 1, 17, r * 31); g.fillStyle = 'rgba(8,8,22,0.35)'; g.fillRect(L, 181, R - L, 200); mesha(120, 150, 12, now, 1 - 0.45 * k); if (k < 0.98) lit(lerp(150, 236, t), 160, 8, now, HEIR, 1 - k); if (k > 0.02) { fire(278, 180, 1.35 * k, now, k); W.smoke(278, 130, 150, now, 0.8 * k, 1); } if (k > 0.4) W.gone(228, 160, 7.5, HEIR, (k - 0.4) * 1.6); folks(pts(30, 200, 276, 210, 10, 6), now, { r: 4.4, a: 0.7 });
    },
    leave({ now, s }) {
      const t = ramp(s, 1.6, 7.6); day(0.15); haze(200, 60, 320, 110, 0.9 * ramp(s, 0, 2), '214,70,60'); wild(150); moabCity(352, 178, 0.6, now, 0.35); W.smoke(352, 116, 90, now, 0.8, 0.8); for (let n = 0; n < 26; n++) { const x = -160 + RND[n + 40] * 720, y = 28 + RND[n + 80] * 60; shape([[x - 46, y], [x, y - 8, x + 46, y + 2]]); ink('226,96,80', 0.4 * ramp(s, 0, 2), 2); } const P = curve([290, 216], [220, 262], [90, 262], [-40, 206]); road(P, 26, 24, 0.6); for (let n = 0; n < 60; n++) { const [x, y] = P(cl(lerp(0, 0.82, t) - (n % 30) * 0.013 * cl(t * 3))); one(x + (RND[n + 130] - 0.5) * 34, y + (RND[n + 210] - 0.5) * 24, LAMP, 4.4, 1, now); } for (const [q, c, d] of [[0.86, JORAM, -12], [0.76, JEHOSHAPHAT, 6]]) { const [x, y] = P(cl(t * q * 0.8 + 0.04 + (q > 0.8 ? 0.12 : 0))); king(x, y + d - 8, 9.5, now, c); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
