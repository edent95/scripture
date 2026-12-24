// 《列王纪上》第 19 章故事版的画面：以利亚逃进旷野，在罗腾树下求死，天使给他饼和水；何烈山上风、地震、火过去之后，是一个轻微而安静的声音；然后找到以利沙。
// 光：以利亚 = 金，以利沙 = 青绿，亚哈 = 紫，耶洗别 = 玫红，仆人 = 淡绿，天使 = 白金。上帝不画样子：风、地震、火都画得很大，最后只剩一缕几乎不动的光。
// 以利亚的外衣永远平放在地上：蒙脸一句只把他的光调暗，扔外衣一句落在以利沙身边的田里。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AHAB, EARTH, ELISHA, JEZEBEL, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';

const SERVANT = '206,236,190', HAZAEL = '240,146,84', JEHU2 = '236,112,96', GOLDLT = '255,214,120', ANGEL = '255,248,226';
const RND = (() => { const r = seeded(19019); return Array.from({ length: 1600 }, () => r()); })();

export const BEATS = [
  { at: '派使者去对以利亚说', set: 'threat', dur: 7.5, p: {} },
  { at: '把仆人留在那里', set: 'flee', dur: 7.5, p: {} },
  { at: '坐在一棵罗腾树下', set: 'broom', dur: 7.5, p: {} },
  { at: '一位天使碰了碰他', set: 'angel', dur: 7.5, p: {} },
  { at: '天使第二次回来', set: 'again', dur: 7, p: {} },
  { at: '他走了四十昼夜', set: 'forty', dur: 8, p: {} },
  { at: '他进了一个山洞过夜', set: 'cave', dur: 7.5, p: {} },
  { at: '可是以色列人背弃了约', set: 'only', dur: 7.5, p: {} },
  { at: '先来了一阵大风', set: 'wind', dur: 7.5, p: {} },
  { at: '风过以后有地震', set: 'quake', dur: 7.5, p: {} },
  { at: '地震以后有火', set: 'fire', dur: 7.5, p: {} },
  { at: '火以后', set: 'still', dur: 8, p: {} },
  { at: '站在洞口', set: 'mouth', dur: 7.5, p: {} },
  { at: '要他膏立三个人', set: 'three', dur: 8, p: {} },
  { at: '留下七千人', set: 'seven', dur: 8, p: {} },
  { at: '前面有十二对牛', set: 'plough', dur: 8, p: {} },
  { at: '以利沙丢下牛', set: 'run', dur: 7.5, p: {} },
  { at: '用套牛的农具作柴', set: 'meal', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = divided(K), { above, cakeOn, crag, curve, day, eli, elisha, fade, fire, haze, king, land, mantle, one, out: ringOut, ox, prints, say, shape, veil, village, vision, who, wild } = S;
  const out = (x, y, r, c, a = 1) => { ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.6); };
  /** 罗腾树：旷野里的矮灌木，一丛细枝往四面弯，开小白花 */
  const broom = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -40, 60, 50, 0.12, '160,200,150'); for (let n = 0; n < 46; n++) { const u = (n / 45 - 0.5) * 2, h = 74 + RND[n] * 26 - Math.abs(u) * 26, w = u * (62 + RND[n + 50] * 14) + Math.sin(now * 0.8 + n) * 1.6; g.beginPath(); g.moveTo(u * 7, 0); g.quadraticCurveTo(u * 16, -h * 0.9, w, -h + Math.abs(u) * 22); ink(n % 3 ? '126,160,122' : '170,196,150', 0.9, n % 4 ? 1.2 : 2); if (n % 2) { ell(w * 0.82, -h * 0.86 + Math.abs(u) * 12, 1.8, 1.5); fill('rgba(240,238,214,0.9)'); } } });
  const cracks = (n0, x0, w) => { for (let n = 0; n < n0; n++) { const x = x0 + RND[n + 250] * w, y = 180 + RND[n + 280] * 110; path([[x, y], [x + 10, y + 4], [x + 18, y + 1], [x + 30, y + 7]]); ink('16,10,20', 0.6, 1.2); } };
  const jug = (x, y, h) => S.pot(x, y, h);
  /** 天使：一点大的白金光，四周有一圈柔光 */
  const angel = (x, y, r, now, a = 1) => { haze(x, y, r * 11, r * 9, 0.8 * a, '255,236,190'); one(x, y, ANGEL, r, a, now); };
  const hotCake = (x, y, now) => { for (let n = -2; n <= 2; n++) { path([[x + n * 9 - 6, y + 6], [x + n * 9 - 4, y], [x + n * 9 + 4, y - 1], [x + n * 9 + 7, y + 6]]); g.closePath(); fill('#6a3a34'); ink('255,160,100', 0.8 + 0.2 * Math.sin(now * 2 + n), 1.2); } cakeOn(x, y - 5, 18, 1, 1); };
  const rockbit = (x, y, r, rot) => at(x, y, rot, () => { path([[-r, r * 0.4], [-r * 0.7, -r * 0.6], [r * 0.2, -r * 0.8], [r, -r * 0.1], [r * 0.6, r * 0.7]]); g.closePath(); fill('#4a4566'); ink('246,214,170', 0.95, 1.3); });
  const inCave = (now, a = 1, r = 10) => eli(200, 200, r, now, a);
  return {
    threat({ now, s }) {
      S.ivoryHall(now, { win: 60, view: () => { sky(1); } }); king(96, 226, 12, now, AHAB); king(170, 226, 13, now, JEZEBEL); say(170, 226, 0, now, JEZEBEL, ramp(s, 1, 2), 60, 18, 0.4); one(lerp(214, 372, ramp(s, 3, 6.8)), 240, LAMP, 7.5, 1, now); const k = ramp(s, 1.6, 3), d = ramp(s, 4, 6); vision(276, 122, 100, 48, k, () => { for (let n = 0; n < 7; n++) out(212 + n * 16, 140 - (n % 2) * 7, 4, '226,104,80', 0.7); eli(336, 116, 8, now, 1 - 0.55 * d); }); // 灭掉的那一排是先知，她要他也一样
    },
    flee({ now, s }) {
      sky(0.9); land(160); S.hill(300, 128, 150, 160, '#22304a'); S.hebron(300, 176, 0.62, now, { lit: 0.7, gate: 0.7 }); const P = curve([-60, 250], [90, 276], [210, 268], [430, 280]), t = ramp(s, 0, 4), u = ramp(s, 4.6, 7.5); prints(P, 0.1 + 0.62 * t + 0.2 * u, GOLDLT, 1.1, 0.045); const q = 0.1 + 0.62 * t + 0.2 * u, [x, y] = P(q), [v, w] = P(Math.max(0, (0.1 + 0.62 * t) - 0.09)); eli(x, y - 9, 12.5, now); who(lerp(v, 292, ramp(s, 4, 5)), lerp(w - 7, 206, ramp(s, 4, 5)), 8.5, now, SERVANT);
    },
    broom({ now, s }) {
      day(0.6 - 0.35 * ramp(s, 3, 7)); wild(150); cracks(24, L, R - L); broom(236, 238, 1.15, now); const t = ramp(s, 0, 3), k = ramp(s, 3.6, 6.4); const P = curve([-30, 270], [60, 262], [110, 262], [178, 242]); prints(P, t, GOLDLT, 1.1, 0.06); const [x, y] = P(t); eli(x, y - 9 + 5 * k, 12.5 - 2 * k, now, 1 - 0.5 * k); mantle(84, 262, 0.7);
    },
    angel({ now, s }) {
      sky(1); wild(150); broom(250, 238, 1.15, now); const k = ramp(s, 1, 3), w = ramp(s, 3.4, 5); const a = ramp(s, 0.4, 2.4); above(110, 0.6 * a, now); eli(200, 246, lerp(9.5, 12, w), now, lerp(0.45, 1, w)); angel(lerp(60, 162, k), lerp(110, 222, k), 14, now, a); fade(ramp(s, 1.8, 3.2), () => { haze(300, 256, 60, 26, 0.7, '255,160,90'); hotCake(286, 262, now); jug(330, 270, 34); }); mantle(84, 262, 0.7);
    },
    again({ now, s }) {
      sky(1); wild(150); broom(250, 238, 1.15, now); const k = ramp(s, 0.4, 2.2), w = ramp(s, 2.4, 3.6); above(110, 0.6 * k, now); eli(200, 246, lerp(10, 12.5, w), now, lerp(0.6, 1, w)); angel(lerp(110, 160, k), lerp(150, 222, k), 14, now, k); hotCake(286, 262, now); jug(330, 270, 34); mantle(84, 262, 0.7); vision(118, 92, 112, 56, ramp(s, 3.4, 5), () => { S.sinai(186, 122, 74, 62, now, {}); const q = ramp(s, 4, 6.6); for (let n = 0; n < 22; n++) if (n / 22 < q) { ell(24 + n * 6, 126 + Math.sin(n * 0.5) * 7, 1.9, 1.4); fill(`rgba(${GOLDLT},0.95)`); } });
    },
    forty({ now, s }) {
      const q = cl(s / 7.2) * 40, i = Math.floor(q); day(0.35 + 0.3 * Math.sin(s * 5) * (s < 7.2 ? 1 : 0)); wild(156); S.sinai(306, 200, 210, 156, now, {}); const P = curve([-40, 262], [90, 300], [190, 262], [288, 216]); for (let n = 0; n < 40; n++) { const [x, y] = P(n / 40), k = lerp(1.25, 0.6, n / 40); ell(x, y, 3.6 * k, 2.2 * k); if (n < i) { fill(n % 2 ? `rgba(${GOLDLT},1)` : 'rgba(255,240,200,1)'); } else { fill('rgba(120,116,150,0.55)'); } } const [x, y] = P(q / 40); eli(x, y - 10, lerp(13, 9, q / 40), now); // 四十颗路边的石子，一昼夜亮一颗
    },
    cave({ now, s }) {
      const t = ramp(s, 0.2, 2.8), k = ramp(s, 3.6, 5.6); crag(now, { lit: 0.35 + 0.3 * k }); above(330, k, now); haze(300, 150, 90, 110, 0.5 * k); eli(lerp(40, 200, t), lerp(244, 200, t), lerp(13, 11, t), now); for (let n = 0; n < 3; n++) { const q = (((now * 0.3 + n / 3) % 1) + 1) % 1; shape([[290 - q * 44, 128 + q * 30], [276 - q * 44, 140 + q * 30, 278 - q * 44, 158 + q * 30]]); ink('255,226,160', 0.75 * k * Math.sin(Math.PI * q), 1.6); } mantle(330, 258, 0.7);
    },
    only({ now, s }) {
      crag(now, { lit: 0.35 }); inCave(now, 1, 11); vision(200, 84, 186, 60, ramp(s, 0.4, 1.8), () => { const d = ramp(s, 2, 3.4); for (let n = 0; n < 8; n++) at(lerp(74 + (n % 4) * 17, 54 + n * 13, d), lerp(112 - Math.floor(n / 4) * 11, 118 + (n % 2) * 4, d), d * (RND[n] - 0.5) * 2.4, () => { rockbit(0, -5, 10, n); }); S.fire(100, 90, 0.8 * (1 - d) + 0.01, now, 1 - d); if (s > 2.6) for (let n = 0; n < 12; n++) { const x = 246 + (n % 6) * 21, y = 70 + Math.floor(n / 6) * 26, q = ramp(s, 3.6 + n * 0.2, 4.2 + n * 0.2); if (n === 8) { eli(x, y, 6, now); continue; } if (q < 0.98) one(x, y, LAMP, 5, 1 - q, now); if (q > 0.4) out(x, y, 4.2, LAMP, q * 0.7); } }); mantle(330, 262, 0.7);
    },
    wind({ now, s }) {
      const k = ramp(s, 0.4, 1.8), e = 1 - 0.55 * ramp(s, 6, 7.5); crag(now, { shake: 0.35 * k * e, lit: 0.2 }); inCave(now, 0.75, 8); for (let n = 0; n < 52; n++) { const v = 0.55 + RND[n] * 0.7, q = (((now * v + RND[n + 40]) % 1) + 1) % 1, x = lerp(L - 260, R + 60, q), y = -70 + RND[n + 80] * 350, w = 160 + RND[n + 120] * 180; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * 0.3, y - 18, x + w * 0.6, y + 16, x + w, y - 8); g.bezierCurveTo(x + w * 1.1, y - 16, x + w * 1.07, y - 28, x + w * 0.99, y - 24); ink(n % 3 ? '206,222,250' : '246,250,255', 0.8 * k * e, n % 4 ? 2 : 3.6); } for (let n = 0; n < 26; n++) { const q = (((now * (0.4 + RND[n + 160] * 0.4) + RND[n + 200]) % 1) + 1) % 1, x = lerp(L - 60, R + 60, q), y = -30 + RND[n + 240] * 220 + q * q * 90; fade(k * e, () => rockbit(x, y, 7 + RND[n + 280] * 15, now * 4 + n)); } const c = ramp(s, 2, 5); for (const P of [[[70, -90], [84, -20], [62, 30], [92, 90], [78, 140], [100, 222]], [[320, -90], [306, -10], [334, 60], [310, 130], [328, 222]]]) { const m = 1 + c * (P.length - 1), Q = P.slice(0, Math.floor(m) + 1); if (Q.length > 1) { path(Q); ink('8,8,18', 1, 9); path(Q); ink('246,214,170', 0.7, 1.4); } }
    },
    quake({ now, s }) {
      const k = ramp(s, 0.3, 1.4) * (1 - 0.7 * ramp(s, 5.8, 7.5)), d = Math.sin(now * 27) * 7 * k, c = ramp(s, 1.2, 4.6); g.save(); g.translate(d, Math.cos(now * 23) * 5 * k); crag(now, { shake: 1.4 * k, lit: 0.2 }); inCave(now, 0.75, 8); g.restore(); for (const [P, w] of [[[[L, 262], [-240, 246], [-120, 270], [20, 252], [90, 274], [170, 256], [240, 280], [330, 258], [440, 276], [600, 250], [R, 270]], 22], [[[40, -90], [70, -20], [40, 40], [82, 100], [60, 160], [96, 256]], 18], [[[372, -90], [330, -10], [364, 70], [318, 140], [344, 200], [310, 262]], 18], [[[-160, -90], [-190, 40], [-140, 140], [-170, 250]], 20], [[[560, -90], [600, 30], [548, 130], [590, 256]], 20]]) { const A = P.map(([x, y], n) => [x + (n % 2) * 3 - w * 0.5 * c * (n % 2 ? 1 : 0.55), y - w * 0.3 * c]), B = P.map(([x, y], n) => [x + w * 0.5 * c * (n % 2 ? 0.6 : 1), y + w * 0.3 * c]).reverse(); if (c > 0.02) { path([...A, ...B]); g.closePath(); fill('#06060e'); ink('246,214,170', 0.9, 1.4); } } for (let n = 0; n < 30; n++) { const q = cl((s - 0.8 - RND[n + 320] * 3.6) / 1.5), x = L + RND[n + 360] * (R - L); if (Math.abs(x - 200) < 62) continue; const y = lerp(-110, 236 + RND[n + 400] * 50, q * q); rockbit(x, y, 9 + RND[n + 440] * 17, q * 5 + n); } for (let n = 0; n < 12; n++) S.haze(L + n * 110, 262, 90, 34, 0.35 * c, '190,170,160');
    },
    fire({ now, s }) {
      const k = ramp(s, 0.3, 2.4), e = 1 - 0.6 * ramp(s, 6, 7.5); crag(now, { tint: 1, lit: 0.2 }); haze(200, 160, 620, 260, 0.9 * k * e, '255,110,50'); inCave(now, 0.75, 8); for (let n = 0; n < 30; n++) { const x = L + n * 43 + (n % 2) * 14, near = Math.abs(x - 200) < 78; S.tongue(x, 262, (near ? 52 : 270 + RND[n + 500] * 130) * k * e, near ? 26 : 62, now * 2.6 + n * 1.7, 0.92); } for (let n = 0; n < 26; n++) { const x = L + n * 50 + 20; S.tongue(x, 306, (70 + RND[n + 540] * 40) * k * e, 34, now * 3 + n * 2.3, 1); } for (let n = 0; n < 70; n++) { const q = (((now * (0.3 + RND[n + 580] * 0.4) + RND[n + 660]) % 1) + 1) % 1; ell(L + RND[n + 740] * (R - L) + Math.sin(q * 8 + n) * 10, lerp(270, -80, q), 2.2, 2.2); fill(`rgba(255,206,120,${k * e * (1 - q)})`); }
    },
    still({ now, s }) {
      crag(now, { lit: 0.12 }); veil(0.42); const k = ramp(s, 1.6, 6.8); inCave(now, 0.7, 8); for (const [x, y, r] of [[60, 250, 13], [84, 262, 8], [330, 252, 14], [372, 262, 9], [-60, 256, 15], [470, 254, 14], [590, 262, 10], [-190, 262, 12]]) rockbit(x, y, r, x); const P = []; for (let n = 0; n <= 40; n++) { const q = n / 40; P.push([lerp(-10, 176, q * k), 172 + Math.sin(q * 6.5 + now * 0.25) * 3 - q * k * 6]); } haze(lerp(-10, 176, k), 168, 60, 36, 0.35 * k); for (let n = 0; n < 40; n++) seg(...P[n], ...P[n + 1], '255,244,214', 0.15 + 0.85 * (n / 40) * ramp(s, 1.4, 3), 2); seg(288, 236, 291 + Math.sin(now * 0.7) * 1.6, 216, '170,206,160', 0.9, 1.4); seg(292, 236, 298 + Math.sin(now * 0.7) * 2, 222, '170,206,160', 0.9, 1.2);
    },
    mouth({ now, s }) {
      const t = ramp(s, 0.4, 3); crag(now, { lit: 0.4 }); haze(66, 170, 110, 90, 0.75); for (let n = 0; n < 5; n++) { ell(66 + Math.sin(now * 0.3 + n * 1.3) * 20, 160 + Math.cos(now * 0.24 + n * 2) * 16, 1.6, 1.6); fill('rgba(255,240,200,0.8)'); } eli(200, lerp(196, 224, t), lerp(9, 12.5, t), now, lerp(1, 0.6, ramp(s, 1.4, 3))); mantle(296, 256, 0.85); for (let n = 0; n < 2; n++) { const q = (((now * 0.2 + n / 2) % 1) + 1) % 1; shape([[90 + q * 74, 160 + q * 34], [102 + q * 74, 170 + q * 34, 96 + q * 74, 186 + q * 34]]); ink('255,238,196', 0.95 * ramp(s, 3.6, 5) * Math.sin(Math.PI * q), 1.3); }
    },
    three({ now, s }) {
      sky(1); land(196); S.sinai(48, 226, 130, 96, now, {}); const E = [[92, 72, HAZAEL], [204, 60, JEHU2], [316, 72, ELISHA]]; eli(200, 246, 13, now); E.forEach(([x, y, c], n) => { const k = ramp(s, 0.6 + n * 1.9, 1.8 + n * 1.9), d = ramp(s, 1.4 + n * 1.9, 2.6 + n * 1.9); for (let m = 0; m < 9; m++) if (m / 9 < k) { ell(lerp(200, x, 0.1 + m * 0.055), lerp(232, y + 40, 0.1 + m * 0.095), 1.8, 1.5); fill(`rgba(${GOLDLT},0.9)`); } vision(x, y, 56, 56, k, () => { if (n === 0) village(x + 16, y + 22, 0.3, 0.8, now, 0.1); if (n === 1) S.samaria(x + 16, y + 26, 0.24, now, { lit: 0.8 }); if (n === 2) ox(x + 20, y + 32, 0.42, 0); who(x - 20, y + 16, 8.5, now, c); at(x - 42, y - 20, 1.2, () => S.flask(0, 0, 0.9)); for (let m = 0; m < 5; m++) { const q = cl(d * 1.5 - m * 0.12); if (q > 0 && q < 1) { ell(x - 20, lerp(y - 14, y + 6, q), 1.8, 2.6); fill('#ffd870'); } } haze(x - 20, y + 14, 26, 24, 0.7 * d); }); });
    },
    seven({ now, s }) {
      sky(1); for (const [x, t, w, c] of [[-260, 116, 260, '#1b2646'], [60, 104, 240, '#1f2b4c'], [340, 112, 250, '#1b2646'], [660, 106, 280, '#1f2b4c']]) S.hill(x, t, w, 210, c); g.fillStyle = '#151b34'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, EARTH, 0.4, 1); for (let n = 0; n < 420; n++) { const x = L + RND[n + 700] * (R - L), y = 134 + RND[(n * 7) % 1500] * 146, k = cl((s - 1.4 - Math.abs(x - 200) / 260 - RND[n + 100] * 1.4) / 1.1); if (Math.hypot(x - 200, (y - 236) * 1.6) < 46 || k <= 0) continue; one(x, y, LAMP, lerp(1.8, 4.2, (y - 134) / 146), k, now); } eli(200, 236, 13.5, now); above(200, 0.5 * ramp(s, 4, 7), now);
    },
    plough({ now, s }) {
      day(0.5); g.fillStyle = '#3a2f36'; g.fillRect(L, 140, R - L, 600); seg(L, 140, R, 140, EARTH, 0.7, 1.2); for (let n = 0; n < 15; n++) { const y = 146 + n * n * 0.85; path([[L, y + 3], [-100, y], [200, y + 2], [500, y - 1], [R, y + 2]]); ink('190,140,106', 0.4, 1.2); } const w = s < 8 ? s * 4 : 0, m = s * 3; for (let n = 11; n >= 0; n--) { const r = Math.floor(n / 3), k = n === 0 ? 0.62 : 0.36 - (r - 0) * 0.03, x = n === 0 ? 196 + m : [118, 214, 310][n % 3] + (r % 2) * 34 + m, y = n === 0 ? 262 : 206 - r * 17; for (const d of [-5, 0]) ox(x + d * 2 * k, y + d * 1.6 * k, k, w + n + d); seg(x + 12 * k, y - 60 * k, x + 24 * k, y - 46 * k, WOOD, 1, 3.4 * k); } const X = 196 + m; seg(X - 46, 230, X - 86, 250, WOOD, 1, 3); path([[X - 100, 236], [X - 88, 250], [X - 78, 262], [X - 94, 256]]); g.closePath(); fill('#6a4a34'); ink(WOOD, 1, 1.4); elisha(X - 110, 240, 12, now); const t = ramp(s, 0.6, 7.4); eli(lerp(20, 262, t), lerp(284, 288, t), 12, now); const q = ramp(s, 3.2, 4.8); if (q > 0) mantle(lerp(lerp(20, 262, 0.4), X - 128, q), lerp(280, 276, q) - Math.sin(q * Math.PI) * 26, 0.62);
    },
    run({ now, s }) {
      day(0.5); g.fillStyle = '#3a2f36'; g.fillRect(L, 156, R - L, 600); seg(L, 156, R, 156, EARTH, 0.7, 1.2); for (let n = 0; n < 11; n++) { const y = 166 + n * n * 1.3; path([[L, y + 3], [200, y], [R, y + 2]]); ink('190,140,106', 0.35, 1.2); } for (const d of [-8, 0]) ox(76 + d, 224 + d * 0.7, 0.72, 0); seg(82, 180, 92, 192, WOOD, 1, 4); mantle(66, 270, 0.62); const t = ramp(s, 0.3, 3.4); eli(lerp(260, 330, ramp(s, 0, 3)), 244, 12.5, now); const x = lerp(120, 284, t); prints((q) => [lerp(120, x - 12, q), 258], 1, ELISHA, 1.1, 0.09); elisha(x, 244 - Math.abs(Math.sin(s * 6)) * 5 * (1 - t), 12, now); vision(206, 86, 92, 48, ramp(s, 4, 5.4), () => { S.house(230, 118, 0.7, now, { lit: 1 }); who(168, 110, 7.5, now, '250,206,166'); who(186, 112, 7, now, '240,176,196'); });
    },
    meal({ now, s }) {
      day(0.15); land(158); S.house(56, 206, 0.8, now, { lit: 1 }); const f = ramp(s, 0.4, 2); for (const [x, r] of [[-26, 0.5], [24, -0.4], [0, 0.1]]) at(170 + x * 0.6, 250, r, () => { shape([[-34, 0], [-14, -9, 0, -2], [14, -9, 34, 0]]); ink(WOOD, 1, 5); }); fire(170, 250, 1.8 * f, now, f); for (const e of [-1, 1]) S.boulder(170 + e * 34, 254, 0.22); S.pot(170, 226, 44); S.smoke(170, 180, 70, now, 0.5 * f, 0.8); const u = ramp(s, 4.6, 7.6), E = ramp(s, 1.6, 3.6); for (let n = 0; n < 16; n++) { const a = Math.PI * (0.06 + n / 15 * 0.88), x = 170 + Math.cos(a) * 112, y = 232 + Math.sin(a) * 42; if (n % 2 === 0) S.bowl(x, y - 14, 0.5, E, 1); one(x, y + 4, LAMP, 6, 1, now); } eli(lerp(320, 372, u), lerp(236, 214, u), lerp(12, 9.5, u), now); elisha(lerp(232, 336, u), lerp(222, 222, u), lerp(12, 10, u), now); prints((q) => [lerp(240, lerp(240, 328, u), q), 236], u, ELISHA, 1, 0.12);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
