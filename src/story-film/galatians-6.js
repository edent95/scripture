// 《加拉太书》第 6 章的画面：挽回跌倒的人、互相担重担；种什么收什么；保罗亲手写的大字；只夸十字架；身上的烙印；信送到了。
// 光色照第 1 章：保罗 橙，众人 蓝白，基督与上帝给的 金，搅扰的人 红；代笔的人 陶土色。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { cursive, bigHand } from './1corinthians-1.js';
import { CLAY, FAIR, PAUL, RED, WARM, galProps } from './legacy/galatians-1.js';

const SCRIBE = '214,156,112';
export const BEATS = [
  { at: '温柔的灵把这人挽回过来', set: 'pit', dur: 8, p: {} },
  { at: '互相担当重担', set: 'load', dur: 8, p: {} },
  { at: '自以为了不起', set: 'puff', dur: 7.5, p: {} },
  { at: '各人要担自己的担子', set: 'own', dur: 7.5, p: {} },
  { at: '把一切好东西和教导他的人分享', set: 'share', dur: 7.5, p: {} },
  { at: '人种的是什么', set: 'sow', dur: 8.5, p: {} },
  { at: '要从灵收永生', set: 'reap', dur: 8.5, p: {} },
  { at: '到了时候就有收成', set: 'season', dur: 9, p: {} },
  { at: '要向所有的人行善', set: 'good', dur: 8, p: {} },
  { at: '我亲手给你们写的字有多大', set: 'big', dur: 8, p: {} },
  { at: '在肉体上图个体面', set: 'show', dur: 7.5, p: {} },
  { at: '拿你们的肉体夸口', set: 'count', dur: 8, p: {} },
  { at: '只夸我们的主耶稣基督的十字架', set: 'boast', dur: 8, p: {} },
  { at: '要紧的是新的创造', set: 'fresh', dur: 8.5, p: {} },
  { at: '照这个准则行事', set: 'peace', dur: 8, p: {} },
  { at: '耶稣的烙印', set: 'scars', dur: 8, p: {} },
  { at: '与你们的灵同在', set: 'read', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K = galProps(K0), { J, me, one, both, far, step, trail, smog, cloth, hamlet, desk, g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, bowl, table, glory, rays, road, flow, tileHouse, house, door, cross, rock, sack, wheat, basket, chain, rolled = J.rolled, letter, papyrus, palm } = K;
  /** 一捆柴，中间在 (x, y) */
  const wood = (x, y, z, rot = 0) => at(x, y, rot, () => { g.scale(z, z); for (let n = 0; n < 7; n++) { const v = [6, 6, 6, 0, 0, -6, -6][n], u = [-3, 2, 5, -2, 3, 1, -4][n]; seg(-20 + u, v, 20 + u, v + (n % 3) - 1, CLAY, 1, 5); seg(-19 + u, v, 19 + u, v + (n % 3) - 1, '92,62,40', 1, 3); } for (const e of [-9, 10]) seg(e, -9, e, 9, FAIR, 0.95, 1.8); });
  const field = (y) => { g.fillStyle = '#33271f'; g.fillRect(L, y, R - L, 400); for (let n = 0; n < 9; n++) seg(L, y + n * n * 1.7 + n * 3, R, y + n * n * 1.7 + n * 3, CLAY, n ? 0.35 : 0.8, 1.2); };
  const thorn = (x, y, h) => { if (h < 1) return; for (const [e, z] of [[-0.35, 0.8], [0.05, 1], [0.4, 0.75]]) { const X = x + e * h * 0.8, Y = y - h * z; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 4, y - h * 0.5, X, Y); ink('150,120,140', 1, 1.7); for (let n = 1; n < 5; n++) { const t = n / 5, a = lerp(x, X, t * t * 0.6 + t * 0.4), b = lerp(y, Y, t), d = n % 2 ? 1 : -1; seg(a, b, a + d * h * 0.13, b - h * 0.07, '190,150,170', 1, 1.2); } } };
  return {
    pit({ s, now }) {
      const H = 214, k = ramp(s, 1.6, 5.4), q = ramp(s, 4.6, 6.8); scene(H, 1, 0.6); const y0 = 262; poly([[128, H], [142, 238], [136, 270], [150, 288], [250, 288], [262, 268], [256, 240], [272, H]], '#070914', PALE, 1, 1.6); [[150, 236], [250, 246], [148, 262]].forEach(([x, y]) => seg(x, y, x + 9, y + 4, PALE, 0.4, 1)); [[70, 206], [100, 212], [300, 212], [332, 206]].forEach(([x, y], n) => { const a = ramp(s, 0.2, 1.6); both(lerp(x, x < 200 ? x + 20 : x - 20, a), y - 6 + 0, 7, 1); if (k < 1) flow((t) => [lerp(x < 200 ? x + 20 : x - 20, 200, t), lerp(y - 8, lerp(y0, 196, k), t) + Math.sin(Math.PI * t) * 14], now, { n: 6, k: a, sp: 0.35, ph: n * 0.2 }); }); // 有一个掉进坑里；大家围到坑边，轻轻把他托上来，光又亮了
      const v = ramp(s, 5, 6.6), x = lerp(200, 288, v), y = lerp(lerp(y0, 192, k), 232, v); both(x, y - Math.sin(now * 2) * 2 * (1 - k), 7, q, lerp(0.4, 1, k));
    },
    load({ s, now }) {
      const H = 214, k = ramp(s, 1.4, 3.4), m = cl((s - 3) / 5); scene(H, 1, 0.7); road((t) => [lerp(L, R, t), 250], () => 15, { n: 56 }); const X = lerp(lerp(110, 124, cl(s / 2)), 262, ease(m)), Y = lerp(236, 206, k); at(X, Y, -0.05 * (1 - k), () => { poly([[-64, 12], [-68, -8], [-46, -30], [-6, -36], [34, -32], [62, -12], [66, 12]], '#33406a', LAMP, 1, 1.8); path([[-46, -30], [-30, -8], [-38, 12]]); ink(PALE, 0.45, 1.1); path([[34, -32], [22, -12], [34, 10]]); ink(PALE, 0.45, 1.1); }); // 一块大石头，一个人压得快灭了；旁边的人过来一起扛，大家就走得动了
      [[-4, 0], [-48, -160], [46, 190], [-26, -210], [24, 230]].forEach(([d, e], n) => { const q = n ? ramp(s, 0.8 + n * 0.25, 2.2 + n * 0.3) : 1, x = X + d + e * (1 - q), y = 236 + (n % 2) * 6; both(x, y - step(now + n, m > 0 && m < 1), 7, n ? 1 : k, n ? 1 : lerp(0.4, 1, k)); }); trail((t) => [lerp(110, 262, t), 246], m, GOLD, 20, 0.5);
    },
    puff({ s, now }) {
      const H = 232, k = ramp(s, 0.2, 2.8), b = ramp(s, 4.4, 5.4); scene(H, 0.9, 0.5); const h = 118 * k * (1 - b); for (let n = 0; n < 6; n++) { const w = 74 - n * 8, y = H - (n * h) / 6; if (h > 2) box(200 - w, y - h / 6, w * 2, h / 6 + 1, '#2c3965', LAMP, 1 - b, 1.3); } if (b > 0) for (let n = 0; n < 14; n++) { const a = n * 1.7; ell(200 + Math.cos(a) * 110 * b * (0.4 + (n % 4) * 0.2), H - 60 * (1 - b) * (n % 3) - 2, 16 * (1 - b) + 4, 6 * (1 - b) + 2); fill(`rgba(150,156,186,${0.5 * (1 - b) + 0.12})`); } // 自己把台子越垒越高，站上去不可一世；台子里头是空的，一塌下来，他还是原来那么小一点
      const y = lerp(H - 6, H - 8 - h, 1); haze(214, y, 90 * k * (1 - b), 0.8 * k, '255,240,220'); light(214, y, lerp(5, 5, k), LAMP, 1); rays(214, y, 11, 46 * k * (1 - b) + 11, now, k * (1 - b), LAMP, 26); [[60, 246], [96, 254], [310, 254], [344, 246]].forEach(([x, Y]) => light(x, Y, 6.6, LAMP, 1));
    },
    own({ s, now }) {
      const H = 210, k = cl(s / 7); scene(H, 1, 0.8); road((t) => [lerp(L, R, t), 246], () => 17, { n: 56 }); haze(396, 180, 120, 0.7 * k); [[0, 0.7], [84, 0.95], [172, 0.6], [262, 0.82]].forEach(([d, z], n) => { const x = lerp(-150, 58, k) + d, y = 244 - step(now + n, k < 1); wood(x + 25 * z + 5, y - 2, z); both(x, y, 7.4, ramp(s, 3 + n * 0.5, 5 + n * 0.5)); }); // 各人背着自己的那一捆柴，大小不一样，各走各的步子
    },
    share({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 3); g.fillStyle = '#1d1826'; g.fillRect(L, -400, R - L, 900); lamp(96, 104, 1, now); box(64, 106, 64, 5, '#5a4030', CLAY, 1, 1); g.fillStyle = '#2b2230'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, CLAY, 0.8, 1.4); haze(200, 180, 170, 0.45, '244,176,96'); one(80, 206, 9, WARM, 1, 0.5); K.scroll(128, 176, 54, 40, 1, 1); table(216, 214, 120, 30); [[330, 196], [364, 212], [324, 236], [366, 248], [294, 252]].forEach(([x, y], n) => { flow((t) => [lerp(154, x - 8, t), lerp(176, y - 4, t) - Math.sin(Math.PI * t) * 24], now, { n: 4, k: 1 - ramp(s, 3, 5), sp: 0.25, ph: n * 0.2, r: 1.6 }); both(x, y, 7, ramp(s, 0.6 + n * 0.3, 2.4 + n * 0.3)); }); // 有人把书卷上的话讲给他们听；他们把饼、果子、一罐油端到桌上，和他一起享用
      const q = (n) => ramp(s, 2.6 + n * 0.6, 4.2 + n * 0.6); [[176, 0], [200, 1]].forEach(([x, n]) => loaf(lerp(340, x, q(n)), lerp(230, 213, q(n)) - Math.sin(Math.PI * q(n)) * 26, 1.5 * Math.min(1, q(n) * 4 + 0.01))); if (q(2) > 0) jar(lerp(340, 228, q(2)), lerp(230, 213, q(2)) - Math.sin(Math.PI * q(2)) * 26, 32, 1); if (q(3) > 0) bowl(lerp(340, 258, q(3)), lerp(230, 213, q(3)) - Math.sin(Math.PI * q(3)) * 26, 13, '184,120,60', 1); k;
    },
    sow({ s, now }) {
      const H = 214, a = cl(s / 3), k = ramp(s, 3, 7.4); sky(0.9); dawn(0.3 * k); hills(H, L, R, 0.7); field(H); seg(200, H, 200, 290, FAIR, 0.5, 2); const X = lerp(-10, 400, a); for (let n = 0; n < 14; n++) { const x = 16 + n * 28, left = x < 200, d = cl((X - x) / 24); if (d > 0 && k < 0.5) { const y = lerp(222, 246 + (n % 3) * 8, d); ell(x, y, left ? 3.4 : 2.6, left ? 2.6 : 3.8); fill(left ? '#7a5a72' : '#e0b860'); if (left) for (const e of [-1, 0, 1]) seg(x, y, x + e * 4, y - 5, '190,150,170', 1, 1); } if (left) thorn(x, 250 + (n % 3) * 9, 46 * k); else { wheat(x, 250 + (n % 3) * 9, 6 + 50 * k, now, k > 0 ? 1 : 0, '244,206,120'); wheat(x + 12, 246 + (n % 2) * 9, 6 + 44 * k, now, k > 0 ? 1 : 0, '244,206,120'); } } for (let n = 0; n < 16; n++) { if (n < 8) thorn(-34 - n * 48, 252, 44 * k); else for (const e of [0, 16, 32]) wheat(424 + (n - 8) * 50 + e, 252, 6 + 48 * k, now, k > 0 ? 1 : 0, '244,206,120'); } // 同一块田，左边撒下带刺的籽，右边撒下麦粒；长出来的，左边是荆棘，右边是麦子
      if (a < 1) { light(X, 210 - step(now), 8, LAMP, 1); for (let n = 0; n < 5; n++) { const t = (now * 1.6 + n / 5) % 1; ell(X + 8 + t * 14, 212 + t * 30, 1.8, 1.8); fill(X < 190 ? '#a888a0' : '#f0cc78'); } } haze(300, 200, 130, 0.5 * k);
    },
    reap({ s, now }) {
      const H = 210, k = ramp(s, 0.6, 5), q = ramp(s, 3, 7); sky(0.9); dawn(0.4 * q); hills(H, L, R, 0.7); field(H); haze(312, 180, 180, 0.95 * q); rays(312, 150, 26, 60, now, q); if (q > 0) glory(312, 150, 13, now, q); for (let n = 0; n < 9; n++) { const x = 14 + n * 21, f = k * (0.8 + (n % 3) * 0.1); at(x, 252 + (n % 3) * 8, (n % 2 ? 1 : -1) * 1.35 * f, () => { g.globalAlpha *= 1 - 0.35 * k; wheat(0, 0, 44, now * (1 - k), 1, k > 0.5 ? '116,104,112' : '214,190,120'); g.globalAlpha /= 1 - 0.35 * k; }); } smog(100, 232, 90, now, 0.9 * k, '74,78,70'); one(100, 226, 7.4, LAMP, 1 - 0.65 * k); // 左边收回来的全烂了，倒在地里；右边的麦田越长越高，一直连到天边的光里
      for (let n = 0; n < 11; n++) for (let r = 0; r < 2; r++) wheat(216 + n * 19 + r * 9, 250 + r * 14, lerp(22, 66, q), now, 1, '255,220,136'); for (let n = 0; n < 24; n++) wheat(430 + n * 17, 254 + (n % 2) * 12, lerp(22, 60, q), now, 1, '255,220,136'); both(306, 256, 8, q);
    },
    season({ s, now }) {
      const H = 214, t = cl(s / 8), k = ramp(s, 1, 7.4), day = (t * 3) % 1, up = t >= 1 ? 0.9 : Math.sin(Math.PI * day); sky(1 - 0.6 * up); dawn(0.4 * up); { const d = t >= 1 ? 0.62 : day, x = lerp(-10, 410, d), y = 150 - Math.sin(Math.PI * d) * 110; haze(x, y, 80, 0.6 * up); light(x, y, 12, GOLD, cl(up * 3)); } hills(H, L, R, 0.7); field(H); if (t > 0.3 && t < 0.62) for (let n = 0; n < 60; n++) { const u = (now * 1.2 + n * 0.17) % 1, x = L + (n * 97) % (R - L); seg(x, lerp(-20, 240, u), x - 3, lerp(-20, 240, u) + 12, '170,204,246', 0.6, 1.2); } for (let n = -10; n < 21; n++) for (let r = 0; r < 2; r++) wheat(n * 40 + 14 + r * 19, 244 + r * 20, 3 + 52 * k, now, 1, k > 0.75 ? '255,216,128' : '150,196,128'); // 天亮天黑，下过雨又放晴；他天天提着水来，没有停过，到了时候，满田都黄了
      const x = 200 + Math.sin(s * 1.3) * 120, e = Math.cos(s * 1.3) > 0 ? 1 : -1; both(x, 262 - step(now), 8, k); jar(x + e * 18, 274, 24, 1); if (t < 0.8) for (let n = 0; n < 4; n++) { const u = (now * 1.5 + n / 4) % 1; ell(x + e * (26 + u * 8), 256 + u * 16, 1.6, 2.2); fill('rgba(180,214,255,0.95)'); }
    },
    good({ s, now }) {
      const H = 206; scene(H, 1, 0.8); const D = [[200, 0.4], [104, 2.2], [296, 2.2], [16, 3.8], [384, 3.8], [-90, 5], [490, 5], [-190, 5.8], [590, 5.8], [-290, 6.4], [690, 6.4]]; D.forEach(([x, t], n) => { const q = ramp(s, t, t + 1.2); (n % 2 ? house : tileHouse)(x, H, n ? 70 : 84, n ? 52 : 64, 0.05 + 0.95 * q); haze(x, H - 18, 70, 0.7 * q); if (n) { const u = ramp(s, t - 1.4, t + 0.6), X = lerp(200, x, u); if (u > 0) { loaf(X + 11, 256, 1.3); both(X, 246 - step(now + n, u < 1) + (n % 3) * 3, 6.4, 1); } } both(x + 26, H + 12, 5.8, q); }); both(186, 240, 7, 1); both(214, 240, 7, 1); // 从信的这一家开始，再往两边，一家一家送过去，整条街都亮了
    },
    big({ s, now, half }) {
      const k = cl(s / 2.4), h = ramp(s, 2.6, 3.8), q = cl((s - 3.8) / 3.4); desk(now, half, { write: 0, pen: 0, win: null, at: [200, 132], w: 226, h: 118, cols: 1 }); for (let r = 0; r < 4; r++) if (k * 4 > r) { g.beginPath(); cursive(g, 105, 88 + r * 9, 188 * cl(k * 4 - r), 80 + r, 1.35); ink(FAIR, 0.85, 1); } if (q > 0) bigHand(K, 114, 154, 172, { q, amp: 13, w: 3.6, m: 2 }); // 上半页是代笔的人写的小字；保罗接过笔，一笔一画写下大大的字
      const wx = lerp(106, 292, k), px = h < 1 ? lerp(wx, 112, h) : 112 + q * 180, py = h < 1 ? lerp(114, 158, h) : 156 + Math.sin(now * 7) * 6 * (q < 1); seg(px, py, px + 20, py - 24, CLAY, 1, 3); seg(px, py, px + 4, py - 5, FAIR, 1, 2); one(lerp(wx + 28, 372, h), lerp(96, 210, h), 8.4, SCRIBE, 1, 0.5); me(lerp(30, px + 32, h), lerp(214, py - 28, h), 10.4, now);
    },
    show({ s, now }) {
      const H = 218, k = ramp(s, 0.4, 3.2); scene(H, 0.9, 0.6); cross(318, H, 108, { lit: 0.6, now }); for (const x of [-120, -30, 60, 150]) box(x, 100, 14, H - 98, '#2f3a62', LAMP, 1, 1.3); box(-140, 86, 326, 15, '#36467c', LAMP, 1, 1.4); table(106, 206, 78, 20); cloth(106, 203, 1); haze(106, 180, 80, 0.5, '255,240,220'); // 他们把割礼的小刀和布摆在门廊前给人看；背后的十字架，拿一幅布帘挡起来，怕惹上麻烦
      const w = 124 * k; if (w > 1) { seg(250, 90, 386, 90, CLAY, 1, 3.2); for (const x of [250, 386]) seg(x, 90, x, H + 4, CLAY, 1, 3); poly([[254, 92], [254 + w, 92], [254 + w, 208], [254 + w * 0.8, 212], [254 + w * 0.5, 207], [254 + w * 0.25, 212], [254, 208]], '#4a2c38', RED, 1, 1.4); for (let n = 1; n < 8; n++) seg(254 + (w * n) / 8, 92, 254 + (w * n) / 8 + 2, 208, RED, 0.35, 1.2); } [[lerp(268, 236, 0) + w, 226], [216, 230], [190, 246]].forEach(([x, y]) => one(Math.min(x, 392), y, 7.6, RED, 1, 0.55)); [[30, 246], [64, 254], [100, 246], [136, 256]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 1));
    },
    count({ s, now }) {
      const H = 224, k = cl(s / 5.4), q = ramp(s, 4.6, 6.8); scene(H, 0.9, 0.5); poly([[34, H], [38, 104], [82, 98], [158, 103], [166, 150], [162, H]], '#2f3a62', LAMP, 1, 1.8); for (let n = 0; n < Math.floor(k * 20 + 0.01); n++) { const x = 54 + (n % 7) * 14 + Math.sin(n * 5) * 1.6, y = 116 + Math.floor(n / 7) * 32; seg(x, y, x + 1 + Math.sin(n * 3) * 1.5, y + 20, '255,150,130', 1, 2.4); } one(182, 170, 8.6, RED, 1, 0.6); [[36, 246], [66, 256], [98, 246], [130, 256], [160, 246]].forEach(([x, y]) => light(x, y, 6.2, LAMP, 0.9)); // 又多一个，就在石板上多划一道；自己手里那卷律法，却早就破了好些洞
      papyrus(296, 160, 132, 92, { write: 1, cols: 2 }); [[262, 142, 13], [318, 176, 16], [336, 132, 10], [276, 186, 11]].forEach(([x, y, r], n) => { const u = ramp(q, n * 0.12, 0.6 + n * 0.12); if (u <= 0) return; g.beginPath(); for (let m = 0; m <= 16; m++) { const a = ((m % 16) / 16) * TAU, d = r * u * (0.92 + 0.13 * Math.sin((m % 16) * 1.9 + n)); const X = x + Math.cos(a) * d * 1.2, Y = y + Math.sin(a) * d; m ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.closePath(); fill('#101a38'); ink(FAIR, 0.9, 1.2); }); haze(296, 160, 90, 0.5 * q, RED); one(240, 236, 7.4, RED, 1, 0.5); one(350, 236, 7.4, RED, 1, 0.5);
    },
    boast({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 5); scene(H, 1, 0.5); fade(1 - 0.72 * k, () => { for (const [x, w, h] of [[-66, 176, 26], [-66, 144, 50]]) box(330 + 66 + x - w / 2, H - 2 - h, w, 26, '#4a3a5a', GOLD, 1, 1.5); K.temple(330, H - 52, 104, 78, 1, GOLD); K.temple(470, H - 2, 90, 64, 1, GOLD); K.temple(590, H - 2, 90, 64, 1, GOLD); haze(330, 170, 120, 0.8 * (1 - k)); }); cross(110, H - 2, 168, { lit: 0.25 + 0.75 * k, now }); haze(110, 110, lerp(60, 200, k), 0.9 * k); const x = lerp(236, 158, ramp(s, 0.4, 3)); me(x, 240 - step(now, s < 3), 10, now); trail((t) => [lerp(236, 158, t), 242], ramp(s, 0.4, 3), PAUL, 9, 0.6); flow((t) => [lerp(112, x, t), lerp(112, 230, t)], now, { n: 9, k, sp: 0.24 }); // 那边金碧辉煌的城，在他眼里渐渐灰掉了；他只站在十字架这一边
    },
    fresh({ s, now }) {
      const H = 216, k = ramp(s, 1.4, 6.6), a = ramp(s, 0, 2); sky(1 - 0.7 * k); dawn(0.95 * k); haze(200, 206, lerp(20, 260, k), 0.9 * k); rays(200, H, 54, 120, now, k, GOLD, 40); hills(H - 4, L, R, 1); g.fillStyle = k > 0.5 ? '#26382f' : '#1e2736'; g.fillRect(L, H - 4, R - L, 300); seg(L, H - 4, R, H - 4, PALE, 0.7, 1.3); fade(1 - ramp(s, 1, 3), () => { table(100, 214, 84, 30); cloth(100, 211, 0.8); table(300, 214, 84, 30); }); for (let n = 0; n < 74; n++) { const x = L + (n * 173) % (R - L), y = 226 + (n * 37) % 60, d = Math.abs(x - 200) / 620, u = ramp(k, d * 0.7, d * 0.7 + 0.3), h = (12 + (n % 5) * 5) * u; if (h < 1) continue; const sw = Math.sin(now * 1.3 + n) * 1.6; seg(x, y, x + sw, y - h, '150,206,130', 1, 1.8); K.leaf(x + sw * 0.5, y - h * 0.5, -0.5, 0.55 * u, '150,206,130', 1); K.leaf(x + sw * 0.5, y - h * 0.4, Math.PI + 0.5, 0.55 * u, '150,206,130', 1); if (n % 2) for (let m = 0; m < 5; m++) { const c = (m / 5) * TAU; ell(x + sw + Math.cos(c) * 3.4 * u, y - h + Math.sin(c) * 3.4 * u, 2.4 * u, 2.4 * u); fill(['#f0c8d8', '#f6e0a0', '#c8d8ff'][n % 3]); } } a; // 有没有那个记号，都淡下去不算数了；天亮起来，整片地冒出新芽，开了花
      [[60, 256], [104, 246], [150, 260], [246, 260], [296, 246], [340, 256]].forEach(([x, y], n) => both(x, y, 7, ramp(s, 2.6 + n * 0.4, 4.6 + n * 0.4)));
    },
    peace({ s, now }) {
      const H = 190, k = cl(s / 7); sky(0.8); dawn(0.45); hills(H, L, R, 0.9); ground(H); const f = (t) => [lerp(-20, 372, t), 238]; road((t) => [lerp(L, R, t), 238], () => 21, { n: 50 }); const X = f(k)[0]; seg(L, 206, Math.min(R, X + 34), 206, GOLD, 1, 2); for (let n = -3; n < 7; n++) { const e = n * 130 - 10; if (e < X + 34) { poly([[e - 4, 188], [e + 4, 186], [e + 3, 214], [e, 220], [e - 3, 214]], '#6a4a30', CLAY, 1, 1.4); for (const v of [203, 206, 209]) seg(e - 5, v, e + 5, v, GOLD, 1, 1.6); } } for (let n = 0; n < 60; n++) { const t = (now * 0.16 + n * 0.137) % 1, x = L + (n * 211) % (R - L); ell(x, lerp(-30, 236, t), 1.6, 2.6); fill(`rgba(255,226,158,${0.85 * Math.sin(Math.PI * t) * ramp(s, 0.5, 3)})`); } [0, -44, -88, -132, -176].forEach((d, n) => { const x = X + d, y = 238 + (n % 2) * 9; both(x, y - step(now + n, k < 1), 7.4, ramp(s, 1.4 + n * 0.4, 3.4 + n * 0.4)); }); haze(200, 20, 220, 0.6 * ramp(s, 1, 5)); // 一条量得笔直的路，绷着准绳往前伸；照着走的人，金色的露水静静落在他们身上
    },
    scars({ s, now }) {
      const H = 226, k = ramp(s, 0.6, 3), q = ramp(s, 3, 6.4); scene(H, 1, 0.6); [[70, 240], [104, 252], [310, 252], [338, 240], [292, 238]].forEach(([x, y]) => { ell(x, y, 11, 7); fill('#3a4568'); ink(PALE, 1, 1.3); }); chain(20, 252, 76, 264, 3); seg(326, 262, 384, 252, CLAY, 1, 4); seg(322, 258, 380, 268, CLAY, 1, 4); const x = lerp(120, 200, k), y = lerp(222, 172, k), r = lerp(10, 25, k); haze(x, y, lerp(60, 150, k), 0.75, PAUL); light(x, y, r, PAUL, 1); [[-6, 0], [5, 0.2], [15, 0.4]].forEach(([d, w], n) => { const z = r / 25, u = ramp(q, w, w + 0.45), a = [x + (d - 24) * z, y + (26 - n * 3) * z], b = [x + (d + 12) * z, y - (30 - n * 4) * z]; seg(...a, ...b, '110,52,30', k, 6 * z); seg(...a, lerp(a[0], b[0], u), lerp(a[1], b[1], u), '255,240,190', u, 3.4); haze((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 44, 0.5 * u); }); 
    },
    read({ s, now }) {
      const H = 212, k = ramp(s, 0.2, 3), o = ramp(s, 3, 4.6), q = ramp(s, 4.4, 7.6); sky(1 - 0.5 * q); dawn(0.75 * q); hills(H, L, R, 0.9); ground(H); [[-190, 84, 62], [-90, 88, 60], [490, 88, 62], [590, 84, 58]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.3 + 0.7 * q)); box(66, 84, 268, H - 82, '#2a2030', CLAY, 1, 2); poly([[59, 84], [73, 68], [327, 68], [341, 84]], '#5e382c', CLAY, 1, 1.6); for (let n = 1; n < 12; n++) seg(73 + n * 21.17, 68, 59 + n * 23.5, 84, CLAY, 0.45, 1); lamp(110, 122, 0.9, now); box(82, 124, 56, 5, '#5a4030', CLAY, 1, 1); haze(200, 150, 150, 0.4 + 0.5 * q); [[104, 206], [140, 192], [260, 192], [296, 206], [122, 236], [164, 246], [236, 246], [280, 236], [200, 252]].forEach(([x, y], n) => both(x, y, 7, ramp(s, 4.6 + n * 0.25, 6.2 + n * 0.25))); // 信送到加拉太的屋子里，打开来念；念到最后一句，每个人都亮了，外面天也亮了
      const x = lerp(-30, 176, k), y = lerp(246, 208, k); one(x, y - step(now, k < 1), 8, LAMP, 1 - q, 0.4); both(x, y, 8, q, q); if (o < 0.05) letter(x + 24, y - 2, 30, 0.1); else papyrus(228, 140, lerp(20, 124, o), 70, { write: 1, cols: 2 }); flow((t) => [224 + Math.sin(t * 9) * 90 * t, lerp(178, 240, t)], now, { n: 16, k: q, sp: 0.22, r: 1.7 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
