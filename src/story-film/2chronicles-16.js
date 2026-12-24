// 《历代志下》第 16 章故事版的画面：亚撒拿殿里的金银去求亚兰王，关了先见；脚病，堆满香料的床，一场大火。
// 光：亚撒 = 青加窄金额带，巴沙 = 砖红加额带，便哈达 = 红加额带，哈拿尼 = 杏黄，医生 = 浅灰绿，犹大人 = 蓝白，以色列人 = 淡橙。上帝只有从上面来的金光（「游走察看」画成走过全地的一片光）。
import { L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASA, BAASHA, RND, STONE, WOOD, judah } from './2chronicles-10.js';
import { BENHADAD } from './1kings-17.js';

const HANANI = '255,206,140', NORTH = '250,196,150', CUSH = '222,128,116', DOCTOR = '190,220,190';

export const BEATS = [
  { at: '在拉玛修城', set: 'ramah', dur: 8, p: {} },
  { at: '从圣殿和王宫的府库里', set: 'treasure', dur: 7.5, p: {} },
  { at: '我送给你银子和金子', set: 'bribe', dur: 8, p: {} },
  { at: '巴沙只好停工', set: 'struck', dur: 8, p: {} },
  { at: '石头和木头都搬走', set: 'carry', dur: 8, p: {} },
  { at: '先见哈拿尼来见他', set: 'seer', dur: 7.5, p: {} },
  { at: '他提起从前的事', set: 'before', dur: 8, p: {} },
  { at: '眼睛游走察看全地', set: 'watch', dur: 8, p: {} },
  { at: '把先见关进牢房', set: 'prison', dur: 7.5, p: {} },
  { at: '脚上得了重病', set: 'feet', dur: 7.5, p: {} },
  { at: '只求医生', set: 'doctors', dur: 7.5, p: {} },
  { at: '墓里放着一张床', set: 'bed', dur: 8, p: {} },
  { at: '烧了一场很大的火', set: 'pyre', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = judah(K), { above, ashlar, beam, block, box, curve, day, fade, fire, fort, haze, jar, jeru, king, land, mob, one, pts, road, sack, smoke, solTemple, tower, veil, vision, who, words } = S;
  const asa = (x, y, r, now, a = 1) => king(x, y, r, now, ASA, a), baa = (x, y, r, now, a = 1) => king(x, y, r, now, BAASHA, a), ben = (x, y, r, now, a = 1) => king(x, y, r, now, BENHADAD, a), han = (x, y, r, now, a = 1) => who(x, y, r, now, HANANI, a);
  const green = (y, c = '#2a4a42') => { g.fillStyle = c; g.fillRect(L, y, R - L, 400); };
  /** 从东边来、挂帘子的亚兰宫室：土砖墙，彩色的墙裙 */
  const damascus = (now) => { g.fillStyle = '#3a2430'; g.fillRect(L, -400, R - L, 1100); for (let r = 0; r < 14; r++) for (let n = 0; n < 34; n++) seg(L + n * 38 + (r % 2) * 19, -6 + r * 14, L + n * 38 + (r % 2) * 19, 8 + r * 14, '236,170,130', 0.13, 1); for (let r = 0; r < 14; r++) seg(L, -6 + r * 14, R, -6 + r * 14, '236,170,130', 0.13, 1); g.fillStyle = '#5a2e34'; g.fillRect(L, 158, R - L, 40); for (let n = 0; n < 60; n++) { g.fillStyle = ['#6e3a36', '#4a3450', '#7a5038'][n % 3]; g.fillRect(L + n * 22 + 2, 164, 18, 28); } g.fillStyle = '#241a28'; g.fillRect(L, 198, R - L, 500); seg(L, 198, R, 198, '240,186,130', 0.9, 1.3); S.lamp(40, 140, now, 1, 1.4); };
  return {
    ramah({ now, s }) {
      day(0.4); land(140); jeru(60, 176, 0.42, now, { lit: 1 }); const P = curve([70, 184], [150, 270], [250, 240], [460, 206]); road(P, 18, 30, 0.9); const c = ramp(s, 0.3, 5.4), rows = Math.max(1, Math.ceil(9 * c)); ashlar(176, 334, 268, rows, 11, 3, 2.2); for (const [x, q] of [[176, 0.4], [334, 1]]) if (c > 0.3) tower(x, 269, 34, lerp(40, 126, ramp(s, 1.6 + q, 5.6 + q))); baa(254, 262 - rows * 11 - 10, 12, now); for (let n = 0; n < 10; n++) one(352 + RND[n] * 60, 232 + RND[n + 20] * 36, NORTH, 5, 1, now); for (let n = 0; n < 6; n++) { const q = ramp(s, 0.4 + n * 0.5, 4.4 + n * 0.4), [x, y] = P(0.06 + 0.24 * q); one(x - 12 + (n % 3) * 7, y - 10 + n * 5, LAMP, 5, 1, now); } // 走到墙前，过不去了
    },
    treasure({ now, s }) {
      day(0.2); land(158); const k = ramp(s, 1, 6.6); solTemple(120, 208, 1.24, now, 1 - 0.6 * k); S.cedarHouse(318, 196, 0.72, now, { lit: 1 - 0.5 * k }); asa(216, 214, 13, now); for (let n = 0; n < 10; n++) { const left = n < 6, q = ramp(s, 0.2 + n * 0.46, 1.6 + n * 0.46); if (q <= 0) continue; const x1 = 152 + (n % 5) * 27 + (n > 4 ? 13 : 0), y1 = n > 4 ? 246 : 264, x = lerp(left ? 120 : 318, x1, q), y = lerp(206, y1, q); if (n % 3 === 0) { jar(x, y, 28, 1); } else if (n % 3 === 1) { path([[x - 12, y], [x - 9, y - 9], [x + 9, y - 9], [x + 12, y]]); g.closePath(); fill('#c9963e'); ink('255,240,190', 1, 1.4); } else sack(x, y, 0.84); } haze(210, 250, 100, 34, 0.7 * k);
    },
    bribe({ now, s }) {
      damascus(now); ben(330, 206, 14.5, now); const k = ramp(s, 0.4, 3.4); for (let n = 0; n < 3; n++) who(lerp(-40, 150, k) - n * 28, 224 + (n % 2) * 14, 7.5, now, LAMP); for (let n = 0; n < 7; n++) { const q = ramp(s, 1.4 + n * 0.3, 3.4 + n * 0.3), x = lerp(60, 226 + (n % 4) * 25 + (n > 3 ? 12 : 0), q), y = n > 3 ? 238 : 254; if (q > 0) fade(q, () => { path([[x - 12, y], [x - 9, y - 9], [x + 9, y - 9], [x + 12, y]]); g.closePath(); fill(n % 2 ? '#c9963e' : '#9aa4bc'); ink(n % 2 ? '255,240,190' : '244,248,255', 1, 1.3); }); } const u = ramp(s, 4.8, 6.6); vision(190, 78, 112, 48, ramp(s, 3.2, 4.4), () => { one(112, 58, BENHADAD, 8, 1, now); fort(262, 114, 0.5, 1, now, 0.8); one(262, 70, BAASHA, 7, 1, now); for (let n = 0; n < 15; n++) { const q = (n + 0.5) / 15, x0 = lerp(120, 254, q), y0 = lerp(60, 70, q) + Math.sin(q * 3.14) * 16, x1 = 114 + Math.sin(n) * 1.4, y1 = 68 + n * 3.4, off = n > 8; if (off && u >= 1) continue; fade(off ? 1 - u : 1, () => { ell(lerp(x0, off ? x0 : x1, u), lerp(y0, off ? 118 : y1, u), 4, 2.6, lerp(n % 2 ? 0.7 : 0.4, 1.4, u)); fill(n % 2 ? '#c9963e' : '#a87830'); ink('255,232,170', 0.95, 0.8); }); } }); // 他和巴沙之间的绳断了
    },
    struck({ now, s }) {
      sky(0.7); land(116); green(118, '#2c3a40'); const C = [[64, 170], [150, 196], [70, 236]]; C.forEach(([x, y], n) => { const q = ramp(s, 1 + n * 1.2, 2.4 + n * 1.2); fort(x, y, 0.5, 1, now, 1 - q); fire(x + 8, y - 22, 0.8 * q, now, q); smoke(x + 8, y - 34, 70, now, q, 1.2); }); for (let n = 0; n < 46; n++) { const c = C[n % 3], q = ramp(s, 0.2 + (n % 3) * 1.1, 2 + (n % 3) * 1.2); one(lerp(-90, c[0] + (RND[n] - 0.5) * 84, q), lerp(150, c[1] + 10 + RND[n + 60] * 14, q), BENHADAD, 4.4, 1, now); } ashlar(268, 392, 236, 6, 10, 3, 2.2); tower(268, 237, 28, 78); const k = ramp(s, 4.2, 7); baa(lerp(330, 296, k), lerp(166, 252, k), 11.5, now); for (let n = 0; n < 9; n++) one(lerp(286 + n * 12, 170 + n * 15, k), lerp(168, 256 + (n % 3) * 6, k), NORTH, 5, 1, now); for (const [x, y] of [[300, 252], [336, 262], [366, 250]]) fade(k, () => block(x, y, 0.8, 0.2)); // 北边着火，他丢下修了一半的墙
    },
    carry({ now, s }) {
      const t = ramp(s, 0.2, 7); day(0.5); land(134); const rA = Math.ceil(8 * (1 - t)), rB = Math.max(1, Math.ceil(7 * t)); if (rA > 0) ashlar(148, 252, 206, rA, 10, 3, 2.2); for (const [x, m] of [[44, 1], [356, 2]]) { ashlar(x - 54, x + 54, 214, rB, 10, m, 2.2); for (const e of [-54, 54]) if (t > 0.3) tower(x + e, 215, 24, lerp(20, 88, ramp(t, 0.3, 1))); } for (const e of [-1, 1]) for (let n = 0; n < 8; n++) { const q = (s * 0.16 + n / 8) % 1, on = s < 7 ? q : (n + 0.5) / 8, x = lerp(200 + e * 20, 200 + e * 150, on), y = 226 + Math.sin(on * 3.1) * 26 + (n % 2) * 8; one(x, y, LAMP, 5.8, 1, now); if (n % 3 === 0) beam(x, y - 9, 34, 0.06); else if (n % 3 === 1) block(x + e * 12, y + 4, 0.7); } asa(200, 252, 13, now);
    },
    seer({ now, s }) {
      S.cedarRoom(now, { win: 200, view: () => { sky(1); for (let n = 0; n < 40; n++) one(170 + RND[n] * 60, 120 + RND[n + 40] * 12, BENHADAD, 1.6, 0.9 * (1 - ramp(s, 2, 6)), now); } }); haze(318, 214, 90, 60, ramp(s, 4, 7), '255,110,80'); asa(318, 214, 14, now); const t = ramp(s, 0, 2.4); han(lerp(-20, 108, t), 230, 12.5, now); words(120, 222, 300, 208, HANANI, now, ramp(s, 2.2, 3.2), 26, 34); mob([[352, 246], [376, 232], [282, 254]], now, { r: 5.6 });
    },
    before({ now, s }) {
      S.cedarRoom(now, {}); han(66, 232, 11.5, now); asa(346, 226, 12, now, 0.8); vision(206, 104, 170, 84, ramp(s, 0.4, 2), () => { g.fillStyle = '#26304c'; g.fillRect(20, 108, 380, 100); const k = ramp(s, 2.6, 6.6); above(120, k, now, 0); for (let n = 0; n < 120; n++) { const x = 176 + RND[n + 200] * 170, y = 66 + RND[n + 300] * 104; if (RND[n + 400] < 0.55 && k > RND[n + 460]) { ell(x, y + 6, 2.6, 2.6); ink(CUSH, 0.6, 1); } else one(x + 60 * k * RND[n + 500], y, CUSH, 3.6, 1 - 0.3 * k, now); } mob(pts(9, 100, 144, 30, 14, 5), now, { r: 4.2 }); king(100, 124, 8, now, ASA); }); // 从前那一次
    },
    watch({ now, s }) {
      sky(1); land(124); green(126, '#1f2c44'); const t = ramp(s, 0, 7), x = lerp(-60, 340, t), y = 196 + Math.sin(t * 7) * 26; const T = [[40, 168], [118, 216], [190, 160], [262, 226], [322, 178], [70, 248], [370, 246], [196, 252]]; haze(x, y, 150, 74, 1); haze(x, y, 80, 40, 0.8, '255,240,200'); S.motes(x, -20, 4, 230, 1.35, 1.8, now, 0.9, { n: 30, flow: 0.1 }); T.forEach(([a, b], n) => { const near = cl(1.25 - Math.hypot(a - x, (b - y) * 1.6) / 96), pass = cl((t - (a + 60) / 400) * 9), whole = n % 3 === 0; S.house(a, b, 0.4, now, { lit: Math.max(0.25, near, whole ? pass : 0) }); one(a + 26, b + 6, whole ? '255,232,170' : LAMP, whole ? 5 + 2.4 * pass : 4.6, whole ? 1 : 0.6, now); if (whole) haze(a + 26, b + 4, 34, 26, pass); }); // 一片光走过全地，停在心完全的人身上
    },
    prison({ now, s }) {
      g.fillStyle = '#20263c'; g.fillRect(L, -400, R - L, 1100); ashlar(L, R, 222, 14, 16, 5, 2.4); g.fillStyle = 'rgba(12,16,32,0.4)'; g.fillRect(L, -400, R - L, 622); g.fillStyle = '#171b2e'; g.fillRect(L, 222, R - L, 500); seg(L, 222, R, 222, STONE, 1, 1.3); box(78, 118, 104, 104, '#0a0e1c', STONE, 1, 1.6); const t = ramp(s, 0.2, 2.6), d = ramp(s, 2.8, 4.4); han(lerp(250, 130, t), 200, 11, now, 1 - 0.35 * d); if (d > 0) { for (let n = 0; n < 5; n++) { const x = 78 + n * 24 * d; box(x, 118, 8, 104, '#6a4a2e', WOOD, 1, 1.2); } for (const y of [138, 196]) box(78, y, 104 * d, 7, '#6a4a2e', WOOD, 1, 1.2); } S.lamp(238, 146, now, 1, 1.3); haze(300, 226, 110, 80, ramp(s, 1, 4), '255,110,80'); asa(300, 226, 14, now); const u = ramp(s, 4.6, 7); for (let n = 0; n < 8; n++) one(lerp(330, 340, u) + RND[n + 15] * 54, lerp(218, 246, u) + RND[n + 35] * 24, LAMP, 5, 1 - 0.55 * u, now);
    },
    feet({ now, s }) {
      S.courtyard(now, { y: 172, k: 0.95, lit: 0.8, dayK: 0.2 }); const t = ramp(s, 0.2, 4.6), P = (q) => [lerp(8, 268, q), 244 - Math.sin(q * 3) * 8]; for (let n = 0; n < 11; n++) { const q = n / 11, [x, y] = P(q); if (t < q) break; const w = lerp(1, 0.25, q); ell(x, y + (n % 2 ? 6 : -6) + 12, 6.4 * lerp(1, 0.7, q), 3); fill(`rgba(${ASA},${w})`); if (n > 5) { seg(x - 9, y + (n % 2 ? 6 : -6) + 12, x - 20, y + (n % 2 ? 6 : -6) + 13, ASA, 0.4, 2); } } const [x, y] = P(t), sink = ramp(s, 4.6, 6.6); at(x + 22, y + 26, lerp(0.05, 0.34, sink), () => { for (const [c, w] of [['236,190,130', 5], ['120,80,50', 3]]) { seg(0, 0, 0, -44, c, 1, w); seg(-6, -44, 6, -44, c, 1, w); } }); asa(x, y + 6 * sink, 13, now, 1 - 0.3 * sink); S.seat(338, 262, 1.1); for (const [a, b] of [[300, 224], [322, 214], [240, 214]]) one(lerp(a, a - 16 * sink, 1), b, LAMP, 6, 1, now); // 脚印越走越浅，拖着，停住了
    },
    doctors({ now, s }) {
      S.cedarRoom(now, { win: 66, view: () => { sky(1); solTemple(66, 152, 0.4, now, 0.9); } }); S.seat(206, 252, 1.4); asa(206, 196, 13, now, 0.75); for (let n = 0; n < 4; n++) { const q = ramp(s, 0.2 + n * 0.8, 2.2 + n * 0.8), e = n % 2 ? 1 : -1, x1 = 206 + e * (74 + (n > 1 ? 48 : 0)), x = lerp(206 + e * 280, x1, q); who(x, 226 + (n > 1 ? 14 : 0), 8.5, now, DOCTOR); if (n === 0) S.bowl(x + 24, 256, 1, 1); else if (n === 1) jar(x - 22, 256, 30, 1); else if (n === 2) at(x + 20, 266, 0, () => { for (const r of [-0.4, 0, 0.4]) { at(0, 0, r, () => { seg(0, 0, 0, -22, '150,206,166', 1, 1.6); for (const v of [-9, -15, -21]) { ell(3, v, 3.4, 1.7, -0.5); fill('rgba(150,206,166,1)'); ell(-3, v - 2, 3.4, 1.7, 0.5); fill('rgba(150,206,166,1)'); } }); } }); else S.flask(x - 22, 264, 0.9); } haze(66, 130, 50, 40, 0.5);
    },
    bed({ now, s }) {
      const k = ramp(s, 4.4, 6.4); g.fillStyle = '#231f30'; g.fillRect(L, -400, R - L, 1100); S.rock([[-500, 232], [-440, 96], [-200, 50], [40, 26], [220, 30], [420, 60], [700, 90], [860, 232]], { n: 22, c: '#2b2840' }); g.fillStyle = '#191626'; g.fillRect(L, 222, R - L, 500); seg(L, 222, R, 222, STONE, 0.9, 1.3); S.lamp(66, 160, now, 1 - k, 1.7); box(46, 168, 40, 6, '#4a5270', STONE, 1, 1.2); haze(210, 200, 190, 90, 0.5 * (1 - k)); for (const e of [116, 316]) box(e, 212, 10, 44, '#5c4028', WOOD, 1, 1.4); box(104, 204, 234, 11, '#7a5638', '240,200,150', 1, 1.6); path([[104, 214], [338, 214], [338, 236], [300, 239], [250, 235], [200, 239], [150, 235], [104, 238]]); g.closePath(); fill('#c9c2b4'); ink('255,250,236', 1, 1.2); for (let n = 0; n < 11; n++) seg(122 + n * 20, 218, 121 + n * 20, 234, '130,120,112', 0.6, 1); S.crown(221, 262, 1.7, 0.95); const C = ['#b0703e', '#8c4a34', '#c9a24a', '#7a5a3a', '#6a7a4a', '#a0503e']; for (let n = 0; n < 13; n++) { const q = ramp(s, 0.2 + n * 0.26, 1.2 + n * 0.26), r = n > 8 ? 1 : 0, x = r ? 142 + (n - 9) * 50 : 122 + n * 25, y = r ? 187 : 204, h = (18 + RND[n + 5] * 8) * q; if (q <= 0) continue; path([[x - 18, y], [x - 9, y - h * 0.62], [x - 2, y - h], [x + 5, y - h * 0.86], [x + 12, y - h * 0.4], [x + 18, y]]); g.closePath(); fill(C[n % 6]); ink('255,226,176', 0.95, 1.1); for (let m = 0; m < 6; m++) { ell(x - 9 + RND[n * 6 + m] * 18, y - 3 - RND[n * 6 + m + 90] * h * 0.4, 1, 1); fill('rgba(255,236,200,0.8)'); } } for (const [x, h] of [[356, 34], [380, 28], [92, 26]]) jar(x, 256, h, 1); smoke(66, 150, 60, now, k, 0.8); veil(0.3 * k); // 床是空的，堆满香料；灯灭了
    },
    pyre({ now, s }) {
      sky(1); land(150); jeru(330, 182, 0.56, now, { lit: 0.6 }); const f = ramp(s, 0.4, 4.6); haze(170, 170, 230, 170, f, '255,170,90'); for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - r; n++) beam(170 + (n - (4 - r) / 2) * 30, 238 - r * 9, 40, (n % 2 ? 0.05 : -0.05)); for (const [x, k, d] of [[136, 1.9, 0], [204, 1.9, 0.3], [170, 3.2, 0.1]]) fire(x, 214, k * lerp(0.1, 1, f), now + d, f); smoke(170, 116, 150, now, f, 2.4); S.motes(170, 170, 20, 190, -2.1, -1.04, now, f, { n: 40, c: '255,190,110', k: 1.3, flow: 0.12 }); for (let n = 0; n < 46; n++) { const e = n % 2 ? 1 : -1, x = 170 + e * (80 + RND[n] * 170), y = 230 + RND[n + 50] * 40; one(x, y, LAMP, 5, 1, now); } for (let n = 0; n < 9; n++) one(112 + n * 15, 262 + (n % 2) * 6, LAMP, 5, 1, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
