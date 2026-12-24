// 《士师记》第 20 章故事版的画面：以色列各支派攻打便雅悯。
// 光：以色列人 = 蓝白，便雅悯人 = 陶橙，利未人 = 淡紫，祭司非尼哈 = 淡蓝。耶和华只画从上面来的金光，只在他说话的那几刻出现。
// 打仗只画兵器、烟柱、一批批熄掉的灯；死 = 光灭了，只剩一圈。第 21 章共用：war20(K) 给出便雅悯人、成队的人、临门磐、烧着的城、伯特利的坛和约柜。
import { L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { MUD, STONE, WOOD } from './judges-1.js';
import { late } from './judges-16.js';
import { LEVITE, SCOUNDREL, WIFE } from './judges-19.js';

export const BENJ = '240,152,84', PRIEST = '170,206,250';
const RND = (() => { const r = seeded(2027); return Array.from({ length: 1200 }, () => r()); })();

export function war20(K) {
  const { g, fill, ink, path } = K;
  const S = late(K), { one, out, quad, shape, spear } = S;
  const ben = (x, y, r = 3.9, a = 1) => one(x, y, BENJ, r, a, 0);
  /** 一队人：dead(m) 第 m 个熄了几成；熄了只剩一圈，矛倒在地上 */
  const host = (cx, cy, w, d, n, c, { seed = 0, now = 0, go = 0, arms = 3, h = 25, lean = 0, r = 3.9, dead = () => 0, a = 1 } = {}) => { for (let m = 0; m < n; m++) { const x = cx + (RND[(m * 2 + seed) % 1200] - 0.5) * 2 * w, y = cy + (RND[(m * 2 + 1 + seed) % 1200] - 0.5) * 2 * d, u = dead(m), j = Math.abs(Math.sin(now * 6 + m)) * 2 * go * (1 - u); if (m % arms === 0) spear(x + 5, y + 7 - j, h, 0.95 * a, lerp(lean, (m % 2 ? 1 : -1) * 1.5, u), c === LAMP ? PALE : '236,186,140'); one(x, y - j, c, r, (1 - u) * a, 0); if (u > 0.01) out(x, y, r - 0.2, c, u * 0.8 * a); } };
  /** 临门磐：旷野里一座直立的石崖，崖上有洞；n 洞里亮着几点陶橙的光 */
  const rimmon = (x, y, k, now, n = 0) => K.at(x, y, 0, () => { g.scale(k, k); shape([[-150, 2], [-143, -48], [-124, -70], [-118, -122], [-74, -138], [-52, -150], [-10, -158], [36, -140], [62, -118], [104, -96], [116, -58], [142, -34], [168, 2]]); g.closePath(); fill('#5a4648'); ink('255,216,170', 1, 1.6); for (const p of [[[-98, -96], [-84, -60], [-92, -20]], [[-66, -112], [-58, -72], [-66, -8]], [[-10, -156], [-18, -118], [-8, -86]], [[26, -146], [30, -100], [20, -60]], [[84, -104], [72, -62], [80, -12]], [[-104, -44], [-60, -50]], [[94, -58], [60, -52]], [[-52, -110], [0, -116], [40, -108]]]) { path(p); ink(MUD, 0.5, 1.1); } [[-46, -30, 10, 40], [66, -52, 7, 26], [6, -112, 6, 22]].forEach(([a, b, w, h]) => { quad([[a - w, b + h * 0.6], [a - w * 0.3, b - h * 0.2], [a + w * 0.2, b - h * 0.7], [a + w * 0.5, b], [a + w, b + h * 0.6]], '#120d14', MUD, 0.8, 1.1); }); for (const p of [[[-112, -34], [-60, -38], [-30, -32]], [[-4, -30], [40, -26], [120, -32]], [[-94, -78], [-50, -74], [-10, -80]], [[14, -68], [44, -70], [90, -62]], [[-48, -122], [-10, -118], [30, -124]]]) { path(p); ink('255,216,170', 0.8, 1.6); } for (let m = 0; m < n; m++) { const [a, b] = [[-100, -41], [-86, -43], [-34, -40], [4, -36], [18, -35], [92, -37], [106, -39], [-82, -84], [-24, -85], [20, -75], [34, -77], [84, -71], [-36, -127], [16, -129]][m]; ben(a, b + Math.sin(now + m) * 0.8, 3.6); } });
  /** 伯特利：没有凿过的石头垒的坛，和约柜 */
  const bethel = (now, { fire = 1, sm = 0.8, ark = 1 } = {}) => { S.highland(now, 180, { tops: [104, 120, 96], near: 0 }); S.stoneAltar(128, 226, 0.95, now, { fire, smoke: sm }); if (ark) S.ark(286, 218, 0.72, now, { glow: 0.9 }); };
  return { ...S, ben, bethel, host, rimmon };
}

export const BEATS = [
  { at: '他们像一个人一样，聚集到米斯巴', set: 'gather', dur: 7, p: {} },
  { at: '拿刀的步兵有四十万', set: 'arms', dur: 7, p: {} },
  { at: '那个利未人讲了那一夜', set: 'told', dur: 7.5, p: {} },
  { at: '请在这里给个主意', set: 'counsel', dur: 6.5, p: { up: 0 } },
  { at: '我们谁也不回自己的帐棚', set: 'counsel', dur: 6.5, p: { up: 1 } },
  { at: '每十个人里抽一个去运粮食', set: 'lot', dur: 7.5, p: {} },
  { at: '便雅悯人不肯听', set: 'refuse', dur: 7, p: {} },
  { at: '便雅悯人反而从各城聚集到基比亚', set: 'muster', dur: 7, p: {} },
  { at: '把石头甩到一根头发上', set: 'sling', dur: 6.5, p: {} },
  { at: '犹大先上去', set: 'first', dur: 7, p: {} },
  { at: '杀倒了以色列人二万二千人', set: 'field', dur: 7.5, p: { day: 0 } },
  { at: '以色列人在耶和华面前哭到晚上', set: 'weep', dur: 7.5, p: {} },
  { at: '他们又倒下一万八千人', set: 'field', dur: 7.5, p: { day: 1 } },
  { at: '禁食到晚上，献了祭', set: 'bethel', dur: 7, p: { ans: 0 } },
  { at: '因为明天我要把他交在你手里', set: 'bethel', dur: 7, p: { ans: 1 } },
  { at: '在基比亚四周设下了伏兵', set: 'hide', dur: 7, p: { out: 0 } },
  { at: '追着他们离城越来越远', set: 'lure', dur: 7.5, p: {} },
  { at: '其实以色列人是故意逃跑', set: 'roads', dur: 7, p: {} },
  { at: '伏兵从藏身的地方冲出来', set: 'hide', dur: 7, p: { out: 1 } },
  { at: '城里升起一大股烟', set: 'signal', dur: 7, p: {} },
  { at: '便雅悯人回头一看', set: 'look', dur: 7, p: { turn: 0 } },
  { at: '以色列人转过身来反攻', set: 'look', dur: 7, p: { turn: 1 } },
  { at: '他们往旷野逃', set: 'flight', dur: 7.5, p: {} },
  { at: '在那里住了四个月', set: 'rock', dur: 8, p: {} },
  { at: '所有遇见的城，也都放火烧了', set: 'ash', dur: 7.5, p: {} },
];
const START = { counsel: { up: 0 }, field: { day: 0 }, bethel: { ans: 0 }, hide: { out: 0 }, look: { turn: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, seg, sky } = K;
  const S = war20(K), { above, ben, bethel, blade, booth, box, curve, day, fade, fire, folk, haze, highland, host, house, knoll, land, loaf, lots, olive, one, out, prints, quad, rimmon, road, sack, say, shape, smoke, tell } = S;
  const lev = (x, y, r = 9, now = 0, a = 1) => one(x, y, LEVITE, r, a, now), gone = (x, y, a = 1) => { haze(x, y, 26, 20, 0.6 * a, WIFE); out(x, y, 7, WIFE, a); out(x, y, 7, WIFE, a); };
  /** 顺着一条路走的一串人 */
  const stream = (Q, t, n, c, gap = 0.03, w = 9) => { for (let m = 0; m < n; m++) { const q = t - m * gap; if (q < 0 || q > 1) continue; const [x, y] = Q(q); one(x + (RND[m + 50] - 0.5) * w, y + (RND[m + 90] - 0.5) * w * 0.7, c, 3.7, 1, 0); } };
  return {
    gather({ now, s }) {
      day(0.45); land(132); knoll(200, 108, 230, 216, { terr: 5 }); S.ground(216, '#24353c'); for (const [x, y, k] of [[-110, 226, 0.5], [510, 226, 0.5]]) tell(x, y, k, now, { lit: 0.6 }); const t = ramp(s, 0, 6), C = [[[-90, 236], [30, 246], [90, 170], [172, 122]], [[490, 236], [370, 246], [312, 170], [230, 122]], [[70, 300], [120, 256], [150, 190], [190, 126]], [[340, 300], [280, 256], [250, 190], [212, 126]]].map((q) => curve(...q)); C.forEach((Q) => road(Q, 18, 8, 0.8)); C.forEach((Q) => stream(Q, t * 1.5, 26, LAMP, 0.024, 11)); const k = ramp(s, 2.6, 6.4); for (let n = 0; n < 40 * k; n++) folk(200 + (RND[n + 200] - 0.5) * 120, 112 + RND[n + 260] * 20, 3.6); haze(200, 116, 110, 50, 0.7 * k, LAMP);
    },
    arms({ now, s }) {
      day(0.3); S.far(128, 0.7); S.ground(140, '#22303a'); tell(352, 150, 0.44, now, { lit: 0.8, windows: [BENJ] }); for (let r = 0; r < 7; r++) { const k = 0.34 + r * 0.13, y = 156 + r * r * 2.1 + r * 5; for (let n = 0; n < 34; n++) { const x = 170 + (n - 16.5) * 42 * k + (r % 2) * 18 * k; if (x < -300 || x > 760) continue; const u = ramp(s, r * 0.45 + RND[n + r * 34] * 0.6, 1 + r * 0.45 + RND[n + r * 34] * 0.6); folk(x, y, 4 * k + 0.9, 1); if (u > 0 && (n + r) % 3 === 0) blade(x + 12 * k, y + 2 * k, 0.95 * k * u + 0.001, 0.5, PALE); } } const h = ramp(s, 4, 6); for (let n = 0; n < 5; n++) ben(326 + n * 12, 156 + (n % 2) * 4, 3.4, h); // 远处便雅悯的城也听说了
    },
    told({ now, s }) {
      sky(1); S.ground(196, '#22303a'); for (let n = 0; n < 34; n++) folk(-60 + n * 16 + RND[n] * 8, 254 + RND[n + 40] * 16, 4); lev(312, 222, 10, now); say(306, 220, Math.PI, now, LEVITE, 1, 60, 16); const t = ramp(s, 0.8, 3); fade(t, () => { haze(150, 130, 190, 110, 0.9, '120,90,120'); at(150, 186, 0, () => { box(-52, -84, 104, 84, '#2f2a3a', MUD, 1, 1.4); for (let v = -74, q = 0; v <= 0; v += 10, q++) { seg(-52, v, 52, v, MUD, 0.24, 0.8); for (let e = -44 + (q % 2) * 9; e < 52; e += 18) seg(e, v - 10, e, v, MUD, 0.24, 0.8); } seg(-57, -84, 57, -84, MUD, 1, 3.4); box(-18, -54, 36, 54, '#5c4028', '236,190,130', 1, 1.5); for (const v of [-9, 0, 9]) seg(v, -53, v, -1, WOOD, 0.7, 1); box(-26, -61, 52, 7, '#6a4a2e', '236,190,130', 1, 1.3); }); }); const k = ramp(s, 1.6, 4); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1; one(150 + e * (lerp(150, 34, k) + RND[n + 90] * 46), 190 + RND[n + 120] * 16, SCOUNDREL, 4, t * k, now); } gone(150, 214, ramp(s, 4.6, 6.2)); // 他讲的那一夜，浮在众人面前
    },
    counsel({ now, s, p }) {
      const k = p.up, B = k > 0.001; sky(1); land(140); knoll(-40, 100, 210, 184, { terr: 4 }); knoll(440, 100, 210, 184, { terr: 4 }); S.ground(182, '#24353c'); [[40, 176, 0.62], [96, 172, 0.56], [300, 172, 0.56], [358, 176, 0.62], [-60, 182, 0.7], [470, 182, 0.7]].forEach(([x, y, z], n) => (n % 2 ? house(x, y, z * 0.8, now, { lit: 1 - k * 0.92, stair: 0 }) : booth(x, y, z * 1.4, 0.8 * (1 - k * 0.92)))); if (!B) lev(200, 214, 9, now); for (let n = 0; n < 74; n++) { const a = Math.PI * (0.02 + 0.96 * RND[n + 300]), r = 0.45 + RND[n + 380] * 0.7, x = 200 + Math.cos(a) * 170 * r, y = 222 + Math.sin(a) * 36 * r; if (B && n % 3 === 0) S.spear(x + 6, y + 8 - k * 14, 26 * k + 0.1, k, 0, PALE); folk(x, y - k * 16 * (0.8 + RND[n] * 0.4), lerp(3.8, 4.6, k)); } if (!B) for (let n = 0; n < 5; n++) say(90 + n * 54, 238 + (n % 2) * 10, -Math.PI / 2, now + n * 0.7, LAMP, ramp(s, 1 + n * 0.6, 1.6 + n * 0.6), 24, 9); // 身后的家和帐棚一盏盏暗下去
    },
    lot({ now, s }) {
      sky(0.8); S.ground(150, '#2a2c3a'); const tip = ramp(s, 0.6, 2); lots(72, 206, 1.5, tip * 0.95); for (let n = 0; n < 10; n++) { const u = ramp(s, 1.4 + n * 0.2, 2.2 + n * 0.2); if (u > 0) at(lerp(112, 134 + n * 17, u), lerp(170, 226 + (n % 2) * 12, u * u), RND[n] * 5 + (1 - u) * 5, () => { quad([[-7, -3 - RND[n + 9] * 2], [2, -6], [8, 1], [-1, 6]], '#8a5236', n === 6 ? '255,232,150' : '236,176,130', 1, n === 6 ? 2 : 1.1); }); } for (let n = 0; n < 10; n++) { const x = 134 + n * 17, k = n === 6 ? ramp(s, 4, 6.4) : 0; one(lerp(x, 252, k), lerp(190 + (n % 2) * 6, 168, k), LAMP, n === 6 ? 6 : 4.4, 1, now); } haze(236, 228, 30, 20, ramp(s, 3.4, 4.2)); const w = ramp(s, 4.2, 6); fade(w, () => { sack(304, 214, 1.7); sack(334, 218, 1.8); for (const [a, b] of [[362, 214], [376, 217], [369, 207]]) loaf(a, b, 8); }); // 十块碎陶片做签，抽中的那一个，去运粮食
    },
    refuse({ now, s }) {
      day(0.35); highland(now, 186, { tops: [98, 92, 104], near: 0 }); const t = ramp(s, 3.6, 5.2); tell(232, 214, 1.2, now, { lit: 0.8, open: 1 - t, windows: [BENJ] }); for (let n = 0; n < 10; n++) ben(120 + n * 25, 122 + (n % 2) * 3, 4, ramp(s, 2.6 + n * 0.1, 3.2 + n * 0.1)); const a = ramp(s, 0, 1.8); for (let n = 0; n < 8; n++) folk(lerp(-90, 118, a) - (n % 4) * 15, 232 + Math.floor(n / 4) * 13 + (n % 2) * 4, 5); say(126, 234, -0.15, now, LAMP, ramp(s, 1.6, 2.2) * (1 - ramp(s, 4, 5)), 74, 14); say(200, 124, 2.6, now, BENJ, ramp(s, 4.4, 5.2), 40, 12);
    },
    muster({ now, s }) {
      day(0.4); land(134); S.ground(150, '#24353c'); knoll(214, 118, 190, 206, { terr: 4 }); S.ground(204, '#24353c'); const V = [[-120, 214, 0.4], [20, 236, 0.4], [60, 176, 0.3], [372, 176, 0.3], [400, 240, 0.42], [540, 214, 0.44]]; V.forEach(([x, y, k]) => tell(x, y, k, now, { lit: 0.8, open: 1, windows: [BENJ] })); tell(214, 146, 0.72, now, { lit: 1, open: 1, windows: [BENJ] }); const t = ramp(s, 0, 6); V.forEach(([x, y], n) => { const Q = curve([x, y], [lerp(x, 214, 0.4), y + 14], [214 + (x < 214 ? -40 : 40), 214], [214, 160]); road(Q, 7, 9, 0.6); stream(Q, t * 1.4, 14, BENJ, 0.032, 6); }); const k = ramp(s, 3.6, 6.4); host(214, 214, 110, 12, 40, BENJ, { seed: 80, a: k });
    },
    sling({ now, s }) {
      // 甩石器：一块皮兜、两根绳，在光旁边转；石头飞出去，打断一根拉直的头发
      sky(0.9); S.ground(214, '#2b2c3a'); const rel = 2.6, th = s < rel ? -s * 5.6 : -rel * 5.6, lx = 74, ly = 150, hx = lx + 14, hy = ly - 6; one(lx, 206, BENJ, 11, 1, now); for (let n = 0; n < 6; n++) ben(-70 + n * 18, 226 + (n % 2) * 12, 5); const px = hx + Math.cos(th) * 52, py = hy + Math.sin(th) * 40, fly = cl((s - rel) / 0.9); if (s < rel) { for (const e of [-4, 4]) seg(hx, hy, px + e * Math.sin(th), py - e * Math.cos(th), '214,190,140', 1, 1.8); at(px, py, th + Math.PI / 2, () => { ell(0, 0, 11, 6); fill('#6a4630'); ink('232,180,140', 1, 1.5); ell(0, -1, 6.4, 4.6); fill('#c8bda6'); ink('255,250,236', 1, 1); }); g.beginPath(); g.ellipse(hx, hy, 52, 40, 0, th + 0.3, th + 2.2); ink('232,180,140', 0.35, 1.6); } else { shape([[hx, hy], [hx + 34, hy + 8, hx + 44, hy + 40]]); ink('214,190,140', 1, 1.8); shape([[hx, hy], [hx + 16, hy + 22, hx + 28, hy + 46]]); ink('214,190,140', 1, 1.8); }
      for (const [x, y] of [[286, 128], [372, 118]]) { shape([[x - 5, 216], [x - 3, 170, x - 5, y + 2], [x, y - 7], [x + 5, y + 3], [x + 4, 170, x + 6, 216]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.3); seg(x - 5, 142, x + 5, 144, '255,232,190', 0.9, 2); } const hit = ramp(s, rel + 0.72, rel + 1.4), X = 330, Y = 143; if (hit < 0.02) seg(288, 143, 370, 143, '255,232,190', 1, 1.5); else { const w = Math.sin(now * 5) * 3 * (1 - ramp(s, 5, 6.4)); shape([[288, 143], [lerp(326, 306, hit), 144, lerp(328, 304, hit) + w, 143 + hit * 34]]); ink('255,232,190', 1, 1.5); shape([[370, 143], [lerp(334, 352, hit), 144, lerp(332, 356, hit) - w, 143 + hit * 40]]); ink('255,232,190', 1, 1.5); } // 一根头发横拉在两根木桩中间，石头正正打断它
      if (fly > 0) { const x = lerp(px, 418, fly), y = lerp(py, Y + 4, Math.min(1, fly * 1.3)); if (fly < 1) { seg(x - 60 * fly, lerp(py, y, 0.7), x - 8, y, '255,240,214', 0.7, 1.6); } const xx = fly < 1 ? x : 394, yy = fly < 1 ? y : 228; ell(xx, yy, 7, 5.4); fill('#c8bda6'); ink('255,250,236', 1, 1.2); } haze(X, Y, 40, 40, hit * (1 - ramp(s, 4, 6) * 0.5), '255,232,190');
    },
    first({ now, s }) {
      sky(0.9); above(200, ramp(s, 1.4, 3), now); bethel(now, { ark: 0 }); const t = ramp(s, 3, 6); for (let n = 0; n < 60; n++) { const j = n % 5 === 0, x = 60 + RND[n] * 270, y = 238 + RND[n + 90] * 26; j ? one(lerp(x, 286 + RND[n + 500] * 84, t), lerp(y, 200 + RND[n + 540] * 28, t), LAMP, lerp(4, 5.6, t), 1, now) : folk(lerp(x, 40 + RND[n] * 210, t), y, 3.8, 1 - 0.25 * t); } haze(326, 212, 80, 44, 0.9 * t); prints((q) => [lerp(260, 310, q), 236 - q * 14], t, LAMP, 1, 0.12);
    },
    field({ now, s, p, B }) {
      const two = B.p.day, t = ramp(s, 0, 2.2); g.save(); if (two) { g.translate(400, 0); g.scale(-1, 1); } day(two ? 0.12 : 0.4); S.far(136, 0.7); S.ground(160, '#24353c'); tell(330, 190, two ? 0.74 : 0.9, now, { lit: 0.8, open: 1, windows: [BENJ] }); if (two) for (let n = 0; n < 46; n++) out(-40 + RND[n + 600] * 300, 212 + RND[n + 660] * 52, 3.6, LAMP, 0.45); const d = (m) => { const w = (m % 6) / 6, a = 2 + w * 3.8 + RND[m + 700] * 0.3; return m % (two ? 5 : 4) === 0 ? 0 : ramp(s, a, a + 0.7); }; host(lerp(30, 96, t) - ramp(s, 5, 7) * 14, 234, 104, 26, two ? 60 : 74, LAMP, { seed: two ? 400 : 10, now, go: s < 6 ? 1 : 0, dead: d, lean: 0.3 }); host(lerp(330, 236, t) - ramp(s, 2.4, 6.4) * 26, 232, 52, 24, 44, BENJ, { seed: 220, now, go: s < 6 ? 1 : 0, lean: -0.5 }); g.restore(); // 一排排的灯熄下去
    },
    weep({ now, s }) {
      const t = ramp(s, 0, 6); day(lerp(0.85, 0.1, t)); haze(20, lerp(130, 200, t), 200, 90, 1.1 * (1 - t), '255,150,80'); ell(20, lerp(118, 206, t), 15, 15); fill('rgba(255,206,130,1)'); bethel(now, { fire: 0.001, sm: 0, ark: 0 }); above(210, 0.8 * ramp(s, 4.6, 6.6), now); for (let n = 0; n < 58; n++) { const x = 30 + RND[n + 30] * 340, y = 236 + RND[n + 120] * 26; folk(x, y, 3.7, 0.72); if (n % 6 === 0) S.tears(x, y - 34, y - 2, now + n * 0.37, 0.9); }
    },
    bethel({ now, s, p }) {
      const k = p.ans; sky(1 - k * 0.3); if (k > 0) { haze(200, 176, 420, 60, 0.8 * k, '255,170,110'); } bethel(now, { fire: 1, sm: 1 }); above(286, k * ramp(s + (k > 0.99 ? 9 : 0), 0.4, 2), now); haze(286, 190, 90, 70, 0.8 * k); for (let n = 0; n < 60; n++) { const x = 20 + RND[n + 160] * 350, y = 242 + RND[n + 240] * 24; if (Math.abs(x - 286) < 30 && y < 250) continue; folk(x, y - k * 3, 3.8, lerp(0.7, 1, k)); } one(lerp(340, 286, k), lerp(236, 234, k), PRIEST, 8.5, k > 0 ? 1 : 0.7, now); if (k < 0.5) for (const [x, y] of [[60, 236], [180, 240], [214, 236]]) S.bowl(x, y, 0.8, 0); if (k > 0) say(286, 228, -Math.PI / 2, now, PRIEST, ramp(s, 0.2, 0.8) * (1 - ramp(s, 2.4, 3.2)), 50, 12);
    },
    hide({ now, s, B }) {
      const o = B.p.out, t = o ? ramp(s, 0.4, 5) : 0; o ? day(0.5) : sky(1); if (!o) moon(60, 40, 1, 0); land(136); S.ground(158, '#22313a'); if (o) above(210, ramp(s, 3, 5), now); tell(210, 206, 0.94, now, { lit: o ? 0.5 : 0.8, open: o ? 1 : 0, windows: [BENJ] }); const H = [[-40, 214], [30, 190], [58, 240], [120, 258], [300, 258], [360, 238], [386, 192], [470, 218]]; H.forEach(([x, y], n) => { for (let m = 0; m < 9; m++) { const u = cl(t * 1.3 - RND[m + n * 9] * 0.3), a0 = o ? 1 : ramp(s, 0.6 + n * 0.45, 1.6 + n * 0.45), xx = lerp(x + (m % 5) * 9 - 18, 210 + (x - 210) * 0.24 + (m % 5) * 7 - 14, u), yy = lerp(y + (m % 2) * 7 + 3, 212 + (m % 3) * 7, u); if (o && m % 3 === 0) S.spear(xx + 5, yy + 6, 24, 0.95, (210 - x) * 0.0016, PALE); folk(xx, yy, 3.7, a0 * (o ? 1 : 0.6)); } if (n % 2) { olive(x - 20, y + 12, 0.8, now); olive(x + 16, y + 15, 0.7, now); } else for (const [a, b, r] of [[-22, 14, 16], [4, 17, 20], [26, 14, 13]]) { const X = x + a, Y = y + b + 8; quad([[X - r, Y], [X - r * 0.8, Y - r * 0.7], [X - r * 0.1, Y - r * 1.15], [X + r * 0.7, Y - r * 0.8], [X + r, Y]], '#39425f', STONE, 0.9, 1.2); K.path([[X - r * 0.1, Y - r * 1.15], [X + r * 0.1, Y - r * 0.5], [X - r * 0.1, Y]]); ink(STONE, 0.4, 0.9); } }); if (o) for (let n = 0; n < 12; n++) ben(420 + n * 12, 250 + (n % 3) * 8, 3.8); // 躲在石头和橄榄树后面
    },
    lure({ now, s }) {
      day(0.5); S.far(134, 0.7); S.ground(158, '#24353c'); tell(48, 188, 0.76, now, { lit: 0.5, open: 1, windows: [BENJ] }); road(curve([60, 200], [140, 240], [260, 246], [440, 240]), 14, 40, 0.8); const t = ramp(s, 0.2, 7); prints((q) => [lerp(70, 180 + t * 40, q), 226 + Math.sin(q * 3) * 14], 1, BENJ, 1.1, 0.03); host(lerp(110, 196, t), 234, 50, 20, 44, BENJ, { seed: 300, now, go: s < 7 ? 1 : 0, lean: 0.5 }); host(lerp(232, 340, t), 236, 62, 22, 46, LAMP, { seed: 500, now, go: s < 7 ? 1 : 0, lean: 0.4 }); for (let n = 0; n < 6; n++) { const u = ramp(s, 1 + n * 0.8, 1.6 + n * 0.8); out(200 + n * 17, 218 + ((n * 7) % 5) * 10, 3.8, LAMP, u); }
    },
    roads({ now, s }) {
      // 从高处看：城在上边，两条大路分开，人被引到路上，离城越来越远
      g.fillStyle = '#1d2c34'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 150; n++) { ell(L + RND[n] * (R - L), -40 + RND[n + 160] * 340, 8 + RND[n + 320] * 22, 2.4); ink(PALE, 0.12, 1); } for (const [x, y, k] of [[-60, 120, 1], [130, 200, 0.8], [210, 236, 0.9], [350, 120, 0.8], [70, 80, 0.6], [470, 200, 1]]) olive(x, y, k, now); const A = curve([206, 92], [170, 150], [90, 180], [-30, 262]), C = curve([214, 92], [250, 150], [320, 190], [440, 266]); road(A, 14, 30, 1); road(C, 14, 30, 1); tell(210, 88, 0.66, now, { lit: 0.4, open: 1, windows: [BENJ] }); const t = ramp(s, 0.2, 6.6); for (const [Q, z] of [[A, 0], [C, 60]]) { for (let n = 0; n < 24; n++) { const q = lerp(0.3, 0.98, t) - n * 0.008 + RND[n + z] * 0.04, [x, y] = Q(cl(q)); folk(x + (RND[n + z + 30] - 0.5) * 18, y + (RND[n + z + 60] - 0.5) * 12, 3.8); } for (let n = 0; n < 24; n++) { const q = lerp(0.08, 0.72, t) - n * 0.007 + RND[n + z + 90] * 0.04, [x, y] = Q(cl(q)); ben(x + (RND[n + z + 120] - 0.5) * 16, y + (RND[n + z + 150] - 0.5) * 11); } }
    },
    signal({ now, s }) {
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 2.6, 6.6); sky(0.6); S.far(160, 0.5); S.ground(186, '#24303a'); tell(200, 226, 1.36, now, { lit: 0.8 * (1 - t), open: 1, windows: [BENJ] }); for (let n = 0; n < 18; n++) { const u = ramp(s, n * 0.12, 1.6 + n * 0.12), e = n % 2 ? 1 : -1; folk(lerp(200 + e * (170 + RND[n] * 80), 200 + (RND[n + 20] - 0.5) * 22, u), lerp(258, 222, u), 4, 1 - ramp(u, 0.9, 1)); } for (let n = 0; n < 9; n++) { const x = 92 + n * 27, d = ramp(s, 1.2 + n * 0.22, 2 + n * 0.22); ben(x, 126, 4, 1 - d); out(x, 126, 4, BENJ, d); } fire(200, 118, 1.7 * k + 0.01, now, k); for (let n = 0; n < 7; n++) { const w = 12 + n * 7; const P = []; for (let q = 0; q <= k * 1.001; q += 0.05) P.push([200 + (n - 3) * 6 * (1 + q * 2.2) + Math.sin(q * 7 - now * 1.2 + n) * w * 0.25 * (0.4 + q), 108 - q * 150]); if (P.length > 1) { path(P); ink('120,116,132', 0.55, 13); path(P); ink('206,214,236', 0.5, 1.6); } } haze(200, 110, 90, 60, k, '255,140,70'); // 约好的记号：一根烟柱
    },
    look({ now, s, p }) {
      const k = p.turn; sky(0.5); haze(150, 120, 260, 130, 0.9, '226,110,60'); S.far(158, 0.6); S.ground(180, '#2a2c36'); smoke(150, 130, 200, now, 1, 3.4); smoke(140, 130, 190, now + 2, 1, 2.6); tell(150, 184, 0.72, now, { burn: 1, lit: 0 }); if (k < 0.001) { const t = ramp(s, 0.6, 3); host(280, 236, 84, 22, 48, BENJ, { seed: 700, lean: lerp(0.5, -0.12, t) }); for (let n = 0; n < 6; n++) say(214 + n * 26, 216, -2.6, now + n, BENJ, ramp(s, 3, 4), 22, 9); host(520 + t * 30, 236, 50, 20, 30, LAMP, { seed: 820, lean: 0.4 }); } else { const t = ramp(s, 0.4, 5), j = Math.sin(now * 20) * 1.6 * t; host(lerp(280, 196, t) + j, 238, lerp(84, 56, t), 20, 48, BENJ, { seed: 700, lean: -0.12, dead: (m) => (m % 4 === 0 ? ramp(s, 4 + RND[m] * 2, 5 + RND[m] * 2) : 0) }); host(lerp(520, 330, t), 236, 62, 25, 62, LAMP, { seed: 820, now, go: t < 1 ? 1 : 0, lean: -0.5 }); host(lerp(-160, 60, t), 240, 40, 22, 30, LAMP, { seed: 900, now, go: t < 1 ? 1 : 0, lean: 0.5 }); }
    },
    flight({ now, s }) {
      const t = ramp(s, 0, 7); day(0.3); S.far(140, 0.6); S.ground(166, '#3a3038'); for (let n = 0; n < 26; n++) { const x = L + RND[n + 20] * (R - L), y = 176 + RND[n + 70] * 90; path([[x, y], [x + 9, y + 5], [x + 17, y + 1], [x + 28, y + 7]]); ink('226,176,130', 0.4, 1.1); } rimmon(352, 178, 0.42, now, 0); const Q = curve([-60, 268], [90, 262], [230, 226], [330, 186]); road(Q, 34, 10, 0.8); prints(Q, 0.2 + t * 0.72, BENJ, 1, 0.022); for (let n = 0; n < 56; n++) { const stop = 0.12 + (n / 56) * 0.74, live = n >= 49, q = live ? lerp(0.1, 0.96, t) - (n - 49) * 0.018 : Math.min(stop, lerp(0.1, 0.96, t) - RND[n] * 0.05), [x, y] = Q(cl(q)), d = live ? 0 : ramp(t, (stop - 0.06) / 0.9, stop / 0.9 + 0.03), k = lerp(1.1, 0.65, q), xx = x + (RND[n + 100] - 0.5) * 34 * k, yy = y + (RND[n + 200] - 0.5) * 24 * k; ben(xx, yy, 4 * k, 1 - d); out(xx, yy, 3.9 * k, BENJ, d * 0.9); } for (let n = 0; n < 26; n++) { const [x, y] = Q(cl(lerp(-0.1, 0.72, t) - RND[n + 300] * 0.14)); folk(x + (RND[n + 340] - 0.5) * 34, y + (RND[n + 380] - 0.5) * 22, 3.7); } // 一路逃一路熄
    },
    rock({ now, s }) {
      sky(1); const u = cl(s / 7.4) * 4, end = s >= 7.4, q = Math.min(u, 3.999) % 1; moon(end ? 70 : lerp(20, 380, q), end ? 40 : 72 - Math.sin(Math.PI * q) * 46, end ? 1 : Math.min(1, Math.sin(Math.PI * q) * 2.4), 0); S.far(170, 0.5); S.ground(212, '#3a3038'); rimmon(206, 226, 1.02, now, 14); for (let m = 0; m < 4; m++) { const a = ramp(u, m + 0.7, m + 1); at(40 + m * 21, 254, 0, () => { quad([[-5, 4], [-6, -4 - m], [1, -7 - (m % 2) * 3], [6, -2], [5, 4]], `rgba(150,138,124,${0.2 + 0.8 * a})`, '255,236,206', 0.2 + 0.8 * a, 1); }); } fire(238, 246, 0.5, now); for (const [x, y] of [[214, 250], [262, 250], [250, 258]]) ben(x, y, 4); // 月亮升落四回
    },
    ash({ now, s }) {
      const C = [[70, 178, 0.32, 0], [330, 174, 0.3, 1], [196, 192, 0.42, 0.5], [36, 240, 0.52, 1.8], [352, 238, 0.56, 2.4], [-130, 206, 0.46, 1.2], [530, 206, 0.46, 0.8]]; const t = ramp(s, 0, 5.4); sky(0.8 - t * 0.4); haze(200, 170, 420, 110, 0.8 * t, '226,100,56'); land(140); S.ground(158, '#22282f'); C.forEach(([x, y, k, d]) => { const u = ramp(s, 0.3 + d, 1.9 + d); tell(x, y, k, now, { lit: 0.8 * (1 - u), burn: u, windows: [BENJ] }); smoke(x, y - 60 * k, 140, now + d, u, 1.6); }); for (let n = 0; n < 22; n++) { const x = 20 + RND[n + 40] * 360, y = 214 + RND[n + 90] * 46, d = ramp(s, 1.4 + RND[n] * 3.6, 2.2 + RND[n] * 3.6); ben(x, y, 3.8, 1 - d); out(x, y, 3.7, BENJ, d * 0.8); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
