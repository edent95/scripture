// 《楞伽经》第 5 页（第四品「现证」）的画面，也是第 4–10 页共用的零件（lanka）。
// 全书说法照《唯识三十颂》：最深的识（阿赖耶）= 底下的深蓝大海，识 = 海面的波浪和蓝白光；凭想象安上去的 = 白虚线；执取 = 红；不再分别 = 海平了、金光。
// 佛 = 莲花座上的金光（不画样子）；大慧 = 坐小莲花的白金光，稍大；别的菩萨 = 白金光；声闻、独觉 = 坐草垫的蓝白光；外道 = 青光（ASK）；众生 = 小金点；
// 夜叉、罗刹 = 暗紫光加散开的烟（L.shade），没有脸也没有身子。零件大多来自 mula（《中论颂》第 1 品）和法华经的 tools。
import { ASK, BODHI, EARTH, FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RED, RND, TAU, WATER, cl, lerp, makeFilm, mula, ramp, starts } from './mulamadhyamakakarika-1.js';
export { ASK, BODHI, EARTH, FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RED, RND, TAU, WATER, cl, lerp, makeFilm, ramp, starts };
export const DEEP = '96,150,214', DUSK = '150,112,214', WHITE = '244,240,228';

export const lanka = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const M = mula(K), { T } = M, { veil, flood, glow, rays, sh, box, tree, lotus, crag } = T;
  const mink = (c, a, w = 1) => (M.dot ? ink(c, Math.max(a, 0.9), Math.max(w, 1.5)) : ink(c, a, w)); // 虚线状态时描粗一点
  const dash = (f, d = [4, 4]) => { g.setLineDash(d); f(); g.setLineDash([]); };
  /** 大海或大河，水面在 y0，画满宽屏。amp 起伏；gold 变金多少；seeds 水里带着多少种子（习气）；f 流了多远 */
  const deep = (y0, { amp = 3, gold = 0, seeds = 0, rows = 13, f = T.now * 0.8, foam = 0 } = {}) => {
    const mix = (a, b) => a.map((v, i) => Math.round(lerp(v, b[i], gold))).join(','), q = g.createLinearGradient(0, y0, 0, y0 + 150);
    q.addColorStop(0, `rgb(${mix([34, 78, 128], [150, 120, 66])})`); q.addColorStop(1, `rgb(${mix([12, 26, 56], [44, 44, 62])})`);
    const top = (x, k = 0) => y0 + Math.pow(k, 1.35) * 4.6 + Math.sin(x * 0.021 - f * 1.5 + k * 1.7) * amp * (1 + k * 0.05) + Math.sin(x * 0.053 - f * 2.6 + k) * amp * 0.45;
    const line = (k) => { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, top(x, k)]); return pts; };
    path(line(0)); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fillStyle = q; g.fill();
    for (let k = 0; k < rows; k++) { path(line(k)); ink(gold > 0.5 ? '255,226,158' : k % 3 ? DEEP : LAMP, k ? 0.42 - k * 0.015 : 0.95, k ? 0.9 : 1.6); }
    for (let n = 0; n < 34 * seeds; n++) { const x = L + (((RND[n] * 1240 + f * (26 + RND[n + 40] * 16)) % 1240) + 1240) % 1240, k = 1.5 + RND[n + 80] * 9; light(x, top(x, k) + 2, 1.7, GOLD, 0.95); }
    if (foam > 0.05) for (let n = 0; n < 44; n++) { const x = L + ((RND[n + 200] * 1240 + f * 45) % 1240), k = RND[n + 240] * 10, w = 14 + RND[n] * 22; path([[x, top(x, k)], [x + w * 0.5, top(x + w * 0.5, k)], [x + w, top(x + w, k)]]); ink('240,248,255', 0.75 * foam, 1.6); }
    return top;
  };
  /** 楞伽山顶：四面是海，中间一块山顶平地。佛在右，大慧在左。say -1 大慧在问，1 佛在答，0 都静着 */
  const summit = () => { sky(1); deep(150, { amp: 1.6, rows: 9 }); path([[-130, 330], [-96, 262], [-70, 240], [-42, 206], [4, 197], [70, 201], [150, 196], [240, 200], [330, 196], [396, 199], [440, 208], [474, 244], [500, 262], [530, 330]]); g.closePath(); fill('#232842'); ink(PALE, 0.85, 1.3); for (let n = 0; n < 46; n++) { const x = lerp(-70, 460, RND[n + 12]), y = 208 + RND[n + 70] * 80; seg(x, y, x - 4 - RND[n] * 6, y + 6 + RND[n + 3] * 6, PALE, 0.2, 0.8); } tree(-14, 202, 0.62, { bloom: 0.35 }); tree(404, 202, 0.7, { bloom: 0.35 }); };
  const flowDots = (x0, y0, x1, y1, c, a = 1, n = 12, bow = 14, r = 1.8) => { if (a <= 0.02) return; for (let k = 0; k < n; k++) { const v = (T.now * 0.22 + k / n) % 1; ell(lerp(x0, x1, v), lerp(y0, y1, v) - Math.sin(v * Math.PI) * bow, r, r); fill(`rgba(${c},${a * Math.min(1, v * 6, (1 - v) * 6)})`); } };
  /** 月亮在水里的碎光：长短不一、左右错开 */
  const glint = (x, y0, y1, k, w0 = 5) => { if (k <= 0.02) return; for (let n = 0; n < 26; n++) { const v = n / 25, y = lerp(y0, y1, v), w = (w0 + v * 15) * (0.35 + RND[n + 11] * 0.8) * k, q = x + (RND[n + 50] - 0.5) * (8 + v * 30) + Math.sin(T.now * 1.1 + n) * 2; seg(q - w, y, q + w, y, GOLD, 0.8 * k * (1 - v * 0.55), 1.3); } };
  /** 大慧：坐一朵小莲花的白金光 */
  const maha = (x, y, a = 1, r = 6) => { glow(x, y - r * 0.6, r * 8, BODHI, 0.3 * a); T.bodhi(x, y, r, a); };
  const court = (say = 0, a = 1, mx = 136) => { summit(); T.enthroned(262, 204, 104, 1); for (let n = 0; n < 7; n++) { T.bodhi(330 + (n % 4) * 20 + (n > 3 ? 9 : 0), 226 + (n > 3 ? 16 : 0) + RND[n] * 5, 2.6); T.monk(26 + (n % 4) * 18 + (n > 3 ? 8 : 0), 228 + (n > 3 ? 14 : 0) + RND[n + 9] * 5, 3); } maha(mx, 216, 1, 6.4); if (say < 0) flowDots(mx + 12, 206, 232, 150, BODHI, a, 11, 16); if (say > 0) flowDots(238, 142, 150, 204, GOLD, a, 11, 16, 2); };
  /** 睡的地方：平铺的草席，席尾一块叠好的布。睡着的人 = 席边正中稍上方一点暗光；醒了变亮 */
  const bed = (x, y, k = 1, awake = 0) => at(x, y, 0, () => { g.scale(k, k); path([[-58, -4], [54, -6], [64, 8], [-54, 11]]); g.closePath(); fill('#6a5a3a'); ink(GOLD, 0.85, 1); for (let n = 1; n < 11; n++) seg(-58 + n * 10.4, -5, -54 + n * 10.7, 10, GOLD, 0.35, 0.7); sh('M32 -4 C32 -10 40 -11 48 -9 C54 -11 60 -8 60 -3 C61 1 58 4 50 3 C42 5 33 3 32 -4 Z'); fill('#6e7ea4'); ink(BODHI, 0.8, 0.9); for (const u of [-6, -2]) { g.beginPath(); g.moveTo(35, u + 2); g.quadraticCurveTo(46, u - 3, 57, u + 2); ink(BODHI, 0.5, 0.8); } light(0, -10 - awake * 5, 5.4 + awake * 1.6, LAMP, lerp(0.5, 1, awake)); });
  /** 梦：占满上半个夜空，往下慢慢化掉，没有边框。floor 是化完的高度 */
  const dream = (floor, a, f) => { if (a <= 0.02) return; g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + floor); g.clip(); veil(a, f); const q = g.createLinearGradient(0, floor - 62, 0, floor); q.addColorStop(0, 'rgba(24,38,70,0)'); q.addColorStop(1, 'rgba(24,38,70,1)'); g.fillStyle = q; g.fillRect(L, floor - 62, R - L, 63); g.restore(); };
  /** 从睡的人升到梦里的小点 */
  const rise = (x0, y0, x1, y1, a = 1) => { for (let k = 0; k < 9; k++) { const v = (T.now * 0.2 + k / 9) % 1; ell(lerp(x0, x1, v), lerp(y0, y1, v), 1.7, 1.7); fill(`rgba(${LAMP},${a * Math.sin(Math.PI * v) * 0.8})`); } };
  /** 鬼神：一团暗紫光，散开的烟。没有脸、没有身子。gone 散掉多少 */
  const shade = (x, y, k = 1, a = 1, gone = 0, c = DUSK) => { if (a <= 0.02) return; veil(a, () => { for (let n = 0; n < 16; n++) { const v = RND[n + 31], w = Math.sin(T.now * 0.7 + n * 1.7 + x) * 4; glow(x + ((RND[n + 63] - 0.5) * lerp(96, 60, v) + w) * k * (1 + gone * 1.6), y - (4 + v * 20 + gone * 40 * v) * k, lerp(20, 15, v) * k, n % 3 ? c : '60,36,96', (n % 3 ? 0.34 : 0.5) * (1 - gone * 0.7)); } for (const e of [-22, 0, 22]) glow(x + e * k, y - 12 * k, 22 * k, c, 0.4 * (1 - gone)); for (let n = 0; n < 7; n++) { const v = (T.now * 0.13 + n / 7) % 1; glow(x + ((n - 3) * 13 + Math.sin(n * 2.3 + v * 3) * 8) * k, y - (22 + v * 24) * k, 12 * k, c, 0.22 * Math.sin(Math.PI * v)); } }); };
  /** 门：一道抹了泥的厚土墙，中间开一个方口，上面一根木梁；墙头盖着草 */
  const gate = (x, y, w, h) => { for (const e of [-1, 1]) { const a = x + e * w, b = x + e * (w + 74), P = [[a, y + 2], [a, y - h], [lerp(a, b, 0.5), y - h + 5], [b, y - h * 0.8], [b + e * 7, y - h * 0.4], [b + e * 11, y + 4]]; path(P); g.closePath(); fill('#5a4438'); ink(OCHRE, 0.95, 1.2); for (let n = 0; n < 16; n++) { const u = 0.06 + RND[n + (e > 0 ? 40 : 0)] * 0.84, v = 0.1 + RND[n + 90] * 0.62, X = lerp(a, b, u); seg(X, y - h * v, X + 7, y - h * v - 1, OCHRE, 0.35, 0.9); } for (let n = 0; n < 13; n++) { const u = n / 12, X = lerp(a, b, u), Y = y - h + (u < 0.5 ? u * 10 : lerp(5, h * 0.2, u * 2 - 1)); seg(X, Y - 5, X + e * 5, Y + 7, GOLD, 0.7, 1.6); } } box(x - w - 9, y - h - 7, w * 2 + 18, 9, '#6a4a30', GOLD, 1, 1.1); };
  /** 荒草石头山坡，从左下往右上十级平台。返回每一级站的位置 */
  const STEPS = Array.from({ length: 10 }, (_, n) => [30 + n * 36, 262 - n * 20.5]);
  const steps = (a = 1, ghost = 0, lit = -1) => { const f = () => { if (!M.dot) { for (let n = 9; n >= 0; n--) { const [x, y] = STEPS[n]; path([[x - 24, y + 26], [R, y + 26], [R, 700], [x - 24, 700]]); g.closePath(); fill('#262c48'); } } for (let n = 9; n >= 0; n--) { const [x, y] = STEPS[n]; path([[x - 24, y + 7], [x + 14, y + 6], [n === 9 ? R : 560, y + 6 + (n === 9 ? 0 : 0)], [n === 9 ? R : 560, y + 27], [x - 24, y + 27]]); g.closePath(); M.fill(n % 2 ? '#2b3150' : '#262c48'); path([[x - 24, y + 27], [x - 24, y + 7], [x + 16, y + 6]]); mink(n <= lit ? GOLD : PALE, 0.9, n <= lit ? 2 : 1.3); } }; veil(a, () => { if (ghost > 0) M.faint(ghost, f); else f(); }); if (!ghost) for (let n = 0; n < 60; n++) { const k = Math.floor(RND[n] * 10), [x, y] = STEPS[k]; seg(x - 18 + RND[n + 60] * 26, y + 12 + RND[n + 90] * 8, x - 22 + RND[n + 60] * 26, y + 19 + RND[n + 90] * 8, PALE, 0.22, 0.8); } };
  /** 一小片世界：山、河、树、草屋。画在原点附近 */
  const scenery = (k = 1) => { g.save(); g.scale(k, k); path([[-104, 6], [-70, -34], [-50, -20], [-20, -56], [12, -14], [40, -34], [98, 6]]); g.closePath(); M.fill('#34406c'); mink(PALE, 0.95, 1.3); sh('M-112 6 L108 6 L120 34 L-122 34 Z'); M.fill('#1f3f3a'); mink(JADE, 0.8, 1); sh('M-10 6 C6 14 -26 20 -14 34 L22 34 C24 24 14 14 2 6 Z'); M.fill('#2a5c94'); mink(LAMP, 0.9, 1); g.restore(); at(-62 * k, 22 * k, 0, () => tree(0, 0, 0.42 * k)); at(62 * k, 24 * k, 0, () => T.hut(0, 0, 0.8 * k)); };
  return Object.assign(Object.create(M), { M, T, mink, glint, dash, deep, summit, court, maha, bed, dream, rise, shade, gate, STEPS, steps, scenery, flowDots });
};

export const BEATS = [
  { at: '大慧菩萨又向佛请教', set: 'ask', dur: 6, p: {} },
  { at: '不会在灭尽定之乐的门口迷惑', set: 'door', dur: 7, p: {} },
  { at: '从第六地开始', set: 'climb', dur: 7.5, p: {} },
  { at: '到了第七地', set: 'pools', dur: 8, p: {} },
  { at: '到了第八地，心', set: 'calm', dur: 7, p: {} },
  { at: '劈成两半', set: 'split', dur: 7.5, p: {} },
  { at: '被这种快乐带走了', set: 'drift', dur: 7.5, p: {} },
  { at: '诸佛用定的力量把他们挽住', set: 'hold', dur: 7.5, p: {} },
  { at: '为什么还要分成一级一级', set: 'ladder', dur: 8, p: {} },
  { at: '他们看见了那扇快乐的门', set: 'back', dur: 7.5, p: {} },
  { at: '要渡过一条大河', set: 'flood', dur: 7.5, p: {} },
  { at: '他就醒了', set: 'awake', dur: 6.5, p: {} },
  { at: '从前见过、听过、经历过', set: 'traces', dur: 8, p: {} },
  { at: '这就是菩萨的涅槃', set: 'onward', dur: 7, p: {} },
  { at: '色究竟天', set: 'summit', dur: 7.5, p: {} },
  { at: '就像从火中放射出光芒', set: 'fire', dur: 8, p: {} },
  { at: '第十地就是初地', set: 'level', dur: 8.5, p: {} },
];

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const S = lanka(K), { T, M, dash, deep, court, bed, dream, rise, gate, STEPS, steps, scenery, flowDots } = S, { veil, flood, glow, rays, tree, ground, hills } = T;
  /** 一条路，从近处弯到 (x, y) */
  const pathTo = (x, y, w = 60) => { const f = (u) => [lerp(200, x, u) + Math.sin(u * 3) * 34 * (1 - u), lerp(300, y, 1 - (1 - u) ** 1.6), lerp(w, 9, 1 - (1 - u) ** 1.6)]; const l = [], r = []; for (let n = 0; n <= 24; n++) { const [a, b, c] = f(n / 24); l.push([a - c, b]); r.unshift([a + c, b]); } path([...l, ...r]); g.closePath(); fill('#5a4a42'); ink(OCHRE, 0.6, 1); return f; };
  const lake = (still) => { sky(1); hills(142); deep(150, { amp: lerp(5, 0.25, still), rows: 8 }); };
  const shore = (y = 206) => { g.beginPath(); g.moveTo(L, y + 8); for (let x = L; x <= R; x += 20) g.lineTo(x, y + Math.sin(x * 0.02) * 5); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#22303a'); ink(PALE, 0.7, 1.1); T.grass(y + 8, 286, 70); };
  return M.stage({
    ask: (t) => court(-1, t(0.5, 0.75), lerp(50, 136, t(0, 0.55))),
    // 门里是一片静静的水；人走到门口
    door: (t) => { lake(1); glow(236, 150, 120, GOLD, 0.6); for (let n = 0; n < 5; n++) seg(236 - 34 + n * 5, 158 + n * 7, 236 + 34 - n * 5, 158 + n * 7, GOLD, 0.7, 1.4); shore(200); const f = pathTo(236, 204); gate(236, 208, 40, 96); tree(70, 220, 0.9); tree(-120, 226, 1); tree(380, 224, 0.8); const u = lerp(0.12, 0.72, t(0.05, 0.85)), [x, y] = f(u); light(x, y - 8, lerp(7, 5.4, u), LAMP, 1); },
    // 十级平台，三个人都走到第六级；上面还有四级
    climb: (t) => { sky(1); hills(214); steps(1, 0, 5); glow(360, 70, 90, GOLD, 0.35); const k = t(0.04, 0.9) * 5; [[0, BODHI, 5.6], [0.7, LAMP, 5], [1.4, LAMP, 5]].forEach(([d, c, r], n) => { const q = cl(k * 1.28 - d, 0, 5), i = Math.min(4, Math.floor(q)), v = q - i, [x0, y0] = STEPS[i], [x1, y1] = STEPS[i + 1], o = [13, 0, -13][n]; light(lerp(x0, x1, v) + o, lerp(y0, y1, v) - 4 - Math.sin(v * Math.PI) * 9, r, c, 1); }); },
    // 左：走到哪里，水都是平的；右：自己垒石头围出来的一圈平水，圈外照样起浪
    pools: (t) => { sky(1); hills(118); const q = t(0.08, 0.75), top = deep(130, { amp: 5, rows: 16 }), x = lerp(40, 118, q); // 左
      for (const [r, a] of [[1, 0.35], [0.86, 0.5], [0.7, 0.8]]) { ell(x, 206, 92 * r, 46 * r); fill(`rgba(36,74,120,${a})`); } for (let n = 0; n < 7; n++) { const v = (n - 3) * 11, w = 78 * Math.sqrt(1 - (v / 46) ** 2); seg(x - w, 206 + v, x + w, 206 + v, LAMP, 0.35, 1); } glow(x, 196, 80, BODHI, 0.45); T.bodhi(x, 200, 6.6);
      g.save(); g.translate(-32, 0); g.beginPath(); g.moveTo(R + 60, 140); g.lineTo(420, 146); g.quadraticCurveTo(352, 158, 344, 200); g.quadraticCurveTo(346, 250, 300, 300); g.lineTo(R + 60, 700); g.closePath(); fill('#26343a'); ink(PALE, 0.8, 1.2); tree(404, 190, 0.7); // 右：岸
      const P = (u) => [352 - Math.sin(u * Math.PI) * 112, 158 + u * 118]; g.beginPath(); g.moveTo(...P(0)); for (let u = 0; u <= 1.001; u += 0.1) g.lineTo(...P(u)); g.quadraticCurveTo(350, 240, 344, 200); g.quadraticCurveTo(346, 170, 352, 158); g.closePath(); veil(ramp(q, 0.55, 1), () => { fill('#244a78'); }); for (let n = 0; n < 7; n++) seg(276, 178 + n * 12, 336, 178 + n * 12, LAMP, 0.35 * ramp(q, 0.6, 1), 1); for (let n = 0; n < 15; n++) { const [X, Y0] = P(n / 14), k = ramp(q * 18, n, n + 3); veil(k, () => { const Y = Y0 - (1 - k) * 24; path([[X - 13, Y + 7], [X - 10, Y - 6], [X + 2, Y - 10], [X + 12, Y - 4], [X + 13, Y + 7]]); g.closePath(); fill('#5a5668'); ink(PALE, 0.95, 1.1); seg(X - 4, Y - 7, X - 2, Y + 1, PALE, 0.4, 0.8); }); } T.monk(372, 214, 6); g.restore(); },
    // 起伏的海平下来
    calm: (t) => { const k = t(0.1, 0.8); sky(1); moon(200, 62, 1); const top = deep(150, { amp: lerp(17, 0.3, k), rows: 15, foam: 1 - k }); S.glint(200, 156, 260, k); [[92, BODHI], [200, LAMP], [308, LAMP]].forEach(([x, c], n) => { const y = top(x, 5) - 2; T.lotus(x, y + 8, 44, { line: n ? LAMP : BODHI, deep: ['#33405e', '#445274', '#56668a'] }); light(x, y - 14, 6, c, 1); }); },
    // 一整片心里的世界，被一条红线劈成「看的」和「被看的」
    split: (t) => { const k = t(0.35, 0.8), d = 17 * k; flood('#10182e'); const f = () => { sky(1); path([[L, 170], [-60, 128], [40, 158], [150, 122], [200, 142], [262, 70], [312, 122], [352, 96], [440, 150], [560, 116], [R, 160], [R, 200], [L, 200]]); g.closePath(); fill('#2c3862'); ink(PALE, 0.9, 1.3); K.light(330, 48, 6, GOLD, 0.9); flood('#1f3a38', 172); seg(L, 172, R, 172, JADE, 0.7, 1); T.grass(182, 288, 90); tree(262, 212, 0.95); T.hut(338, 214, 1.3); glow(92, 210, 90, LAMP, 0.55); T.monk(92, 212, 8); dotLine(); }, dotLine = () => T.dotted((u) => [lerp(110, 234, u), 208 - Math.sin(u * Math.PI) * 8], 12, LAMP, 0.7 * (1 - k), 1.4); const cut = Array.from({ length: 29 }, (_, n) => [200 + Math.sin(n * 0.55) * 5, -250 + n * 20]).concat([[200, 310]]); for (const e of [-1, 1]) { g.save(); g.translate(e * d, 0); path([...cut, [e < 0 ? L - 60 : R + 60, 310], [e < 0 ? L - 60 : R + 60, -400]]); g.closePath(); if (k > 0.01) g.clip(); if (k > 0.01 || e < 0) f(); g.restore(); if (k > 0.01) { path(cut.map(([x, y]) => [x + e * d, y])); ink(RED, k, 2.4); } } },
    // 声闻、独觉坐在小舟一样的荷叶上，顺着平静的水往远处的光里去
    drift: (t) => { const k = t(0.05, 0.92); sky(1); hills(122); glow(290, 124, 150, GOLD, 0.6); deep(130, { amp: 0.5, rows: 14 }); for (let n = 0; n < 12; n++) { const w = 6 + n * 5; seg(290 - w - n * 5, 134 + n * 10, 290 + w - n * 5, 134 + n * 10, GOLD, 0.5 - n * 0.03, 1.2); } for (let n = 0; n < 6; n++) { const q = cl(k * 1.15 - n * 0.09) * 0.86, x = lerp(96 + n * 26, 226 + n * 20, q), y = lerp(246 - (n % 3) * 26, 146 + (n % 2) * 13 + (n % 3) * 3, q), z = lerp(1, 0.5, q); ell(x, y + 7 * z, 24 * z, 7 * z); fill('#2f6a4a'); ink(JADE, 0.95, 1.1); light(x, y - 1, 5.6 * z, LAMP, 1); for (let m = 1; m < 5; m++) seg(x - 12 * z - m * 5, y + 9 * z + m * 6 * z, x + 12 * z - m * 5, y + 9 * z + m * 6 * z, LAMP, 0.3 - m * 0.05, 1); } },
    // 天上的诸佛伸下光，把菩萨挽回岸上；岸上有等着的众生
    hold: (t) => { const k = t(0.25, 0.85), a = t(0, 0.25); sky(1); hills(112); glow(360, 116, 120, GOLD, 0.45); deep(120, { amp: 0.8, rows: 12 }); path([[L, 226], [-40, 214], [60, 206], [150, 214], [210, 236], [230, 300], [230, 700], [L, 700]]); g.closePath(); fill('#26343a'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 60; n++) { const x = lerp(-300, 178, RND[n]), y = 226 + RND[n + 60] * 54; light(x, y, 2.6, GOLD, 0.75 + 0.2 * Math.sin(T.now + n)); } for (let n = 0; n < 3; n++) { const X = lerp(300 - n * 10, 118 + n * 34, k), Y = lerp(158 + n * 26, 200 + (n % 2) * 8, k) - Math.sin(k * Math.PI) * 12, bx = 70 + n * 74, by = 62 - (n % 2) * 14; const f = (u) => [lerp(bx, X, u), lerp(by, Y, u) + Math.sin(u * Math.PI) * 26]; path(Array.from({ length: 21 }, (_, m) => f((m / 20) * a))); ink(GOLD, 0.95, 2.2); T.enthroned(bx, by + 18, 42, 1); T.bodhi(X, Y, 5.4); } },
    // 一级一级的台阶，倒映在水里那样，只剩虚线；底下是心的海
    ladder: (t) => { const k = t(0.4, 0.88); sky(1); hills(226); steps(1, k * 0.98 + 0.001, 9); deep(lerp(330, 236, k), { amp: 2, rows: 8 }); glow(200, 262, 190, LAMP, 0.4 * k); light(200, lerp(330, 254, k), 8, LAMP, k); if (k > 0.05) for (let n = 0; n < 10; n += 2) { const [x, y] = STEPS[n]; if (y < 236) flowDots(200, 246, x, y + 8, LAMP, 0.8 * k, 7, 0, 1.4); } for (let n = 0; n < 4; n++) { const [x, y] = STEPS[2 + n * 2]; light(x, y - 4, 4.6, LAMP, 1 - k * 0.6); } },
    // 走到门口，回过头，走向岸上的众生；脚边的水一直是平的
    back: (t) => { sky(1); hills(118); glow(326, 132, 110, GOLD, 0.75); deep(128, { amp: 0.4, rows: 6 }); shore(178); gate(322, 190, 34, 88); tree(392, 196, 0.7); tree(-110, 200, 0.9); for (let n = 0; n < 34; n++) { const x = lerp(-220, 120, RND[n + 4]), y = 218 + RND[n + 60] * 56; light(x, y, 2.8, GOLD, 0.6 + 0.35 * t(0.5, 1)); } const k = t(0.12, 0.9), P = (u) => [lerp(306, 142, u), lerp(196, 232, u) + Math.sin(u * Math.PI) * 12], [x, y] = P(k); for (let u = 0; u < k; u += 0.07) { const [a, b] = P(u); ell(a, b + 8, 4.6, 2); fill(`rgba(${BODHI},0.5)`); } glow(x, y, 70, BODHI, 0.5); T.bodhi(x, y, 7); },
    // 睡着的人；梦里他在大河的急流里拼命往对岸去
    flood: (t) => { sky(1); hills(226); ground(232, '#1a2238', 0.05); const a = t(0, 0.2), k = t(0.15, 0.95); dream(204, a, () => { flood('#20304c', -400); T.crag(20, 92, 110, 60, '#34385a'); T.crag(388, 92, 120, 70, '#34385a'); tree(352, 96, 0.5); deep(92, { amp: 8, rows: 14, foam: 1, f: T.now * 2 }); const x = lerp(76, 212, k), y = 134 + Math.sin(T.now * 3) * 6; for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(x - 12 - n * 9, y + 6 + Math.sin(T.now * 4 + n) * 3, 7, Math.PI * 1.1, Math.PI * 1.9); ink('240,248,255', 0.95 - n * 0.14, 1.8); } glow(x, y, 34, LAMP, 0.7); light(x, y, 7, LAMP, 1); }); rise(200, 232, 200, 206, a); bed(200, 258, 1); },
    // 醒了：河散掉，只有席子、夜和一盏灯
    awake: (t) => { sky(1); hills(214); ground(220, '#1a2238', 0.05); const k = t(0.05, 0.5); tree(20, 232, 1.05); tree(-160, 234, 1); tree(560, 234, 1.1); dream(204, 1 - k, () => { deep(92, { amp: 8, rows: 12, foam: 1, f: T.now * 2 }); }); for (let n = 0; n < 34; n++) { const u = RND[n] * TAU, d = 40 + RND[n + 40] * 90; ell(200 + Math.cos(u) * d, 100 + Math.sin(u) * d * 0.55 - k * 26, 1.7, 1.7); fill(`rgba(${LAMP},${0.8 * Math.sin(Math.PI * k)})`); } M.lamp(334, 236, 1.2, 1); glow(200, 226, 100, LAMP, 0.4 * k); bed(200, 246, 1.35, k); },
    // 梦里的大河，来自白天的东西：门外的小溪、倒水的罐子、下过的雨水坑
    traces: (t) => { sky(1); hills(166); ground(172, '#22303a', 0.05); const k = [t(0.05, 0.28), t(0.28, 0.5), t(0.5, 0.72)]; path([[-60, 172], [30, 184], [52, 206], [30, 232], [70, 262], [60, 310], [130, 310], [122, 262], [86, 232], [98, 204], [74, 182], [-10, 168]]); g.closePath(); fill('#2a5c94'); ink(LAMP, 0.9, 1.1); for (let n = 0; n < 8; n++) seg(60 + (n % 2) * 20, 198 + n * 11, 82 + (n % 2) * 18, 199 + n * 11, LAMP, 0.6, 1); M.pour(338, 216, 44, 1.1, 236, 1); M.bowl(284, 250, 0.9); const T0 = [[74, 200], [290, 236], [220, 220]]; bed(196, 262, 0.95, 1); dream(146, 0.85, () => { deep(66, { amp: 5, rows: 11, foam: 0.6, f: T.now }); dash(() => { path([[60, 66], [200, 58], [340, 66]]); ink(WHITE, 0.9, 1.6); }); }); T0.slice(0, 2).forEach(([x, y], n) => flowDots(x, y, lerp(200, x, 0.45), 112, LAMP, k[n], 10, 0, 2)); flowDots(196, 244, 200, 124, GOLD, k[2], 9, 0, 2); },
    // 继续往前走：一路把田野里的灯点起来
    onward: (t) => { sky(1); hills(150); flood('#1f3034', 156); T.grass(164, 280, 90); M.road(222, 17); const k = t(0.04, 0.95), x = lerp(40, 330, k); for (let n = 0; n < 5; n++) { const X = 66 + n * 66; M.lamp(X, 206, 1.25, cl((x - X + 10) / 26)); } M.feet(L, x - 10, 224); glow(x, 206, 70, BODHI, 0.45); light(x, 206, 7, BODHI, 1); glow(420, 150, 160, GOLD, 0.35); for (let n = 0; n < 30; n++) light(lerp(-60, 440, RND[n + 5]), 246 + RND[n + 70] * 30, 2.4, GOLD, 0.25 + 0.65 * cl((x - lerp(-60, 440, RND[n + 5])) / 30)); },
    // 天的最高一层：一层层云上面，一片明净的光
    summit: (t) => { const k = t(0.05, 0.8); sky(1); glow(200, 66, 250, GOLD, 0.25 + 0.5 * k); rays(200, 74, 70, 70 + 100 * k, 52, GOLD, 0.5 * k, 1.1); for (let r = 0; r < 5; r++) { const y = 272 - r * 34; for (let n = -4; n < 12; n++) { const i = (r * 17 + n + 4) % 90, x = 20 + n * 62 + (r % 2) * 31 + (RND[i] - 0.5) * 44 + Math.sin(T.now * 0.2 + r) * 5, w = 34 + RND[i + 90] * 32; ell(x, y + (RND[i + 40] - 0.5) * 16, w, w * 0.36); fill(['#1c2748', '#26345c', '#324472', '#42568a', '#6a78a4'][r]); ink(r > 2 ? BODHI : PALE, 0.55 + r * 0.1, 1); } } T.lotus(200, 126, 128, { line: BODHI }); glow(200, 62, 90, BODHI, 0.8 * k); light(200, 62, 11, GOLD, 1); for (let n = 1; n < 5; n++) light(lerp(120, 180, n / 5) + (n % 2) * 90, lerp(262, 140, cl(k * 1.2 - n * 0.05)) + n * 8, 3, LAMP, 0.9); },
    // 一堆火放出五彩的光，光到的地方现出山河、天宫、深谷
    fire: (t) => { const k = t(0.08, 0.6); sky(1); flood('#1a2036', 236); seg(L, 236, R, 236, PALE, 0.6, 1); const C = [RED, FIRE, GOLD, JADE, '120,170,236', '176,140,210']; const P = [[74, 128, 0], [200, 66, 1], [326, 128, 2]]; for (let n = 0; n < 12; n++) { const a = -Math.PI * (0.05 + (n / 11) * 0.9), r = 40 + 230 * k, w = 0.055, P = (d, e) => [200 + Math.cos(a + e) * d, 214 + Math.sin(a + e) * d * 0.92], q = g.createRadialGradient(200, 214, 30, 200, 214, Math.max(31, r)); q.addColorStop(0, `rgba(${C[n % 6]},0.55)`); q.addColorStop(1, `rgba(${C[n % 6]},0)`); path([P(34, -w * 0.5), P(r, -w), P(r, w), P(34, w * 0.5)]); g.closePath(); g.fillStyle = q; g.fill(); } P.forEach(([x, y, i]) => veil(ramp(k, 0.5 + i * 0.12, 0.85 + i * 0.07), () => { glow(x, y, 70, C[2 + i], 0.35); at(x, y, 0, () => { if (i === 1) { for (const [a, b, w] of [[-26, 14, 26], [26, 14, 26], [0, 18, 34]]) { ell(a, b, w, w * 0.4); fill('#4a5688'); ink(BODHI, 0.95, 1.1); } T.lotus(0, 14, 54, { line: BODHI }); K.light(0, -12, 6, GOLD, 1); } else { T.land(0, 0, 1.35, i ? 0.6 : 1); } }); })); M.logs(200, 246, 1); M.fire(200, 246, 1.05, 1); },
    // 十级平台一级一级沉平，最后是同一片亮着的水面，十点光一样高
    level: (t) => { const k = t(0.18, 0.82); sky(1); hills(200); for (let n = 9; n >= 0; n--) { const [x, y] = STEPS[n], Y = lerp(y, 214, k); path([[x - 24, 700], [x - 24, Y + 7], [x + 16, Y + 6], [n === 9 ? R : 560, Y + 6], [n === 9 ? R : 560, 700]]); g.closePath(); fill(n % 2 ? '#2b3150' : '#262c48'); path([[x - 24, 420], [x - 24, Y + 7], [x + 16, Y + 6]]); ink(k > 0.6 ? GOLD : PALE, 0.9 * (1 - ramp(k, 0.7, 1)), 1.4); } veil(ramp(k, 0.75, 1), () => deep(218, { amp: 0.4, gold: 0.85, rows: 9 })); glow(200, 214, 230, GOLD, 0.45 * k); STEPS.forEach(([x, y], n) => { const j = [7, 2, 5, 4, 3, 2, 8, 0, 6, 0][n], X = lerp(x, lerp(x, STEPS[j][0], 0), k); light(X, lerp(y, 214, k) - 5, 5, n % 2 ? LAMP : BODHI, 1); if (k > 0.8) seg(X - 7, 226, X + 7, 226, BODHI, ramp(k, 0.8, 1), 1.4); }); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
