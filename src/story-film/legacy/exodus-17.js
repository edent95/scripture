// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 17 章故事版的画面：没有水、磐石出水、和亚玛力人打仗、一座坛。
// 摩西 金加一根杖，亚伦 橙，约书亚 天蓝（佩一把短铜刀），户珥 藤紫，长老 稍大的蓝白，以色列人 蓝白，亚玛力人 红。上帝没有样子，只有云和光。
// 「手」不画出来：举起的手 = 举起的杖；扶着他的手 = 两个人一边一个把杖托住。打仗只画两群光和长矛进退，不画死伤。
// warProps(K) 给后面的章用：长矛 spear、短铜刀 blade、没凿过的石头垒的坛 altar。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, RED, SAND, STRAW, WOOD, woodStaff } from './exodus-1.js';
import { horebProps } from './exodus-4.js';
import { wildProps } from './exodus-16.js';

export const JOSHUA = '120,186,255', HUR = '186,160,240';
const RND = (() => { const r = seeded(1709); return Array.from({ length: 900 }, () => r()); })();

export function warProps(K) {
  const { g, at, fill, ink, path, seg } = K, P = wildProps(K), { quad, shape } = P;
  /** 长矛：木杆，铜尖。脚在 (x, y)，tilt 往右倾 */
  const spear = (x, y, h, tilt = 0.1, c = WOOD) => at(x, y, tilt, () => { seg(0, 0, 0, -h, c, 1, 1.5); quad([[0, -h - 8], [2.6, -h - 2], [0, -h + 1], [-2.6, -h - 2]], '#c08a4c', STRAW, 1, 0.8); });
  /** 青铜时代的短刀：直刃，木柄。柄在 (x, y) */
  const blade = (x, y, k, tilt) => at(x, y, tilt, () => { g.scale(k, k); quad([[-2.6, 0], [-2.8, -16], [0, -23], [2.8, -16], [2.6, 0]], '#b98650', '255,226,170', 1, 0.9); seg(0, -2, 0, -19, '255,240,206', 0.7, 0.6); seg(-3.2, 0, 3.2, 0, STRAW, 1, 1.8); seg(0, 0, 0, 8, WOOD, 1, 3); });
  /** 没有凿过的石头垒的坛，底边中间在 (x, y)，约 110 宽 60 高。done 垒到几成 */
  const STONES = [[-44, 0, 15, 9, 0], [-15, 1, 17, 11, 1], [15, 0, 12, 7, 2], [40, 1, 16, 10, 3], [-34, -15, 14, 7, 4], [-8, -19, 13, 7, 5], [15, -13, 13, 9, 6], [39, -19, 13, 6, 7], [-39, -28, 11, 8, 8], [-17, -31, 13, 7, 9], [7, -31, 11, 7, 10], [31, -30, 15, 9, 11], [-29, -44, 16, 6, 12], [3, -45, 15, 6, 13], [29, -47, 11, 5, 14]];
  const altar = (x, y, k, done = 1) => at(x, y, 0, () => { g.scale(k, k); STONES.forEach(([a, b, w, h, m], n) => { const t = ramp(done * STONES.length, n, n + 1); if (t <= 0) return; at(a + (1 - t) * (n % 2 ? 60 : -60), b - (1 - t) * 26, (RND[m + 90] - 0.5) * 0.3, () => { shape([[-w, 0], [-w * 1.04, -h, -w * 0.7, -h * 1.7], [0, -h * 2.05, w * 0.72, -h * 1.66], [w * 1.05, -h, w * 0.96, 0], [0, h * 0.2, -w, 0]]); g.closePath(); fill(['#4c4860', '#443f58', '#565068'][m % 3]); ink(PALE, t, 1.1); path([[-w * 0.5, -h * 1.2], [-w * 0.1, -h * 1.4], [w * 0.2, -h * 1.1]]); ink(PALE, 0.4 * t, 0.7); }); }); });
  return { ...P, altar, blade, spear };
}

export const BEATS = [
  { at: '在利非订安营', set: 'march', dur: 7, p: { on: 1 } },
  { at: '给我们水喝', set: 'quarrel', dur: 6.5, p: { on: 1 } },
  { at: '他们渴得厉害', set: 'thirst', dur: 7, p: { on: 1 } },
  { at: '再过一会儿他们就要拿石头', set: 'stones', dur: 6.5, p: { on: 1 } },
  { at: '走到百姓前面去', set: 'ahead', dur: 7, p: { on: 1 } },
  { at: '我要在何烈那里的磐石上', set: 'rock', dur: 6.5, p: { light: 1 } },
  { at: '眼前这样做了', set: 'rock', dur: 7.5, p: { light: 1 }, hit: 1 },
  { at: '到底在不在我们中间', set: 'stream', dur: 7.5, p: { on: 1 } },
  { at: '亚玛力人来了', set: 'amalek', dur: 6.5, p: { on: 1 } },
  { at: '你给我们挑选人', set: 'choose', dur: 7, p: { on: 1 } },
  { at: '和户珥上了山顶', set: 'climb', dur: 7, p: { on: 1 } },
  { at: '摩西举起手的时候', set: 'hill', dur: 6.5, p: { up: 1, sun: 0, win: 0 } },
  { at: '他把手放下的时候', set: 'hill', dur: 6.5, p: { up: 0, sun: 0.2, win: 0 } },
  { at: '摩西的两手发沉', set: 'hold', dur: 8, p: { on: 1 } },
  { at: '约书亚用刀击败', set: 'hill', dur: 7.5, p: { up: 1, sun: 1, win: 1 } },
  { at: '把这事写在书卷上', set: 'scroll', dur: 7, p: { on: 1 } },
  { at: '摩西筑了一座坛', set: 'altar', dur: 7.5, p: { on: 1 } },
  { at: '一代接一代', set: 'gens', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
Object.assign(START, { rock: { light: 0 }, hill: { up: 0.5, sun: 0, win: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const W = warProps(K), { altar, blade, cloud, day, desert, earth, elder, fade, far, folk, glow, lamp, longTent, moses, one, pot, prints, quad, rock, say, shape, sheep, spear, sun } = W, { mount } = horebProps(K);
  /** 干裂的地：y0–y1 一带的裂纹 */
  const cracks = (y0, y1, a = 0.8, n = 30) => { for (let m = 0; m < n; m++) { const x = L + ((m + RND[m]) / n) * (R - L), v = RND[m + 40], y = lerp(y0, y1, v), z = 0.6 + v * 0.8; path([[x, y], [x + 14 * z, y + 4 * z], [x + 24 * z, y - 3 * z], [x + 40 * z, y + 4 * z], [x + 54 * z, y + 1]]); ink('24,18,26', a, 1.6 * z); path([[x + 14 * z, y + 4 * z], [x + 10 * z, y + 14 * z], [x + 20 * z, y + 21 * z]]); ink('24,18,26', a * 0.9, 1.4 * z); path([[x + 24 * z, y - 3 * z], [x + 28 * z, y - 11 * z]]); ink('24,18,26', a * 0.8, 1.2 * z); } };
  /** 近看的杖：中间在 (x, y)，转 t；和 staff 同一根 */
  const bigStaff = (x, y, len, t, w = 5) => at(x, y, t, () => woodStaff(K, len / 2, -len / 2 - 11, w * 0.8));
  /** 拿矛的一点光 */
  const soldier = (x, y, c, r, tilt, h = 26) => { spear(x + r * 1.5, y + r * 2, h, tilt, c === RED ? '214,140,100' : WOOD); light(x, y, r, c, 1); };
  /** 大磐石：底边中间在 (x, y)，约 190 宽 130 高 */
  const cliff = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const D = () => { path([[-98, 0], [-92, -34], [-80, -52], [-76, -86], [-54, -112], [-20, -122], [16, -118], [42, -130], [70, -104], [86, -62], [102, -40], [110, 0]]); g.closePath(); }; D(); const q = g.createLinearGradient(0, -130, 0, 0); q.addColorStop(0, '#5a4c58'); q.addColorStop(1, '#2b2842'); g.fillStyle = q; g.fill(); ink(SAND, 1, 1.8); g.save(); D(); g.clip(); for (const pts of [[[-54, -112], [-44, -80], [-52, -44], [-42, 0]], [[-20, -122], [-14, -90], [-24, -60]], [[42, -130], [34, -92], [46, -58], [38, -10]], [[70, -104], [66, -70], [74, -40]], [[-80, -52], [-60, -46], [-52, -44]], [[46, -58], [74, -40], [102, -40]]]) { path(pts); ink(SAND, 0.55, 1.1); } for (let n = 0; n < 34; n++) { const a = -84 + RND[n + 200] * 180, b = -112 + RND[n + 240] * 106; seg(a, b, a + 9, b + 10, PALE, 0.28, 0.7); } g.restore(); });

  return {
    march({ s, now }) {
      // 一长队人从左边走来停下；地上是干掉的河床，裂开的；帐篷一顶顶搭起来
      const k = ramp(s, 0, 4.6); day(0.75); sun(318, 60, 14, now); desert(142, { n: 12, c: '#463a3e' }); shape([[L, 236], [-40, 226, 90, 238], [230, 252, 330, 236], [500, 222, R, 238], [R, 268], [500, 256, 330, 268], [210, 282, 90, 268], [-40, 256, L, 268]]); g.closePath(); fill('#5e4d46'); ink(SAND, 0.8, 1.2); cracks(240, 264, 0.9, 26); for (const [x, y, n] of [[208, 176, 0], [282, 172, 1], [352, 178, 2], [440, 174, 3], [248, 204, 4], [330, 206, 5], [420, 204, 6], [520, 190, 7]]) { const a = ramp(s, 2 + n * 0.45, 3 + n * 0.45); if (a > 0) longTent(x, y + (1 - a) * 5, 0.72, 0.5, a); }
      const X = lerp(60, 172, k); for (let n = 0; n < 44; n++) { const d = n * 7 + RND[n] * 6; folk(X - 14 - d, 206 + (RND[n + 50] - 0.5) * 24 - (k < 0.98 ? Math.abs(Math.sin(now * 3 + n)) * 1.4 : 0), 1, 3.2 + RND[n + 90]); } one(X - 4, 212, AARON, 5.2, 1, now); moses(X + 10, 200, 1.35);
    },
    quarrel({ s, now }) {
      // 人人手里一个空罐子，朝着摩西倒过来，一滴也没有
      const k = ramp(s, 0.2, 3.2); day(0.7); desert(134, { n: 10, c: '#463a3e' }); moses(316, 196, 2.1); for (const [x, y, z, n] of [[214, 196, 1.15, 0], [168, 222, 1.3, 1], [150, 180, 1, 2], [100, 206, 1.2, 3], [232, 246, 1.35, 4], [92, 250, 1.35, 5], [50, 184, 1, 6], [20, 228, 1.2, 7], [-30, 196, 1, 8], [-60, 240, 1.25, 9], [-110, 206, 1.05, 10]]) { const a = ramp(s, 0.3 + (n % 5) * 0.4, 1.7 + (n % 5) * 0.4), px = x - (1 - k) * 40; one(px, y, LAMP, 6.4 * z, 1, now); at(px + 17 * z, y - 9 * z, lerp(0.1, 2.05, a) + Math.sin(now * 5 + n) * 0.06, () => pot(0, 11 * z, 25 * z)); } say(250, 200, -0.06, now, LAMP, k, 40, 6, 0.4); say(300, 194, Math.PI, now + 1.5, GOLD, ramp(s, 3.4, 5) * 0.9, 34, 14, 0.4);
    },
    thirst({ s, now }) {
      // 近看：裂开的地，趴倒的羊，倒了的空水罐，大人身边两点小光，越来越弱
      const k = ramp(s, 0.4, 5.6); day(0.85); sun(200, 52, lerp(14, 21, k), now); glow(200, 60, 280, 0.4 * k, '255,214,130'); far(116, 0.7); earth(124, '#6a5448', SAND, 0.7); g.save(); g.beginPath(); g.rect(L - 300, 0, R - L + 600, 400); g.rect(8, 178, 128, 60); g.clip('evenodd'); cracks(136, 262, 1, 42); g.restore(); at(182, 214, 1.5, () => pot(0, 28, 64)); for (const [x, y, d] of [[306, 200, 0], [352, 232, 1], [-60, 210, 2], [470, 214, 3]]) at(x, y, 0, () => { g.scale(d % 2 ? -1 : 1, 1); ell(0, 1, 30, 5); fill('rgba(20,14,22,0.45)'); g.save(); g.beginPath(); g.rect(-60, -60, 120, 62); g.clip(); sheep(0, lerp(0, 10, k), 1.35, 0, 1); g.restore(); }); const f = 1 - 0.5 * k; for (const [x, y, r] of [[62, 196, 9], [92, 212, 5.6], [40, 214, 5]]) { light(x, y + k * 3, r * lerp(0.8, 1, f), LAMP, f * (0.93 + 0.07 * Math.sin(now * 4 + x))); }
    },
    stones({ s, now }) {
      // 他向上呼求；四周的人已经从地上捡起石头来
      const k = ramp(s, 0.4, 3.6); sky(0.8); K.dawn(0.25); desert(140, { n: 10 }); glow(204, 60, 120, 0.3 * k, GOLD); for (let n = 0; n < 26; n++) { const t = (now * 0.2 + RND[n + 90]) % 1, x = 204 + (RND[n + 120] - 0.5) * (10 + t * 46), y = 194 - t * 150; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - 6, x + (RND[n + 120] - 0.5) * 5, y - 13); ink(GOLD, 0.95 * Math.sin(Math.PI * t), 1.8); } moses(204, 208, 1.7); for (let n = 0; n < 28; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x = 204 + e * (lerp(104, 72, k) + (m % 7) * 34 + RND[n] * 12), y = 184 + Math.floor(m / 7) * 40 + RND[n + 30] * 26 + (m % 2) * 9, a = ramp(k * 1.3 - RND[n + 60] * 0.5, 0, 0.5), px = x - e * 10, py = lerp(y + 13, y - 13, a); one(x, y, LAMP, 5.6, 1, now); at(px, py, n, () => { shape([[-6.5, 2], [-6, -5, 0, -6], [7, -5, 6.5, 2], [3, 6.4, -2, 5.6], [-6, 5, -6.5, 2]]); g.closePath(); fill('#6a6680'); ink(PALE, 1, 1.1); }); }
    },
    ahead({ s, now }) {
      // 他拿着杖，带着几个长老，从人群跟前走过去，往山那边走
      const k = ramp(s, 0.2, 6); day(0.55); far(158, 0.6); mount(392, 160, 190, 128, 1, 0.4); earth(160, '#3a303c', SAND, 0.6); for (let n = 0; n < 11; n++) rock(L + n * 116 + RND[n] * 50, 180 + RND[n + 9] * 84, 20, 9); for (let n = 0; n < 60; n++) folk(-120 + RND[n] * 216, 178 + RND[n + 70] * 76, 0.75, 3.8); const X = lerp(120, 292, k); prints((t) => [lerp(60, X - 60, t), 236 - t * 8], 1, GOLD, 1.1, 0.045); for (let n = 0; n < 4; n++) elder(X - 34 - n * 20, lerp(222, 206, k) + (n % 2) * 13, 1, 5.2); moses(X, lerp(218, 198, k), 1.95); glow(376, 60, 90, 0.35 * k, CORE);
    },
    rock({ s, now, p, B }) {
      // 磐石上站着一团光；他举杖一击，水从石头里冲出来
      const h = B.hit ? ramp(s, 1.5, 4.5) : 0, swing = B.hit ? ramp(s, 0.2, 0.9) - ramp(s, 0.9, 1.4) : 0; sky(0.9); mount(330, 172, 300, 176, 0.5, 0.4); earth(172, '#33293a', SAND, 0.6); cliff(294, 218, 1.05); cloud(296, 62, 58, 26, now, 0.95 * p.light, p.light, 26, 90); glow(296, 96, 110, 0.55 * p.light, CORE);
      if (h > 0.01) { path([[236, 122], [230, 138], [240, 150], [233, 168], [240, 182]]); ink('10,14,30', 1, 3 * h); g.save(); g.beginPath(); g.rect(100, 120, 160, 120 * ramp(h, 0, 0.35)); g.clip(); g.beginPath(); g.moveTo(238, 134); g.bezierCurveTo(206, 146, 194, 190, 188, 217); g.lineTo(230, 226); g.bezierCurveTo(222, 196, 232, 186, 240, 166); g.closePath(); fill('#3f78b8'); ink(LAMP, 1, 1.5); for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(236, 146 + n * 3); g.bezierCurveTo(212 + n * 3, 154, 200 + n * 5, 192, 193 + n * 5, 222); ink(n % 2 ? LAMP : '150,200,244', 0.85, 1.1); } g.restore();
        const f = ramp(h, 0.25, 1); if (f > 0.01) { shape([[206 + 30 * f, 216], [150, 214, lerp(200, 40, f), 230], [lerp(200, -160, f), 236, lerp(200, L, f), 246], [lerp(200, L, f), 276], [lerp(200, -100, f), 268, lerp(210, 70, f), 262], [200, 254, 232 + 20 * f, 230]]); g.closePath(); fill('#2f629e'); ink(LAMP, f, 1.4); for (let n = 0; n < 5; n++) { g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) { const x = lerp(214, lerp(200, -200, f), q); g.lineTo(x, lerp(224, 246, q) + n * lerp(3, 5, q) + Math.sin(x * 0.06 + now * 3 + n) * 1.5); } ink(LAMP, 0.55 * f, 0.9); } } for (let n = 0; n < 24; n++) { const t = (now * 0.9 + RND[n]) % 1, a = RND[n + 30] * Math.PI; ell(204 + Math.cos(a) * t * 34, 220 - Math.sin(a) * t * 24 + t * t * 20, 1.7, 1.7); fill(`rgba(${LAMP},${f * (1 - t)})`); } }
      const mx = 160, my = lerp(200, 188, h); for (let n = 0; n < 5; n++) elder([98, 70, 44, 82, 18][n], [184, 198, 182, 210, 200][n] - 6 * h, 1, 5.6); bigStaff(lerp(172, 206, swing), lerp(178, 156, swing) - 8 * h, 66, lerp(0.05, 0.95, swing), 5); one(mx, my, GOLD, 9, 1, now); if (B.hit) for (let n = 0; n < 7; n++) { const a = Math.PI * (0.7 + n * 0.1), q = Math.sin(Math.PI * ramp(s, 1, 2.2)); seg(234 + Math.cos(a) * 9, 140 + Math.sin(a) * 9, 234 + Math.cos(a) * (12 + 14 * q), 140 + Math.sin(a) * (12 + 14 * q), GOLD, q, 1.8); }
    },
    stream({ s, now }) {
      // 水一路流进营地，人和羊都来喝；远处磐石上那团光还在
      const k = ramp(s, 0, 3.6); day(0.45); far(118, 0.8); earth(126, '#3c353e', SAND, 0.6); cliff(328, 138, 0.52); cloud(330, 56, 32, 15, now, 0.95, 1, 20, 90); glow(330, 78, 90, 0.5, CORE); const C = (u) => [lerp(296, 96, u) + Math.sin(u * 6.2) * 52, lerp(136, 296, u), lerp(3, 40, u * u * 0.6 + u * 0.4)]; const l = [], r = [], end = cl(k * 1.02); for (let u = 0; u <= end + 0.001; u += 0.04) { const [c, y, w] = C(u); l.push([c - w, y]); r.unshift([c + w, y]); } if (l.length > 1) { quad([...l, ...r], '#2f629e'); path(l); ink(LAMP, 1, 1.4); path(r); ink(LAMP, 1, 1.4); for (let n = 0; n < 44; n++) { const u = (n / 44 + now * 0.03) % 1; if (u > end) continue; const [c, y, w] = C(u), q = Math.sin(n * 2.3) * 0.6; seg(c + w * (q - 0.25), y, c + w * (q + 0.25), y, LAMP, 0.6, 1); } } for (const [x, y] of [[80, 146], [146, 142], [26, 152], [-60, 148], [-140, 152], [430, 150], [500, 146]]) longTent(x, y, 0.62, 0.6);
      for (let n = 0; n < 34; n++) { const u = 0.2 + (n / 34) * 0.74, [c, y, w] = C(u), e = n % 2 ? 1 : -1, a = ramp(s, 1 + u * 2.4, 3 + u * 2.4), z = lerp(3.4, 6.4, u), x = c + e * (w + z * 1.6 + (n % 3) * z * 1.2 + (1 - a) * 80); light(x, y - 2, z, LAMP, 1); if (n % 4 === 0) pot(x - e * z * 1.5, y + z, z * 3.4); } for (const [x, y, d, z] of [[312, 196, -1, 0.8], [322, 240, -1, 1], [30, 232, 1, 1]]) at(x + (1 - k) * 60 * -d, y, 0, () => { g.scale(d, 1); sheep(0, 0, z, 0, 1); }); moses(214, 154, 1.2);
    },
    amalek({ s, now }) {
      // 一排红光带着长矛从山脊后面冒出来，往营地压下来
      const k = ramp(s, 0.2, 5); sky(0.8); K.dawn(0.3); far(132, 0.7); shape([[150, 330], [180, 214, 236, 176], [300, 138, 372, 142], [480, 128, R, 148], [R, 330]]); g.closePath(); fill('#2a2a48'); ink(PALE, 0.9, 1.4); earth(222, '#33293a', SAND, 0.6); for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(236 + n * 42, 180 - n * 4 + (n % 2) * 8); g.lineTo(222 + n * 46, 222); ink(PALE, 0.22, 0.8); } for (const [x, y] of [[-130, 232], [-52, 226], [24, 230], [66, 252], [-20, 256], [-100, 260]]) longTent(x, y, 0.8, 0.5); for (let n = 0; n < 34; n++) folk(-130 + RND[n] * 240 - k * 8, 236 + RND[n + 40] * 28, 1, 3.8); glow(320, 150, 150, 0.35 * k, RED);
      for (let n = 0; n < 40; n++) { const u = RND[n + 100], row = n % 4, a = ramp(k * 1.5 - row * 0.16, 0, 1), x0 = 270 + u * 330 + row * 16, x = x0 - a * 96, top = 142 + cl((300 - x) / 110) ** 1.6 * 60 + row * 13 * a, y = lerp(150, top, a); if (a > 0.03) soldier(x, y + 4, RED, 4.6, -0.14 + RND[n] * 0.12, 24); }
    },
    choose({ s, now }) {
      // 约书亚（天蓝）站在人群前，挑中的一个个走出来，拿起长矛排成队
      sky(0.7); K.dawn(0.3); desert(134, { n: 8 }); for (let n = 0; n < 42; n++) folk(-140 + RND[n] * 236, 158 + RND[n + 50] * 94, 0.62, 4); moses(118, 178, 1.6); say(140, 178, 0.35, now, GOLD, 1 - ramp(s, 2, 3.4), 30, 8, 0.4); blade(198, 196, 1.05, 0.5); one(182, 198, JOSHUA, 9, 1, now); for (let n = 0; n < 15; n++) { const c = n % 5, r = Math.floor(n / 5), x1 = 252 + c * 27 + r * 10 + (RND[n + 60] - 0.5) * 9, y1 = 178 + r * 32 + (RND[n + 80] - 0.5) * 12, a = ramp(s, 0.6 + n * 0.26, 2 + n * 0.26), x = lerp(60 - r * 20, x1, a), y = lerp(200 + (n % 4) * 14, y1, a) + Math.sin(a * Math.PI) * 16, h = ramp(a, 0.75, 1); if (a <= 0.01) continue; if (h > 0) spear(x + 9, y + 12, 38 * h, 0.06); one(x, y, LAMP, 6, 1, now); }
    },
    climb({ s, now }) {
      // 三点光沿着山坡往上爬；底下约书亚带着队伍往右边去
      const k = ramp(s, 0.2, 6.2); sky(0.6); K.dawn(0.5); far(178, 0.8); path([[-190, 330], [-150, 226], [-84, 180], [-30, 160], [24, 112], [80, 92], [104, 70], [152, 72], [186, 112], [226, 150], [258, 196], [312, 230], [340, 330]]); g.closePath(); fill('#2c2a48'); ink(SAND, 1, 1.6); g.save(); g.clip(); for (const p of [[[104, 70], [92, 118], [110, 170], [90, 240]], [[152, 72], [158, 124], [186, 176], [190, 240]], [[24, 112], [30, 160], [10, 230]], [[226, 150], [220, 196], [244, 240]]]) { path(p); ink(SAND, 0.45, 1.1); } for (let n = 0; n < 40; n++) { const x = -110 + RND[n] * 380, y = 100 + RND[n + 40] * 130; seg(x, y, x + 9, y + 9, PALE, 0.22, 0.7); } g.restore(); earth(230, '#33293a', SAND, 0.6);
      const PT = [[206, 236], [246, 206], [204, 186], [150, 176], [100, 160], [96, 134], [136, 112], [132, 62]], Q = (t) => { const m = cl(t) * (PT.length - 1), i = Math.min(PT.length - 2, Math.floor(m)); return [lerp(PT[i][0], PT[i + 1][0], m - i), lerp(PT[i][1], PT[i + 1][1], m - i)]; }; prints((t) => [Q(t * k * 0.93)[0], Q(t * k * 0.93)[1] + 6], 1, GOLD, 1, 0.024); const top = ramp(k, 0.8, 1), a = Q(k - 0.13 * (1 - top)), b = Q(k - 0.07 * (1 - top)), c = Q(k); one(a[0] + 22 * top, a[1] + 4 * top, HUR, 6, 1, now); one(b[0] - 20 * top, b[1] + 2, AARON, 6, 1, now); moses(...c, 1.5); for (let n = 0; n < 24; n++) { const x = lerp(20, 206, k) + (n % 8) * 20 + Math.floor(n / 8) * 7, y = 244 + Math.floor(n / 8) * 10; soldier(x, y - Math.abs(Math.sin(now * 3 + n)), LAMP, 4, 0.1, 24); } one(lerp(20, 206, k) + 176, 250, JOSHUA, 6.6, 1, now); blade(lerp(20, 206, k) + 188, 248, 0.8, 0.6);
    },
    hill({ s, now, p }) {
      // 山顶上杖举起来，蓝白的光往前推；杖垂下来，红光压回来。最后日落，红光散了
      const u = p.up, v = p.sun; day(lerp(0.75, 0.62, v)); sun(338, lerp(58, 134, v), 15, now); if (v > 0.5) glow(338, 142, 230, 0.4 * v, FIRE); far(152, 0.85); earth(160, '#3a2f3b', SAND, 0.6); const front = lerp(lerp(206, 316, u), 390, p.win);
      for (let n = 0; n < 46; n++) { const r = RND[n], y = 176 + RND[n + 50] * 82, jig = Math.sin(now * 5 + n * 2) * 2.6 * (1 - p.win); soldier(front - 13 - r * 190 + jig, y, LAMP, 4.6, 0.34, 26); } for (let n = 0; n < 46; n++) { const r = RND[n + 200], y = 176 + RND[n + 250] * 82, jig = Math.sin(now * 5 + n * 1.7) * 2.6, x = front + 13 + r * 200 + p.win * (10 + r * 160), a = 1 - p.win * RND[n + 300]; if (a > 0.08) fade(a, () => soldier(x + jig, y, RED, 4.6, p.win > 0.4 ? 0.4 : -0.34, 26)); } one(front - 8, 218, JOSHUA, 7.6, 1, now); blade(front + 6, 214, 1.15, 0.7 + Math.sin(now * 4) * 0.25 * (1 - p.win)); if (p.win < 0.6) for (let n = 0; n < 5; n++) { const q = (now * 1.6 + RND[n + 7]) % 1, x = front + 1, y = 184 + n * 17; for (const e of [-1, 0, 1]) seg(x + e * 2, y - 4, x + e * (4 + q * 6), y - 6 - q * 7, STRAW, (1 - q) * (1 - p.win), 1.2); }
      path([[L, 330], [L, 214], [-150, 190], [-70, 140], [-20, 116], [16, 84], [52, 76], [112, 78], [130, 104], [142, 150], [168, 186], [176, 226], [208, 330]]); g.closePath(); fill('#2c2a48'); ink(SAND, 1, 1.7); g.save(); g.clip(); for (const q of [[[112, 78], [104, 130], [128, 190], [120, 300]], [[16, 84], [24, 140], [0, 220]], [[-70, 140], [-60, 190], [-90, 260]], [[142, 150], [138, 200], [160, 260]]]) { path(q); ink(SAND, 0.45, 1.1); } for (let n = 0; n < 44; n++) { const x = -200 + RND[n] * 370, y = 96 + RND[n + 44] * 160; seg(x, y, x + 9, y + 9, PALE, 0.22, 0.7); } g.restore(); one(46, 64, AARON, 6, 1, now); one(118, 66, HUR, 6, 1, now); glow(82, 44, 80, 0.65 * u, GOLD); bigStaff(lerp(98, 84, u), lerp(68, 34, u), 52, lerp(1.85, 0, u), 4.4); light(78, 64, 8, GOLD, lerp(0.75, 1, u));
    },
    hold({ s, now }) {
      // 近看山顶：杖沉下去；石头搬来，他坐上去；亚伦和户珥一边一个，把杖托平，太阳落下去还是稳的
      const a = ramp(s, 0, 1.4), b = ramp(s, 1.4, 3.2), c = ramp(s, 3.2, 5), v = ramp(s, 4, 7.6); day(lerp(0.75, 0.6, v)); sun(340, lerp(64, 166, v), 15, now); glow(340, 170, 220, 0.35 * v, FIRE); far(176, 0.8); path([[L, 330], [L, 252], [-80, 238], [10, 214], [70, 210], [150, 206], [250, 208], [330, 212], [396, 238], [470, 252], [R, 268], [R, 330]]); g.closePath(); fill('#33304c'); ink(SAND, 1, 1.8); for (let n = 0; n < 40; n++) { const x = -120 + RND[n] * 640, y = 222 + RND[n + 40] * 50; seg(x, y, x + 11, y + 8, PALE, 0.25, 0.8); }
      const sx = lerp(40, 236, b); if (b > 0) at(sx, 212, 0, () => { shape([[-40, 0], [-44, -26, -26, -34], [4, -40, 30, -32], [46, -22, 42, 0]]); g.closePath(); fill('#565068'); ink(PALE, 1, 1.6); path([[-22, -28], [-10, -16], [-16, -4]]); ink(PALE, 0.5, 1); path([[18, -28], [24, -14]]); ink(PALE, 0.5, 1); }); const my = 192, droop = a * (1 - c), wob = Math.sin(now * 7) * 0.02 * (1 - c); glow(200, 110, 120, 0.6 * c, GOLD); bigStaff(200, lerp(lerp(116, 178, droop), 122, c), 140, Math.PI / 2 + droop * 0.42 + wob, 7.5); light(lerp(200, 184, b), my, 13, GOLD, 1); one(lerp(sx - 58, 136, c), lerp(196, 139, c), AARON, 11, 1, now); one(lerp(lerp(340, 288, b), 260, c), lerp(196, 139, c), HUR, 11, 1, now);
    },
    scroll({ s, now }) {
      // 灯下一卷羊皮，一行一行写上字；写完，约书亚在旁边听着
      const k = ramp(s, 0.3, 5.6); g.fillStyle = '#17142a'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(120, 90, 230, 0.4, GOLD); g.fillStyle = '#2a2232'; g.fillRect(L - 300, 218, R - L + 600, 600); seg(L, 218, R, 218, SAND, 0.6, 1.1); for (const x of [-120, 420]) seg(x, -80, x, 230, WOOD, 0.9, 5); shape([[L, 24], [-120, 40, 60, 16], [240, 40, 420, 16], [620, 40, R, 22], [R, -400], [L, -400]]); g.closePath(); fill('#2b2130'); ink(SAND, 0.8, 1.4); lamp(76, 226, 1.35, now, 1);
      at(222, 160, -0.05, () => { quad([[-92, -52], [92, -54], [92, 46], [-92, 48]], '#cdb283', '255,240,206', 1, 1.6); for (let n = 0; n < 14; n++) { const c = n > 6 ? 1 : 0, r = n % 7, a = ramp(k * 14.4, n, n + 1), x1 = c ? -6 : 80; for (let q = 0; q < 12 * a; q++) { const x = x1 - q * 6 - 3, h = 1.6 + RND[n * 12 + q] * 2.4; if (RND[n * 12 + q + 300] < 0.14) continue; path([[x, -40 + r * 12 - h], [x - 1.8, -40 + r * 12 + 1.4], [x - 3.6, -41 + r * 12 + (q % 3)]]); ink('66,42,34', 0.95, 1.1); } } for (const e of [-1, 1]) { ell(e * 95, -3, 9, 53); fill('#a98a5c'); ink('255,240,206', 1, 1.5); for (let q = 1; q < 3; q++) { ell(e * 95 + q, -3, 9 - q * 3, 53); ink('110,80,50', 0.6, 0.9); } } }); const m = cl(k * 14.4, 0, 13.99), ln = Math.floor(m), px = 222 + (ln >= 7 ? -6 : 80) - (m - ln) * 72, py = 118 + (ln % 7) * 12; if (k < 0.99) { seg(px, py + 2, px + 17, py - 25, '142,200,170', 1, 3); one(px + 21, py - 32, GOLD, 9, 1, now); } else moses(150, 236, 1.7); one(lerp(400, 316, ramp(s, 1, 4)), 240, JOSHUA, 10, 1, now); if (k >= 0.99) say(176, 236, 0.02, now, GOLD, 1, 100, 10, 0.3);
    },
    altar({ s, now }) {
      // 一块块没凿过的石头垒成坛
      const k = cl(s / 5.6); sky(0.8); K.dawn(0.4); desert(140, { n: 12 }); for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (118 + RND[n] * 210), 176 + RND[n + 40] * 74, 0.9, 4); } glow(200, 180, 150, 0.35 * k, GOLD); altar(200, 236, 1.6, k); moses(lerp(20, 66, k), 226, 2.1); glow(200, 130, 100, 0.6 * ramp(s, 5, 6.6), CORE);
    },
    gens({ s, now }) {
      // 坛还在；一代人后面又上来一代人，对面的红光也一代一代地来
      const k = cl(s / 7) * 4; sky(1); moon(64, 48, 1, 0); far(150, 0.8); earth(162, '#26223a', SAND, 0.5); altar(200, 200, 0.92, 1); glow(200, 90, 130, 0.5, GOLD); for (let n = 0; n < 9; n++) { const t = (now * 0.2 + n / 9) % 1; ell(200 + Math.sin(n * 2) * 9 * (1 - t), 140 - t * 130, 2.2, 2.2); fill(`rgba(${CORE},${0.95 * Math.sin(Math.PI * t)})`); } for (let q = 0; q < 4; q++) { const a = ramp(k, q * 0.9, q * 0.9 + 1), y = 188 + q * 21, f = (0.4 + 0.2 * q) * ramp(a, 0, 0.2); if (f < 0.03) continue; for (let n = 0; n < 9; n++) { const j = (RND[n + q * 9] - 0.5) * 20; one(lerp(-190 - n * 10, 134 - n * 27 - q * 4 + j, a), y + RND[n + q * 9 + 50] * 15, LAMP, 4.4 + q * 0.6, f, now); fade(f, () => soldier(lerp(590 + n * 10, 268 + n * 27 + q * 4 - j, a), y + RND[n + q * 9 + 90] * 15, RED, 4.4 + q * 0.6, -0.2, 24)); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
