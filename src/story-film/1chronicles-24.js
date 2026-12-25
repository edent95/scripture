// 《历代志上》第 24 章故事版的画面：祭司抽签，分成二十四班。
// 光照第 21–23 章：大卫 = 金，祭司 = 橙（以利亚撒家 = 橙，以他玛家 = 浅黄橙，看得出是两家），撒督 = 白，亚希米勒 = 陶土，书记示玛雅 = 亮蓝白，别的利未人 = 亮蓝白。
//
// ── 第 25–27 章共用 ──  lots(K) = levites(K) 的全部，再加：
//   shard(x, y, k, rot, n, c) 签：一块陶片，上面刻了几道；urn(x, y, k, now) 装签的陶罐，(x, y) 是罐底，罐口在 y - 62k；draw(q, x0, y0, x1, y1) 一块签从罐口出来到落点的路
import { LAMP, cl, lerp, makeFilm, ramp } from './kit.js';
import { RND } from './legacy/1chronicles-21.js';
import { AARON, levites } from './1chronicles-23.js';

export const ITHAMAR = '255,214,120', ZADOK = '244,244,250', AHIM = '214,166,130', CLAY = '236,176,128';

export function lots(K) {
  const { g, at, ell, fill, ink, seg } = K, S = levites(K), { fade, haze, one, shape } = S;
  const shard = (x, y, k = 1, rot = 0, n = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); const j = RND[n + 900] * 4; shape([[-13, -7 - j * 0.4], [-2, -12, 9, -9], [14 + j * 0.5, -3], [11, 8], [0, 11 - j * 0.4, -10, 8], [-15, 2]]); g.closePath(); fill('#a5623c'); ink(CLAY, 1, 1.4); const P = n % 2 ? [[-8, 1, -2, -5], [-1, 6, 6, -3], [8, 3, 9, 4]] : [[-10, -1, -5, -5], [-6, 5, 3, -2], [6, 3, 8, -3]]; /* 只是划痕，不能连成字母 */ for (const [u, v, w, z] of P) seg(u, v, w, z, '40,22,18', 1, 1.6); }));
  const urn = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); haze(0, -34, 70, 50, 0.5, CLAY); ell(0, -62, 21, 6); fill('#140d12'); ink(CLAY, 1, 1.4); shape([[-21, -62], [-20, -54, -28, -46], [-42, -28, -18, -2], [0, 3, 18, -2], [42, -28, 28, -46], [20, -54, 21, -62], [0, -52, -21, -62]]); g.closePath(); fill('#7c4630'); ink(CLAY, 1, 1.7); for (const v of [-40, -35]) { shape([[-33, v], [0, v + 9, 33, v]]); ink(CLAY, 0.6, 1.2); } });
  /** 一块签从罐口 (x0, y0) 到 (x1, y1)，走了 q */
  const draw = (q, x0, y0, x1, y1) => [lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * 38];
  const ith = (x, y, r = 7, now = 0, a = 1) => { haze(x, y, r * 5, r * 4.4, 0.42 * a, ITHAMAR); one(x, y, ITHAMAR, r, a, now); };
  /** 一盏小油灯，lit 点着几成 */
  const wick = (x, y, k, now, lit) => { S.lamp(x, y, now, lit, k); if (lit > 0.05) haze(x, y - 6 * k, 30 * k, 26 * k, 0.7 * lit); };
  return { ...S, draw, ith, shard, urn, wick };
}

export const BEATS = [
  { at: '亚伦有四个儿子', set: 'sons', dur: 7, p: {} },
  { at: '死在父亲的前头', set: 'two', dur: 7.5, p: {} },
  { at: '大卫和撒督、亚希米勒一起', set: 'meet', dur: 7, p: {} },
  { at: '有十六个父家', set: 'sixteen', dur: 8, p: {} },
  { at: '谁先谁后，由抽签来定', set: 'urn', dur: 8, p: {} },
  { at: '书记示玛雅当着王', set: 'scribe', dur: 8, p: {} },
  { at: '第一签落在耶何雅立', set: 'first', dur: 7.5, p: {} },
  { at: '第八签是亚比雅', set: 'all', dur: 9, p: {} },
  { at: '这就是他们当值的次序', set: 'enter', dur: 8.5, p: {} },
  { at: '也一家一家列了出来', set: 'rest', dur: 8, p: {} },
  { at: '抹利的儿子以利亚撒', set: 'still', dur: 7.5, p: {} },
  { at: '他们也照祭司的样子', set: 'equal', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { ell, fill, sky } = K;
  const S = lots(K), { altar, blaze, curve, david, day, dots, draw, haze, holyTent, houseLines, ith, land, lev, mat, one, out, priest, prints, road, room, shard, urn, wick } = S;
  const altarYard = (now) => { sky(1); land(180); holyTent(286, 192, 0.8, now, { lit: 0.7 }); };
  return {
    sons({ now, s }) { altarYard(now); altar(108, 262, 1); blaze(108, 206, 1, now, 1, 90); priest(200, 222, 13, now); for (let n = 0; n < 4; n++) { const q = ramp(s, 0.6 + n * 1.1, 1.8 + n * 1.1), x = 206 + n * 44; (n === 3 ? ith : priest)(x, 264 + (n % 2) * 6, 8.5, now, q); } },
    two({ now, s }) { altarYard(now); const t = ramp(s, 0.6, 2.6), k = ramp(s, 3, 6); altar(108, 262, 1); blaze(108, 206, 1, now, lerp(0.5, 1, k), 90); for (let n = 0; n < 2; n++) { const x = 290 + n * 48, y = 264 - n * 6; priest(x, y, 8.5, now, 1 - t); if (t > 0.2) out(x, y, 8.5, AARON, t); } priest(lerp(224, 172, k), lerp(262, 238, k), lerp(8.5, 11, k), now); ith(lerp(250, 196, k), lerp(268, 264, k), lerp(8.5, 11, k), now); prints((q) => [lerp(238, lerp(238, 190, k), q), 280], k, AARON, 0.9, 0.1); },
    meet({ now, s }) { room(now, {}); const t = ramp(s, 0.2, 2), k = ramp(s, 2.4, 6); mat(200, 244, 130); david(200, 216, 14, now); one(lerp(60, 126, t), 236, ZADOK, 11, 1, now); haze(lerp(60, 126, t), 236, 60, 50, 0.4, ZADOK); one(lerp(340, 274, t), 236, AHIM, 11, 1, now); haze(lerp(340, 274, t), 236, 60, 50, 0.5, AHIM); for (let n = 0; n < 24; n++) { const e = n < 16, i = e ? n : n - 16, x1 = e ? 14 + (i % 6) * 18 + Math.floor(i / 6) * 6 + (RND[n + 80] - 0.5) * 10 : 296 + (i % 4) * 24 + (RND[n + 80] - 0.5) * 11, y1 = 258 + Math.floor(i / (e ? 6 : 4)) * 11 + (RND[n + 110] - 0.5) * 7, x0 = 110 + RND[n] * 180; (e ? priest : ith)(lerp(x0, x1, k), lerp(268 + RND[n + 40] * 16, y1, k), 4.6, now); } dots((q) => [lerp(140, 262, q), 236 + Math.sin(q * Math.PI) * 12], ramp(s, 1.6, 3), ZADOK, 13, 2); },
    sixteen({ now, s }) { sky(1); land(170); const t = ramp(s, 0.4, 6.4); one(40, 200, ZADOK, 10, 1, now); one(364, 200, AHIM, 10, 1, now); for (let n = 0; n < 16; n++) { const q = cl(t * 25 - n), r = Math.floor(n / 6), m = r === 2 ? 4 : 6, x = 126 + ((n - r * 6) - (m - 1) / 2) * 33 + (RND[n] - 0.5) * 9, y = 212 + r * 28 + (RND[n + 20] - 0.5) * 7; wick(x, y, 0.95, now, q); } for (let n = 0; n < 8; n++) { const q = cl(t * 25 - 16 - n), r = Math.floor(n / 3), m = r === 2 ? 2 : 3, x = 312 + ((n - r * 3) - (m - 1) / 2) * 33 + (RND[n + 40] - 0.5) * 9, y = 212 + r * 28 + (RND[n + 60] - 0.5) * 7; wick(x, y, 0.95, now, q); if (q > 0) haze(x, y - 5, 26, 22, 0.6 * q, ITHAMAR); } haze(126, 230, 130, 60, 0.4 * t, AARON); },
    urn({ now, s }) { room(now, {}); const T = (n) => ramp(s, 0.2 + n * 0.42, 1.2 + n * 0.42); urn(200, 262, 1.35, now); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, q = T(n), i = Math.floor(n / 2), x0 = 200 + e * (76 + i * 30), y0 = 262 - (i % 2) * 15; if (q < 0.98) { const [x, y] = draw(q, x0, y0, 200 + e * 5, 176); shard(x, y, 1.05, n * 0.7 + q * 3, n); } } priest(38, 224, 12, now); ith(362, 224, 12, now); const k = ramp(s, 5, 7); if (k > 0) { const [x, y] = draw(k, 200, 176, 200, 116); haze(x, y, 50, 40, 1.1 * k); shard(x, y, lerp(1, 1.9, k), 0.2, 4); } for (const e of [-1, 1]) dots((q) => [200 + e * lerp(148, 40, q), 214 - Math.sin(q * Math.PI) * 14], ramp(s, 0.2, 2.4) * (1 - ramp(s, 3.6, 4.4)), e < 0 ? AARON : ITHAMAR, 12, 2); },
    scribe({ now, s }) { room(now, {}); const t = ramp(s, 0.3, 7); S.scroll(200, 138, 170, 92, t, 1, 2); lev(200, 218, 10, now); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, q = cl(t * 8 - n), i = Math.floor(n / 2), x0 = 200 + e * (64 + i * 34), y0 = 266 - (i % 2) * 12; shard(lerp(x0, 200 + e * 24, Math.sin(q * Math.PI)), lerp(y0, 196, Math.sin(q * Math.PI)), 0.95, n * 0.5, n, q >= 1 ? 0.45 : 1); if (q > 0 && q < 1) haze(lerp(x0, 200 + e * 24, Math.sin(q * Math.PI)), lerp(y0, 196, Math.sin(q * Math.PI)), 30, 26, 1, e < 0 ? AARON : ITHAMAR); } david(56, 178, 11, now); one(34, 214, ZADOK, 7.5, 1, now); one(344, 178, AHIM, 7.5, 1, now); for (const x of [364, 384]) one(x, 200, LAMP, 6, 1, now); },
    first({ now, s }) { sky(1); land(168); holyTent(286, 180, 0.62, now, { lit: 0.8 }); urn(54, 262, 1.15, now); for (let n = 0; n < 3; n++) { const q = ramp(s, 0.3 + n * 1.9, 1.7 + n * 1.9), x1 = 146 + n * 84, y1 = 262; if (q > 0) { const [x, y] = draw(q, 54, 190, x1, y1); haze(x, y, 34, 28, 0.7); shard(x, y, 1.25, lerp(-1.4, 0.1, q), n + 3); const k = ramp(s, 1.6 + n * 1.9, 2.4 + n * 1.9); for (let m = 0; m < 6; m++) (n === 1 ? ith : priest)(x1 - 25 + (m % 3) * 25 + (RND[m + n * 6 + 200] - 0.5) * 13, 212 + Math.floor(m / 3) * 20 + (RND[m + n * 6 + 230] - 0.5) * 12, n === 0 ? 6.4 : 5.4, now, k); for (let m = 0; m <= n; m++) { ell(x1 - n * 5 + m * 10, 284, 2.6, 2.6); fill(`rgba(255,236,190,${k})`); } } } },
    all({ now, s }) { sky(1); land(120); const t = ramp(s, 0.3, 8); houseLines(262, 122, 0.52, { a: 0.8, body: 0.5, lit: 0.4 }); const P = (q) => [200 + Math.sin(q * 8.2 + 0.7) * lerp(168, 62, q), lerp(280, 138, q)]; for (let q = 0; q < 1; q += 0.012) { const [x, y] = P(q); ell(x, y + 5, lerp(12, 5, q), lerp(4, 2, q)); fill('rgba(196,160,120,0.18)'); } for (let n = 23; n >= 0; n--) { const v = n / 23, [x, y] = P(v), on = cl(t * 25 - n), z = lerp(1.25, 0.62, v); if (n === 7 && on > 0) { haze(x, y - 6, 56, 46, 1.2 * on, '255,236,190'); } wick(x, y, n === 7 ? z * 1.4 : z, now, on); } },
    enter({ now, s }) { const u = cl(s / 8.5); sky(1); K.dawn(0.5 + 0.4 * Math.sin(u * 6.28)); land(160); road((q) => [lerp(-200, 210, q), lerp(278, 224, q)], 26, 18, 0.5); road((q) => [lerp(240, 560, q), lerp(226, 290, q)], 18, 26, 0.5); holyTent(222, 206, 1.12, now, { lit: 1 }); const go = [ramp(s, 0.3, 2.6), ramp(s, 4.4, 6.8)], ST = [[-60, 268], [72, 250], [214, 230], [352, 262]]; for (let c = 0; c < 3; c++) { const p = 1 - c + go[0] + go[1], i = Math.min(2, Math.max(0, Math.floor(p))), q = cl(p - i), X = lerp(ST[i][0], ST[i + 1][0], q), Y = lerp(ST[i][1], ST[i + 1][1], q); for (let m = 0; m < 6; m++) (c % 2 ? ith : priest)(X + ((m % 3) - 1) * 21 + (RND[m + c * 6] - 0.5) * 9, Y + (m > 2 ? 16 : 0) + (RND[m + 40] - 0.5) * 6, 6.6, now, p > 2 ? lerp(1, 0.55, p - 2) : 1); } },
    rest({ now, s }) { day(0.3); land(142); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.2 + n * 1.2, 1.6 + n * 1.2), x = [62, 200, 338, 128, 272][n], y = [186, 178, 186, 250, 250][n], c = ['226,236,255', '180,226,214', '206,196,255', '250,220,190', '190,216,255'][n]; S.H.goatTent(x, y, 0.92, now, { lit: lerp(0.1, 0.95, q) }); for (let m = 0; m < 5; m++) { const X = x - 32 + m * 16; one(X, y + 14 + (m % 2) * 7, c, 5, lerp(0.15, 1, q), now); } haze(x, y + 6, 66, 32, 0.5 * q, c); } },
    still({ now, s }) { room(now, {}); S.scroll(200, 112, 250, 78, 1, 1, 5); const t = ramp(s, 0.4, 4.4), k = ramp(s, 4, 6.6); for (let n = 0; n < 5; n++) { const x = 52 + n * 74, none = n === 2; lev(x, 208, 10.5, now); const N = none ? 0 : 3 + (n % 3); for (let m = 0; m < N; m++) { const q = ramp(t, n * 0.12 + m * 0.06, n * 0.12 + m * 0.06 + 0.3); lev(x - (N - 1) * 7 + m * 14, 236 + (m % 2) * 12, 4.8, now, q); } if (none) { dots((q) => [x, lerp(196, 160, q)], k, '255,232,180', 5, 2.4); haze(x, 122, 40, 50, 1.4 * k); haze(x, 208, 60, 46, 0.9 * k); } } },
    equal({ now, s }) { room(now, {}); david(306, 172, 11, now); one(276, 180, ZADOK, 7.5, 1, now); one(336, 180, AHIM, 7.5, 1, now); urn(200, 270, 1.05, now); const t = ramp(s, 0.6, 3), k = ramp(s, 3.2, 6.8); lev(56, 222, 15, now); lev(344, 226, 7, now); for (const e of [-1, 1]) { const [x, y] = draw(t, 200, 206, 200 + e * 104, 250); if (t > 0) { haze(x, y, 40, 34, 0.9); shard(x, y, 1.45, e * 0.1, 5); } } for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, q = ramp(k, n * 0.09, n * 0.09 + 0.3); lev(200 + e * (70 + Math.floor(n / 2) * 34), 282, n % 3 ? 5 : 7, now, q); } haze(56, 222, 90, 70, 0.4 * k); haze(344, 226, 90, 70, 0.6 * k); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
