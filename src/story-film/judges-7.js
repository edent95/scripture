// 《士师记》第 7 章故事版的画面：三百人、大麦饼的梦、火把和空罐。
// 光照第 1、6 章：基甸 亮绿，仆人普拉 灰青，以色列人 蓝白，米甸人 暗红。零件多半来自第 6 章的 gideon(K)。
// 三百人分几刻讲：走掉两份 → 到水边 → 三百（真的画三百点，一队一百）；火把分四刻：藏进罐里 → 围住营 → 打碎罐子 → 一圈火光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, GRAIN, STONE, WOOD } from './judges-1.js';
import { GID, PURAH, gideon, sp } from './judges-6.js';

const RND = (() => { const r = seeded(2707); return Array.from({ length: 900 }, () => r()); })();

const LEAFC = '150,206,150';

export const BEATS = [
  { at: '在哈律泉旁安营', set: 'harod', dur: 7, p: {} },
  { at: '谁怕、谁发抖', set: 'fear', dur: 8, p: {} },
  { at: '你把他们带到水边去', set: 'down', dur: 7, p: {} },
  { at: '用手捧着水', set: 'lap', dur: 8, p: {} },
  { at: '基甸只留住那三百人', set: 'three', dur: 8, p: {} },
  { at: '带着仆人普拉一起去', set: 'creep', dur: 7.5, p: {} },
  { at: '像海边的沙子', set: 'sand', dur: 7.5, p: {} },
  { at: '一个大麦饼翻滚着', set: 'dream', dur: 8, p: {} },
  { at: '基甸听见了', set: 'heard', dur: 7.5, p: {} },
  { at: '罐子里面放着火把', set: 'jar', dur: 8.5, p: { broke: 0 } },
  { at: '我怎样做', set: 'ring', dur: 8, p: { lit: 0 } },
  { at: '打碎了手里的罐子', set: 'jar', dur: 7.5, p: { broke: 1 } },
  { at: '三队人都吹了号角', set: 'ring', dur: 8, p: { lit: 1 } },
  { at: '他们每个人都站在自己的地方', set: 'rout', dur: 8.5, p: {} },
  { at: '抢先占住约旦河的水', set: 'jordan', dur: 7.5, p: {} },
  { at: '俄立和西伊伯', set: 'princes', dur: 7.5, p: {} },
];
const START = { jar: { broke: 0 }, ring: { lit: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const S = gideon(K), { above, camel, chief, day, fade, folk, foe, goatTent, haze, knoll, land, midCamp, one, out, prints, ramhorn, rings, say, shape, spear, spring, torch } = S;
  const ground = (y, c = '#24353c') => S.ground(y, c);
  /** 营边的一圈人：第 n 个（0–59），三队各二十 */
  const RING = Array.from({ length: 60 }, (_, n) => { const a = (n / 60) * TAU - Math.PI / 2 + 0.05; const j = (RND[n + 800] - 0.5) * 9; return [200 + Math.cos(a) * (184 + j), 214 + Math.sin(a) * (57 + j * 0.7)]; });
  /** 陶罐：很大的一只，x 中间、y 底；cut 剖开看得见里面 */
  const pot = (x, y, k, cut) => at(x, y, 0, () => { g.scale(k, k); const P = () => { shape([[-17, -104], [-15, -92, -30, -84], [-58, -66, -52, -36], [-44, -6, -20, 0], [20, 0], [44, -6, 52, -36], [58, -66, 30, -84], [15, -92, 17, -104]]); g.closePath(); }; P(); fill('#6a4030'); if (cut > 0) { g.save(); P(); g.clip(); ell(0, -44, 40, 40); fill(`rgba(26,16,24,${cut})`); g.restore(); } P(); ink('255,200,160', 1, 1.8); ell(0, -104, 18, 4.6); fill('#2a1a1c'); ink('255,200,160', 1, 1.6); for (const v of [-78, -72]) { shape([[-41, v], [0, v + 7, 41, v]]); ink('255,200,160', 0.8 - cut * 0.4, 1.2); } });
  return {
    harod({ now, s }) {
      day(0.25 + 0.3 * ramp(s, 0, 4)); S.far(126, 0.6); land(142); knoll(330, 74, 130, 158, { terr: 2 }); midCamp(now, ramp(s, 0.4, 2.8), { y: 160, seed: 5 }); ground(214); spring(92, 236, 1.5, now, 1); const t = ramp(s, 1, 5); for (let n = 0; n < 70; n++) { const [a, b] = sp(n), u = cl(t * 1.5 - a * 0.5); folk(lerp(-90 - a * 60, 150 + a * 240, u), 226 + b * 44, 4.2, u > 0 ? 1 : 0); } one(lerp(-60, 150, t), 226, GID, 10, 1, now);
    },
    fear({ now, s }) {
      // 三个里面走了两个：发抖的光暗下去，往后走
      day(0.45); land(140); knoll(60, 88, 180, 186, { terr: 5 }); knoll(360, 100, 170, 186, { terr: 4 }); ground(186); one(200, 200, GID, 10, 1, now); say(200, 206, Math.PI / 2, now, GID, ramp(s, 0.4, 1.4) * (1 - ramp(s, 6, 7)), 40, 40); for (let n = 0; n < 96; n++) { const [a, b] = sp(n), x = 6 + a * 388, y = 214 + b * 56, f = n % 3 !== 0, q = f ? ramp(s, 1.4 + RND[n], 2.4 + RND[n]) : 0, go = f ? ramp(s, 3 + RND[n + 100] * 1.6, 5.6 + RND[n + 100] * 1.8) : 0, sh = q * (1 - go) * Math.sin(now * 21 + n) * 1.8; one(x + sh - go * go * 460, y - go * 16, f && q > 0.5 ? '150,170,214' : LAMP, lerp(4.4, 3.2, q), 1 - 0.35 * q, now); }
    },
    down({ now, s }) {
      day(0.45); land(140); knoll(330, 82, 210, 196, { terr: 6 }); ground(196); above(110, 0.6 * ramp(s, 0, 1.4), now); shape([[L, 238], [-20, 226, 60, 232], [150, 238, 214, 250], [250, 264, 214, 330], [L, 330]]); g.closePath(); fill('#27507f'); ink('196,226,255', 1, 1.6); for (let n = 0; n < 5; n++) { shape([[L + 20, 250 + n * 12], [20, 244 + n * 12, 150, 256 + n * 10]]); ink('196,226,255', 0.4, 1); } haze(90, 246, 100, 40, 0.9 * ramp(s, 1, 3)); const t = ramp(s, 0.6, 6.4); for (let n = 0; n < 64; n++) { const [a, b] = sp(n), u = cl(t * 1.5 - RND[n] * 0.5); folk(lerp(270 + a * 130, 30 + a * 210, u), lerp(112 + b * 60, 208 + b * 20 + a * 22, u), lerp(3.2, 4.4, u)); } one(lerp(320, 250, t), lerp(96, 226, t), GID, 9.5, 1, now);
    },
    lap({ now, s }) {
      // 近看水边：大多数人整个低到水面上；三个人站着，用手捧起水来
      day(0.4); land(110); ground(140); g.fillStyle = '#1f4a80'; g.fillRect(L, 206, R - L, 300); seg(L, 206, R, 206, '226,240,255', 1, 2); for (let n = 0; n < 7; n++) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, 216 + n * 11 + Math.sin(x * 0.04 + now * 1.3 + n) * 1.8]); path(P); ink('196,226,255', 0.42, 1.1); } const k = ramp(s, 1.4, 4), z = ramp(s, 5.2, 7.2); for (let n = 0; n < 13; n++) { const x = -34 + n * 39; if (n !== 3 && n !== 7 && n !== 10) { const y = lerp(168, 199, k); one(x, y, LAMP, 8, 1 - z * 0.5, now); if (k > 0.8) for (let m = 0; m < 2; m++) { const u = (now * 0.4 + m / 2 + n * 0.17) % 1; ell(x, 210, 6 + u * 17, 2 + u * 3.4); ink('226,240,255', (1 - u) * 0.9, 1.2); } continue; } const y = 166, c = (Math.sin(s * 1.9 + n) + 1) / 2, hy = lerp(204, y + 17, k * (0.3 + 0.7 * c)); haze(x, y, 34, 34, z); one(x, y, LAMP, lerp(8, 9.5, z), 1, now); const q = (hy - y) / 40; at(x + 15, hy - 12, -0.35 * (1 - q), () => { shape([[-10, -4], [-9, 6, 0, 7], [9, 6, 10, -4]]); g.closePath(); fill(`rgba(138,106,88,${k})`); ink('255,226,190', k, 2); seg(0, 7, 0, 1, '255,226,190', k, 1); }); ell(x + 15, hy - 15, 9, 2.8); fill(`rgba(190,226,255,${k})`); for (let m = 0; m < 3; m++) { const u = (now * 0.9 + m / 3) % 1; ell(x + 10 + m * 5, lerp(hy, 208, u), 1.4, 2.2); fill(`rgba(214,238,255,${k * (1 - u)})`); } } one(330, 130, GID, 8, 1, now);
    },
    three({ now, s }) {
      // 真的是三百点：三队，一队一百；山下是整个平原的营
      sky(0.7); S.far(120, 0.5); ground(134, '#2b3340'); midCamp(now, 1, { y: 154, seed: 9 }); shape([[L, 250], [40, 232, 110, 200], [200, 176, 300, 200], [370, 232, R, 246], [R, 340], [L, 340]]); g.closePath(); fill('#24353c'); ink(PALE, 1, 1.5); const go = ramp(s, 0.6, 4.4); for (let n = 0; n < 80; n++) { const [a, b] = sp(n), e = n % 2 ? 1 : -1; folk(200 + e * (110 + a * 80 + go * 330), 236 + b * 40, 4.2, 1 - ramp(go, 0.8, 1)); } const k = ramp(s, 3.6, 6.8); for (let n = 0; n < 300; n++) { const m = Math.floor(n / 100), r = Math.sqrt(((n % 100) + 0.5) / 100), a = (n % 100) * 2.39996, u = ramp(k, RND[n] * 0.4, RND[n] * 0.4 + 0.6); ell(lerp(150 + RND[n + 100] * 100, 120 + m * 80 + Math.cos(a) * r * 34 + (RND[n + 300] - 0.5) * 7, u), lerp(222 + RND[n + 200] * 40, 240 + Math.sin(a) * r * 24 + (RND[n + 600] - 0.5) * 6, u), 1.8, 1.8); fill(`rgb(${LAMP})`); } haze(202, 240, 130, 50, 0.7 * k, LAMP); one(200, 196, GID, 9, 1, now);
    },
    creep({ now, s }) {
      sky(1.2); moon(70, 20, 0.9, 0); S.far(120, 0.6); land(150); midCamp(now, 1, { y: 214, seed: 3 }); knoll(20, 92, 230, 230, { terr: 6 }); for (let n = 0; n < 30; n++) { const [a, b] = sp(n); folk(-30 + a * 90, 100 + b * 20, 2.6, 0.7); } const t = ramp(s, 0.4, 7), Q = (q) => [lerp(44, 206, q), lerp(110, 246, Math.pow(q, 0.8)) + Math.sin(q * 12) * 4]; prints(Q, t, GID, 0.9, 0.05); const [x, y] = Q(t), [u, v] = Q(Math.max(0, t - 0.09)); one(u, v - 7, PURAH, 6, 1, now); one(x, y - 7, GID, 7.5, 1, now); for (const [a, b] of [[246, 238], [270, 246]]) { foe(a, b, 5); spear(a + 7, b + 8, 32, 1, 0, '206,130,96'); }
    },
    sand({ now, s }) {
      sky(1); S.far(108, 0.5); ground(120, '#2b2e3a'); const t = ramp(s, 0.2, 5.8), z = lerp(2.1, 1, t); g.save(); g.translate(200, 250); g.scale(z, z); g.translate(-200, -250); for (let r = 0; r < 9; r++) { const k = 0.13 + r * 0.05, y = 128 + r * r * 1.5 + r * 4, gap = 25 + r * 8; for (let n = -9; n < 22; n++) { const x = 200 + (n - 6) * gap + (r % 2) * gap * 0.5 + RND[(n + 9 + r * 31) % 900] * 8; if (x < -240 || x > 640) continue; const w = (n + 9 + r * 2) % 4; if (w === 1) goatTent(x, y, k, now, { lit: 0.8 }); else if (w === 3) foe(x, y - 3, 1.6 + r * 0.35); else camel(x, y, k, n % 2 ? 1 : -1, now + n, 0.1); } } g.restore();
    },
    dream({ now, s }) {
      // 梦里的一个大麦饼，从山上滚下来，把帐篷撞翻
      sky(0.9); land(140); ground(166); haze(200, 150, 230, 130, 0.9, '190,170,250'); shape([[L, 120], [-40, 100, 40, 128], [110, 160, 150, 232], [150, 260], [L, 260]]); g.closePath(); fill('#26364c'); ink(PALE, 1, 1.5); ground(238); const t = ramp(s, 0.4, 4.2), hit = ramp(s, 3.9, 5), fl = ramp(s, 4.8, 6.6), x = lerp(-10, 232, t), y = x < 150 ? lerp(104, 212, Math.pow(cl((x + 10) / 160), 1.6)) : 226 - Math.abs(Math.sin((x - 150) * 0.05)) * 16; for (const [a, b] of [[384, 196]]) goatTent(a, b, 0.6, now, { lit: 0.7 }); at(292 + hit * 14, 246, hit * 0.5 * (1 - fl) + fl * 0.08, () => { g.scale(1, 1 - fl * 0.72); goatTent(0, 0, 1.15, now, { lit: 1 - fl }); }); if (fl > 0.2) for (const [e, r] of [[-40, -1], [16, 0.8], [46, 1.3]]) at(296 + e, 246, r * fl, () => seg(0, 0, 0, -44, WOOD, fl, 3)); for (let n = 1; n < 6; n++) if (t < 1) light(x - n * 9, y - n * 5, 13 - n * 2, GRAIN, 0.22); at(x, y, s * 3.6 * (1 - ramp(s, 4, 5)) + ramp(s, 4, 5) * 14, () => { path(Array.from({ length: 22 }, (_, n) => { const a = (n / 22) * TAU, r = 24 + (RND[n + 700] - 0.5) * 1.6; return [Math.cos(a) * r, Math.sin(a) * r * 0.9]; })); g.closePath(); fill('#a87a48'); ink('255,232,190', 1, 1.8); ell(0, 0, 18, 16); fill('#c9995c'); for (const v of [-7, 0, 7]) { shape([[-12, v + 2], [0, v - 4, 12, v + 2]]); ink('120,80,44', 1, 2.4); } }); for (let n = 0; n < 14; n++) { const a = -Math.PI * RND[n], u = ramp(s, 4, 5.4); if (u > 0 && u < 1) { ell(262 + Math.cos(a) * 70 * u, 236 + Math.sin(a) * 54 * u, 3 + u * 4, 2.4 + u * 3); fill(`rgba(200,170,140,${0.5 * (1 - u)})`); } }
    },
    heard({ now, s }) {
      // 帐篷里两个人在说话；外面黑地里两点光听着
      sky(1.1); land(136); ground(160, '#2b3038'); goatTent(290, 226, 1.35, now, { lit: 1, open: 1 }); foe(272, 210, 7); foe(304, 215, 5.4); foe(290, 218, 4.4); say(276, 206, Math.PI, now, FOE, 1 - ramp(s, 3, 4.4), 90, 22); const bow = ramp(s, 2.8, 4) * (1 - ramp(s, 5, 5.8)), go = ramp(s, 5.4, 7.4), x = lerp(138, 60, go), y = lerp(222, 250, bow) - go * 20; haze(x, 150, 90, 110, 1.6 * ramp(s, 2.6, 4)); for (let n = 0; n < 14; n++) { const u = (now * 0.4 + n / 14) % 1; ell(x + Math.sin(u * 6 + n) * 9, lerp(20, y - 10, u), 1.9, 1.9); fill(`rgba(255,232,176,${ramp(s, 2.8, 4) * Math.sin(Math.PI * u)})`); } one(x - 26, 238 - go * 14, PURAH, 7, 1, now); g.save(); g.translate(x, y); g.scale(1 + bow * 0.35, 1 - bow * 0.3); one(0, 0, GID, lerp(8.5, 11, go), 1, now); g.restore(); const k = ramp(s, 5.8, 7.4); for (let n = 0; n < 16; n++) { const [a, b] = sp(n); folk(-10 + a * 56, 236 + b * 36, 4.2, k); }
    },
    jar({ now, s, B }) {
      if (!B.p.broke) { // 剖开一只罐子看：火把放进去，盖住，外面就看不见光了
        sky(1.1); land(120); ground(196, '#262c36'); const t = ramp(s, 1.4, 3.6), h = ramp(s, 4.4, 6), z = ramp(s, 5.6, 7.6); haze(140, lerp(110, 196, t), 90, 80, 1.8 * (1 - h)); pot(140, 252, 1.12, 1 - h); if (h < 1) fade(1 - h, () => torch(140, lerp(140, 246, t), 1.7, now)); haze(140, 136, 14, 8, 0.9 * h); fade(ramp(s, 0.2, 1.2), () => ramhorn(236, 236, 1.65, 0.1, now, 0)); for (let m = 0; m < 3; m++) for (let n = 0; n < 12; n++) { const x = 40 + m * 130 + (n % 6) * 11 + (RND[n + m * 12] - 0.5) * 6, y = 60 + Math.floor(n / 6) * 14 + (RND[n + m * 12 + 50] - 0.5) * 6 + (m === 1 ? -14 : 0); folk(x, y, 3.8, ramp(s, 0.2 + m * 0.4, 1.2 + m * 0.4)); if (z > 0) fade(z, () => { ell(x, y + 8, 3.4, 3.8); fill('#6a4030'); ink('255,200,160', 1, 0.9); }); } }
      else { // 罐子一碎，火光一下子出来
        sky(1.3); land(120); ground(196, '#262c36'); const b = ramp(s, 2, 2.9), f = ramp(s, 2.1, 3.4), hn = ramp(s, 0.5, 1.4); haze(200, 160, 240 * f + 1, 170 * f + 1, 2.4 * f); ramhorn(246, 226, 1.65, -0.1, now, 0); for (let n = 0; n < 5; n++) { const d = -2.2 + n * 0.36, len = (52 + (n % 2) * 26) * hn, P = []; for (let q = 0; q <= len; q += 3) { const o = Math.sin(q * 0.17 - now * 5 + n * 1.9) * (1.5 + q * 0.05); P.push([342 + Math.cos(d) * (13 + q) - Math.sin(d) * o, 154 + Math.sin(d) * (13 + q) + Math.cos(d) * o]); } if (P.length > 1) { path(P); ink('255,226,174', 0.85 * hn, 1.7); } } /* 号角声：从口上飘出去的波浪线 */ if (b <= 0) pot(140, 252, 1.12, 0); else { torch(140, 236, 2.7, now); for (let n = 0; n < 18; n++) { const a = (-Math.PI * (n + 0.5)) / 18, v = 60 + RND[n] * 80, u = b; at(140 + Math.cos(a) * v * u, Math.min(256 + (n % 3) * 7, 200 + Math.sin(a) * v * u + 150 * u * u), RND[n + 30] * 6 * u, () => { const w = 0.7 + RND[n + 60] * 0.7; path([[-11 * w, 6], [-7, -8 * w], [5 * w, -10], [13 * w, -1], [4, 8 * w]]); g.closePath(); fill('#7a4a36'); ink('255,200,160', 1, 1.3); }); } for (let n = 0; n < 24; n++) { const u = (now * 0.5 + RND[n]) % 1; ell(140 + (RND[n + 40] - 0.5) * 80 * (0.3 + u), 150 - u * 130, 1.7, 1.7); fill(`rgba(255,214,140,${1 - u})`); } } one(62, 226, GID, 10, 1, now); }
    },
    ring({ now, s, B }) {
      const l = B.p.lit > 0, k = l ? 1 : ramp(s, 0.6, 6.4); sky(1.3); land(130); ground(150, '#24272f'); if (l) haze(200, 214, 250, 90, 1.5 * ramp(s, 1.2, 4)); g.save(); g.translate(200, 214); g.scale(0.62, 0.72); g.translate(-200, -214); g.beginPath(); g.rect(-60, -400, 520, 1200); g.clip(); midCamp(now, 1, { y: 196, seed: 7, fires: l ? 0.4 : 0.8 }); const j = l ? ramp(s, 3, 5) * 6 : 0; for (let n = 0; n < 40; n++) { const [a, b] = sp(n); foe(20 + a * 360 + Math.sin(now * 9 + n) * j, 186 + b * 70 + Math.cos(now * 8 + n) * j * 0.6, 4.6); } g.restore();
      const cs = [[-30, 118], [200, 96], [430, 118]]; RING.forEach(([x, y], n) => { const side = x > 290 ? 2 : x < 110 ? 0 : 1, u = ramp(k, RND[n] * 0.25, 0.72 + RND[n] * 0.25), [cx, cy] = cs[side], px = lerp(cx + (RND[n + 60] - 0.5) * 50, x, u), py = lerp(cy + (RND[n + 120] - 0.5) * 20, y, u), w = 1 + [0.7, 0, 1.4][side] + RND[n] * 0.5, q = l ? ramp(s, w, w + 0.6) : 0; if (q > 0) { torch(px - 5, py + 6, 0.5, now + n, q); light(px - 5, py - 12, 9, '255,196,110', 0.5 * q); } if (n !== 28) folk(px + 3, py + 4, 3.6, l ? 1 : 0.85); else one(px, py, GID, 8, 1, now); }); if (l) for (const [x, y] of [[26, 180], [200, 268], [372, 182]]) rings(x, y, ramp(s, 1.4, 2.6) * (1 - ramp(s, 6.4, 7.6) * 0.6), GOLD, 3, 18, now); // 整个营被一圈火光围住
    },
    rout({ now, s }) {
      const gap = (x, y) => x > 330 && y > 188 && y < 246; sky(1.1); land(130); ground(150, '#24272f'); haze(200, 214, 250, 90, 1.5); RING.forEach(([x, y], n) => { if (y > 214 || gap(x, y)) return; torch(x - 5, y + 6, 0.5, now + n); folk(x + 3, y + 4, 3.6); }); g.save(); g.translate(200, 214); g.scale(0.62, 0.72); g.translate(-200, -214); for (const [x, y, r] of [[60, 200, 0.9], [140, 214, 0.2], [230, 198, 1.2], [310, 220, 0.5], [100, 246, 0.4], [262, 248, 0.9]]) at(x, y, 0, () => { g.scale(1, 1 - 0.6 * ramp(s, 1 + r, 3.4 + r)); goatTent(0, 0, 0.6, now, { lit: 0.4 }); }); g.restore(); // 围着的人一步没动；乱的是营里面
      for (let n = 0; n < 60; n++) { const [a, b] = sp(n), x0 = 88 + a * 224, y0 = 188 + b * 52; if (n % 2) { const d = ramp(s, 1.6 + RND[n] * 3.4, 2.3 + RND[n] * 3.4), e = n % 4 === 1 ? 1 : -1, m = ramp(s, 0.6 + RND[n] * 3, 1.6 + RND[n] * 3) * 12; foe(x0 + e * m, y0, 4, 1 - d); out(x0 + e * m, y0, 4, FOE, d); if (n % 8 === 1) for (const w of [-1, 1]) at(x0 + 12 + w * 6, y0 + 7, w * 0.6, () => seg(0, 0, 0, -20, '226,206,206', 0.95, 1.7)); } else { const u = ramp(s, 1.6 + RND[n] * 3, 4.6 + RND[n] * 3.4), j = (1 - u) * 5; foe(lerp(x0, 350 + a * 170, u) + Math.sin(now * 10 + n) * j, lerp(y0, 196 + b * 40, u) + Math.cos(now * 9 + n) * j * 0.6, 4); } } RING.forEach(([x, y], n) => { if (y <= 214 || gap(x, y)) return; torch(x - 5, y + 6, 0.5, now + n); if (n === 28) one(x, y, GID, 8, 1, now); else folk(x + 3, y + 4, 3.6); });
    },
    jordan({ now, s }) {
      day(0.3); S.far(120, 0.6); ground(140, '#2b3038'); knoll(-20, 80, 160, 168, { terr: 4 }); const P = [], Q = []; for (let y = 140; y <= 330; y += 6) { const c = 292 + Math.sin(y * 0.045) * 12, w = 7 + (y - 140) * 0.16; P.push([c - w, y]); Q.push([c + w, y]); } path([...P, ...Q.reverse()]); g.closePath(); fill('#27507f'); ink('196,226,255', 1, 1.6); const t = ramp(s, 0.2, 3.4), k = ramp(s, 1, 6.4); for (let n = 0; n < 40; n++) { const [a, b] = sp(n), u = cl(t * 1.4 - RND[n] * 0.4), y = 158 + (n / 40) * 118, c = 292 + Math.sin(y * 0.045) * 12 - 17 - (y - 140) * 0.16 - (n % 2) * 9, px = lerp(120 + a * 60, c, u), py = lerp(96 + b * 20, y, u); folk(px, py, 4.2); if (n % 5 === 0) spear(px - 5, py + 8, 25, 1, -0.2, PALE); } for (let n = 0; n < 34; n++) { const [a, b] = sp(n, 2); foe(lerp(40 + a * 90, 150 + a * 84, k) + (k > 0.9 ? Math.sin(now * 7 + n) * 2 : 0), 200 + b * 62, 4); } for (let n = 0; n < 34; n++) { const [a, b] = sp(n, 4); folk(lerp(-170, 22, k) + a * 96, 198 + b * 66, 4.2); } one(lerp(-60, 124, k), 214, GID, 9.5, 1, now); // 河边先站满了人，逃的人过不去
    },
    princes({ now, s }) {
      sky(1); land(140); ground(168); path([[4, 238], [20, 214], [16, 194], [44, 176], [54, 152], [86, 158], [104, 142], [122, 170], [146, 180], [150, 204], [172, 238]]); g.closePath(); fill('#46506c'); ink(STONE, 1, 1.7); for (const p of [[[54, 152], [62, 186], [44, 208], [50, 238]], [[104, 142], [98, 176], [120, 200], [114, 238]], [[62, 186], [98, 176]]]) { path(p); ink(STONE, 0.5, 1.3); } { // 在岩石上凿的酒榨，斜着看：上面大槽踩葡萄，下面小槽接汁
        path([[214, 250], [226, 212], [256, 186], [338, 182], [354, 204], [388, 216], [398, 246], [372, 264], [300, 258], [250, 264]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.5); const vat = (P, d) => { path(P); g.closePath(); fill('#1c2238'); g.save(); path(P); g.closePath(); g.clip(); path([P[0], P[1], P[2], [P[2][0], P[2][1] + d], [P[1][0] + 2, P[1][1] + d], [P[0][0] + d, P[0][1]]]); g.closePath(); fill('#4a5170'); g.restore(); path(P); g.closePath(); ink(STONE, 1, 1.5); };
        path([[318, 226], [327, 222], [352, 236], [344, 240]]); g.closePath(); fill('#7a3048'); ink(STONE, 0.9, 1.1); vat([[236, 230], [264, 196], [336, 194], [320, 230]], 9); vat([[336, 254], [348, 234], [386, 234], [378, 254]], 7); path([[340, 251], [345, 245], [378, 245], [375, 251]]); g.closePath(); fill('#8a3450'); }
      for (const [x, y] of [[222, 268], [240, 274], [262, 218]]) { for (let r = 0; r < 4; r++) for (let n = 0; n <= 3 - r; n++) { ell(x + (n - (3 - r) / 2) * 6, y - 14 + r * 5, 3.4, 3.4); fill('#6a4a7e'); ink('214,180,236', 1, 0.9); } seg(x, y - 18, x + 2, y - 24, LEAFC, 1, 1.8); } const a = ramp(s, 2, 3), b = ramp(s, 3.6, 4.6); for (const [x, y, d] of [[86, 246, a], [298, 206, b]]) { if (d < 1) fade(1 - d, () => chief(x, y, 10, now)); if (d > 0) { out(x, y, 10, FOE, d); ring(x, y, 24, FOE, 0.3 * d, 1); } } for (let n = 0; n < 14; n++) { const w = n % 2, u = ramp(s, 0.2 + RND[n], 1.6 + RND[n]), cx = w ? 298 : 86, ang = (n / 14) * TAU; folk(lerp(200, cx + Math.cos(ang) * 66, u), lerp(290, 250 + Math.sin(ang) * 20, u), 4.2); } one(200, 184, GID, 10, 1, now); const k = ramp(s, 5, 7); if (k > 0) for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const u = cl(k * 1.3 - n * 0.12); folk(200 + e * lerp(76, 18, u) + e * n * 9, lerp(250, 200, u) + n * 6, 4.2, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
