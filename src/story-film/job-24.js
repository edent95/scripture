// 《约伯记》第 24 章的画面：约伯问上帝为什么不定下审判的日子。画他举的那些事：挪动的地界石、牵走的驴和牛、扛着麦捆却饿着的人、墙上挖洞的贼、融掉的雪水、割下的麦穗。
// 谁是哪种光见 job-kit.js：约伯 = 金；穷人、孤儿、寡妇 = 蓝白；恶人 = 红；死了的 = 只剩一圈。
// 这里的 earth() 是第 24–28 章共用的布景：泥砖平顶屋、麦捆、麦秆、葡萄、野驴、石头、陶灯、雨、河。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { RED, jobProps } from './job-kit.js';
import { props as beasts } from './genesis-kit.js';

export const CLAY = '#4b3c3e', CLINE = '226,182,140', LEAF = '150,206,186', GRAIN = '232,196,112', SILVER = '214,226,244', WOOD = '196,150,104', LAND = '#111a33', NIGHT = '#0a1022';
export const RN = (() => { const r = seeded(977); return Array.from({ length: 500 }, () => r()); })();
export const mod = (a, m) => ((a % m) + m) % m;

export function earth(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, J = jobProps(K), B = beasts(K), { shape } = B, { glow, dim, ground, part } = J;
  const stage = (now, F, clear = 0.95, far = 0.85) => { sky(clear); if (far) hills(F - 4, L, R, far); ground(F); };
  /** 从天边铺到眼前的一片地，天边在 H */
  const plane = (H, c = LAND) => { g.fillStyle = c; g.fillRect(L, H, R - L, 700); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.1, R, H + n * n * 2.1, PALE, 0.1, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01 && a > 0.01) { path(part(P, k)); ink(c, a, w); } };
  /** 泥砖平顶屋：底边左右中点 (x, y)，宽 w 高 h。lit 门窗里的灯，door 门在哪里（-1 到 1，null 没有） */
  const house = (x, y, w, h, { lit = 0.7, door = -0.4, win = 0.45, a = 1 } = {}) => dim(a, () => {
    path([[x - w / 2, y], [x - w / 2 + 2, y - h], [x + w / 2 - 2, y - h], [x + w / 2, y]]); g.closePath(); fill(CLAY); ink(CLINE, 0.9, 1.3);
    for (let q = y - h + 14, m = 0; q < y - 2; q += 6, m++) { seg(x - w / 2 + 2, q, x + w / 2 - 2, q, CLINE, 0.17, 0.5); for (let u = x - w / 2 + 5 + (m % 2) * 5; u < x + w / 2 - 3; u += 10) seg(u, q, u, Math.min(y, q + 6), CLINE, 0.14, 0.5); }
    g.beginPath(); g.rect(x - w / 2 - 2, y - h - 5, w + 4, 6); fill('#5a4846'); ink(CLINE, 0.95, 1.1); for (let u = x - w / 2 + 7; u < x + w / 2 - 4; u += 11) { ell(u, y - h + 6, 1.7, 1.7); fill('#2a2028'); ink(WOOD, 0.9, 0.8); }
    const hole = (cx, cy, hw, hh) => { g.beginPath(); g.rect(cx - hw, cy - hh, hw * 2, hh); fill(lit > 0.02 ? `rgba(244,176,104,${0.15 + 0.75 * cl(lit)})` : '#080b18'); ink(CLINE, 0.9, 1); seg(cx - hw - 2.5, cy - hh, cx + hw + 2.5, cy - hh, WOOD, 1, 2); };
    if (door !== null) hole(x + (door * w) / 2, y, Math.min(7, w * 0.12), Math.min(24, h * 0.56)); if (win !== null) hole(x + (win * w) / 2, y - h * 0.5, 3.4, 6);
  });
  /** 一捆麦子，底在 (x, y) */
  const sheaf = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (let n = -4; n <= 4; n++) { shape([[n * 2.6, 0], [n * 0.6, -14, n * 3.2, -32 + Math.abs(n)]]); ink(GRAIN, 0.9, 1.5); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(n * 3.3 + e * 1.4, -32 + Math.abs(n) - m * 3, 1.2, 2, e * 0.5); fill(`rgb(${m % 2 ? '255,226,158' : GRAIN})`); } } seg(-5, -13, 5, -13, WOOD, 1, 3); });
  /** 一根麦秆，脚在 (x, y) 高 h；head 0 就是割掉了头 */
  const stalk = (x, y, h, now, { c = GRAIN, head = 1, a = 1 } = {}) => { const w = Math.sin(now * 1.1 + x * 0.3) * h * 0.05; shape([[x, y], [x, y - h * 0.6, x + w, y - h]]); ink(c, 0.85 * a, 1.2); if (head > 0.02) for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(x + w + e * 1.5, y - h - m * 2.7, 1.2, 2, e * 0.5); fill(`rgba(${c},${a * head})`); } };
  /** 一串葡萄，梗在 (x, y)；left 还剩几粒（最多 10） */
  const bunch = (x, y, k = 1, left = 10, c = '176,132,214') => { seg(x, y - 5 * k, x, y, LEAF, 0.9, 1.2); let n = 0; for (const [m, row] of [4, 3, 2, 1].entries()) for (let q = 0; q < row; q++) if (n++ < left) { const u = x + (q - (row - 1) / 2) * 5 * k, v = y + (2 + m * 4.4) * k; ell(u, v, 2.7 * k, 2.7 * k); fill('#533a78'); ink(c, 1, 0.8); } };
  /** 一棵葡萄：矮桩、横着的藤、叶子；left 每串剩几粒 */
  const vine = (x, y, k, now, left = [10, 10, 10]) => at(x, y, 0, () => { g.scale(k, k); shape([[0, 0], [-4, -14, 2, -30]]); ink(WOOD, 0.95, 3.4); shape([[2, -30], [-14, -40, -32, -34]]); ink(WOOD, 0.9, 1.8); shape([[2, -30], [16, -42, 34, -35]]); ink(WOOD, 0.9, 1.8); left.forEach((q, n) => bunch(-22 + n * 21, -31 + (n % 2) * 3, 0.95, q)); for (let n = 0; n < 8; n++) { const lx = -32 + n * 9, ly = -39 - (n % 3) * 3 + Math.sin(now + n) * 0.6; shape([[lx - 5, ly + 2], [lx - 6, ly - 5], [lx - 1, ly - 4], [lx + 1, ly - 8], [lx + 4, ly - 3], [lx + 8, ly - 3], [lx + 5, ly + 3], [lx, ly + 4]]); g.closePath(); fill('#1f4048'); ink(LEAF, 0.9, 0.9); } });
  /** 野驴 / 驴，头朝右，蹄在 y=0；t 走路的相位，low 低头多少 */
  const ass = (x, y, k, t, low = 0, face = 1) => at(x, y, 0, () => {
    g.scale(k * face, k); const C = '236,208,168', D = '#665241'; for (const [lx, ph, a] of [[-19, 0.4, 0.6], [15, 3.4, 0.6], [-23, 2.4, 1], [19, 5.2, 1]]) { const w = Math.sin(t + ph) * 6; for (const [c, v] of [[C, 4], ['90,72,58', 2]]) { shape([[lx, -26], [lx - 2 + w * 0.3, -14], [lx + w, -1]]); ink(c, a, v); } seg(lx + w - 1, 0, lx + w + 2.6, 0, C, a, 1.6); }
    shape([[-27, -40], [-35, -34, -34, -20]]); ink(C, 1, 1.4); shape([[-34, -22], [-38, -14, -33, -9], [-31, -15, -34, -22]]); g.closePath(); fill(D); ink(C, 1, 0.8);
    at(18, -38, low * 1.25, () => { for (const d of [-4, 1]) { shape([[12 + d, -23], [4 + d, -34, 8 + d, -44], [15 + d, -36, 16 + d, -23]]); g.closePath(); fill(d < 0 ? '#4c3d33' : D); ink(C, 1, 1.1); } shape([[-8, 2], [-4, -14, 9, -25], [15, -28, 21, -23], [29, -16, 35, -10], [36, -5, 32, -4], [26, -4, 20, -11], [13, -11, 11, -4], [8, 6, 5, 14]]); g.closePath(); fill(D); ink(C, 1, 1.3); shape([[28, -13], [34, -10, 34, -5]]); ink('250,238,216', 1, 2); ell(20, -18, 1.3, 1.3); fill(NIGHT); shape([[-8, 2], [-6, -15, 9, -26]]); ink('60,44,38', 1, 2.4); });
    shape([[-27, -38], [-22, -45, -8, -42], [6, -39, 14, -43], [24, -42, 24, -30], [22, -22, 8, -22], [-8, -19, -20, -24], [-30, -28, -27, -38]]); g.closePath(); fill(D); ink(C, 1, 1.4); shape([[-14, -23], [0, -19, 14, -23]]); ink('250,238,216', 0.8, 1.6); shape([[13, -42], [15, -34, 13, -30]]); ink('60,44,38', 1, 1.6);
  });
  /** 有棱角的粗石，底边中点 (x, y) */
  const rock = (x, y, w, h, c = PALE, f = '#2b3654') => { path([[x - w, y], [x - w * 0.84, y - h * 0.6], [x - w * 0.36, y - h], [x + w * 0.44, y - h * 0.88], [x + w * 0.96, y - h * 0.42], [x + w, y]]); g.closePath(); fill(f); ink(c, 0.95, 1.4); path([[x - w * 0.36, y - h], [x - w * 0.12, y - h * 0.48], [x - w * 0.3, y]]); ink(c, 0.4, 0.8); path([[x - w * 0.12, y - h * 0.48], [x + w * 0.96, y - h * 0.42]]); ink(c, 0.4, 0.8); };
  /** 陶灯：一只捏了嘴的浅碟，火苗在嘴上，火苗在 (x, y) */
  const lampOf = (x, y, k, now, a = 1) => dim(a, () => { shape([[x - 13 * k, y + 3 * k], [x - 9 * k, y + 11 * k, x - 1 * k, y + 9 * k], [x + 2 * k, y + 6 * k, x + 1 * k, y + 3 * k], [x - 6 * k, y + 5 * k, x - 13 * k, y + 3 * k]]); g.closePath(); fill('#7a5238'); ink(CLINE, 1, 1); glow(x, y, 26 * k, 26 * k, '255,196,110', 0.55); const w = Math.sin(now * 7 + x) * 0.8 * k; shape([[x - 2.2 * k, y + 3 * k], [x - 3 * k, y - 2 * k, x + w, y - 7 * k], [x + 3 * k, y - 1 * k, x + 2.2 * k, y + 3 * k]]); g.closePath(); fill('#ffe2a0'); });
  const rain = (now, a, { x0 = L, x1 = R, y0 = -120, y1 = 270, slant = 14, n = 150 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = mod(now * (1.3 + RN[m] * 0.5) + RN[(m + 150) % RN.length], 1), x = lerp(x0, x1, RN[(m + 300) % RN.length]), y = lerp(y0, y1, t); seg(x, y, x - slant, y + 24, LAMP, 0.42 * a, 0.9); } };
  /** 横着流的水，上下岸 y0、y1；v 流多快 */
  const river = (y0, y1, now, v = 26, a = 1) => dim(a, () => { g.fillStyle = '#1d3a63'; g.fillRect(L, y0, R - L, y1 - y0); seg(L, y0, R, y0, LAMP, 0.85, 1.3); seg(L, y1, R, y1, LAMP, 0.85, 1.3); const N = Math.max(3, Math.round((y1 - y0) / 11)); for (let r = 0; r < N; r++) { const y = lerp(y0, y1, (r + 0.6) / N); for (let x = L + mod(now * v + r * 31, 62) - 62; x < R; x += 62) { shape([[x, y], [x + 11, y - 3.4, x + 21, y], [x + 28, y + 2.4, x + 36, y]]); ink(LAMP, 0.5, 1); } } });
  /** 喊声：从 (x, y) 升起来的几缕弯线，越高越淡，到 h 就没了 */
  const wail = (x, y, now, h, c = LAMP, a = 1) => { if (a <= 0.01) return; for (let m = -1; m <= 1; m++) for (let n = 0; n < 4; n++) { const t0 = mod(now * 0.13 + n / 4 + m * 0.09, 1), P = []; for (let u = Math.max(0, t0 - 0.17); u <= t0; u += 0.01) P.push([x + m * (6 + u * 26) + Math.sin(u * 19 + m * 2) * (3 + u * 9), y - u * h]); if (P.length > 2) { path(P); ink(c, a * 0.95 * (1 - t0) ** 1.1, 2); } } };
  /** 恶人：红光 */
  const bad = (x, y, r, now, a = 1) => { glow(x, y, r * 6, r * 6, RED, 0.3 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2 + x)), RED, a); };
  const poor = (x, y, r, now, a = 1) => light(x, y, r * (1 + 0.05 * Math.sin(now * 2 + x)), LAMP, a);
  const gone = (x, y, r, a = 1, c = LAMP) => ring(x, y, r, c, 0.8 * a, 1.4);
  /** 以 (200, y) 为中心放大 z 倍画 f */
  const zoom = (z, y, f, x = 200) => { g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); f(); g.restore(); };
  const rope = (x0, y0, x1, y1, sag = 10, c = WOOD, a = 0.95) => { shape([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1]]); ink(c, a, 1.4); };
  return { ...J, ...B, ground, stage, plane, line, house, sheaf, stalk, bunch, vine, ass, rock, lampOf, rain, river, zoom, wail, bad, poor, gone, rope, glow, dim };
}

export const BEATS = [
  { at: '全能者就是上帝', set: 'days', dur: 8, p: {} },
  { at: '有人挪动地界', set: 'stone', dur: 7.5, p: {} },
  { at: '他们抢走羊群', set: 'flock', dur: 7, p: {} },
  { at: '他们牵走孤儿的驴', set: 'pledge', dur: 7.5, p: {} },
  { at: '他们把穷人从路上推开', set: 'shove', dur: 7, p: {} },
  { at: '像旷野里的野驴', set: 'asses', dur: 7.5, p: {} },
  { at: '捡剩下的葡萄', set: 'glean', dur: 7.5, p: {} },
  { at: '他们光着身子过夜', set: 'cold', dur: 7, p: {} },
  { at: '山上的暴雨', set: 'storm', dur: 7, p: {} },
  { at: '从母亲怀里抢走', set: 'snatch', dur: 7, p: {} },
  { at: '他们扛着麦捆', set: 'carry', dur: 8, p: {} },
  { at: '踩榨酒池里的葡萄', set: 'press', dur: 7.5, p: {} },
  { at: '城里有人在呻吟', set: 'cry', dur: 8, p: {} },
  { at: '他们不认识光的道路', set: 'lane', dur: 7.5, p: {} },
  { at: '杀人的就起来', set: 'kill', dur: 7.5, p: {} },
  { at: '眼睛盼着黄昏', set: 'dusk', dur: 7.5, p: {} },
  { at: '有人摸黑在房子上挖洞', set: 'dig', dur: 8, p: {} },
  { at: '早晨看作死亡的阴影', set: 'morning', dur: 7.5, p: {} },
  { at: '在水面上轻飘飘地漂走', set: 'drift', dur: 7.5, p: {} },
  { at: '干旱和炎热夺走雪水', set: 'snow', dur: 8, p: {} },
  { at: '不义就像树一样折断', set: 'snap', dur: 7, p: {} },
  { at: '让强横的人活得长久', set: 'raise', dur: 7.5, p: {} },
  { at: '他们高升一会儿', set: 'reap', dur: 8, p: {} },
  { at: '谁能证明我说谎', set: 'end', dur: 6, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, shout } = K;
  const E = earth(K), { above, ass, bad, below, bez, along, circle, dim, eagle, glow, gone, ground, heap, house, lampOf, line, ox, plane, poor, rain, river, rock, rope, shape, sheaf, sheep, soul, stage, stalk, sun, tree, vine, wail, zoom } = E;
  return {
    // 日子一天天从他头上过去，每一天都是空的圈，没有一个亮成金色
    days({ s, now }) {
      sky(1); hills(210, L, R, 0.7); const k = ramp(s, 0.3, 6.5);
      for (let n = 0; n < 13; n++) { const u = n / 12, x = lerp(-150, 550, u), y = 118 - Math.sin(u * Math.PI) * 92, on = cl(k * 13 - n), here = cl(1 - Math.abs(k * 13 - n - 0.5)); ell(x, y, 12, 12); fill('#101a35'); ring(x, y, 12, PALE, 0.25 + 0.5 * on, 1.2); if (here > 0.02) { glow(x, y, 40, 40, LAMP, 0.4 * here); ell(x, y, 11, 11); fill(`rgba(${LAMP},${0.7 * here})`); } }
      circle(now, { who: 1 });
    },

    // 石头被红光推着往左走，拖出一道沟；它右边的麦子一排排变成红的
    stone({ s, now }) {
      const H = 118, k = ramp(s, 0.9, 5.2), X = lerp(238, 104, k); sky(0.9); hills(H + 2, L, R, 0.9); plane(H, '#172340'); house(20, H + 10, 46, 30, { lit: 0.8 }); house(352, H + 12, 72, 48, { lit: 0.9, door: -0.3 });
      for (let r = 0; r < 6; r++) { const u = r / 5, y = lerp(H + 26, 262, u ** 1.25), z = lerp(0.6, 1.25, u), step = lerp(11, 19, u); for (let x = 200 - Math.ceil(620 / step) * step; x < R; x += step) { const b = lerp(X + 12, X, u); if (Math.abs(x - b) < 13 * z) continue; stalk(x, y, 15 * z, now, { c: x < b ? LEAF : '236,146,104' }); } }
      seg(X + 16, 236, lerp(X + 16, 252, 1), 236, CLINE, 0.6 * cl(k * 6), 3); for (let n = 0; n < 9; n++) { const x = X + 26 + n * 14; if (x < 250) { ell(x, 238 + (n % 2) * 4, 4, 2); fill('rgba(140,104,82,.8)'); } }
      rock(X, 246, 17, 44, GOLD, '#5a5145'); bad(X + 34, 226, 8.5, now); poor(lerp(120, 50, k), 224, 7.5, now);
    },

    flock({ s, now }) {
      const F = 196, k = ramp(s, 0.6, 6); stage(now, F);
      // 左边的羊圈开着口，空了；羊往右赶，两点红光跟在后面
      for (const [x, y] of [[-52, 224], [-34, 215], [-14, 210], [8, 208], [30, 208], [52, 210], [70, 215]]) rock(x, y, 13, 17); for (const [x, y] of [[-46, 243], [-22, 250], [6, 253], [32, 253]]) rock(x, y, 14, 18);
      poor(14, 230, 7.5, now);
      for (const [n, [a, b, y]] of [[46, 214, 226], [30, 256, 234], [16, 296, 224], [2, 338, 238], [-6, 236, 246], [20, 284, 250], [36, 326, 220]].entries()) sheep(lerp(a, b, k), y, 0.72 + (y - 220) * 0.007, k < 0.99 ? now * 6 + n : n, 0);
      bad(lerp(-40, 160, k), 222, 8.5, now); bad(lerp(-66, 176, k), 246, 9, now);
    },

    pledge({ s, now }) {
      const F = 206, k = ramp(s, 0.8, 5.4), w = k > 0.01 && k < 0.99 ? now * 5 : 0.6; stage(now, F);
      house(26, F + 4, 62, 40, { lit: 0.35, door: 0.3, win: -0.45 }); house(-70, F + 2, 58, 38, { lit: 0.3 });
      poor(72, F + 2, 4.6, now); poor(92, F + 28, 7.5, now, 0.85);
      const ax = lerp(112, 142, k), ox1 = lerp(150, 268, k); ass(ax, F + 6, 0.95, w); ox(ox1, F + 40, 0.92, w);
      rope(ax + 38, F - 38, ax + 84, F - 10, 8); bad(ax + 88, F - 8, 8.5, now); rope(ox1 + 50, F + 2, ox1 + 92, F + 24, 6); bad(ox1 + 96, F + 26, 9, now);
    },

    shove({ s, now }) {
      const H = 92, k = ramp(s, 0.6, 4.6); sky(0.85); hills(H + 2, L, R, 0.9); plane(H);
      path([[186, H], [208, H], [300, 330], [96, 330]]); g.closePath(); fill('#3b4568'); for (const [a, b] of [[186, 96], [208, 300]]) seg(a, H, b, 330, PALE, 0.8, 1.3);
      // 蓝白的光从路上散开，躲到两边石头后面；红光占着整条路往前来
      const P = [[-1, 126, 0.6, 96, 128], [1, 134, 0.6, 296, 136], [-1, 158, 0.8, 52, 168], [1, 166, 0.8, 340, 170], [-1, 196, 1, 14, 214], [1, 204, 1, 372, 216]];
      for (const [e, y, z, x1, y1] of P) { const q = ease(cl(k * 1.7 - (y - 126) / 200)); poor(lerp(199 + e * 16 * z, x1, q), lerp(y, y1 - 6 * z, q), 7 * z, now, lerp(1, 0.75, q)); }
      for (const [e, , z, x1, y1] of P) rock(x1 - e * 9 * z, y1 + 12 * z, 21 * z, 21 * z);
      const u = lerp(0.1, 0.72, k), y = lerp(H, 330, u * 0.72); for (const [d, q] of [[-13, 0], [15, 5], [0, -13]]) bad(199 + d * (0.5 + u), y + q * (0.5 + u), 5 + 6 * u, now + d); glow(199, y, 90 * u, 60 * u, RED, 0.35);
    },

    asses({ s, now }) {
      const F = 176, k = ramp(s, 0.4, 6.4), x = lerp(-60, 0, k); sky(0.8); dawn(0.4); hills(F + 2, L, R, 1); ground(F);
      for (let n = 0; n < 4; n++) { const y = F + 14 + n * 24; const pts = []; for (let q = L; q <= R; q += 8) pts.push([q, y + Math.sin(q * 0.014 + n * 2) * 7]); path(pts); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill(['#1b2442', '#202a4a', '#253052', '#2a365a'][n]); ink(PALE, 0.55, 1); }
      for (const [q, y] of [[-240, 226], [-130, 246], [40, 252], [352, 236], [470, 222], [600, 246]]) for (let m = -3; m <= 3; m++) seg(q, y, q + m * 4, y - 9 + Math.abs(m), LEAF, 0.7, 1.1);
      const go = k < 0.99 ? now * 4 : 1; for (const [a, y, z, low] of [[70, 206, 0.72, 0.2], [172, 202, 0.72, 1], [300, 208, 0.75, 0.3], [118, 240, 1, 1], [236, 244, 1.02, 0.15]]) ass(a + x, y, z, go + a, low);
      for (const [a, y, r] of [[34, 234, 6.5], [18, 242, 4], [182, 236, 6.5], [330, 238, 6.5], [346, 245, 4]]) poor(a + x, y, r, now);
    },

    glean({ s, now }) {
      const F = 150, k = ramp(s, 1, 5.8); stage(now, F, 0.95, 0.9);
      for (const [x, z] of [[-330, 1], [-240, 1], [-150, 1], [-60, 1], [30, 1], [122, 1], [214, 1], [306, 1], [398, 1], [490, 1], [580, 1], [670, 1]]) vine(x, F + 22, 0.72 * z, now, [0, x === 122 ? 1 : 0, 0]);
      // 满筐的葡萄归了恶人；桩上只剩三两粒，一粒一粒落进穷人的碗里
      const got = cl(k); for (const [n, x] of [38, 132, 222].entries()) { const left = Math.round(lerp(3, 0, cl(got * 3 - n))); vine(x, 232, 1.12, now, [0, left, n === 2 ? 1 : 0]); }
      for (const [n, x] of [38, 132, 222].entries()) { const q = cl(got * 3 - n); poor(x + 28, 224, 7.5, now); const by = 244; g.beginPath(); g.moveTo(x + 42, by - 8); g.quadraticCurveTo(x + 44, by, x + 50, by); g.lineTo(x + 56, by); g.quadraticCurveTo(x + 62, by, x + 64, by - 8); g.closePath(); fill('#6a4a38'); ink(CLINE, 1, 1.1); for (let m = 0; m < Math.round(q * 3); m++) { ell(x + 48 + m * 5, by - 9, 2.6, 2.6); fill('#6b4a96'); ink('190,150,226', 1, 0.8); } }
      const bx = 330; for (const [dx, y] of [[-14, 222], [22, 230]]) { for (let r = 0; r < 4; r++) for (let n = 0; n < 7 - r; n++) { ell(bx + dx + (n - (6 - r) / 2) * 5.2, y - 22 - r * 4.4, 3, 3); fill('#533a78'); ink('176,132,214', 1, 0.8); } path([[bx + dx - 19, y - 22], [bx + dx - 14, y], [bx + dx + 14, y], [bx + dx + 19, y - 22]]); g.closePath(); fill('#5a4a2a'); ink(GOLD, 1, 1.2); for (const q of [6, 12, 17]) seg(bx + dx - 18 + q * 0.2, y - 22 + q, bx + dx + 18 - q * 0.2, y - 22 + q, GOLD, 0.5, 0.7); }
      bad(bx + 8, 250, 9, now);
    },

    cold({ s, now }) {
      const F = 198, k = ramp(s, 0.6, 5); stage(now, F, 1); moon(330, 44, 0.8); house(330, F + 2, 66, 46, { lit: 0.8 });
      // 晾衣的横杆上什么也没有；霜一点点爬满地面，几点光挤在一起
      for (const x of [58, 142]) { seg(x, F + 4, x, F - 50, WOOD, 1, 2.6); seg(x, F - 50, x - 5, F - 57, WOOD, 1, 1.8); seg(x, F - 50, x + 5, F - 57, WOOD, 1, 1.8); } seg(50, F - 51, 150, F - 51, WOOD, 1, 2);
      for (let n = 0; n < 110; n++) { const x = lerp(L, R, RN[n]), y = F + 8 + RN[n + 120] * 84, q = cl(k * 2 - RN[n + 240]); if (q > 0.02) for (let m = 0; m < 3; m++) { const t = (m / 3) * Math.PI + RN[n]; seg(x - Math.cos(t) * 4 * q, y - Math.sin(t) * 2.4 * q, x + Math.cos(t) * 4 * q, y + Math.sin(t) * 2.4 * q, LAMP, 0.6 * q, 0.8); } }
      for (let n = 0; n < 5; n++) { const y = 96 + n * 27, x = mod(now * 60 + n * 173, 1100) - 330; shape([[x, y], [x + 40, y - 7, x + 84, y], [x + 104, y + 5, x + 124, y - 2]]); ink(PALE, 0.45 * k, 1); }
      const q = lerp(1, 0.42, k), j = Math.sin(now * 16) * 0.6 * k; for (const [dx, dy, r] of [[-44, 4, 7], [-16, -8, 6.5], [18, 10, 7], [44, -3, 6.5], [2, 15, 4.4]]) poor(190 + dx * q + j, 232 + dy * lerp(1, 0.9, k), r, now, lerp(1, 0.68, k));
    },

    storm({ s, now }) {
      const F = 226, k = ramp(s, 0.2, 2.4), h = ramp(s, 1.6, 4.4); sky(0.3); hills(F, L, R, 0.8); ground(F); K.clouds(1);
      const C = [[150, F + 60], [158, 190], [146, 160], [166, 118], [160, 86], [196, 48], [250, 30], [330, 22], [430, 40], [560, 26], [R, 44], [R, F + 60]]; path(C); g.closePath(); fill('#232d4b'); path(C.slice(0, -1)); ink(LAMP, 0.9, 1.7); for (const q of [[[196, 48], [214, 104], [200, 160], [222, 226]], [[250, 30], [276, 92], [262, 150], [290, 230]], [[330, 22], [342, 100], [372, 170], [364, 236]], [[430, 40], [450, 130], [440, 226]], [[560, 26], [548, 120], [580, 226]]]) { path(q); ink(PALE, 0.45, 1); }
      for (const [x0, y0, x1] of [[226, 60, 236], [312, 40, 326], [400, 46, 408], [500, 50, 512]]) for (let m = 0; m < 3; m++) { const pts = []; for (let v = 0; v <= 1; v += 0.05) pts.push([lerp(x0, x1, v) + Math.sin(v * 14 + now * 9 + m) * 2 + m * 3, lerp(y0, F, v)]); path(pts); ink(LAMP, 0.6 * k, 1.2); }
      for (const [n, [x0, y0, x1, y1, r]] of [[60, 214, 150, 206, 7], [30, 226, 148, 180, 7], [92, 230, 141, 154, 6.5], [10, 236, 150, 224, 4.4], [-20, 224, 155, 108, 6.5]].entries()) { const q = ease(cl(h * 1.5 - n * 0.1)); poor(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(now * 13 + n) * 0.5, r, now); }
      rain(now, k, { slant: -26, n: 210 });
    },

    snatch({ s, now }) {
      const F = 214, k = ramp(s, 1.6, 4.8), cut = ramp(s, 3.6, 4.4); stage(now, F); house(50, F + 2, 124, 92, { lit: 0.75, door: 0.62, win: -0.35 }); house(-110, F, 80, 50, { lit: 0.4 });
      // 小的本来贴着大的；红光把它拉走，牵着的那根细线拉长，断了
      const mx = 146, my = F + 6, cx = lerp(158, 306, k), cy = lerp(F + 2, F - 2, k); glow(mx, my, 60, 50, LAMP, 0.3);
      if (cut < 1) { shape([[mx, my], [(mx + cx) / 2, my + 10 * (1 - k), cx, cy]]); ink(LAMP, 0.95 * (1 - cut), 1.8); } for (let n = 1; n < 9; n++) { const x = lerp(mx, cx, n / 9); ell(x, lerp(my, cy, n / 9) + (n % 2 ? 8 : 13) * cut * cut, 1.7, 1.1); fill(`rgba(${LAMP},${0.7 * cut})`); }
      poor(mx, my, 9.5, now); light(cx, cy, 4.8, LAMP, 1); bad(cx + 24, cy - 2, 10, now);
      if (cut > 0.4) for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); g.beginPath(); g.arc(mx, my, 16 + t * 40, -0.7, 0.5); ink(LAMP, 0.7 * (1 - t) * cut, 1.3); }
    },

    carry({ s, now }) {
      const F = 190, k = ramp(s, 0.2, 7); stage(now, F); house(330, F + 6, 96, 78, { lit: 0.9, door: -0.45, win: 0.4 });
      for (let n = 0; n < 9; n++) sheaf(300 + (n % 5) * 17 + (n > 4 ? 8 : 0), F + 22 - (n > 4 ? 16 : 0), 0.62, (n % 3 - 1) * 0.12); bad(262, F + 6, 9.5, now);
      // 一队人扛着麦捆往仓里去；脚边排着的碗是空的
      const go = lerp(-70, 0, k); for (let n = 0; n < 5; n++) { const x = go + 14 + n * 44, y = 232 + (n % 2) * 8, b = Math.abs(Math.sin(now * (k < 0.99 ? 4 : 0) + n)) * 2; sheaf(x + 16, y - 17 - b, 0.98, -1.32); poor(x, y - b, 6.4, now, 0.8); }
      for (const [n, x] of [-20, 40, 100, 160, 220].entries()) { const y = 264 + (n % 2) * 4; ell(x, y - 7, 11, 3); fill('#1a1420'); ink(CLINE, 1, 1.1); shape([[x - 11, y - 7], [x - 8, y + 3, x - 3, y + 3], [x + 3, y + 3], [x + 8, y + 3, x + 11, y - 7]]); g.closePath(); fill('#6a4a38'); ink(CLINE, 1, 1.1); }
    },

    press({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 6.4); sky(0.8); hills(120, L, R, 0.7); g.fillStyle = CLAY; g.fillRect(L, 96, R - L, 130); for (let q = 104, m = 0; q < F; q += 9, m++) { seg(L, q, R, q, CLINE, 0.2, 0.6); for (let x = L + (m % 2) * 9; x < R; x += 18) seg(x, q, x, q + 9, CLINE, 0.16, 0.6); } seg(L, 96, R, 96, CLINE, 0.95, 2); ground(F);
      // 左：榨油的长木杠，一头插在墙里，一头坠着石头，压着一摞草编的扁筐
      at(46, 160, -0.02 + 0.13 * k, () => { seg(0, 0, 126, 0, WOOD, 1, 7); seg(0, 0, 126, 0, '110,78,54', 1, 3.6); seg(112, 0, 112, 26, PALE, 0.9, 1.4); rock(112, 46, 11, 22); }); ell(46, 158, 7, 8); fill('#1a1420'); ink(CLINE, 0.9, 1);
      for (let n = 0; n < 4; n++) { const y = lerp(170, 176, k) + n * lerp(11, 9.4, k); ell(92, y, 25, 5.4); fill('#5a5030'); ink(GOLD, 0.95, 1); for (let m = -3; m <= 3; m++) seg(92 + m * 7, y - 3.6, 92 + m * 7 + 2, y + 3.6, GOLD, 0.4, 0.6); } g.beginPath(); g.rect(58, 213, 70, 9); fill('#3a4668'); ink(PALE, 0.9, 1.1); for (let m = 0; m < 3; m++) { const t = mod(now * 0.8 + m / 3, 1); ell(128, 222 + t * 14, 1.8, 2.6); fill(`rgba(255,214,110,${k > 0.05 ? 1 : 0})`); } jar(130, 262, 28, 1);
      // 右：踩酒池，红汁从高池流进低池
      path([[196, 184], [196, 222], [316, 222], [316, 184]]); fill('#2a3454'); ink(PALE, 1, 2); g.fillStyle = '#5a2f5e'; g.fillRect(198, 200, 116, 21); for (let n = 0; n < 30; n++) { ell(203 + (n % 15) * 7.6, 199 + (n > 14 ? 8 : 0) + Math.sin(now * 3 + n) * 0.8, 3.4, 3.4); fill('#6b3f86'); ink('196,140,214', 0.9, 0.7); }
      g.beginPath(); g.rect(316, 226, 48, 28); fill('#1a2038'); ink(PALE, 1, 1.6); g.fillStyle = '#7a3358'; const lv = 24 * k; g.fillRect(317, 253 - lv, 46, lv); shape([[316, 214], [330, 214, 332, 252 - lv]]); ink('206,96,130', 1, 3);
      for (const [n, x] of [222, 256, 290].entries()) poor(x, 184 - Math.abs(Math.sin(now * 3 + n * 1.3)) * 7, 6.8, now, 0.85); poor(66, 238, 6.8, now, 0.85);
      // 他们自己的碗倒扣着
      for (const x of [184, 214, 244]) { shape([[x - 11, 264], [x - 9, 252, x - 3, 252], [x + 3, 252], [x + 9, 252, x + 11, 264]]); g.closePath(); fill('#6a4a38'); ink(CLINE, 1, 1.1); } bad(390, 236, 9, now);
    },

    cry({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 4); stage(now, F, 1, 0.6);
      const H = [[-190, 60, 44], [-124, 66, 58], [-60, 58, 40], [2, 64, 66], [60, 56, 48], [116, 64, 84], [176, 60, 62], [236, 66, 94], [298, 58, 56], [356, 64, 74], [420, 60, 46], [484, 66, 64], [548, 58, 40]];
      // 三户人家里传出声音，一缕缕往天上去，到了高处就没了；天上的星一动不动
      const C = [[88, 206], [206, 214], [328, 208]]; for (const [n, [x, y]] of C.entries()) wail(x, y, now, 190, LAMP, k);
      for (const [x, w, h] of H) house(x, F + 2, w, h, { lit: 0.12, door: (x % 4) ? -0.4 : 0.4, win: (x % 4) ? 0.4 : -0.4 });
      for (const [n, [x]] of C.entries()) { const y = F + 18 + n * 5 - (n === 1 ? 0 : 4); glow(x, y, 34, 24, LAMP, 0.4); poor(x, y, 7, now, 0.55 + 0.3 * Math.sin(now * 3 + n)); for (const e of [-1, 1]) seg(x + e * 11, y + 8, x + e * 16, y + 12, RED, 0.8, 1.4); }
    },

    lane({ s, now }) {
      const H = 108, k = ramp(s, 0.8, 5.6); sky(0.9); hills(H + 2, L, R, 0.8); plane(H, '#0d1428');
      path([[190, H], [206, H], [282, 330], [110, 330]]); g.closePath(); const q = g.createLinearGradient(0, H, 0, 280); q.addColorStop(0, 'rgba(255,232,176,.95)'); q.addColorStop(1, 'rgba(180,140,70,.55)'); g.fillStyle = q; g.fill(); ink(GOLD, 1, 1.2); glow(198, H, 120, 60, GOLD, 0.75); light(198, H - 4, 8, GOLD, 1);
      for (const [y, z] of [[130, 0.5], [164, 0.75], [212, 1.1]]) for (const e of [-1, 1]) { const u = (y - H) / 222, x = 198 + e * (8 + 82 * u); lampOf(x + e * 10 * z, y, 0.8 * z, now); }
      for (const [x0, y0, x1, y1, r] of [[196, 150, 92, 158, 6], [204, 174, 330, 176, 7], [186, 206, 44, 214, 8.5], [214, 226, 356, 236, 9]]) { const v = ease(cl(k * 1.4 - (226 - y0) / 260)); line(bez(x0, y0, (x0 + x1) / 2, y0 + 12, x1, y1), v, RED, 0.35, 1.2); bad(...along(bez(x0, y0, (x0 + x1) / 2, y0 + 12, x1, y1), v), r, now, lerp(1, 0.62, v)); }
    },

    kill({ s, now }) {
      const F = 204, k = ramp(s, 1, 3.4), hit = ramp(s, 3.4, 4.2); sky(0.5); dawn(0.75); glow(60, F, 190, 80, '255,206,140', 0.8); hills(F - 2, L, R, 0.9); ground(F); sun(60, F - 6, 13, now, 1); g.fillStyle = LAND; g.fillRect(L, F, R - L, 14); seg(L, F, R, F, PALE, 0.8, 1.2);
      g.beginPath(); g.rect(L, 226, R - L, 26); fill('#3b4568'); seg(L, 226, R, 226, PALE, 0.6, 1); seg(L, 252, R, 252, PALE, 0.6, 1); rock(338, 226, 26, 32); rock(372, 230, 18, 20);
      // 早起赶路的穷人，背着一小捆柴；红光从石头后面出来，短剑在前面
      const x = lerp(70, 172, ramp(s, 0, 3)), bx = lerp(330, 222, k); gone(x - 8 * hit, 236, 9, hit); poor(x, 236, 9, now, 1 - hit);
      at(bx - 14, 233, -0.12 + 0.25 * Math.sin(Math.PI * hit), () => { path([[-34, 0], [-14, -5], [2, -4], [2, 4], [-14, 5]]); g.closePath(); fill('#c9b48a'); ink('255,236,190', 1, 1); seg(-32, 0, 0, 0, '120,96,66', 0.8, 0.7); seg(3, -7, 3, 7, WOOD, 1, 2.6); seg(3, 0, 13, 0, WOOD, 1, 3.6); }); bad(bx + 14, 236, 10.5, now);
      if (hit > 0.05) for (let n = 0; n < 5; n++) { const t = cl(hit * 1.2 - n * 0.05), y = 230 - t * (60 + n * 14); light(x + Math.sin(n * 2 + t * 3) * 10, y, 2, LAMP, 0.55 * (1 - t * 0.5)); }
    },

    dusk({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 4), v = ramp(s, 4.2, 6.6); sky(lerp(0.4, 1, k)); dawn(0.8 * (1 - k)); hills(F - 2, L, R, 0.9); dim(1 - 0.85 * k, () => sun(40, lerp(150, F + 26, k), 14, now)); ground(F);
      house(262, F + 4, 176, 128, { lit: 0, door: null, win: null }); g.beginPath(); g.rect(214, F - 82, 74, 86); fill('#1c1420'); ink(CLINE, 1, 1.4); glow(251, F - 34, 48, 56, '244,164,96', 0.5); seg(208, F - 83, 294, F - 83, WOOD, 1, 4); g.beginPath(); g.rect(318, F - 80, 12, 17); fill('rgba(244,176,104,.55)'); ink(CLINE, 1, 1);
      // 天黑下来，红光从墙角溜到门里，门帘落下，把它遮住
      const x = lerp(140, 240, ramp(s, 2.2, 4.2)); bad(x, F - 14, 9.5, now, 1 - 0.55 * v);
      const q = lerp(0.08, 1, v), y1 = F - 82 + 84 * q; g.beginPath(); g.moveTo(215, F - 82); g.lineTo(287, F - 82); g.lineTo(287, y1); for (let n = 6; n >= 0; n--) g.quadraticCurveTo(215 + n * 12 + 6 - 6, y1 + 4 + Math.sin(now * 1.6 + n) * 1.2, 215 + n * 12 - (n ? 6 : 0), y1); g.closePath(); g.globalAlpha = 0.94; fill('#5c3a44'); g.globalAlpha = 1; ink('236,170,160', 1, 1.3); for (let n = 1; n < 8; n++) seg(215 + n * 9, F - 80, 215 + n * 9 + Math.sin(now + n) * 1.2, y1 - 2, '236,170,160', 0.4, 0.9);
      if (v > 0.4) glow(240, F - 14, 26, 26, RED, 0.75 * v);
    },

    dig({ s, now }) {
      const F = 226, k = ramp(s, 0.6, 4.4), go = ramp(s, 4.6, 7); sky(0.9); hills(F, L, R, 0.7); ground(F);
      // 屋子剖开看：右边是屋里，左边是外面的黑夜；中间那道泥砖墙挖穿了
      g.fillStyle = '#231b2c'; g.fillRect(170, 70, 270, F - 70); glow(330, 170, 130, 90, '244,164,96', 0.35); g.fillStyle = '#5a4846'; g.fillRect(140, 56, 320, 16); seg(140, 56, 460, 56, CLINE, 1, 1.5); seg(140, 72, 460, 72, CLINE, 0.8, 1); for (let x = 176; x < 456; x += 24) { ell(x, 78, 4.4, 4.4); fill('#3a2a28'); ink(WOOD, 0.95, 1); }
      const X = 146, W = 30; for (let y = 72, m = 0; y < F; y += 11, m++) for (let c = 0; c < 2; c++) { const x = X + c * 15 - (m % 2 ? 7 : 0), cy = y + 5, open = cl(k * 1.3 - c * 0.25 - Math.abs(cy - 192) / 70), was = Math.abs(cy - 192) < 20; if (was && open > 0.05) continue; g.beginPath(); g.rect(Math.max(X, x), y, Math.min(15, X + W - x), 11); fill(CLAY); ink(CLINE, 0.8, 0.9); } seg(X, 72, X, F, CLINE, 1, 1.4); for (const [u, v] of k < 0.9 ? [[72, F]] : [[72, 171], [215, F]]) seg(X + W, u, X + W, v, CLINE, 1, 1.4); if (k > 0.3) { g.fillStyle = '#16203c'; g.fillRect(X - 1.5, 171, 4, 44); }
      for (let n = 0; n < 12; n++) { const q = cl(k * 1.6 - n * 0.07); if (q > 0) { const x = lerp(X, X - 12 - RN[n] * 42, q), y = lerp(180 + RN[n + 20] * 34, F + 2 + RN[n + 40] * 14, q * q); at(x, y, RN[n + 60] * 3 * q, () => { g.beginPath(); g.rect(-5, -3.6, 10, 7.2); fill(CLAY); ink(CLINE, 0.95, 0.9); }); } }
      jar(284, F + 2, 46, 1); jar(312, F + 4, 34, 1); bale(356, F + 4, 34, 24, 1); lampOf(338, 128, 1.1, now, 1); g.beginPath(); g.rect(322, 139, 26, 5); fill(CLAY); ink(CLINE, 1, 1); light(398, F - 8, 6.5, LAMP, 0.4); light(414, F - 5, 4, LAMP, 0.35);
      const x = lerp(112, 232, go); bad(x, 194 + (1 - go) * Math.sin(now * 7) * 1.4 * (1 - ramp(s, 4.2, 4.6)) + Math.max(0, go * 2 - 1) * 14, 9, now);
      if (go < 0.05) at(122, 194, -0.3 + 0.35 * Math.sin(now * 7), () => { seg(-4, 0, 20, 0, WOOD, 1, 2.6); path([[18, -5], [32, 0], [18, 5]]); g.closePath(); fill('#c9b48a'); ink('255,236,190', 1, 1); });
    },

    morning({ s, now }) {
      const H = 128, k = ramp(s, 0.4, 4.4), F = 176; sky(0.4); dawn(0.35 + 0.6 * k); glow(36, H, 260, 110, '255,214,150', 0.9 * k); hills(H + 2, L, R, 0.8); dim(k, () => sun(36, lerp(H + 16, H - 26, k), 15, now)); g.fillStyle = '#5a4a44'; g.fillRect(L, H, R - L, 600); g.fillStyle = `rgba(255,206,140,${0.3 * k})`; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, '255,230,190', 0.8, 1.2); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.4, R, H + n * n * 2.4, '255,226,180', 0.16, 0.7);
      // 太阳在左边升起，每座房子往右拖出一条黑影；红光都缩在黑影里
      const HS = [[104, F, 54, 50], [206, F + 36, 66, 60], [330, F - 6, 54, 50], [-120, F + 20, 64, 54], [470, F + 26, 64, 56], [610, F, 60, 50]];
      for (const [x, y, w] of HS) { const l = 104 * k + 14; path([[x + w / 2 - 2, y - 3], [x + w / 2 + l, y + 4], [x + w / 2 + l + 6, y + 26], [x - w / 2 + 2, y]]); g.closePath(); fill('#0b0d1a'); }
      for (const [x, y, w, h] of HS) house(x, y, w, h, { lit: 0, door: -0.4, win: null });
      for (const [n, [x, y, w]] of HS.entries()) { bad(x + w / 2 + lerp(66, 28, k), y + 8, 8, now, 0.9); if (n % 2) bad(x + w / 2 + lerp(90, 50, k), y + 13, 6.5, now, 0.8); }
    },

    drift({ s, now }) {
      const k = ramp(s, 0.6, 6.4); sky(0.8); hills(104, L, R, 0.9); g.fillStyle = '#2a2a3c'; g.fillRect(L, 102, R - L, 300); seg(L, 102, R, 102, PALE, 0.7, 1);
      // 岸上是裂开的地和荆棘；葡萄园在远处，路上没有人；红光坐在几根草秆上，漂走了
      for (let n = 0; n < 34; n++) { const x = L + n * 37 + RN[n] * 20, y = 112 + RN[n + 40] * 46; path([[x, y], [x + 12, y + 5], [x + 9, y + 14], [x + 24, y + 17]]); ink(CLINE, 0.5, 1); seg(x + 12, y + 5, x + 25, y + 2, CLINE, 0.4, 0.8); }
      for (const [x, y] of [[40, 152], [96, 128], [150, 158], [-70, 140], [-180, 156], [560, 150], [680, 134]]) for (let m = -3; m <= 3; m++) { const tx = x + m * 6, ty = y - 17 + Math.abs(m) * 2.6; seg(x, y, tx, ty, CLINE, 0.85, 1.2); seg((x + tx) / 2, (y + ty) / 2, (x + tx) / 2 + 3, (y + ty) / 2 - 4, CLINE, 0.8, 0.8); }
      path([[250, 164], [266, 164], [306, 116], [300, 116]]); g.closePath(); fill('#6a5a50'); for (const [x, y] of [[286, 124], [324, 122], [362, 126], [312, 146], [354, 150], [396, 142], [300, 168], [346, 172]]) vine(x, y, 0.44, now, [6, 8, 6]);
      river(182, 270, now, 60); const x = lerp(20, 316, k), y = 224 + Math.sin(now * 2.1) * 3; for (let n = 1; n < 6; n++) { shape([[x - n * 20, y + 8], [x - n * 20 - 8, y + 3 - n, x - n * 20 - 18, y + 6 + n * 2]]); ink(LAMP, 0.8 - n * 0.12, 1.3); }
      at(x, y + 9, Math.sin(now * 2.6) * 0.09, () => { for (let n = -2; n <= 2; n++) seg(-26 + n * 2, n * 1.6, 24 + n * 3, n * 1.4, GRAIN, 1, 1.8); seg(-10, -4, -10, 4, WOOD, 1, 1.6); seg(10, -4, 10, 4, WOOD, 1, 1.6); }); bad(x, y - 2, 8.5, now);
    },

    snow({ s, now }) {
      const F = 176, k = ramp(s, 0.8, 5.6); sky(0.5); dawn(0.3); sun(326, 40, 15, now); for (let n = 0; n < 4; n++) { const y = 74 + n * 20; const pts = []; for (let x = 260; x < 420; x += 6) pts.push([x, y + Math.sin(x * 0.09 + now * 3 + n) * 2.4]); path(pts); ink('255,206,140', 0.5, 1); }
      hills(F, L, R, 0.7); const M = [[-60, F], [10, 104], [46, 78], [92, 26], [130, 62], [160, 88], [238, F]]; path(M); g.closePath(); fill('#26325a'); path(M); ink(LAMP, 0.9, 1.6); path([[92, 26], [104, 84], [86, 130], [100, F]]); ink(PALE, 0.4, 0.9);
      // 雪线一直往山尖退；溪水短了、断了，只剩河床的石头
      const y1 = lerp(132, 36, k); g.save(); path(M); g.closePath(); g.clip(); const Z = [[-70, -10], [-70, y1]]; for (let n = 0; n <= 16; n++) Z.push([-60 + n * 20, y1 + (n % 2 ? 9 : -5) * (0.4 + 0.6 * (1 - k))]); Z.push([270, -10]); path(Z); g.closePath(); fill('#dfe8fb'); ink('255,255,255', 1, 1.2); g.restore();
      const S = bez(100, 120, 96, 150, 128, 160, 12).concat(bez(128, 160, 190, 168, 236, F + 4, 14)).concat(bez(236, F + 4, 320, F + 14, 440, F + 6, 16)); path(S); ink(CLINE, 0.5, 9); path(S); ink('58,50,58', 1, 7.4); for (let n = 0; n < 16; n++) { const [x, y] = along(S, 0.12 + n * 0.055); path([[x - 6, y - 2], [x - 1, y + 1.6], [x + 4, y - 1], [x + 8, y + 2]]); ink(CLINE, 0.6 * k, 0.8); if (n % 3 === 1) rock(x, y + 5, 4 + RN[n] * 3, 4 + RN[n + 7] * 3); }
      const w = cl(1 - k * 1.05); if (w > 0.03) { path(S.slice(0, Math.max(2, Math.round(S.length * w)))); ink('86,140,206', 1, 7.4 * (0.35 + 0.65 * w)); path(S.slice(0, Math.max(2, Math.round(S.length * w)))); ink(LAMP, 0.9, 1.6); }
      below(F + 18, now, 1, 24); const q = ramp(s, 2.6, 6.6); for (const [n, x] of [168, 244, 316].entries()) { const v = ease(cl(q * 1.4 - n * 0.2)), y = lerp(F + 8, 240 + n * 7 - (n === 1 ? 10 : 0), v); gone(x, y, 7, v); bad(x, y, 7, now, 1 - v); }
    },

    snap({ s, now }) {
      const F = 214, c = ramp(s, 0.8, 2.6), k = cl((s - 2.6) / 1.5) ** 2; stage(now, F); zoom(1.22, 236, () => { for (const [x, z] of [[-90, 1.3], [-210, 1.6], [470, 1.5], [620, 1.2]]) tree(x, F + 2, z, now);
      const X = 146, Y = F - 40; shape([[X - 15, F + 6], [X - 10, F - 14, X - 9, Y], [X - 5, Y - 6], [X - 2, Y + 3], [X + 3, Y - 8], [X + 9, Y + 1], [X + 10, F - 14, X + 17, F + 6]]); g.closePath(); fill('#5b4334'); ink(WOOD, 1, 1.5); for (const q of [-5, 1, 6]) seg(X + q, F, X + q * 0.7, Y + 6, WOOD, 0.45, 0.8); for (const e of [-1, 1]) { shape([[X + e * 13, F + 3], [X + e * 26, F + 2, X + e * 36, F + 12]]); ink(WOOD, 1, 3); }
      at(X + 2, Y, k * 1.62 + Math.sin(now * 14) * 0.012 * c * (1 - k), () => { shape([[-9, 0], [-6, -4], [-1, 3], [3, -5], [9, 1], [7, -30, 5, -62], [-6, -62], [-8, -30, -9, 0]]); g.closePath(); fill('#5b4334'); ink(WOOD, 1, 1.5); for (const [dx, dy] of [[-34, -92], [32, -96], [-12, -118], [20, -122]]) { shape([[0, -58], [dx * 0.4, -72, dx, dy]]); ink(WOOD, 1, 3); } for (const [dx, dy, r] of [[-36, -92, 21], [34, -96, 22], [-14, -122, 24], [20, -126, 21], [0, -98, 24]]) { ell(dx, dy, r, r * 0.88); fill('#4a2f38'); ink('226,140,116', 0.95, 1.3); for (const q of [0.68, 0.36]) { g.beginPath(); g.arc(dx, dy, r * q, 0.3, 2.3); ink('226,140,116', 0.45, 0.8); } } });
      for (let n = 0; n < 9; n++) { const q = cl(ramp(s, 2.5, 4.4) * 1.2 - n * 0.02); if (q > 0) at(X + (RN[n] - 0.3) * 60 * q, lerp(Y, F + 6 + RN[n + 9] * 16, q * q), n, () => seg(-5, 0, 5, 0, WOOD, 1, 1.8)); } if (k > 0.9) for (let n = 0; n < 10; n++) { const t = cl((s - 4) * 0.8); ell(230 + n * 15, F + 6 - Math.sin(Math.PI * t) * (8 + RN[n] * 16), 5 + 6 * t, 3 + 3 * t); fill(`rgba(190,170,160,${0.3 * (1 - t)})`); }
      });
    },

    raise({ s, now }) {
      const F = 222, dn = 1 - ramp(s, 0.2, 1.4), k = ramp(s, 1.8, 5.2); stage(now, F, 0.9); above(0.35 + 0.65 * k, 200, F + 20);
      // 眼看要灭的红光，照着光又起来；脚底下的石头升起来，把它托住
      if (k > 0.02) { rock(256, F + 18, 40, 44 * k); rock(146, F + 18, 44, 52 * k); rock(200, F + 22, 62, 84 * k, LAMP, '#3a4263'); }
      const y = lerp(F + 2, F - 78, k); gone(200, y, 11, 1 - k); bad(200, y, lerp(6, 13, k), now, Math.max(0.2 + 0.8 * dn * (s < 1.4 ? 1 : 0), 0.18 + 0.82 * k)); for (const [x, q] of [[48, 236], [94, 248], [308, 250], [352, 238]]) poor(x, q, 6.5, now, 0.7);
    },

    reap({ s, now }) {
      const F = 176, up = ramp(s, 0.3, 2.4), cut = ramp(s, 3, 6.4); stage(now, F, 0.95, 0.9); const sx = lerp(-10, 236, cut);
      zoom(1.12, 262, () => {
      for (let r = 0; r < 4; r++) { const y = F + 22 + r * 21, z = 0.8 + r * 0.16; for (let n = 0; n < 78; n++) { const x = L + 8 + n * 16 + RN[n + r * 80] * 8, red = r === 2 && [40, 120, 196, 268, 344].some((q) => Math.abs(q - x) < 8), top = (30 + RN[n + r * 80 + 40] * 6) * z, h = red ? top + 58 * up : top; if (x > -60 && x < sx) { const hh = red ? 24 : top - 16; stalk(x, y, Math.max(8, hh * 0.62), now, { head: 0, c: red ? '236,146,104' : GRAIN }); if (red || n % 3 === 0) at(x + 9, y + 5 + RN[n] * 5, 1.35 + RN[n + 9] * 0.5, () => { for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(e * 1.5, -m * 2.7, 1.3, 2.1, e * 0.5); fill(`rgb(${red ? RED : GRAIN})`); } if (red) light(0, -4, 3, RED, 0.45); }); } else { stalk(x, y, h, now, { c: red ? '236,146,104' : GRAIN }); if (red) light(x, y - h - 6, 4 + 3 * up, RED, 1); } } }
      // 青铜镰刀，贴着麦头扫过去
      if (cut > 0.005) at(sx - 14, 168 + Math.sin(now * 2) * 1.5, 0.18, () => { g.beginPath(); g.arc(0, 14, 40, -2.0, 0.42); g.arc(-5, 19, 34, 0.42, -1.95, true); g.closePath(); fill('#c9a66a'); ink('255,232,180', 1, 1.4); at(-17, -23, 0.5, () => { seg(0, 0, -30, 8, WOOD, 1, 5); seg(0, 0, -30, 8, '110,78,54', 1, 2.2); }); });
      });
    },

    end({ s, now }) {
      sky(1); hills(210, L, R, 0.7); moon(330, 48, 0.8); circle(now, { who: 1, near: 0.7, talk: ramp(s, 0.3, 2) });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
