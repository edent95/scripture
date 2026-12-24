// 《列王纪上》第 20 章故事版的画面：亚兰王便哈达两次来攻，两次都败；亚哈说「他是我的兄弟」，把他放走；先知蒙住眼睛在路上等王。
// 光：亚哈 = 紫，便哈达 = 深橙红（都有窄金额带），亚兰人 = 暗红，以色列人 = 白，省长手下的年轻人 = 浅青，先知 = 浅米金。
// 蒙眼睛的布条只画在石头上：拿走时先知的光变暗，放回来时变亮。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AHAB, BENHADAD, EARTH, IVORY, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';

const ARAM = '232,112,86', YOUNG = '160,236,226', SEER = '244,226,176';
const RND = (() => { const r = seeded(20020); return Array.from({ length: 1600 }, () => r()); })();

export const BEATS = [
  { at: '围住了撒玛利亚', set: 'siege', dur: 8, p: {} },
  { at: '亚哈答应了', set: 'demand', dur: 7.5, p: {} },
  { at: '亚哈就拒绝了', set: 'refuse', dur: 7.5, p: {} },
  { at: '撒玛利亚的尘土还不够', set: 'dust', dur: 7.5, p: {} },
  { at: '有一个先知来见亚哈', set: 'seer', dur: 7.5, p: {} },
  { at: '他们在中午出城', set: 'noon', dur: 8, p: {} },
  { at: '便哈达骑着马逃脱了', set: 'chase', dur: 7.5, p: {} },
  { at: '以色列人的神是山神', set: 'hills', dur: 7.5, p: {} },
  { at: '两军在亚弗对面安营', set: 'flocks', dur: 7.5, p: {} },
  { at: '耶和华是山神，不是山谷的神', set: 'plain', dur: 8, p: {} },
  { at: '城墙塌下来', set: 'wall', dur: 8, p: {} },
  { at: '头上套着绳子', set: 'ropes', dur: 7.5, p: {} },
  { at: '上了自己的战车', set: 'chariot', dur: 8, p: {} },
  { at: '就被狮子扑杀了', set: 'lion', dur: 8, p: {} },
  { at: '在路上等王', set: 'wait', dur: 8, p: {} },
  { at: '先知马上拿掉布条', set: 'known', dur: 7.5, p: {} },
  { at: '又烦闷又恼怒', set: 'home', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = divided(K), { above, booth, boulder, curve, day, dust, fade, folks, haze, king, land, one, out: ringOut, prints, pts, road, samaria, say, shape, spear, sun, tower, veil, vision, who, wild } = S;
  const ahab = (x, y, r, now, a = 1) => king(x, y, r, now, AHAB, a), ben = (x, y, r, now, a = 1) => king(x, y, r, now, BENHADAD, a), seer = (x, y, r, now, a = 1) => who(x, y, r, now, SEER, a);
  const out = (x, y, r, c, a = 1) => { ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.6); };
  const car = (x, y, k, now, c, run = 1, dir = 1, a = 1) => S.chariot(x, y, k, now, { run, dir, a, c: c === AHAB ? '#5a3c28' : '#5c2f2a', line: c === AHAB ? '222,176,116' : c, coat: ['#4a3c4c', LAMP, c] });
  /** 布条：搭在石头上的一条浅色旧布 */
  const strip = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); path([[-34, -6], [-12, -11], [12, -7], [34, -12], [42, 4], [36, 8], [30, -2], [10, 3], [-12, -1], [-30, 5], [-40, 14], [-44, 8]]); g.closePath(); fill('#cbbfa4'); ink('255,246,222', 1, 1.4); for (const [a1, b1, c1, d1] of [[-26, -5, -8, -8], [2, -5, 22, -6]]) seg(a1, b1 + 3, c1, d1 + 4, '110,96,80', 0.7, 1); }));
  /** 一圈盘着的绳子 */
  const rope = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const r of [20, 14, 8]) { ell(0, 0, r, r * 0.42); ink('200,160,110', 1, 4); ell(0, 0, r, r * 0.42); ink('96,68,46', 1, 1.2); } shape([[20, 0], [30, 8, 42, 4]]); ink('200,160,110', 1, 4); });
  const plainCrowd = (n, now, dead) => { for (let m = 0; m < n; m++) { const u = RND[m], v = RND[m + 400], y = 168 + v * 126, x = 120 + u * (R - 120) - (v - 0.5) * 60, q = dead ? dead(x, y, m) : 0, r = lerp(2.6, 5, v); if (q < 0.98) one(x, y, ARAM, lerp(r, r * 0.5, q), 1 - q, now); if (q > 0.5) out(x, y, r * 0.8, ARAM, (q - 0.5) * 1.1); } };
  const flocks = (now, dx = 0, a = 1) => { folks(pts(16, 34 + dx, 206, 30, 10, 5), now, { r: 3.8, a }); folks(pts(16, 56 + dx, 262, 34, 11, 9), now, { r: 4.6, a }); };
  return {
    siege({ now, s }) {
      sky(0.9); land(150); samaria(200, 214, 0.86, now, { lit: 1 }); const k = ramp(s, 0.2, 5.6); for (let n = 0; n < 150; n++) { const a = RND[n] * 6.283, rr = 1 + RND[n + 160] * 0.5, y0 = Math.sin(a), q = cl(k * 1.35 - RND[n + 320] * 0.35), x = 200 + Math.cos(a) * lerp(560, 208 * rr, q), y = 226 + y0 * lerp(120, 44 * rr, q); if (y < 188) continue; one(x, y, ARAM, 4.4, 1, now); if (n % 6 === 0) spear(x + 4, y + 2, 24, 1); } for (let n = 0; n < 32; n++) { const x = lerp(n % 2 ? 480 : -80, 24 + n * 11.4, k), y = 274 + (n % 2) * 9; one(x, y, '250,176,120', 4, 1, now); S.crown(x, y - 5, 0.44, 1); } for (const [x0, x1, d] of [[-120, 40, 1], [520, 362, -1]]) car(lerp(x0, x1, k), 250, 0.55, now, BENHADAD, s < 5.6 ? 1 : 0, d); ben(200, 254, 12, now);
    },
    demand({ now, s }) {
      S.ivoryHall(now, { win: 30, view: () => { sky(1); } }); ahab(96, 226, 13, now, 1 - 0.35 * ramp(s, 4.6, 6.6)); one(lerp(400, 214, ramp(s, 0, 1.8)), 238, ARAM, 8.5, 1, now); say(214, 238, Math.PI, now, ARAM, ramp(s, 1.8, 2.6), 60, 18, 0.4); vision(224, 118, 118, 54, ramp(s, 2.6, 4), () => { const t = ramp(s, 4.4, 7) * 46; for (let n = 0; n < 3; n++) { S.sack(146 + n * 24 + t, 142, 0.72); for (let m = 0; m < 4; m++) { ell(139 + n * 24 + m * 4.6 + t, 122 - (m % 2) * 3, 3.2, 2.2); fill(n % 2 ? '#dfe6f6' : '#ffd870'); } } who(226 + t, 126, 7, now, '240,190,214'); who(244 + t, 128, 6.6, now, '250,206,166'); who(258 + t, 134, 4.8, now, LAMP); who(270 + t, 135, 4.4, now, LAMP); });
    },
    refuse({ now, s }) {
      S.ivoryHall(now, { win: 30, view: () => { sky(1); } }); ahab(110, 224, 13, now, lerp(0.65, 1, ramp(s, 2.6, 4.4))); const P = pts(18, 74, 262, 84, 14, 5); folks(P, now, { r: 6, c: '236,222,196' }); say(120, 256, -0.2, now, '236,222,196', ramp(s, 1, 2), 60, 14, 0.5); say(110, 224, 0, now, AHAB, ramp(s, 3.6, 4.4), 70, 20, 0.45); const x = lerp(258, 430, ramp(s, 4.8, 7.4)); one(x, 238, ARAM, 8.5, 1, now); prints((q) => [lerp(258, x - 12, q), 250], x > 280 ? 1 : 0, ARAM, 1, 0.12); fade(0.9 * (1 - ramp(s, 4, 5.6)), () => { for (let n = 0; n < 3; n++) S.sack(292 + n * 26, 262, 0.7); });
    },
    dust({ now, s }) {
      sky(1); land(156); samaria(338, 206, 0.62, now, { lit: 1 }); booth(50, 200, 1.6, 0.8); ben(110, 212, 13, now); say(110, 212, 0, now, BENHADAD, ramp(s, 0.4, 1.2) * (1 - ramp(s, 4, 4.8)), 60, 20, 0.4); folks(pts(60, 96, 262, 130, 26, 7), now, { r: 4.6, c: ARAM }); const k = ramp(s, 1, 3.6); { const m = [[176, 254], [190, 244], [204, 236], [214, 232], [226, 237], [240, 245], [254, 254]]; path(m); g.closePath(); fill('#8a6a4c'); path(m); ink('236,200,150', 1, 1.4); for (let n = 0; n < 30; n++) { const u = RND[n + 700] - 0.5; ell(214 + u * 62, 252 - RND[n + 740] * (18 - Math.abs(u) * 30 > 2 ? 18 - Math.abs(u) * 30 : 2), 1.3, 1); fill('rgba(244,212,166,0.8)'); } } for (let n = 0; n < 40; n++) { const q = (((s * 0.34 + RND[n]) % 1) + 1) % 1; if (s >= 7.4) continue; const x = lerp(214 + (RND[n + 40] - 0.5) * 30, 60 + RND[n + 80] * 120, q), y = lerp(242, 252, q) - Math.sin(q * Math.PI) * 34; ell(x, y, 1.8, 1.4); fill(`rgba(222,184,136,${k})`); } ahab(330, 226, 11, now); say(330, 226, Math.PI, now, AHAB, ramp(s, 4.8, 5.6), 60, 18, 0.45);
    },
    seer({ now, s }) {
      day(0.35); land(150); for (let n = 0; n < 110; n++) one(L + RND[n] * (R - L), 156 + RND[n + 160] * 42, ARAM, 3, 0.9, now); S.ashlar(L, R, 300, 7, 12, 1, 1.9); for (let x = L + 20; x < R; x += 118) tower(x, 302, 34, 104); const t = ramp(s, 0.2, 2.4), k = ramp(s, 3, 5); ahab(150, 202, 13, now); seer(lerp(420, 242, t), 203, 11.5, now); say(242, 203, Math.PI, now, SEER, ramp(s, 2.4, 3.2), 56, 18, 0.4); above(236, k, now); haze(200, 176, 320, 30, 0.5 * k); folks([30, 62, 306, 334, 362].map((x) => [x, 206]), now, { r: 6.4 * k + 0.1, c: YOUNG });
    },
    noon({ now, s }) {
      day(0.9); land(140); sun(200, 28, 14, now); samaria(56, 214, 0.74, now, { lit: 0.8 }); for (const [x, y, z] of [[270, 200, 1.7], [362, 206, 1.9], [480, 202, 1.7]]) booth(x, y, z, 0.9); const w = (n) => Math.sin(s * 2 + n) * 6; ben(316 + w(0), 226, 11, now); for (let n = 0; n < 8; n++) { const x = 262 + n * 19 + w(n + 1), y = 246 + (n % 2) * 9; one(x, y, '250,176,120', 5, 0.9, now); S.crown(x, y - 6, 0.55, 1); } for (const [x, r] of [[286, 1.5], [340, 0], [366, 1.4]]) at(x, 278, r, () => S.pot(0, 0, 30)); const t = ramp(s, 0.6, 7.4), P = curve([56, 176], [70, 236], [120, 254], [226, 250]); for (let n = 0; n < 70; n++) { const y0 = n < 26, q = cl(t * 1.7 - n * 0.014), [x, y] = P(q * (1 - n * 0.0075)); if (q > 0.01) one(x + (RND[n] - 0.5) * 18, y + (RND[n + 80] - 0.5) * 18, y0 ? YOUNG : LAMP, y0 ? 4.8 : 3.8, 1, now); }
    },
    chase({ now, s }) {
      day(0.7); wild(150); samaria(20, 180, 0.4, now, { lit: 0.8 }); const t = ramp(s, 0, 7.4); for (const [x, y, r] of [[120, 214, 0.4], [230, 224, -0.3], [60, 254, 0.2]]) at(x, y, r, () => { S.shield(0, 0, 0.5, 0); }); for (let n = 0; n < 36; n++) { const x = lerp(140, 330, t) + RND[n] * 170, y = 214 + RND[n + 40] * 60, q = n % 3 === 0 ? ramp(s, 2 + RND[n + 80] * 4, 2.8 + RND[n + 80] * 4) : 0, X = q > 0 ? lerp(140, 330, ramp(cl(2 + RND[n + 80] * 4, 0, 7), 0, 7.4)) + RND[n] * 170 : x; if (q < 0.98) one(X, y, ARAM, 4.8, 1 - q, now); if (q > 0.4) out(X, y, 4, ARAM, q); } for (let n = 0; n < 40; n++) one(lerp(-90, 130, t) + RND[n + 120] * 130, 212 + RND[n + 160] * 64, n % 3 ? LAMP : YOUNG, 4.8, 1, now); const x = lerp(150, 352, t); ben(x - 6, 154, 9.5, now); at(0, -Math.abs(Math.sin(s * 5)) * 5 * (s < 7.4 ? 1 : 0), 0, () => S.stillHorse(x, 208, 0.9, ['#5c2f2a', LAMP, BENHADAD])); dust(x - 50, 210, 60, now, 0.8);
    },
    hills({ now, s }) {
      sky(1); land(196); booth(60, 226, 1.4, 0.8); ben(130, 238, 12, now); folks([[196, 244], [216, 252], [238, 246]], now, { r: 7, c: ARAM }); say(196, 244, Math.PI, now, ARAM, ramp(s, 0.4, 1.4), 44, 14, 0.4); vision(104, 100, 98, 62, ramp(s, 1.2, 2.4), () => { S.hill(104, 78, 70, 142, '#33456e'); haze(104, 72, 54, 40, 1); g.save(); path([[92, 40], [116, 40], [122, 80], [86, 80]]); g.closePath(); fill('rgba(255,226,150,0.35)'); g.restore(); S.highPlace(104, 80, 0.42, now); for (let n = 0; n < 7; n++) out(48 + n * 19, 146, 3, ARAM, 0.8); }); vision(304, 100, 98, 62, ramp(s, 3.6, 5), () => { g.fillStyle = '#26304e'; g.fillRect(200, 118, 210, 50); seg(200, 118, 410, 118, EARTH, 0.8, 1.2); const q = ramp(s, 4.6, 6.8); folks(pts(22, lerp(350, 330, q), 134, 44, 10, 5), now, { r: 4, c: ARAM }); folks(pts(6, lerp(262, 246, q), 134, 14, 7, 3), now, { r: 4, a: 1 - 0.5 * q }); });
    },
    flocks({ now, s }) {
      day(0.4); wild(140); S.hebron(352, 154, 0.36, now, { lit: 0.7 }); const k = ramp(s, 1.6, 6.4); for (let n = 0; n < 400; n++) { const v = RND[n + 400], u = RND[n], y = 160 + v * 136, x = 128 + u * (R - 128) - (v - 0.5) * 50, q = cl(k * 1.6 - (x - 128) / 900 - RND[n + 800] * 0.3); if (q > 0.02) one(x, y, ARAM, lerp(2.4, 4.8, v), q, now); } for (let n = 0; n < 6; n++) booth(210 + n * 74, 166 + (n % 2) * 8, 0.62, 0.7 * k); flocks(now); for (const [x, y] of [[20, 226], [60, 224], [30, 288], [84, 286]]) S.goat(x, y, 0.5, 1, now, 0);
    },
    plain({ now, s }) {
      const k = ramp(s, 0.6, 2.4); day(0.5 + 0.2 * k); wild(140); S.hebron(352, 154, 0.36, now, { lit: 0.7 }); above(200, k, now); g.save(); haze(200, 224, 460, 80, 0.55 * k); g.restore(); const t = ramp(s, 2.4, 7.2); plainCrowd(300, now, (x) => cl((t * 760 - (x - 100)) / 90)); flocks(now, t * 150);
    },
    wall({ now, s }) {
      day(0.35); wild(150); const d = ramp(s, 2.6, 5.4); S.village(212, 176, 0.9, 0.7 * (1 - d), now, 0.2); fade(1, () => { S.box(296, 170, 66, 52, '#2a2338', EARTH, 1, 1.6); haze(328, 200, 34, 28, 0.6, BENHADAD); ben(328, 206, lerp(0.1, 9.5, ramp(s, 1, 2.4)), now, 0.85); }); for (let r = 0; r < 7; r++) for (let n = 0; n < 11; n++) { const x0 = 36 + n * 24 + (r % 2) * 10, y0 = 232 - r * 12, i = r * 11 + n, q = cl(d * 1.5 - RND[i] * 0.3 - (6 - r) * 0.03), x = x0 + (RND[i + 100] - 0.5) * 60 * q, y = lerp(y0, 238 + RND[i + 200] * 36, q * q); at(x, y, (RND[i + 300] - 0.5) * 3 * q, () => { path([[-12, 0], [-12 - RND[i] * 2, -7], [-7, -12], [4, -13 + RND[i + 50] * 3], [12, -9], [12, -1], [3, 1]]); g.closePath(); fill(i % 3 ? '#59607c' : '#4d5472'); ink(IVORY, 0.9, 1.1); }); } for (let n = 0; n < 26; n++) { const x = 44 + RND[n + 500] * 240, y = 250 + RND[n + 540] * 28, q = ramp(s, 3.8 + RND[n] * 1, 4.8 + RND[n]); const t = ramp(s, 0, 2.2), X = lerp(x - 260, x, t); if (q < 0.98) one(X, y, ARAM, 5, 1 - q, now); if (q > 0.6) out(X, y, 4, ARAM, (q - 0.6) * 2); } dust(170, 256, 260, now, d); S.haze(170, 236, 200, 50, 0.4 * d * (1 - 0.5 * ramp(s, 6, 8)), '206,186,166');
    },
    ropes({ now, s }) {
      day(0.4); land(150); S.hebron(350, 162, 0.4, now, { lit: 0.3 }); car(74, 250, 0.92, now, AHAB, 0); const lx = 68; ahab(lx, 187, 12, now); const t = ramp(s, 0.2, 3), k = ramp(s, 3, 4.2); [[262, 238], [290, 250], [316, 236], [344, 250]].forEach(([x, y], n) => { const X = lerp(x + 130, x, t), Y = y + 8 * k; S.folded(X + 15, Y + 22, 0.4, '#4b3a30', '206,170,130'); one(X, Y, ARAM, lerp(8, 6.6, k), 1 - 0.15 * k, now); }); fade(ramp(s, 2.6, 4), () => { for (const [x, y] of [[236, 268], [300, 278], [364, 272]]) rope(x, y, 0.75); }); say(262, 246, Math.PI, now, '232,170,150', ramp(s, 3.4, 4.2) * (1 - ramp(s, 5, 5.6)), 50, 14, 0.35); say(lx + 60, 187, 0, now, AHAB, ramp(s, 5.4, 6.2), 60, 8, 0.45); haze(262, 246, 90, 50, 0.6 * ramp(s, 6, 7.4), AHAB);
    },
    chariot({ now, s }) {
      day(0.45); land(150); S.hebron(352, 162, 0.4, now, { lit: 0.3 }); const a = ramp(s, 0.4, 2.4), b = ramp(s, 2.8, 4), c = ramp(s, 4.8, 7.6); ahab(94, 176, 12, now); const x = c > 0 ? lerp(144, 372, c) : lerp(300, 144, a), y = c > 0 ? lerp(178, 264, cl(c * 4)) : lerp(266, 178, ramp(a, 0.72, 1)); ben(x, y, 11, now); car(116, 250, 1.15, now, AHAB, 0); if (b > 0) { const k = b * (1 - ramp(s, 4.8, 5.6)); haze(118, 176, 60, 50, 0.8 * k); vision(270, 86, 84, 40, b, () => { for (const [vx, d] of [[214, 0], [262, 0.3], [310, 0.6]]) S.village(vx + 6, 106, 0.2, ramp(b, d * 0.6, 1), now, d); }); } prints((q) => [lerp(150, x - 14, q), 244], c > 0.05 ? 1 : 0, BENHADAD, 1.1, 0.08);
    },
    lion({ now, s }) {
      day(0.3); wild(150); boulder(60, 232, 0.8); const t = ramp(s, 0.6, 3), L0 = ramp(s, 2, 4), k = ramp(s, 3.8, 4.8); seer(116, 240, 12, now, 1 - 0.4 * ramp(s, 6, 7)); say(116, 240, 0, now, SEER, ramp(s, 0, 0.6) * (1 - ramp(s, 1.2, 1.8)), 40, 18, 0.4); const x = lerp(160, 262, t); if (k < 0.98) one(x, 236, LAMP, 8, 1 - k, now); S.lion(lerp(470, 326, L0), 250, 1, s < 4 ? s * 5 : 0); if (k > 0.5) out(262, 244, 6.4, LAMP, (k - 0.5) * 2); const u = ramp(s, 5, 6.2); one(lerp(-20, 78, u), 262, '214,206,240', 8, ramp(s, 4.8, 5.4), now); if (u > 0.9) { seg(88, 272, 134, 262, WOOD, 1, 4); for (let n = 0; n < 7; n++) { const a = n * 0.9; seg(116 + Math.cos(a) * 16, 240 + Math.sin(a) * 16, 116 + Math.cos(a) * 24, 240 + Math.sin(a) * 24, '255,200,160', 0.9 * (1 - ramp(s, 6.8, 7.8)), 1.6); } }
    },
    wait({ now, s }) {
      day(0.4); land(150); road(curve([-160, 262], [60, 256], [240, 262], [R, 244]), 40, 30, 0.7); boulder(56, 236, 0.75); const c = ramp(s, 0.2, 1.4); strip(56, 206, 0.8, 1 - c); seer(120, 230, 12, now, 1 - 0.55 * c); const x = lerp(470, 262, ramp(s, 0.6, 3)); ahab(x + 6, 187, 11.5, now); car(x, 252, 0.98, now, AHAB, s < 3 ? 1 : 0, -1); say(120, 230, 0, now, SEER, ramp(s, 3, 3.6) * (1 - ramp(s, 6.2, 6.8)), 50, 18, 0.4); vision(196, 92, 112, 52, ramp(s, 3.2, 4.4), () => { who(146, 100, 8.5, now, LAMP); const q = ramp(s, 4.8, 6.4); one(lerp(172, 268, q), 102, ARAM, 7, 1 - ramp(q, 0.6, 1), now); for (let n = 0; n < 6; n++) if (n / 6 < q) { ell(180 + n * 14, 114 + (n % 2) * 3, 2, 1.3); fill(`rgba(${ARAM},0.8)`); } rope(166, 122, 0.55); }); say(x - 12, 187, Math.PI, now, AHAB, ramp(s, 6.8, 7.4), 60, 14, 0.4);
    },
    known({ now, s }) {
      day(0.4); land(150); road(curve([-160, 262], [60, 256], [240, 262], [R, 244]), 40, 30, 0.7); boulder(56, 236, 0.75); const c = ramp(s, 0.2, 1.4), k = ramp(s, 3.6, 6.4); strip(56, 206, 0.8, c); above(120, 0.6 * c, now); seer(120, 230, lerp(12, 14, c), now, lerp(0.45, 1, c)); say(120, 230, 0, now, SEER, ramp(s, 1.6, 2.4), 80, 20, 0.45); ahab(268, 187, 11.5, now, 1 - 0.45 * k); car(262, 252, 0.98, now, AHAB, 0, -1); vision(216, 86, 112, 44, ramp(s, 3, 4.4), () => { king(150, 90, 7.5, now, AHAB, 1 - ramp(s, 4.6, 6)); if (s > 5.2) out(150, 90, 6.4, AHAB, ramp(s, 5.2, 6.2)); for (let n = 0; n < 12; n++) { const x = 184 + (n % 6) * 18, y = 82 + Math.floor(n / 6) * 18, q = ramp(s, 4.8 + n * 0.14, 5.6 + n * 0.14); if (q < 0.98) one(x, y, LAMP, 4.6, 1 - q, now); if (q > 0.5) out(x, y, 3.8, LAMP, q * 0.8); } });
    },
    home({ now, s }) {
      sky(1); land(158); samaria(302, 216, 0.86, now, { lit: 0.5 }); const P = curve([-30, 262], [90, 280], [190, 262], [276, 222]); road(P, 34, 10, 0.6); const t = ramp(s, 0, 7), [x, y] = P(t * 0.86); ahab(x + 2, y - 63 * lerp(1, 0.6, t), lerp(12, 8.5, t), now, lerp(0.8, 0.5, t)); car(x, y, lerp(0.95, 0.56, t), now, AHAB, s < 7 ? 0.5 : 0); veil(0.28 * t);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
