// 《撒母耳记上》第 30 章故事版的画面：洗革拉被烧，追赶，救回所有的人，平分战利品。
// 光：大卫 = 金，跟着他的人与犹大的长老 = 蓝白，亚希暖 = 淡绿，亚比该与别的女人 = 淡粉，孩子 = 小一点的光，祭司亚比亚他 = 天蓝（以弗得放在旁边），
// 埃及的年轻人 = 青，亚玛力人 = 红，不肯分的那几个 = 灰褐。上帝不画样子，只有从上面来的金光。
// 方位：洗革拉在右（东），比梭溪在它左边，亚玛力人在更左边。追赶往左走，回来往右走。
// 打仗只画光一点点灭了，不画人、不画血。第 31 章共用的布景也在这里：last(K) 给出大卫、骆驼、以弗得、柽柳、岩山、战利品、烧过的城。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { BRICK, STONE, WOOD, philistia } from './1samuel-5.js';
import { king } from './1samuel-10.js';

export const EARTH = '214,176,130', ABIATHAR = '120,190,255', ABIGAIL = '246,170,196', AHINOAM = '176,226,176';
const EGYPT = '120,212,214', DULL = '156,138,142', LINEN = '226,232,246';
const RND = (() => { const r = seeded(3011); return Array.from({ length: 1700 }, () => r()); })();

export function last(K) {
  const { g, at, bale, ell, fill, ink, jar, light, path, seg } = K;
  const P = philistia(K), S = king(K), { box, fade, haze, one, quad, ring, shape, sack, skin, smoke, fire } = S;
  const david = (x, y, r = 9, now = 0, a = 1) => { haze(x, y, r * 7, r * 6, 0.55 * a); one(x, y, GOLD, r, a, now); };
  // 以弗得、柽柳、岩山和第 22 章画成同一个样子，骆驼和《创世记》第 12 章一样
  const ephod = (x, y, k, rot = 0, rich = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); const P = () => { shape([[-13, -2], [-7, 7, 0, 7], [7, 7, 13, -2], [19, 0], [17, 10, 15, 18], [15, 24], [20, 46], [0, 50, -20, 46], [-15, 24], [-15, 18], [-17, 10, -19, 0]]); g.closePath(); }; P(); fill(rich ? '#8d7648' : '#8d97b4'); g.save(); P(); g.clip(); for (let n = -4; n <= 4; n++) { shape([[n * 4, 8], [n * 4.4, 26, n * 5.4, 50]]); ink(rich ? '255,226,158' : '255,255,255', 0.35, 0.8); } if (rich) for (const [q, c] of [[32, '#4c64b8'], [37, '#7a4aa0'], [42, '#b0463e']]) box(-22, q, 44, 3, c); g.restore(); P(); ink(rich ? '255,226,158' : LINEN, 1, 1.5); box(-16, 19, 32, 5.4, rich ? '#7a4aa0' : '#5f6a8c', rich ? GOLD : LINEN, 1, 1); shape([[-3, 24], [-6, 34, -4, 42]]); ink(rich ? GOLD : LINEN, 1, 2); shape([[2, 24], [4, 32, 3, 38]]); ink(rich ? GOLD : LINEN, 1, 2); if (rich) for (const e of [-1, 1]) { ell(e * 15, 0, 3, 2.6); fill('#3f7a9a'); ink('255,240,200', 1, 1); } }));
  const tamarisk = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k);
    for (const [a, b, c, w] of [[-4, -16, -34, 7], [3, 8, 10, 8], [8, 26, 38, 6]]) { shape([[a, 0], [a - 8, -28, b * 0.6, -48], [b, -62, c, -84]]); ink(WOOD, 1, w); shape([[a, 0], [a - 8, -28, b * 0.6, -48], [b, -62, c, -84]]); ink('78,60,50', 1, w - 2.4); }
    for (const [a, b, r] of [[-44, -92, 26], [40, -94, 26], [0, -112, 30], [-22, -108, 22], [24, -112, 22]]) { ell(a, b, r, r * 0.66); fill('rgba(38,74,70,0.92)'); }
    for (let n = 0; n < 62; n++) { const u = RND[n + 200] * 2 - 1, a = u * 60, b = -128 + u * u * 26 + RND[n + 270] * 34, l = 10 + RND[n + 340] * 20, w = Math.sin(now * 0.9 + n) * 2, e = a < 0 ? -1 : 1; shape([[a, b], [a + e * 9, b + l * 0.3, a + e * 10 + w, b + l]]); ink(n % 3 ? '140,190,160' : '176,216,184', 0.9, 1.1); if (n % 4 === 0) for (let m = 0; m < 5; m++) { ell(a + e * (5 + m) + w * 0.6, b + l * (0.3 + m * 0.13), 1.5, 1.8); fill('rgba(232,170,196,0.95)'); } } });
  const rock = (P, { c = '#2a2b45', line = EARTH, a = 0.95, n = 16, seed = 0 } = {}) => {
    path(P); g.closePath(); fill(c); ink(line, a, 1.5); g.save(); path(P); g.closePath(); g.clip();
    const X = P.map((p) => p[0]), Y = P.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    for (let m = 0; m < n; m++) { const u = x0 + ((m + RND[m + seed]) / n) * (x1 - x0), v = y0 + RND[m + seed + 50] * (y1 - y0) * 0.6, h = (0.2 + RND[m + seed + 100] * 0.3) * (y1 - y0), d = (RND[m + seed + 150] - 0.5) * 16; path([[u, v], [u + d, v + h * 0.4], [u + d * 0.4, v + h * 0.7], [u + d * 1.3, v + h]]); ink(line, a * 0.32, 1); if (m % 3 === 0) { path([[u - 14, v + h * 0.5], [u, v + h * 0.46], [u + 16, v + h * 0.54]]); ink(line, a * 0.25, 1); } } g.restore();
  };
  const camel = (x, y, k, t, load = 1, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '236,206,156'; for (const [lx, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = t ? Math.sin(t + ph) * 5 : 0; path([[lx, -30], [lx + w * 0.4, -15], [lx + w, 0]]); ink(E, 1, 4); path([[lx, -30], [lx + w * 0.4, -15], [lx + w, -1]]); ink('106,82,56', 1, 2); } shape([[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -44, 25, -36], [32, -32, 36, -46], [38, -60, 44, -68], [50, -72, 60, -65], [62, -60, 56, -59], [48, -59, 46, -52], [45, -28, 28, -25], [0, -22, -20, -27], [-32, -30, -28, -40]]); g.closePath(); fill('#6a5238'); ink(E, 1, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4); ell(51, -65, 1.2, 1.2); fill('#0a1022'); if (load) { bale(-8, -34, 17, 15, 1); bale(8, -32, 15, 14, 1); } });
  /** 骑骆驼的人：驼峰上一点光 */
  const rider = (x, y, k, t, dir, c, now, load = 0) => { camel(x, y, k, t, load, dir); one(x + dir * 2 * k, y - 76 * k, c, 7 * k, 1, now); };
  /** 卷起来的织毯 */
  const cloth = (x, y) => { g.beginPath(); g.roundRect(x - 17, y - 13, 32, 13, 6); fill('#6a3f5a'); ink('232,176,196', 1, 1.2); for (const e of [-8, -2, 4]) seg(x + e, y - 12.5, x + e, y - 0.5, GOLD, 0.8, 1.4); ell(x + 13, y - 6.5, 4.6, 6.5); fill('#8a5674'); ink('232,176,196', 1, 1.1); ell(x + 13, y - 6.5, 1.8, 2.8); ink('232,176,196', 0.9, 0.9); };
  /** 一堆战利品：口袋、陶罐、货包、织毯。底边中间在 (x, y)，n 堆了几成 */
  const PILE = [['sack', -34, -28], ['jar', 30, -28], ['bale', 0, -44], ['sack', 12, -40], ['jar', -14, -42], ['bale', -48, -12], ['sack', 46, -12], ['jar', -30, -14], ['bale', 22, -16], ['cloth', -4, -14], ['sack', -58, 0], ['jar', 60, 0], ['bale', -20, 0], ['cloth', 34, 0], ['jar', 8, 2], ['sack', -40, 2]];
  const heap = (x, y, k, n = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -22, 100, 60, 0.6 * n); PILE.forEach(([t, u, v], m) => { const q = cl(n * PILE.length - (PILE.length - 1 - m)); if (q <= 0.02) return; fade(q, () => { const w = v - (1 - q) * 14; if (t === 'sack') sack(u, w, 0.95); else if (t === 'jar') jar(u, w, 27, 1); else if (t === 'bale') bale(u, w, 27, 18, 1); else cloth(u, w); }); }); });
  /** 烧过的城：和非利士的泥砖城一样，顶上塌成缺口，窗全黑，墙里还有红火。burn 0 完好，1 烧过 */
  const EDGE = [[-196, 8], [-168, -3], [-163, -22], [-163, -50], [-150, -50], [-150, -60], [-138, -60], [-138, -44], [-124, -44], [-124, -66], [-108, -66], [-108, -74], [-98, -74], [-98, -48], [-70, -48], [-70, -58], [-58, -58], [-58, -40], [-44, -40], [-44, -66], [-30, -66], [-30, -72], [-18, -72], [-18, -46], [18, -46], [18, -58], [43, -58], [43, -36], [58, -36], [58, -70], [74, -70], [74, -62], [90, -62], [90, -42], [112, -42], [112, -56], [124, -56], [124, -34], [140, -34], [140, -46], [163, -46], [163, -22], [168, -3], [196, 8]].map(([u, v], n) => [u + (v < -30 ? (RND[n + 800] - 0.5) * 7 : 0), v + (v < -30 ? (RND[n + 860] - 0.5) * 7 : 0)]);
  const ruin = (x, y, k, now, { fires = 0, embers = 1, smo = 1, lit = 0 } = {}) => {
    if (smo > 0.01) for (const [e, h] of [[-110, 120], [-30, 170], [50, 150], [120, 110]]) smoke(x + e * k, y - 40 * k, h * k * smo, now + e, smo, 1.5 * k);
    at(x, y, 0, () => { g.scale(k, k); g.save(); path(EDGE); g.closePath(); g.clip(); P.town(0, 0, 1, now, { lit, gate: lit * 0.8 }); g.fillStyle = 'rgba(8,8,18,0.42)'; g.fillRect(-230, -120, 460, 140); for (let n = 0; n < 16; n++) { const u = -150 + RND[n + 20] * 300, v = -10 - RND[n + 40] * 44, w = 0.6 + 0.4 * Math.sin(now * 2 + n * 1.7); haze(u, v, 20, 13, 1.1 * embers * w, '255,130,60'); } g.restore();
      path(EDGE.slice(2, -2)); ink('120,84,74', 0.9, 1.4 / Math.max(0.6, k)); // 塌下来的墙头
      for (let n = 0; n < 9; n++) { const u = -170 + n * 42 + RND[n] * 16; ell(u, 4 + RND[n + 9] * 6, 7 + RND[n + 18] * 5, 4); fill('#33263a'); ink(BRICK, 0.6, 0.9); }
      if (fires > 0.01) for (const [u, v, z] of [[-120, -46, 1.1], [-64, -58, 1.4], [6, -54, 1.6], [62, -60, 1.3], [118, -44, 1.1], [-30, -12, 0.9]]) fire(u, v, z * fires, now + u, fires); });
  };
  /** 南边的旱地：一层土色，几块石头，几丛干草 */
  const dry = (gy, now, k = 1) => { S.land(gy); g.fillStyle = `rgba(92,62,58,${0.3 * k})`; g.fillRect(L - 300, gy, R - L + 600, 700); for (let n = 0; n < 26; n++) { const u = L + RND[n + 100] * (R - L), v = gy + 10 + RND[n + 130] * 90; ell(u, v, 4 + RND[n + 160] * 5, 2.4); ink(EARTH, 0.4, 0.8); } S.tufts(gy + 10, 80, now, 34, '196,180,130'); };
  /** 一大群人的小光点，沿着 P 走；lead 走到哪，tail 拖多长 */
  const host = (C, lead, n, now, { c = LAMP, wide = 26, tail = 0.5, r = 3.2, spears = 8, k = 0.6 } = {}) => { for (let m = 0; m < n; m++) { const q = lead - RND[m] * tail; if (q < 0 || q > 1.05) continue; const [x, y] = C(q), z = lerp(k, 1, q), u = x + (RND[m + 400] - 0.5) * 18, v = y + (RND[m + 700] - 0.5) * wide * z; if (spears && m % spears === 0) seg(u + 3 * z, v + 3 * z, u + 4 * z, v - 20 * z, '206,150,96', 0.95, 1.2); light(u, v, r * z, c, 0.95); } };
  /** 一滴泪：从光点下面单独落下去，落到 y1 就没了；不成对，地上不画水纹 */
  const drop = (x, y, y1, now, a = 1) => { const t = (((now * 0.3) % 1) + 1) % 1, v = lerp(y, y1, t * t); if (a > 0.01) fade(a * Math.sin(Math.PI * Math.min(1, t * 1.05)), () => { shape([[x, v - 4], [x + 2.6, v + 1, x, v + 2], [x - 2.6, v + 1, x, v - 4]]); fill(`rgba(${LAMP},0.95)`); }); };
  const veil = (a, c = '6,9,22') => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${a})`; g.fillRect(L - 300, -400, R - L + 600, 1300); };
  return { ...S, camel, david, drop, dry, ephod, heap, host, ph: P, rider, rock, ruin, tamarisk, veil };
}

export const BEATS = [
  { at: '攻破洗革拉，用火烧了它', set: 'home', dur: 7, p: {} },
  { at: '赶着她们走了', set: 'taken', dur: 7.5, p: {} },
  { at: '直哭到没有力气再哭', set: 'weep', dur: 7, p: {} },
  { at: '亚希暖和亚比该', set: 'wives', dur: 7, p: {} },
  { at: '说要用石头打死大卫', set: 'stones', dur: 6.5, p: { up: 1 } },
  { at: '让自己坚强起来', set: 'stones', dur: 7, p: { up: 1, strong: 1 } },
  { at: '请你把以弗得拿过来', set: 'ephod', dur: 6.5, p: {} },
  { at: '你一定追得上', set: 'ask', dur: 7.5, p: {} },
  { at: '大卫带着六百人出发', set: 'go', dur: 7, p: {} },
  { at: '有二百人太疲乏', set: 'split', dur: 7, p: {} },
  { at: '他们在田野里遇见一个埃及人', set: 'found', dur: 7.5, p: {} },
  { at: '又给他一块无花果饼', set: 'figs', dur: 7, p: {} },
  { at: '主人就把我丢下了', set: 'left', dur: 7.5, p: {} },
  { at: '他们侵袭了南边好几个地方', set: 'raids', dur: 7.5, p: {} },
  { at: '他要大卫先指着上帝起誓', set: 'oath', dur: 8, p: {} },
  { at: '散在整片地上，吃喝欢庆', set: 'feast', dur: 7, p: {} },
  { at: '大卫从暮色起', set: 'fight', dur: 8, p: {} },
  { at: '骑着骆驼逃跑了', set: 'flee', dur: 7, p: {} },
  { at: '他的两个妻子，他也救回来了', set: 'wives2', dur: 6.5, p: {} },
  { at: '一样也没有少', set: 'all', dur: 7.5, p: {} },
  { at: '他的人赶着它们走在前面', set: 'flock', dur: 7, p: {} },
  { at: '留在那里的二百人出来迎接他', set: 'meet', dur: 7, p: {} },
  { at: '那些恶人和无赖说', set: 'heap', dur: 6.5, p: { no: 1 } },
  { at: '不可这样对待耶和华赐给我们的东西', set: 'heap', dur: 7, p: { no: 1, stop: 1 } },
  { at: '大家一起平分', set: 'share', dur: 7.5, p: {} },
  { at: '这是给你们的礼物', set: 'gift', dur: 7, p: {} },
  { at: '最后一处是希伯仑', set: 'map', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), stones: { up: 0, strong: 0 }, heap: { no: 0, stop: 0 } };

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, jar, moon, path, ring, seg, sky } = K;
  const S = last(K), { above, bowl, cam, camel, curve, david, day, donkey, dots, dry, ephod, fade, fire, foe, folk, goat, haze, heap, host, house, jordan, land, loaf, mat, one, out, ox, prints, rider, road, rock, ruin, say, shape, sheep, shield, skin, spear, drop, tent, town, tufts, veil, village } = S;
  const man = (x, y, r, now, a = 1, c = LAMP) => one(x, y, c, r, a, now);
  const sunArc = (q, x0, x1, top, a = 1) => { const x = lerp(x0, x1, q), y = 150 - Math.sin(Math.PI * q) * (150 - top); haze(x, y, 110, 90, 1.2 * a, '255,206,130'); ell(x, y, 13, 13); g.globalAlpha = a; fill('#ffe29e'); g.globalAlpha = 1; };
  /** 比梭溪：两岸是沙，水不宽 */
  const besor = (x, y0, now) => { g.save(); g.translate(0, 0); jordan(x, y0, now, 22); g.restore(); for (let n = 0; n < 9; n++) { const q = 0.12 + n * 0.1, y = lerp(y0, 330, q), e = n % 2 ? 1 : -1, u = x + Math.sin(q * 7) * 16 * q + q * 34 + e * (lerp(3, 22, q) + 6); ell(u, y, 5, 3); fill('#4a4458'); ink(STONE, 0.8, 0.9); for (const d of [-2, 1, 4]) seg(u + e * 6 + d, y, u + e * 6 + d * 1.6 + Math.sin(now + n) * 1, y - 11 - (n % 3) * 3, '150,206,176', 0.8, 1); } };
  /** 一块石头，抓在手里那么大 */
  const stone = (x, y, r, rot) => at(x, y, rot, () => { shape([[-r, r * 0.3], [-r * 0.9, -r * 0.7, 0, -r * 0.8], [r, -r * 0.6, r, r * 0.2], [r * 0.5, r * 0.8, -r * 0.3, r * 0.7], [-r * 0.9, r * 0.7, -r, r * 0.3]]); g.closePath(); fill('#6a6478'); ink(STONE, 1, 1.2); seg(-r * 0.4, -r * 0.3, r * 0.3, -r * 0.1, STONE, 0.5, 0.8); });
  /** 比梭溪边分东西的一幕：左边四百人，右边二百人，中间一堆战利品 */
  const bank = (now) => { day(0.4); dry(156, now, 0.6); besor(254, 158, now); };
  return {
    home({ now, s }) {
      const t = ramp(s, 0, 5); day(0.4); dry(166, now); ruin(136, 186, 0.8, now, { smo: 0.55 + 0.45 * t }); const C = curve([560, 262], [430, 250], [360, 232], [236, 222]); road(curve([560, 262], [430, 250], [330, 236], [140, 196]), 40, 12); host(C, t, 60, now, { tail: 0.62, r: 4, wide: 22, k: 1 }); const [x, y] = C(t); david(x - 14, y - 2, 9, now);
    },
    taken({ now, s }) {
      const t = ramp(s, 0, 6.6), X = (u) => u + lerp(150, 0, t); day(0.1); { const q = g.createRadialGradient(290, 130, 20, 290, 130, 260); q.addColorStop(0, 'rgba(220,110,50,0.5)'); q.addColorStop(1, 'rgba(220,110,50,0)'); g.fillStyle = q; g.fillRect(L, -300, R - L, 760); } dry(156, now); ruin(284, 166, 0.78, now, { fires: 1, smo: 1 });
      for (const [u, k] of [[16, 0.62], [70, 0.66]]) rider(X(u), 236, k, s < 6.6 ? now * 5 + u : 0.6, -1, FOE, now, 1);
      // 被掳的人：大的是母亲，小的是孩子，一根绳子连着
      const C = [[124, 5.6], [142, 3.4], [162, 6], [180, 3.6], [192, 3], [212, 5.8], [231, 6.2], [246, 3.4], [264, 5.4], [280, 3.2], [298, 6]]; path(C.map(([u, r]) => [X(u), 232 - r])); ink('214,176,130', 0.9, 1.3); C.forEach(([u, r], n) => man(X(u), 226 + Math.sin(now * 5 + n) * 1.4 * (s < 6.6 ? 1 : 0.2) + (6 - r), r, now, 1, r > 5 ? ABIGAIL : n % 2 ? '252,226,232' : LAMP)); prints((q) => [lerp(X(110), 520, q), 246], 1, ABIGAIL, 0.9, 0.05); for (const u of [322, 348, 376]) { man(X(u), 226, 6.6, now, 1, FOE); spear(X(u) + 9, 238, 46, 1, -0.12); }
    },
    weep({ now, s }) {
      const c = ramp(s, 0.2, 2), low = ramp(s, 1.6, 6.6); day(0.2); dry(168, now); ruin(200, 176, 1.02, now, { smo: 0.8 }); const Q = [[34, 224], [70, 240], [104, 222], [140, 242], [262, 240], [298, 222], [332, 242], [368, 226], [-20, 238], [420, 240]]; Q.forEach(([x, y], n) => { const u = lerp(x, 200 + (x - 200) * 0.72, low), v = lerp(y - 30, y + 8, low); man(u, v, 7, now, 1 - 0.55 * low); if (n % 3 === 1) drop(u + 4, v + 9, v + 34, now + n * 1.1, c * (1 - low * 0.3)); }); const v = lerp(196, 226, low); david(200, v, 11, now, 1 - 0.35 * low); drop(205, v + 13, v + 36, now + 0.5, c);
    },
    wives({ now, s }) {
      const t = ramp(s, 0.6, 5), g0 = ramp(s, 0.4, 2.4); day(0.22); dry(178, now); ruin(400, 176, 0.9, now, { smo: 0.8 }); house(150, 196, 1.05, now, { lit: 0, c: '#2b2436' }); S.smoke(150, 140, 100, now, 0.8, 1); path([[92, 143], [104, 143], [106, 152], [118, 150], [121, 143], [146, 143], [149, 157], [163, 155], [165, 149], [178, 151], [180, 143], [196, 143], [199, 164], [205, 162], [205, 141], [92, 141]]); g.closePath(); fill('#1b2745');
      for (const [x, c, d] of [[128, AHINOAM, 0], [176, ABIGAIL, 1]]) { mat(x, 226, 21); const P = curve([x, 222], [x - 40, 240], [20 + d * 20, 250 - d * 6], [-90, 236 - d * 12]); prints(P, t, c, 1.5, 0.05); if (g0 < 1) { const [a, b] = P(g0 * 0.4); man(a, b - 6, 8, now, 1 - g0, c); } for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; g.beginPath(); g.arc(x, 211, 9.5, a, a + 0.3); ink(c, 0.95 * g0, 1.6); } }
      at(206, 224, 1.35, () => jar(0, 0, 22, 1)); david(lerp(330, 262, t), 216, 11, now); // 翻倒的陶罐
    },
    stones({ now, s, p, B }) {
      day(0.18); const z = lerp(1.05, 1.5, p.strong); cam(z, 200, 206, 200, () => { dry(166, now); ruin(200, 172, 0.9, now, { smo: 0.6 }); above(200, p.strong, now, -40); const N = 13, near = B.p.strong ? 1 : ramp(s, 0, 4), U = B.p.strong ? 1 : ramp(s, 2.6, 5.4); for (let n = 0; n < N; n++) { const a = Math.PI * (-0.06 + (n / (N - 1)) * 1.12), x = 200 + Math.cos(a) * lerp(190, 116, near), y = 206 + Math.sin(a) * lerp(46, 34, near), sh = Math.sin(now * 8 + n * 2) * 1.1 * U * (1 - p.strong); man(x + sh, y, 7, now, lerp(1, 0.6, p.strong)); stone(x + sh * 1.6 + lerp(15, -Math.cos(a) * 7, U), lerp(y + 10, y - 20, U), 6.6, n); if (n % 3 === 1) say(x, y - 4, Math.atan2(206 - y, 200 - x), now + n, LAMP, 0.8 * U * (1 - p.strong), 24, 12); }
        david(200, 208, lerp(8, 13, p.strong), now, lerp(0.75, 1, p.strong)); for (let n = 0; n < 3; n++) { const q = (now * 0.22 + n / 3) % 1; ring(200, 208, 16 + q * 34, GOLD, 0.8 * p.strong * (1 - q), 1.4); } });
    },
    ephod({ now, s }) {
      const t = ramp(s, 0.2, 4.4), b = ramp(s, 4, 6); day(0.3); dry(180, now); ruin(214, 178, 0.62, now, { smo: 0.7 }); david(98, 216, 13, now); const x = lerp(400, 206, t); prints((q) => [lerp(440, x + 66, q), 244], 1, ABIATHAR, 1.3, 0.08); man(x + 66, 218, 11, now, 1, ABIATHAR); haze(x, 200, 90, 80, 0.5 + 0.6 * b); ephod(x, 172, 1.6, 0, 1); say(98, 216, 0, now, GOLD, 1 - t, 50, 17);
    },
    ask({ now, s }) {
      const a = ramp(s, 0, 1.6), t = ramp(s, 1.6, 4.4), h = ramp(s, 4.6, 7.2); sky(0.8); dry(168, now); const C = curve([268, 226], [190, 262], [120, 214], [24, 178]); haze(20, 164, 90, 50, 0.9, FOE); for (let n = 0; n < 18; n++) foe(-24 + RND[n] * 80, 164 + RND[n + 20] * 14, 3.2); for (const x of [-10, 24, 50]) tent(x, 162, 0.7, 0.5, FOE); above(284, a, now, -80); dots(C, t, GOLD, 30, 2); ephod(338, 178, 0.95, 0, 1); david(290, 216, 12, now);
      for (let n = 0; n < 9; n++) { const q = h * 0.86 - n * 0.075; if (q > 0) { const [x, y] = C(1 - q); man(x, y - 7, n % 2 ? 3.6 : 5.6, now, 1, n % 3 ? ABIGAIL : AHINOAM); } } // 说到「救得回来」：人沿着同一条路回来
    },
    go({ now, s }) {
      const t = ramp(s, 0, 6.4); day(0.45); dry(156, now); ruin(352, 164, 0.44, now, { smo: 0.9 }); besor(64, 158, now); const C = curve([340, 172], [330, 236], [230, 214], [124, 220]); road(C, 8, 34); host(C, t, 150, now, { tail: 0.8, r: 4, wide: 34, k: 0.55, spears: 6 }); const [x, y] = C(t); david(x - 10, y, 9.5, now); man(x + 12, y - 15, 6.5, now, 1, ABIATHAR);
    },
    split({ now, s }) {
      const t = ramp(s, 0.2, 6.4), r = ramp(s, 1, 3); day(0.4); dry(146, now); besor(214, 148, now); for (const [x, y] of [[318, 212], [352, 246], [296, 250], [388, 214]]) { bale(x, y, 26, 17, 1); } S.sack(336, 248, 0.8); jar(372, 246, 22, 1); for (let n = 0; n < 20; n++) { const x = 284 + RND[n] * 120, y = 178 + RND[n + 30] * 74; man(x, y + r * 6, 5, now, lerp(1, 0.42, r)); } // 留下的人坐在行装旁边，光暗下去
      for (let n = 0; n < 40; n++) { const x0 = 290 + RND[n + 60] * 120, x1 = -20 + RND[n + 60] * 150, y = 172 + RND[n + 100] * 76, k = cl(t * 1.5 - RND[n + 140] * 0.5), x = lerp(x0, x1, k), wet = Math.abs(x - 228) < 26; man(x, y + (wet ? 4 : 0), 5, now); if (n % 5 === 0) spear(x + 6, y + 6, 26); if (wet) { ell(x, y + 8, 9, 2.4); ink(LAMP, 0.9, 1.1); } } david(lerp(250, 12, t), 206, 10, now);
    },
    found({ now, s }) {
      const f = ramp(s, 0, 1.8), t = ramp(s, 2, 4.8), h = ramp(s, 4.8, 6.6); day(0.35); dry(160, now); tufts(186, 60, now, 60, '196,180,130'); prints((q) => [lerp(-60, 60, q), 224 + Math.sin(q * 5) * 5], 1, EGYPT, 1, 0.1); const x = lerp(66, 206, t); for (let n = 0; n < 5; n++) { ell(66 + (n - 2) * 9, 236, 8, 2); ink(EARTH, 0.5, 1); } man(x, 224, 9, now, lerp(0.42, 0.62, h), EGYPT); for (const [d, q] of [[-24, 0], [24, 8]]) man(lerp(300, x + d, f), 212 + q, 7, now); if (t > 0) prints((q) => [lerp(66, x, q), 242], 1, LAMP, 1, 0.12); david(316, 206, 12, now); for (const [a, b] of [[350, 200], [372, 218], [346, 236], [392, 196]]) man(a, b, 6, now);
      fade(ramp(s, 3.6, 5), () => { const u = lerp(292, 254, h); for (let n = 0; n < 3; n++) { ell(u, 230 - n * 5, 17 - n * 0.6, 5.4); fill('#a8783e'); ink('250,222,168', 1, 1.1); for (const [a, b] of [[-8, 0], [0, 1.4], [7, -1], [2, -2]]) { ell(u + a, 229 - n * 5 + b, 1.6, 0.9); fill('rgba(92,56,30,0.8)'); } } at(u + 4, 258, 0, () => jar(0, 0, 25, 1)); bowl(u - 24, 256, 0.8, 0); });
    },
    figs({ now, s }) {
      const e = ramp(s, 1, 5.6); day(0.3); dry(150, now, 0.7); mat(236, 254, 150); const r = lerp(8, 19, e); haze(80, 196, lerp(30, 130, e), lerp(24, 100, e), 1.1 * e, EGYPT); man(80, 200, r, now, lerp(0.45, 1, e), EGYPT); for (let n = 0; n < 3; n++) ring(80, 200, r + 9 + n * 9, EGYPT, e * (0.7 - n * 0.2), 1.3);
      // 无花果饼：无花果干一颗挨一颗压成的厚饼，从左边一点点少下去；旁边两颗整的无花果带着叶子
      const X = 206, Y = 220, cut = X - 54 + e * 50, B = () => { path([[cut, Y - 40], [cut + 5, Y - 8], [cut - 3, Y], [cut + 6, Y + 10], [cut, Y + 40], [X + 80, Y + 40], [X + 80, Y - 40]]); g.closePath(); };
      g.save(); B(); g.clip(); shape([[X - 50, Y], [X - 50, Y + 34, X, Y + 34], [X + 50, Y + 34, X + 50, Y]]); g.closePath(); fill('#5e3428'); ink('226,160,110', 1, 1.3); ell(X, Y, 50, 18); fill('#7a4632'); ink('240,184,130', 1, 1.4); for (let n = 0; n < 34; n++) { const a = n * 2.4, d = Math.sqrt((n + 0.5) / 34) * 0.88, u = X + Math.cos(a) * 50 * d, v = Y + Math.sin(a) * 18 * d; ell(u, v, 7, 3.7, a * 0.3); fill(n % 2 ? '#a05a3c' : '#8c4a44'); ink('255,206,150', 0.85, 0.8); ell(u, v, 3.4, 1.6); fill('#d08a5a'); } g.restore();
      for (const [u, v, a] of [[270, 246, 0.2], [292, 250, -0.3]]) at(u, v, a, () => { shape([[0, -17], [-3, -11, -9, -5], [-11, 4, 0, 5], [11, 4, 9, -5], [3, -11, 0, -17]]); g.closePath(); fill('#6a3f66'); ink('226,170,206', 1, 1.2); for (const q of [-4, 0, 4]) { shape([[q * 0.3, -14], [q * 1.4, -4, q * 0.6, 4]]); ink('226,170,206', 0.5, 0.8); } });
      shape([[256, 242], [240, 236, 238, 226], [246, 228, 247, 220], [254, 225, 260, 220], [261, 229, 268, 230], [264, 240, 256, 242]]); g.closePath(); fill('#2c5a48'); ink('150,206,176', 1, 1.2);
      for (const [bx, by, m] of [[312, 226, 0], [334, 246, 1]]) { shape([[bx - 30, by - 5], [bx - 8, by - 1, bx + 24, by + 2]]); ink(WOOD, 1, 2); for (let q = 0; q < 15 - e * 6; q++) { const u = bx - 14 + (q % 8) * 5.4 + RND[q + m * 20] * 2, v = by - 5 + Math.floor(q / 8) * 8 + RND[q + 40] * 4, a = RND[q + 9] * 3; ell(u, v, 4.2, 2.8, a); fill('#4a2a3a'); ink('214,150,160', 0.95, 0.9); seg(u - 2, v - 0.6, u + 2, v + 0.6, '214,150,160', 0.7, 0.7); } }
    },
    left({ now, s }) {
      const t = ramp(s, 0, 6.4); day(0.35); dry(160, now); for (let n = 0; n < 3; n++) { const k = ramp(s, 1 + n * 1.5, 2.2 + n * 1.5), x = 264 + n * 46; haze(x, 60, 30, 28, k, '255,206,130'); ell(x, 60, 10 * k, 10 * k); fill('#ffe29e'); shape([[x - 15, 76], [x, 70, x + 15, 76]]); ink(PALE, 0.8 * k, 1.2); } const C = curve([262, 238], [190, 236], [110, 206], [22, 176]); prints(C, 0.98, FOE, 1.2, 0.035); [0, 0.13, 0.26, 0.39].forEach((d, n) => { const q = lerp(0.42, 1, t) - d, [x, y] = C(Math.max(0, q)), k = lerp(0.72, 0.3, cl(q)); rider(x, y + 2, k, s < 6.4 ? now * 5 + n * 2 : 1 + n, -1, FOE, now, n % 2); }); const c = ramp(s, 0.4, 5.4); for (let n = 0; n < 4; n++) { ell(318 + (n - 1.5) * 12, 246, 10, 2.4); ink(EARTH, 0.6, 1); } man(318, 234, 10, now, lerp(1, 0.4, c), EGYPT); ring(318, 234, 18, EGYPT, 0.5, 1); // 病倒的人留在后面
    },
    raids({ now, s }) {
      day(0.1); dry(104, now, 1.2); const V = [[-30, 150, 0.3, 0.2], [66, 138, 0.3, 1.1], [64, 218, 0.36, 2.2], [190, 164, 0.34, 3.2]]; const C = curve([-120, 190], [60, 130], [80, 260], [322, 226]), t = ramp(s, 0.2, 6); prints(C, t, FOE, 1.4, 0.03); V.forEach(([x, y, k, w], n) => { const b = ramp(s, w, w + 1); village(x, y, k, 0.8 * (1 - b), now, n * 0.2); S.smoke(x, y - 60 * k, 70 * b, now + n, b, 0.8); for (const e of [-60, 0, 60]) fire(x + e * k, y - (e ? 28 : 74) * k, 0.62 * b, now + e, b); }); const z = ramp(s, 5, 6.6); if (z < 0.5) S.ph.town(322, 214, 0.52, now); else ruin(322, 214, 0.52, now, { fires: 0, smo: 0.9 }); if (z > 0) at(322, 214, 0, () => { for (const [u, v] of [[-60, -26], [-30, -34], [2, -30], [34, -34], [62, -24]]) fire(u, v, 0.9 * z, now + u, z); });
      for (let n = 0; n < 34; n++) { const q = t - RND[n] * 0.13; if (q < 0) continue; const [x, y] = C(q); foe(x + (RND[n + 40] - 0.5) * 24, y + (RND[n + 80] - 0.5) * 22 + 6, 3.6); if (n % 5 === 0) spear(x + 6, y + 10, 22, 0.9, -0.3); }
    },
    oath({ now, s }) {
      const a = ramp(s, 0.2, 1.6) * (1 - ramp(s, 4, 5.4) * 0.6), t = ramp(s, 3.2, 7.4); sky(0.9); dry(210, now); haze(20, 206, 120, 50, 0.9, FOE); for (let n = 0; n < 16; n++) foe(-50 + RND[n + 7] * 130, 214 + RND[n + 27] * 26, 3); for (const x of [-20, 22, 60]) fire(x, 224 + (x % 3) * 3, 0.55, now + x); rock([[150, 300], [172, 262], [196, 222], [214, 178], [240, 152], [330, 144], [420, 150], [R, 142], [R, 300]], { n: 20 }); above(292, a, now, -80); const C = curve([276, 134], [226, 140], [200, 200], [146, 256]); dots(C, t, EGYPT, 20, 1.6);
      const e = C(t * 0.86), d = t > 0.05 ? C(Math.max(0, t * 0.86 - 0.24)) : [276, 134]; man(e[0], e[1], 9, now, 1, EGYPT); const dx = lerp(322, d[0] + 10, ramp(t, 0.1, 0.5)), dy = lerp(130, d[1] - 6, ramp(t, 0.1, 0.5)); david(dx, dy, 11, now); say(276, 132, 0, now, EGYPT, ramp(s, 0, 0.6) * (1 - t), 22, 13); for (let n = 0; n < 16; n++) { const x = 352 + (n % 6) * 17 + (RND[n + 9] - 0.5) * 6 - t * 30, y = 130 - Math.floor(n / 6) * 9; man(x, y, 5, now); if (n % 3 === 0) spear(x + 5, y + 8, 28); }
    },
    feast({ now, s }) {
      const z = lerp(2, 1, ramp(s, 0.2, 5.4)); sky(0.6); g.fillStyle = 'rgba(120,60,50,0.22)'; g.fillRect(L, -300, R - L, 760); cam(z, 200, 214, lerp(190, 214, (2 - z)), () => { S.dry(130, now); for (const [x, y] of [[-40, 150], [30, 146], [118, 150], [250, 146], [330, 150], [440, 148]]) tent(x, y, 0.9, 0.6, FOE); const F = [[200, 216, 1.1], [64, 184, 0.8], [330, 182, 0.8], [40, 252, 1], [352, 250, 1], [-90, 210, 1], [500, 214, 1], [-220, 240, 1], [620, 230, 1]]; F.forEach(([x, y, k], m) => { fire(x, y, k * 0.9, now + m); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU + now * (m % 2 ? 0.35 : -0.35), u = x + Math.cos(a) * 40 * k, v = y + Math.sin(a) * 13 * k; one(u, v - Math.abs(Math.sin(now * 5 + n * 1.3)) * 8, FOE, 4.6 * k, 1, now); } }); heap(136, 236, 0.46); heap(276, 238, 0.46); heap(196, 172, 0.34); for (const [x, y] of [[156, 252], [248, 254], [100, 206], [300, 208]]) { bowl(x, y, 0.5); jar(x + 14, y + 1, 14, 0.9); } });
    },
    fight({ now, s }) {
      // 从暮色打到第二天傍晚：天色走一整圈
      const T = cl(s / 7.4), dayk = T < 0.42 ? 0.45 * (1 - ramp(T, 0, 0.16)) : 0.75 * ramp(T, 0.42, 0.58) - 0.35 * ramp(T, 0.84, 1), F = lerp(380, 0, T); day(dayk); if (T > 0.1 && T < 0.5) moon(lerp(330, 90, (T - 0.1) / 0.4), 62, Math.min(1, (T - 0.1) * 12, (0.5 - T) * 12), 0); if (T >= 0.5) sunArc(cl((T - 0.5) / 0.47), 430, 34, 24, 1); dry(150, now); for (const [x, y] of [[30, 164], [120, 160], [210, 166], [300, 160]]) at(x, y, 0, () => { if (x > F) { g.rotate(0.12); g.scale(1.15, 0.34); } tent(0, 0, 0.9, x > F ? 0.05 : 0.5, FOE); });
      for (let n = 0; n < 74; n++) { const x = -90 + RND[n + 300] * 450, y = 172 + RND[n + 400] * 78, dead = x > F; if (dead) { if (n % 2 === 0) out(x, y, 4, FOE, 0.85); } else { foe(x - 6 * Math.sin(now * 6 + n), y, 4.2); if (n % 4 === 0) spear(x + 5, y + 6, 24, 0.95, 0.5); } } for (let n = 0; n < 60; n++) { const x = F + 14 + RND[n + 500] * 190, y = 170 + RND[n + 600] * 80; man(x, y, 4.6, now); if (n % 3 === 0) spear(x - 4, y + 6, 27, 1, -0.6); } david(F + 8, 208, 11, now);
    },
    flee({ now, s }) {
      const t = ramp(s, 0, 6.6), m = s < 6.8 ? now * 7 : 1.2; day(0.6); haze(-40, 140, 260, 110, 0.9, '240,140,90'); land(150); dry(150, now); for (let n = 0; n < 60; n++) { const x = lerp(330, 150, t) - RND[n] * 270, y = 158 + RND[n + 60] * 10; foe(x, y, 2.4, 0.9); } const X = lerp(400, 0, t); [[300, 246, 0.8], [226, 226, 0.7], [160, 250, 0.84], [84, 228, 0.7], [16, 248, 0.8], [-60, 230, 0.7]].forEach(([x, y, k], n) => { for (let q = 0; q < 5; q++) { const w = (now * 0.8 + q / 5 + n * 0.3) % 1; ell(x + X + 30 + w * 46, y - 3 - w * 10, 4 + w * 9, 2.4 + w * 5); fill(`rgba(${EARTH},${0.3 * (1 - w)})`); } rider(x + X, y, k, m + n * 1.7, -1, FOE, now); }); const b = lerp(640, 366, t); david(b, 206, 9, now, 0.95); for (let n = 0; n < 8; n++) man(b + 16 + RND[n] * 60, 190 + RND[n + 8] * 44, 4.6, now); // 追不上的在右边停住
    },
    wives2({ now, s }) {
      const t = ramp(s, 0.3, 4.6), h = ramp(s, 4.2, 6); day(0.55); dry(164, now); for (const [x, y, r] of [[30, 184, 1], [84, 176, -0.8], [140, 182, 1.1]]) at(x, y, r * 0.1, () => { g.scale(1.3, 0.34); tent(0, 0, 1.1, 0.05, FOE); }); 
      const cx = 226; haze(cx, 206, lerp(50, 150, h), lerp(40, 110, h), 1.1 * h); for (const [y0, c, dx, y1] of [[214, AHINOAM, -25, 200], [238, ABIGAIL, -16, 224]]) { const x = lerp(40, cx + dx, t), y = lerp(y0, y1, t); prints((q) => [lerp(40, x - 10, q), lerp(y0, y, q) + 9], 1, c, 1.2, 0.09); man(x, y, 10.5, now, 1, c); } david(lerp(350, cx + 8, t), 206, 13, now); prints((q) => [lerp(420, lerp(350, cx + 24, t), q), 224], 1, GOLD, 1.2, 0.1);
    },
    all({ now, s }) {
      day(0.5); dry(156, now); heap(334, 178, 0.62); const Q = [[62, 196], [132, 186], [204, 200], [270, 188], [58, 244], [134, 240], [212, 250], [296, 238], [366, 246]]; Q.forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.42, 2.8 + n * 0.42), h = ramp(t, 0.85, 1); haze(x, y, 34, 26, 1.1 * h); const kids = n % 3 === 0 ? 1 : 2; man(x, y - 6, 7, now); const w = lerp(-70, x - 15, t); man(w, lerp(y + 16, y - 5, t), 6.6, now, 1, ABIGAIL); for (let m = 0; m < kids; m++) { const u = lerp(-100 - m * 18, x - 12 + m * 13, t); man(u, lerp(y + 20, y + 8, t) - Math.abs(Math.sin(now * 6 + n + m)) * 4, 3.7, now, 1, m ? LAMP : '252,214,226'); } });
    },
    flock({ now, s }) {
      const X = lerp(-110, 0, ramp(s, 0, 6.6)), w = s < 6.6 ? 1 : 0, st = now * 6 * w; day(0.55); dry(150, now); road((q) => [lerp(-440, 840, q), 222], 60, 60, 0.6); for (let n = 0; n < 7; n++) goat(190 + X * 0.8 + n * 30, 176 + (n % 2) * 7, 0.42, 1, now, w); for (const [x, y] of [[310, 210], [240, 202], [376, 214]]) ox(x + X, y, 0.6, st + x); for (const [x, y] of [[404, 244], [368, 250], [330, 240], [294, 252], [258, 238], [222, 250], [186, 238]]) sheep(x + X, y, 0.74, st + x); david(126 + X, 212, 12, now); seg(142 + X, 228, 150 + X, 186, WOOD, 1, 2.4); for (const [x, y] of [[150, 244], [112, 248], [84, 204], [70, 236], [36, 218], [8, 242], [2, 200]]) { man(x + X, y, 6, now); } say(156 + X, 212, 0, now, LAMP, ramp(s, 4.5, 6), 26, 12);
    },
    meet({ now, s }) {
      const t = ramp(s, 0, 4.6), h = ramp(s, 4.4, 6.4); day(0.5); dry(146, now); besor(150, 148, now); for (const [x, y] of [[372, 186], [396, 204], [352, 176]]) bale(x, y, 22, 14, 0.9); for (let n = 0; n < 9; n++) sheep(-30 + n * 13 - (n % 2) * 6, 176 + (n % 3) * 7, 0.42, now, 0); for (let n = 0; n < 18; n++) man(-10 + RND[n] * 110, 206 + RND[n + 30] * 44, 5, now); for (let n = 0; n < 24; n++) { const x0 = 330 + RND[n + 60] * 90, x = lerp(x0, 270 + RND[n + 60] * 96, t), y = 176 + RND[n + 90] * 74; man(x, y - Math.abs(Math.sin(now * 5 + n)) * 4 * h, 5.6, now, lerp(0.45, 1, t)); } const x = lerp(70, 238, t); david(x, 212, 12, now); if (x > 130 && x < 206) { ell(x, 224, 16, 3.4); ink(LAMP, 0.9, 1.3); } prints((q) => [lerp(40, x - 14, q), 230], 1, GOLD, 1.2, 0.1); say(238, 212, 0, now, GOLD, h, 40, 17); haze(270, 212, 110, 70, 0.8 * h);
    },
    heap({ now, s, p }) {
      const n0 = p.no, st = p.stop; bank(now); above(150, st, now, -80); heap(130, 200, 0.92); // 灰褐色的几个走到河边，矛横过来拦着；大卫走到中间，矛就竖回去、人退开
      for (let n = 0; n < 8; n++) { const row = n % 2, x = lerp(-10 + n * 9, 78 + n * 20, n0) - st * (n * 12 + 30), y = 224 + row * 20; man(x, y, 7.4, now, 1, DULL); spear(x + 8 - n0 * (1 - st) * 26, y + 9 - n0 * (1 - st) * 8, 52, 1, lerp(0, 1.5, n0) - st * 1.5); }
      for (let n = 0; n < 12; n++) { const x = 316 + (n % 4) * 25, y = 188 + Math.floor(n / 4) * 28, k = ramp(n0, 0.25, 1); man(x, y, 6.6, now, lerp(0.5, 1, st)); if (n % 4 < 3) { man(lerp(236, x + 11, k), lerp(236, y + 8, k), 4.6, now, 1, ABIGAIL); man(lerp(228, x + 4, k), lerp(240, y + 12, k), 2.8, now, 1, '252,226,232'); } } // 只给他们妻子儿女
      say(232, 226, 0, now, DULL, n0 * (1 - st), 40, 14); david(lerp(-40, 206, st), 226, 13, now); if (st > 0.02) prints((q) => [lerp(-60, lerp(-40, 192, st), q), 245], 1, GOLD, 1.2, 0.07);
    },
    share({ now, s }) {
      const t = ramp(s, 1.3, 5), h = ramp(s, 5, 6.8); day(0.5); dry(152, now, 0.6); if (t < 0.99) fade(1 - t, () => heap(200, 214, 1.05)); for (const e of [-1, 1]) { const x = 200 + e * lerp(20, 104, t); fade(ramp(s, 1.2, 2), () => heap(x, 208, 0.86, lerp(0.4, 1, t))); }
      for (const [x, r] of [[34, 0.12], [48, -0.05], [62, 0.1]]) spear(x - 6, 206, 58, 1, r); shield(24, 200, 1.1); shield(176, 202, 1); for (const [x, y] of [[374, 206], [392, 208]]) bale(x, y, 24, 17, 1); S.sack(236, 208, 0.8); bale(384, 190, 22, 15, 1); // 左边打仗的，右边看守行装的
      for (const e of [-1, 1]) for (let n = 0; n < 8; n++) { const x = 200 + e * (44 + (n % 4) * 38), y = 228 + Math.floor(n / 4) * 17; man(x, y - Math.abs(Math.sin(now * 4 + n)) * 4 * h, 6.2, now); } david(200, 200, 12, now); for (const e of [-1, 1]) haze(200 + e * 104, 184, 90, 60, 0.7 * h); above(200, 0.7 * h, now, -90);
    },
    gift({ now, s }) {
      const t = ramp(s, 0, 6), w = s < 6 ? 1 : 0; day(0.5); dry(158, now); ruin(24, 168, 0.5, now, { smo: 0.25, embers: 0.3, lit: 0.35 }); town(348, 172, 0.62, now, 0.8); const C = curve([40, 210], [120, 226], [220, 236], [330, 214]); road(curve([40, 204], [130, 236], [230, 246], [346, 178]), 22, 14); david(40, 206, 11, now); man(368, 210, 8.6, now); man(388, 222, 7.6, now); [0, 0.26, 0.5].forEach((d, n) => { const q = lerp(0.42, 0.9, t) - d; if (q < -0.1) return; const [x, y] = C(Math.max(0, q)); donkey(x, y + 22, 0.62, 1, now + n, { walk: w }); bale(x - 8, y - 5, 22, 15, 1); bale(x + 5, y - 3, 18, 13, 1); man(x + 34, y + 8, 5.6, now); }); fade(ramp(s, 4.6, 6.2), () => { haze(352, 226, 50, 30, 0.8); });
    },
    map({ now, s }) {
      day(0.3); dry(70, now, 0.9); const Z = [58, 214], V = [[116, 246], [122, 172], [176, 212], [170, 140], [232, 246], [226, 178], [284, 214], [338, 246], [96, 126], [236, 118], [300, 162], [374, 194]]; // 十二处，希伯仑在最后，最大
      const TR = [[78, 200], [122, 172], [170, 140], [226, 178], [176, 212], [232, 246], [284, 214], [374, 194], [300, 162], [318, 112]]; for (let m = 0; m < TR.length - 1; m++) prints((q) => [lerp(TR[m][0], TR[m + 1][0], q), lerp(TR[m][1], TR[m + 1][1], q) + 6], 1, GOLD, 0.8, 0.13); // 从前走来走去留下的脚印
      ruin(Z[0], Z[1], 0.36, now, { smo: 0.25, embers: 0.3, lit: 0.4 }); david(Z[0] + 8, Z[1] + 14, 9, now); [...V, [322, 100]].forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.4, 2 + n * 0.45), big = n === 12, C = (q) => [lerp(Z[0], x, q), lerp(Z[1], y, q) - Math.sin(Math.PI * q) * 12], lit = ramp(t, 0.9, 1); haze(x, y - 8, big ? 80 : 34, big ? 50 : 24, 1.1 * lit); village(x, y, big ? 0.36 : 0.15, lit * 0.95, now, n * 0.17); if (t > 0.01 && t < 1) { const [a, b] = C(t); donkey(a, b + 5, 0.2, x < Z[0] ? -1 : 1, now, { walk: 1 }); K.light(a, b - 6, 2.4, GOLD, 1); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
