// 《列王纪上》第 3 章故事版的画面：基遍夜里的梦，和两个母亲的案子。
// 光照第 1 章：所罗门 = 浓金加额带，大卫（已经死了）= 淡金的空圈，法老的女儿 = 浅青。两个母亲：求情的那位 = 暖桃色，另一位 = 灰紫。
// 孩子只画成一盏小光。刀一直放在王的旁边，刀尖不对着孩子；王说完最后一句，刀就收进鞘里。上帝不画样子，只有从上面来的光。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EGYPTQUEEN, STONE, WOOD, reign } from './1kings-1.js';

export const MOTHER = '255,176,140', OTHER = '168,160,206', CHILD = '255,244,206';
const RND = (() => { const r = seeded(3303); return Array.from({ length: 1200 }, () => r()); })();
export const BEATS = [
  { at: '把她带到大卫城', set: 'bride', dur: 8, p: {} },
  { at: '百姓还在高处', set: 'heights', dur: 7.5, p: {} },
  { at: '献了一千个燔祭', set: 'thousand', dur: 8, p: {} },
  { at: '在梦中向所罗门显现', set: 'dream', dur: 8, p: {} },
  { at: '赐给大卫一个儿子', set: 'father', dur: 8, p: {} },
  { at: '我是个小孩子', set: 'small', dur: 7.5, p: {} },
  { at: '一颗肯听的心', set: 'hearing', dur: 8.5, p: {} },
  { at: '没有为自己求长寿', set: 'unasked', dur: 7.5, p: {} },
  { at: '一颗有智慧、有见识的心', set: 'wise', dur: 7.5, p: {} },
  { at: '既有财富，也有尊荣', set: 'also', dur: 7.5, p: {} },
  { at: '站在约柜前献祭', set: 'awake', dur: 8, p: {} },
  { at: '各自生了一个孩子', set: 'house', dur: 7.5, p: {} },
  { at: '把两个孩子换了', set: 'swap', dur: 9, p: {} },
  { at: '那不是她生的儿子', set: 'morning', dur: 8, p: {} },
  { at: '她们就在王面前这样争', set: 'argue', dur: 7.5, p: {} },
  { at: '把刀拿到王面前', set: 'brought', dur: 7, p: {} },
  { at: '一半给这个，一半给那个', set: 'halves', dur: 7.5, p: {} },
  { at: '心里急痛', set: 'plead', dur: 8, p: {} },
  { at: '她就是他的母亲', set: 'given', dur: 8.5, p: {} },
  { at: '就敬畏王', set: 'awe', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, ring, seg, sky } = K;
  const S = reign(K), { above, arkTent, bed, bowl, box, camel, chamber, city, curve, day, dots, fade, haze, hill, hornAltar, house, jar, land, motes, one, prints, pts, quad, road, say, smoke, sol, stoneAltar, swordFlat, table, throne, who, wisp } = S;
  const inside = (now, o = {}) => chamber(now, { FY: 196, lampX: null, dark: 0.12, ...o });
  const child = (x, y, a, now, r = 5.2) => { haze(x, y, r * 5, r * 5, 0.8 * a, CHILD); one(x, y, CHILD, r, a, now); };
  const wept = (x, y, a, r = 5.2) => { ring(x, y, r, CHILD, 0.85 * a, 1.5); };
  /** 收进皮鞘里的刀：k 是刀收进去几成。刀柄在 (x, y)，刀尖朝右 */
  const sheathed = (x, y, k) => { swordFlat(x, y, 1, 1.5); const u = lerp(110, 12, k); fade(cl(k * 4), () => { quad([[x + u, y - 10], [x + u + 62, y - 9], [x + u + 70, y - 4], [x + u + 62, y + 2], [x + u, y + 4]], '#5e3a2a', WOOD, 1, 1.5); for (let n = 1; n < 5; n++) seg(x + u + n * 13, y - 9, x + u + n * 13 - 4, y + 3, WOOD, 0.7, 1.2); }); };
  /** 王的公堂：位子在左后，两个母亲在右前 */
  const court = (now) => { inside(now); throne(84, 226, 1.12); sol(84, 163, 13, now); };
  const two = (now, m = [212, 232], o = [346, 232], a = 1, b = 1) => { who(...m, 12, now, MOTHER, a); who(...o, 12, now, OTHER, b); };
  /** 她们住的屋子：从敞开的一边看进去，左右两张席子；dawn 是窗外天亮了几成 */
  const room = (now, dawn = 0) => { g.fillStyle = '#12182f'; g.fillRect(L, -400, R - L, 1100); box(L, 206, R - L, 400, '#1f2540', STONE, 0.7, 1.2); for (let r = 0; r < 14; r++) { const y = 206 - r * 20; seg(L, y, R, y, STONE, 0.13, 1); for (let n = 0; n < 26; n++) seg(L + n * 48 + (r % 2) * 24, y - 20, L + n * 48 + (r % 2) * 24, y, STONE, 0.12, 1); } box(L, 22, R - L, 10, '#7a5236', WOOD, 1, 1.2); for (let x = L + 20; x < R; x += 44) { ell(x, 38, 5, 5); fill('#5a3a26'); ink(WOOD, 0.9, 1); }
    const q = g.createLinearGradient(0, 70, 0, 110), c = (A, B) => `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], dawn))).join(',')})`; q.addColorStop(0, c([16, 24, 52], [120, 120, 150])); q.addColorStop(1, c([22, 32, 66], [246, 190, 130])); box(178, 70, 44, 40, q, STONE, 1, 1.8); box(172, 110, 56, 6, '#4a5474', STONE, 1, 1.2); if (dawn > 0) haze(200, 130, 160, 120, 0.7 * dawn); };
  const bedMat = (x) => { quad([[x - 62, 250], [x - 48, 222], [x + 48, 222], [x + 62, 250]], '#5a4a38', '210,176,124', 1, 1.4); for (let n = 1; n < 12; n++) seg(lerp(x - 62, x + 62, n / 12), 250, lerp(x - 48, x + 48, n / 12), 222, '210,176,124', 0.3, 0.8); };
  const guard = (now) => { one(20, 254, LAMP, 8, 1, now); swordFlat(40, 262, 1.1, 1.5); };
  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    bride({ now, s }) { day(0.45); land(148); quad([[-90, 158], [-34, 92], [22, 158]], '#5a4430', '214,176,130', 0.9, 1.2); quad([[8, 158], [44, 116], [80, 158]], '#5a4430', '214,176,130', 0.9, 1.2); city(304, 186, 0.66, now, { lit: 0.8 }); const P = curve([30, 172], [70, 262], [180, 270], [284, 220]), t = ramp(s, 0.2, 6.6); road(P, 14, 14, 0.9); prints(P, t, EGYPTQUEEN, 1, 0.045); for (let n = 2; n > 0; n--) { const [x, y] = P(Math.max(0, t - n * 0.17)); camel(x, y + 6, 0.56, now, 1, 1); } const [x, y] = P(t); who(x, y - 14, 11, now, EGYPTQUEEN); sol(306, 214, 9, now, { a: ramp(s, 4, 6) }); },
    heights({ now, s }) { day(0.3); land(170); [[40, 118, 120], [330, 104, 130], [186, 140, 110]].forEach(([x, top, w], n) => { hill(x, top, w, 214, '#26344e'); const q = ramp(s, 0.3 + n * 1.3, 2 + n * 1.3); stoneAltar(x, top + 3, 0.62, now, { fire: q, smoke: q }); for (let m = 0; m < 5; m++) one(x - 40 + m * 20, top + 16 + (m % 2) * 7, LAMP, 4, lerp(0.4, 1, q), now); }); const k = ramp(s, 3.6, 6.6); sol(lerp(60, 150, k), lerp(262, 236, k), 12, now); bowl(lerp(84, 174, k), lerp(270, 246, k), 0.8, 1); smoke(lerp(84, 174, k), lerp(262, 238, k), 50, now, 0.6, 0.6); },
    thousand({ now, s }) { day(0.2); land(140); hill(200, 104, 250, 212, '#26344e'); const t = ramp(s, 0.4, 6.4); stoneAltar(200, 150, 1.5, now, { fire: 0.6 + 0.5 * t, smoke: 1 }); haze(200, 100, 120, 100, 0.8 * t); g.save(); for (let n = 0; n < t * 1000; n++) { const v = (n * 0.61803) % 1, x = 200 + (((n * 0.7548) % 1) - 0.5) * lerp(210, 480, v), y = 166 + v * 104; g.fillStyle = `rgba(255,${190 + ((n * 7) % 50)},120,${0.75 + 0.25 * Math.sin(now * 3 + n)})`; g.fillRect(x, y, 2.6, 2.2); } g.restore(); sol(44, 150, 12, now); },
    dream({ now, s }) { sky(1); land(170); moon(340, 60, 0.9); hill(60, 126, 120, 196, '#26344e'); stoneAltar(60, 128, 0.6, now, { fire: 0.2, smoke: 0.4 }); bed(214, 240, 1.1); const t = ramp(s, 0.6, 4); above(214, t, now, -70); haze(214, lerp(-20, 150, t), 90, 100, t); sol(214, 194, 14, now, { a: lerp(0.55, 1, t) }); motes(214, 190, 20, 150, -2.3, -0.8, now, t, { n: 30, flow: 0.1 }); },
    father({ now, s }) { sky(1); land(176); const t = ramp(s, 0.3, 3), k = ramp(s, 3, 6.4); above(110, 1, now, -70); ring(110, 200, 13, GOLD, 0.95, 2); S.crown(110, 184.4, 1.4, 0.95); haze(110, 200, 60, 60, 0.9 * t); dots(curve([124, 206], [170, 234], [220, 230], [252, 222]), k, GOLD, 12, 2.2); throne(292, 246, 1.24); sol(292, 176.5, 14, now, { a: lerp(0.35, 1, k), band: k }); haze(292, 170, 80, 90, 0.8 * k); },
    small({ now, s }) { sky(0.9); land(150); throne(200, 214, 1.24); const t = ramp(s, 0.3, 3.4), k = ramp(s, 2, 6); for (const [x, y] of pts(190, 200, 236, 230, 28, 13)) if (Math.hypot(x - 200, (y - 232) * 1.4) > 34) one(x, y, LAMP, 2.8, lerp(0.15, 0.95, cl(k * 1.6 - Math.abs(x - 200) / 330)), now); sol(200, 236, lerp(13, 6, t), now); },
    hearing({ now, s }) { sky(1); land(178); above(200, 0.8, now, -80); sol(200, 158, 15, now); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3.6, 7), C = ['150,206,150', '255,176,140', '168,160,206', '128,222,232', '226,154,96', '240,220,130', '178,150,232', '200,220,255']; for (let n = 0; n < 8; n++) { const x = 32 + n * 48, y = 250 - Math.sin((n / 7) * Math.PI) * 6; one(x, y, C[n], 7, 1, now); const P = curve([x, y - 10], [x, 214], [lerp(x, 200, 0.6), 190], [200 + (n - 3.5) * 5, 172]); dots(P, t, C[n], 15, 1.7); if (t >= 1) { const [u, v] = P(((now * 0.35 + n * 0.13) % 1 + 1) % 1); ell(u, v, 2.8, 2.8); fill(`rgba(${C[n]},1)`); } } haze(200, 158, 90, 70, 1.1 * k); },
    unasked({ now, s }) { sky(1); land(176); above(200, 0.8, now, -80); const t = [0, 1, 2].map((n) => ramp(s, 0.5 + n * 1.6, 2.1 + n * 1.6)); sol(200, 210, 14, now); fade(lerp(1, 0.28, t[0]), () => { for (let n = 0; n < 40; n++) { const x = 28 + (n % 10) * 10, y = 180 + Math.floor(n / 10) * 12; ell(x, y, 3.2, 3.2); fill(n % 2 ? '#dfe6fa' : '#f0d48c'); } }); fade(lerp(1, 0.28, t[1]), () => { box(276, 208, 78, 34, '#7a5236', WOOD, 1, 1.5); jar(292, 208, 24, 1); jar(338, 208, 28, 1); for (let n = 0; n < 3; n++) box(304 + n * 2, 202 - n * 6, 20 - n * 4, 6, '#c89a48', '255,232,170', 1, 1); }); fade(lerp(1, 0.28, t[2]), () => swordFlat(150, 262, 1.1, 1.5)); wisp(200, 190, 200, 110, ramp(s, 4.6, 6.6), GOLD, 4); },
    wise({ now, s }) { sky(1); land(176); const t = ramp(s, 0.4, 3.6), k = ramp(s, 3, 6.4); above(200, 1, now, -80); for (let n = 0; n < 40; n++) { const q = ((now * 0.22 + RND[n]) % 1 + 1) % 1, x = lerp(200 + (RND[n + 40] - 0.5) * 220, 200, q ** 0.7), y = lerp(-10, 176, q); ell(x, y, 2, 2); fill(`rgba(255,236,180,${t * Math.sin(Math.PI * q)})`); } haze(200, 180, lerp(40, 190, k), lerp(40, 110, k), 1.1 * k); sol(200, 184, lerp(12, 18, k), now); for (let n = 0; n < 8; n++) { const x = 24 + n * 50, d = Math.abs(x - 200) / 260; const q = lerp(0.12, 1, ramp(k, d, d + 0.35)); fade(q, () => (n % 2 ? S.olive(x, 250, 0.5, now) : house(x, 250, 0.42, now, { lit: q, stair: 0 }))); } },
    also({ now, s }) { sky(1); land(160); above(200, 0.8, now, -80); throne(200, 226, 1.3); sol(200, 153, 15, now); const t = ramp(s, 0.3, 4.4), k = ramp(s, 3, 6.4); for (let n = 0; n < 22; n++) { const q = ramp(t, n / 30, n / 30 + 0.22), e = n % 2 ? 1 : -1, m = n >> 1, x = 200 + e * (84 + (m % 4) * 24), y = 256 - Math.floor(m / 4) * 15; fade(q, () => at(0, (1 - q) * -30, 0, () => { if (m % 3 === 0) jar(x, y, 26, 1); else if (m % 3 === 1) bowl(x, y - 4, 0.9, 1); else { box(x - 10, y - 7, 20, 7, '#c89a48', '255,232,170', 1, 1.1); box(x - 7, y - 13, 14, 6, '#c89a48', '255,232,170', 1, 1.1); } })); } for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (100 + (n >> 1) * 34), y = lerp(140, 158, k); one(x, y, ['178,150,232', '96,216,200', '255,140,100', '150,206,150', '128,222,232', '226,154,96'][n], 7, k, now); S.crown(x, y - 8.6, 0.8, k); } },
    awake({ now, s }) { const t = ramp(s, 0.2, 2.6); day(lerp(0, 0.6, t)); land(160); arkTent(92, 212, 1, now, { glow: 1 }); hornAltar(200, 230, 0.66, now, { fire: ramp(s, 2, 3.4) }); smoke(200, 180, 80, now, ramp(s, 2.4, 4), 1); sol(lerp(20, 140, t), 244, 12, now); const k = ramp(s, 3.6, 6.4); fade(k, () => table(312, 240, 68, now, 6)); for (let n = 0; n < 8; n++) one(256 + (n >> 1) * 36, n % 2 ? 216 : 264, LAMP, 5.6, ramp(k, n * 0.08, n * 0.08 + 0.4), now); },
    house({ now, s }) { room(now); bedMat(98); bedMat(302); const t = ramp(s, 0.4, 2), k = ramp(s, 4.2, 5.8); S.lamp(30, 150, now, 0.9); who(82, 222, 12, now, MOTHER); who(286, 222, 12, now, OTHER); child(120, 226, t, now); child(324, 226, k, now); { /* 三个夜晚：月亮三次走过窗口 */ const u = s < 5.4 ? (s % 1.8) / 1.8 : 0.62 * ramp(s, 5.4, 7); g.save(); g.beginPath(); g.rect(179, 71, 42, 38); g.clip(); ell(lerp(168, 232, u), 92 - Math.sin(u * Math.PI) * 8, 6, 6); fill('#dfe6fa'); g.restore(); } },
    // 先灭了一盏；她把灭了的带过去，再把亮着的带回来
    swap({ now, s }) { room(now); bedMat(98); bedMat(302); const d = ramp(s, 0.4, 1.6), a = ramp(s, 2.2, 4), b = ramp(s, 5, 7), X = b > 0 ? lerp(170, 286, b) : lerp(286, 170, a); who(82, 222, 12, now, MOTHER, 0.5); prints((q) => [lerp(280, 170, q), 262], a, OTHER, 1, 0.08); who(X, 222, 12, now, OTHER, 0.9); const h = ramp(s, 4, 5); child(320, 226, 1 - d, now); if (s < 4) wept(lerp(320, 202, a), 226, d); else wept(lerp(202, 118, h), lerp(226, 226, h) + Math.sin(h * Math.PI) * 26, 1); if (s < 4) child(118, 226, 0.8, now); else if (b <= 0) child(lerp(118, 204, h), 226 - Math.sin(h * Math.PI) * 26, 0.8, now); else child(lerp(204, 322, b), 226, 0.85, now); },
    morning({ now, s }) { const t = ramp(s, 0.2, 3.4); room(now, t); bedMat(98); bedMat(302); who(82, lerp(222, 212, t), 12, now, MOTHER, lerp(0.5, 1, t)); wept(118, 226, 1); who(286, 222, 12, now, OTHER, 0.7); child(322, 226, 0.9, now); const k = ramp(s, 3.6, 6.4); dots((q) => [lerp(96, 316, q), lerp(206, 216, q) - Math.sin(q * Math.PI) * 44], k, MOTHER, 20, 1.9); },
    argue({ now, s }) { court(now); const t = ramp(s, 0, 1.6), e = ramp(s, 6, 7); two(now, [lerp(420, 212, t), 232], [lerp(480, 346, t), 232]); child(279, 238, t, now, 6); const k = Math.sin(s * 2.1) * ramp(s, 1.6, 2.4) * (1 - e); say(212, 232, -0.25, now, MOTHER, Math.max(0, k, 0.7 * e), 50, 18, 0.35); say(346, 232, Math.PI + 0.25, now, OTHER, Math.max(0, -k, 0.7 * e), 50, 18, 0.35); },
    brought({ now, s }) { near(ramp(s, 0.2, 2.6), 95, 224, 1.8); court(now); two(now); child(279, 238, 1, now, 6); const t = ramp(s, 0.4, 4), y = lerp(330, 262, t); one(20, y - 8, LAMP, 8, 1, now); swordFlat(40, y, 1.1, 1.5); },
    halves({ now, s }) { near(ramp(s, 0.2, 2.6), 279, 222, 1.9); court(now); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3, 6); for (let n = 0; n < 6; n++) { const y = 204 + n * 13; if (n / 6 < t && Math.abs(y - 238) > 12) seg(279, y, 279, y + 7, '230,238,255', 0.9, 2); } two(now); child(279 + Math.sin(now * 13) * 0.7 * k, 238, lerp(1, 0.6, k), now, 6); one(20, 254, LAMP, 8, 1, now); swordFlat(lerp(40, 226, t), lerp(262, 192, t), 1.1, 1.5); haze(84, 262, 60, 18, 0.7 * k, PALE); },
    plead({ now, s }) { court(now); const t = ramp(s, 0.3, 2.4), k = ramp(s, 3, 6.6); haze(240, 232, 90 * t + 20, 70 * t + 10, 1.3 * t, MOTHER); two(now, [lerp(212, 226, t), 232 - 3 * Math.abs(Math.sin(now * 5)) * t], [346, 232], 1, lerp(1, 0.6, k)); child(lerp(279, 308, k), 238, 1, now, 6); dots((q) => [lerp(240, 326, q), 252 + Math.sin(q * Math.PI) * 8], k, MOTHER, 9, 2); guard(now); },
    given({ now, s }) { court(now); const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6); two(now, [226, 232], [lerp(346, 372, k), 232], 1, 0.6); child(lerp(308, 252, k), 238, 1, now, 6); haze(238, 234, 80, 60, 1.2 * k, MOTHER); one(20, 254, LAMP, 8, 1, now); sheathed(40, 262, t); wisp(100, 160, 222, 212, ramp(s, 2.6, 4), GOLD, 10); },
    awe({ now, s }) { sky(1); land(156); const t = ramp(s, 0.3, 5); above(200, t, now, -90); throne(200, 220, 1.3); haze(200, 150, 100, 110, 0.9 * t); sol(200, 147, 16, now); for (const [x, y] of pts(110, 200, 236, 210, 26, 21)) if (Math.abs(x - 200) > 64 || y > 240) { const d = Math.abs(x - 200) / 340, q = ramp(t, d, d + 0.35); one(x, y + 5 * q, LAMP, 4.4, lerp(0.3, 1, q), now); } who(92, 190, 9, now, MOTHER); child(114, 194, 1, now, 4.6); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
