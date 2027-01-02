// 《中庸》第 24 章的画面：事情还没来，他先看见；兴盛有吉兆，灭亡有怪事；蓍草、龟甲、人的举止上都露出来；祸福他都先知道；像神一样。
// 最真诚的人 = 金光；别人 = 蓝白光；将来的福 = 金色的天亮，将来的祸 = 暗红的乌云。「神」不画样子，只画满天满水的光。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { LEAF, ORA, PINK, RIPE, RND, mod } from './doctrine-of-the-mean-2.js';
import { EARTH, WOOD, gov } from './doctrine-of-the-mean-20.js';

export const BEATS = [
  { at: '能预先知道', set: 'ahead', dur: 8, p: {} },
  { at: '一定有吉祥的征兆', set: 'rise', dur: 8, p: {} },
  { at: '一定有不祥的怪事', set: 'fall', dur: 8, p: {} },
  { at: '在占卜用的蓍草和龟甲上', set: 'shell', dur: 8, p: {} },
  { at: '也会在人的举止动作上', set: 'bearing', dur: 8, p: {} },
  { at: '祸或福快要来的时候', set: 'both', dur: 8, p: {} },
  { at: '就像神一样', set: 'spirit', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, seg, sky } = K;
  const { bare, bez, flame, glow, ground, hall, hut, land, millet, one, sage, snowfall, tree, tuft, village } = gov(K), { bird } = props(K);
  /** 有城墙的国都：台上的堂，前面一道夯土墙，中间是门 */
  const town = (x, F, lit, broken = 0) => { hall(x, F, 1.05); for (const a of [-100, 100]) hut(x + a, F + 2, 1, lit); for (const e of [-1, 1]) { const T = [4, 20, 8, 15, 5, 22, 9].map((d, n) => [x + e * (30 + n * 17), F - 8 + broken * d]); path([[x + e * 26, F + 22], ...T, [x + e * 136, F + 22]]); g.closePath(); g.save(); fill('#4a382c'); g.clip(); for (let n = 1; n < 5; n++) seg(x + e * 26, F - 8 + n * 6, x + e * 140, F - 7 + n * 6, EARTH, 0.5, 0.8); g.restore(); path([[x + e * 26, F + 22], ...T, [x + e * 136, F + 22]]); ink(EARTH, 0.95, 1.4); } };
  return {
    /** 村里的人都睡着；山后面远远地有一队火把正往这边来，谁也没看见。他在高处，已经看见了 */
    ahead({ s, now }) {
      const F = 218, k = ramp(s, 0.4, 7), see = ramp(s, 2.4, 5.6), q = lerp(470, 338, k); land(F);
      { const M = [[214, F + 4], [246, 186], [270, 150], [294, 128], [312, 134], [328, 178], [346, 204], [380, 212], [430, 214], [R, 214], [R, F + 4]]; glow(q + 34, 176, 110, 60, ORA, 0.3 + 0.3 * k); for (let n = 0; n < 7; n++) { const x = q + n * 17, y = 194 + (n % 2) * 5; light(x - 6, y + 6, 4, LAMP, 0.9); seg(x, y + 12, x, y - 10, WOOD, 1, 1.8); flame(x, y - 8, 0.62, now + n); } path(M); g.closePath(); fill('#17223f'); path(M.slice(0, -1)); ink(PALE, 0.9, 1.4); for (const [a, b, c, d] of [[294, 130, 286, 200], [270, 152, 262, 206], [326, 180, 332, 212]]) seg(a, b, c, d, PALE, 0.3, 0.9); }
      for (const [x, z] of [[34, 1.15], [98, 1], [158, 1.05]]) hut(x, F + 4, z, 0); for (const x of [-60, -160, -270, -370]) hut(x, F + 4, 1.1, 0); tree(66, F + 4, 1, now); tree(130, F + 4, 0.9, now); for (const x of [38, 102, 162]) one(x, F + 18, 5, 0.1, 0.5);
      const A = bez(294, 100, 330, 60, q + 10, 166, 30); A.forEach(([x, y], n) => { if (n / 30 < see) { ell(x, y, 1.5, 1.5); fill(`rgba(${GOLD},0.9)`); } }); sage(294, 114, 10, now);
    },
    /** 将要兴盛：土里长出一棵双穗的大谷子，鸟飞来停在树上，城里的灯都亮着 */
    rise({ s, now }) {
      const F = 196, k = ramp(s, 0.4, 5.8), come = ramp(s, 2.6, 7); land(F); village(F, now, 260, 0.4 + 0.5 * k); glow(200, F - 20, 240, 110, GOLD, 0.15 + 0.45 * k); town(200, F, 0.3 + 0.7 * k); tree(38, F + 6, 2, now); tree(366, F + 6, 2, now);
      for (let n = 0; n < 14; n++) { const x = 20 + n * 28; if (Math.abs(x - 200) < 40) continue; millet(x, F + 66, lerp(0.8, 1.35, k), now); }
      { const X = 200, Y = F + 84, h = lerp(14, 104, k), w = Math.sin(now * 1.1) * 1.5; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + 1, Y - h * 0.6, X + w, Y - h); ink(LEAF, 1, 3); for (const [q, e] of [[0.25, -1], [0.42, 1], [0.6, -1]]) { g.beginPath(); g.moveTo(X, Y - h * q); g.quadraticCurveTo(X + e * h * 0.22, Y - h * (q + 0.26), X + e * h * 0.42, Y - h * (q + 0.02)); ink(LEAF, 0.95, 2); } const ear = ramp(s, 3, 6); glow(X, Y - h, 70 * k, 50 * k, GOLD, 0.6); if (ear > 0) for (const e of [-1, 1]) { const P = bez(X + w, Y - h, X + e * 16 * ear + w, Y - h - 26 * ear, X + e * 38 * ear + w, Y - h + 14 * ear, 14); path(P); ink(RIPE, 1, 2); P.slice(3).forEach(([x, y], n) => { for (const d of [-1, 1]) { ell(x + d * 3.6, y + (n % 2), 3.2 * ear, 2.5 * ear); fill(`rgb(${RIPE})`); ink('150,104,40', 0.7, 0.6); } }); } }
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, q = ramp(come, n * 0.08, 0.55 + n * 0.08), tx = e > 0 ? 322 + n * 14 : 4 + n * 17, ty = F - 94 - (n % 3) * 15; bird(lerp(200 - e * 60 + n * 40, tx, q), lerp(20, ty, q) - Math.sin(Math.PI * q) * 14, 0.85, now * (q < 1 ? 7 : 0.6) + n, cl(come * 6)); }
    },
    /** 将要灭亡：大雪天里树却开了花，城墙自己裂开，鸟倒着往后飞，灯一盏盏灭了 */
    fall({ s, now }) {
      const F = 196, k = ramp(s, 0.4, 6.8), bl = ramp(s, 1, 4); land(F, 0.6); g.fillStyle = '#8f9cc0'; g.fillRect(L, F + 20, R - L, 500); for (let n = 0; n < 5; n++) seg(L, F + 32 + n * n * 5, R, F + 32 + n * n * 5, '90,104,150', 0.5, 0.9); village(F, now, 260, 0.4 * (1 - k)); glow(200, 60, 420, 110, '150,60,60', 0.35 * k); town(200, F, 0.8 * (1 - k), k);
      for (const [x, a] of [[104, 5], [276, 4], [322, -5]]) { const n = Math.max(1, Math.round(5 * k)), P = []; for (let m = 0; m <= n; m++) P.push([x + (m % 2 ? a : -a * 0.4), F - 6 + m * 5.4]); if (k > 0.1) { path(P); ink('14,10,14', 0.95, 2.6); } }
      for (const [x, z] of [[40, 2.1], [364, 2.1], [-90, 1.9], [-230, 2], [500, 1.9], [650, 2]]) { bare(x, F + 26, z, 1); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 40], t = [[-14, 44], [13, 43], [1, 54], [-4, 48], [6, 49]][n % 5], q = ramp(bl, c * 0.6, c * 0.6 + 0.4); ell(x + (t[0] + (a - 0.5) * 13) * z, F + 26 - (t[1] + (b - 0.5) * 13) * z, 3.1 * q, 3.1 * q); fill(`rgba(${PINK},0.95)`); } if (bl > 0.9) for (let n = 0; n < 7; n++) { const [a, b] = RND[n + 90]; ell(x + (a - 0.5) * 60, F + 34 + b * 20, 2.4, 1.3); fill(`rgba(${PINK},0.9)`); } }
      for (let n = 0; n < 6; n++) { const x = 330 - n * 26 - s * 13, y = 58 + Math.abs(n - 2.5) * 9; bird(x, y, 0.95, now * 8 + n, 1, '226,140,130'); seg(x + 20, y - 3, x + 32, y - 4, PALE, 0.5, 0.9); seg(x + 21, y + 3, x + 30, y + 3, PALE, 0.4, 0.9); } snowfall(0.9, now);
    },
    /** 左边一把蓍草分成两把；右边一片龟甲，烧着的荆条一碰，裂纹就走开了 */
    shell({ s, now }) {
      const F = 236, sp = ramp(s, 0.4, 3), hot = ramp(s, 1.6, 2.8), cr = ramp(s, 2.8, 6.8); land(F); village(F, now, 235, 0.3); path([[34, F - 20], [366, F - 20], [396, F + 26], [4, F + 26]]); g.closePath(); fill('#3a3524'); ink(GOLD, 0.9, 1.3); for (let n = 1; n < 4; n++) seg(34 - n * 7, F - 20 + n * 11, 366 + n * 7, F - 20 + n * 11, GOLD, 0.2, 0.8);
      for (let n = 0; n < 32; n++) { const [a, b, c] = RND[n + 12], e = n % 2 ? 1 : -1, x = 98 + e * lerp(3, 34, sp) + (a - 0.5) * 16, lean = (b - 0.5) * 9 + e * sp * 7; seg(x, F + 2 + c * 6, x + lean, 118 + a * 18, '214,196,130', 0.95, 1.5); if (n % 3 === 0) { ell(x + lean, 116 + a * 18, 2, 2.6); fill('#cdbb84'); } } for (const e of [-1, 1]) seg(98 + e * lerp(3, 36, sp) - 12, 200, 98 + e * lerp(3, 36, sp) + 12, 198, ORA, 0.9, 2.2);
      const X = 262, Y = 158; glow(X, Y, 110, 90, GOLD, 0.15 + 0.4 * cr); at(X, Y, 0, () => { g.beginPath(); g.moveTo(-14, -64); g.quadraticCurveTo(0, -56, 14, -64); g.quadraticCurveTo(34, -60, 38, -38); g.lineTo(54, -26); g.lineTo(54, 18); g.lineTo(38, 28); g.quadraticCurveTo(34, 54, 16, 64); g.quadraticCurveTo(0, 50, -16, 64); g.quadraticCurveTo(-34, 54, -38, 28); g.lineTo(-54, 18); g.lineTo(-54, -26); g.lineTo(-38, -38); g.quadraticCurveTo(-34, -60, -14, -64); g.closePath(); fill('#b89a68'); ink('244,222,170', 1, 1.8); path([[0, -59], [1, -30], [-1, 0], [1, 28], [0, 54]]); ink('112,84,50', 0.9, 1.3); for (const [y, w, b] of [[-42, 34, 6], [-20, 44, -5], [6, 46, 5], [30, 36, -4]]) { g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(-w / 2, y + b, 0, y); g.quadraticCurveTo(w / 2, y + b, w, y); ink('112,84,50', 0.85, 1.2); }
        [[16, -30, 15, -54], [16, -30, 18, 26], [16, -30, 37, -38], [-18, 8, -17, -34], [-18, 8, -20, 50], [-18, 8, -46, -4]].forEach(([a, b, c, d], n) => { const q = ramp(cr, n * 0.13, n * 0.13 + 0.3); if (q <= 0) return; const P = []; for (let m = 0; m <= 6; m++) { const t = q * m / 6; P.push([lerp(a, c, t) + (m % 2 ? 1.6 : -1), lerp(b, d, t) + (m % 2 ? -1 : 1)]); } path(P); ink('30,14,8', 1, 2.8); path(P); ink(GOLD, 0.75, 0.9); }); for (const [x, y, q] of [[16, -30, hot], [-18, 8, ramp(cr, 0.35, 0.45)]]) if (q > 0) { ell(x, y, 5, 5); fill(`rgba(40,18,10,${q})`); } });
      { const go = ramp(s, 1.2, 2), m = ramp(cr, 0.3, 0.42), off = ramp(s, 6.2, 7.4), x = lerp(400, X + lerp(16, -18, m) + off * 84, go), y = lerp(120, Y + lerp(-30, 8, m) + off * 30, go); seg(x, y, x + 62, y - 44, WOOD, 0.95, 3); glow(x, y, 26, 26, ORA, 0.8); light(x, y, 3.6, ORA, 1); }
    },
    /** 两个人都端着一碗水：上面那条路上的稳稳当当，下面那条路上的东倒西歪，水洒了一路 */
    bearing({ s, now }) {
      const F = 146, k = cl((s - 0.2) / 7.4), X = lerp(34, 338, k), A = 184, B = 256, wob = (x) => Math.sin(x * 0.075) * 12 + Math.sin(x * 0.19) * 4; land(F); village(F, now, 215, 0.5); tree(34, F + 2, 1.1, now); tree(366, F + 2, 1.1, now); for (const y of [A, B]) seg(L, y + 14, R, y + 14, PALE, 0.35, 1);
      const cup = (x, y, tilt) => at(x, y, tilt, () => { g.beginPath(); g.moveTo(-12, -2); g.quadraticCurveTo(-10, 9, 0, 9); g.quadraticCurveTo(10, 9, 12, -2); g.closePath(); fill('#7a5238'); ink(ORA, 0.95, 1.2); ell(0, -1.6, 10.6, 2.8, -tilt * 0.6); fill('#6fb0f0'); ink(LAMP, 0.95, 0.9); });
      for (let n = 0; 40 + n * 13 < X - 12; n++) { const x = 40 + n * 13; ell(x, A + 12 + (n % 2 ? 2.4 : -2.4), 2.8, 1.7); fill(`rgba(${GOLD},0.85)`); ell(x, B + 12 + wob(x), 2.8, 1.7); fill(`rgba(${LAMP},0.8)`); } glow(X, A - 6, 60, 50, GOLD, 0.45); sage(X, A - 6, 11, now); cup(X + 25, A - 6, 0);
      for (let n = 0; n < 24; n++) { const x = 52 + n * 13, [a, b] = RND[n + 8]; if (x > X + 8) continue; ell(x + a * 8, B + 4 + wob(x) + (b - 0.5) * 12, 3 + b * 5, 1.4 + b * 1.6); fill('rgba(96,160,232,0.9)'); } const y = B - 8 + wob(X), t = Math.sin(now * 4) * 0.5; light(X, y, 11, LAMP, 0.9); cup(X + 25, y - 2, t); for (let n = 0; n < 7; n++) { const q = mod(now * 1.5 + n / 7, 1); ell(X + 25 + (t > 0 ? 11 : -11) + (RND[n][0] - 0.5) * 9, y + q * 22, 1.6, 2.6); fill(`rgba(130,190,250,${1 - q})`); }
    },
    /** 他站在当中：一边天要亮了，一边乌云压过来，都还远着，他两边都已经看见 */
    both({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 7); sky(1); glow(-30, F, 300, 330, '236,166,96', 0.9 * k); glow(-260, F, 360, 380, '236,166,96', 0.7 * k); glow(24, F - 6, 150 * k, 130 * k, '255,214,140', 0.9); ell(24, lerp(F + 26, F - 22, k), 24, 24); fill('#ffe0a0');
      { const q = g.createLinearGradient(215, 0, R, 0); q.addColorStop(0, 'rgba(10,8,16,0)'); q.addColorStop(0.3, `rgba(22,10,18,${0.75 * k})`); q.addColorStop(1, `rgba(40,12,18,${0.95 * k})`); g.fillStyle = q; g.fillRect(215, -400, R, 800); } for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 24], x = lerp(520, 292, k) + n * 26 + a * 20, y = 44 + b * 62, w = 34 + c * 22; for (const [dx, dy, z] of [[-w * 0.7, 7, 0.6], [w * 0.7, 8, 0.6], [0, 0, 0.95]]) { ell(x + dx, y + dy, w * z, w * z * 0.52); fill('#2a1620'); ink('196,96,90', 0.6, 1); } } for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 60], x = lerp(520, 300, k) + a * 460, y = 100 + mod(b * 120 + now * 130, 118); seg(x, y, x - 4, y + 10, '200,150,170', 0.6 * k, 1.1); }
      hills(F, L, R, 0.9); ground(F); for (const x of [30, 108, -60, -180, -300]) millet(x, F + 8, 1.2, now); hut(70, F + 4, 1.05, 0.8); hut(334, F + 4, 1.05, 0.3); bare(380, F + 4, 1.3, 0, 0.8 * k); g.beginPath(); g.moveTo(110, F + 1); g.quadraticCurveTo(170, F - 48, 200, F - 50); g.quadraticCurveTo(230, F - 48, 290, F + 1); g.closePath(); fill('#1c2a48'); ink(LEAF, 0.8, 1.3); const see = ramp(s, 2, 5); for (const e of [-1, 1]) bez(200 + e * 16, F - 66, 200 + e * 80, F - 116, 200 + e * 148, e < 0 ? F - 44 : 110, 22).forEach(([x, y], n) => { if (n / 22 < see) { ell(x, y, 1.7, 1.7); fill(`rgba(${GOLD},0.95)`); } }); sage(200, F - 64, 13, now);
    },
    /** 夜里一湖静水，天上的星一颗颗都映在水里；他的光和满天满水的光分不出边 */
    spirit({ s, now }) {
      const H = 168, k = ramp(s, 0.4, 7); sky(1.1); hills(H, L, R, 1); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, '#22406e'); q.addColorStop(1, '#0b142b'); g.fillStyle = q; g.fillRect(L, H, R - L, 600); } seg(L, H, R, H, PALE, 0.8, 1.1); glow(200, H, 60 + 460 * k, 40 + 220 * k, GOLD, 0.35 + 0.25 * k);
      for (let n = 0; n < 120; n++) { const [a, b, c, d] = RND[n + 200], x = L + a * (R - L), y = 8 + b * 140, w = cl(Math.abs(x - 200) / 900), on = ramp(k, w, w + 0.3) * (0.65 + 0.3 * Math.sin(now * 1.6 + n)), r = 0.9 + c * 1.8; if (on <= 0.02) continue; light(x, y - 20, r, d > 0.4 ? GOLD : LAMP, on); ell(x + Math.sin(now * 1.4 + n) * 1.2, H + (H - y) * 0.72 + 14, r * 1.8, r * 0.7); fill(`rgba(${d > 0.4 ? GOLD : LAMP},${on * 0.75})`); }
      path([[150, H + 5], [168, H - 4], [232, H - 4], [250, H + 5]]); g.closePath(); fill('#1c2a48'); ink(LEAF, 0.8, 1.2); for (const x of [162, 238]) tuft(x, H - 2, 1, now); sage(200, lerp(H - 16, H - 24, k), lerp(9, 15, k), now); for (let n = 0; n < 9; n++) { const w = (16 - n) * (0.8 + 0.3 * Math.sin(now * 1.8 + n * 1.7)); seg(200 - w, H + 12 + n * 9, 200 + w, H + 12 + n * 9, GOLD, 0.8 - n * 0.075, 1.8); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
