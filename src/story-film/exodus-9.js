// 《出埃及记》第 9 章，「讲成故事」的写法：牲畜、炉灰、冰雹三场。冰雹那天法老头一次说「我犯了罪」；摩西知道他还会反悔，还是走进冰雹里替他们求。
// 人是平涂的（people.js），长相在 bible-stage.js，大殿、宫门、土屋在 exodus-stage.js；上帝只用上面来的光。牲畜死了只画空了的田。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { EXODUS_FOLK, HUTS, PALACE, RIVER, exodusStage } from './exodus-stage.js';

// 两个臣仆：official 是听进去的那个（蓝绿腰带），proud 是摇头的那个（红腰带、褐色衣服）
const MORE = {
  proud: { ...EXODUS_FOLK.official, top: '#d8a878', cloth: '#d8a878', shade: '#b4865a', sash: '#a8322c', skin: '#a0653f' },
  hand: { ...EXODUS_FOLK.official, top: '#d3c3a2', cloth: '#ead9b4', shade: '#c8b48a', sash: '#a8683f', edge: '#d8c39a', skin: '#a26a44', gown: 0 },
  hand2: { ...EXODUS_FOLK.official, top: '#c3b08b', cloth: '#d9c49a', shade: '#b7a076', sash: '#5f7f5a', edge: '#d8c39a', skin: '#9a623f', gown: 0 },
};
const START = {
  palace: { cx: 200, cy: 140, z: 0.85, mx: 150, walk: 0, aar: 0, ask: 0, up: 0, soot: 0, hold: 0, mag: 0, sag: 0, guard: 0, tap: 0, away: 0, kx: 324, stand: 0, plead: 0, storm: 0, bow: 0, look: 0, runner: 0, nod: 0, face: 1, gone: 0 },
  herd: { cx: 200, cy: 150, z: 0.85, empty: 0 },
  pen: { cx: 200, cy: 150, z: 0.85, x: -60, face: 1, point: 0 },
  kiln: { cx: 200, cy: 150, z: 0.9, scoop: 0 },
  gate: { cx: 200, cy: 140, z: 0.85, who: 0, x: 60, x2: 30, run: 0, up: 0, storm: 0, dawn: 0, ash: 0 },
  call: { cx: 0, cy: 150, z: 1.1, x: -60 },
  yard: { cx: 170, cy: 150, z: 0.95, in: 0, shut: 0, storm: 0, out: 0 },
  field: { cx: 200, cy: 150, z: 0.85, x: 60, come: 0, hail: 0, fire: 0, run: 0, lie: 0, snap: 0, owner: 0, kind: 0 },
  clay: { cx: 200, cy: 150, z: 1.2, many: 0 },
  porch: { cx: 200, cy: 140, z: 1 },
  goshen: { cx: 200, cy: 140, z: 0.9 },
  out: { cx: 200, cy: 140, z: 0.85, mx: -10, walk: 0, up: 0, pray: 0, storm: 1, clear: 0, roll: 0, shut: 0, nod: 0, face: 1, calm: 0 },
  window: { cx: 200, cy: 140, z: 1, turn: 0 },
};
export const BEATS = chain(START, [
  ['法老的大殿门口', 'palace', 6, { cx: -120, cy: 146, z: 1.25, mx: -130, walk: 1 }],
  ['已经来过四场灾了', 'palace', 7, { cx: 180, cy: 136, z: 0.95, mx: 140, walk: 1 }],
  ['带进去的还是那句话', 'palace', 6, { cx: 168, cy: 160, z: 1.8, mx: 140, walk: 0, ask: 1 }],
  ['马，驴，骆驼', 'herd', 7, { cx: 210, cy: 164, z: 1.15 }],
  ['手指在扶手上敲了两下', 'palace', 6, { cx: 308, cy: 160, z: 2.3, tap: 1 }],
  ['田野里太安静了', 'herd', 7, { cx: 200, cy: 140, z: 0.8, empty: 1 }],
  ['一张犁停在田中间', 'herd', 6, { cx: 214, cy: 196, z: 1.9, empty: 1 }],
  ['法老派了一个人', 'pen', 6, { cx: 170, cy: 150, z: 0.95, x: 70 }],
  ['那个人站在牛栏外面数', 'pen', 7, { cx: 180, cy: 168, z: 1.6, x: 92, point: 1 }],
  ['一头也没有少', 'pen', 6, { cx: 60, cy: 160, z: 1.2, x: -34, face: -1, point: 0 }],
  ['法老听完了', 'palace', 6, { cx: 270, cy: 156, z: 1.5, mx: -400, runner: 1, away: 1 }],
  ['两只手捧得满满的', 'palace', 6, { cx: 110, cy: 158, z: 1.7, mx: 126, walk: 1, aar: 1, hold: 1, runner: 0, away: 0 }],
  ['窑是烧砖、烧陶的大炉子', 'kiln', 7, { cx: 200, cy: 168, z: 1.45, scoop: 1 }],
  ['把手往天上一扬', 'palace', 6, { cx: 186, cy: 128, z: 1.4, mx: 170, walk: 0, aar: 1, hold: 1, up: 1, soot: 1 }],
  ['灰散开了，像一层烟', 'gate', 7, { cx: 200, cy: 130, z: 0.8, ash: 1 }],
  ['一个卫兵放下了矛', 'palace', 6, { cx: -20, cy: 160, z: 1.9, mx: 170, aar: 1, guard: 1 }],
  ['站着几个术士', 'palace', 6, { cx: 402, cy: 142, z: 1.6, mx: 170, aar: 1, mag: 1, guard: 0 }],
  ['没法在摩西面前站住', 'palace', 6, { cx: 414, cy: 162, z: 1.75, mag: 1, sag: 1 }],
  ['宝座旁边空了', 'palace', 6, { cx: 280, cy: 136, z: 1.05, mag: 0, sag: 0 }],
  ['你清早起来', 'gate', 6, { cx: 150, cy: 150, z: 1.15, who: 1, x: 130, dawn: 1 }],
  ['那样你早就从地上消失了', 'palace', 7, { cx: 160, cy: 152, z: 1.6, mx: 148, ask: 1 }],
  ['谁也不敢看王的脸', 'palace', 6, { cx: 6, cy: 160, z: 1.55, bow: 1 }],
  ['也为了让我的名传遍全地', 'palace', 6, { cx: 240, cy: 134, z: 0.95 }],
  ['明天大约这个时候', 'palace', 6, { cx: 164, cy: 136, z: 2.2, ask: 0, up: 1 }],
  ['门外的天蓝蓝的', 'palace', 6, { cx: -190, cy: 142, z: 1.7, up: 0 }],
  ['说完，他走了', 'palace', 7, { cx: 0, cy: 150, z: 1.2, mx: -140, walk: 1, face: -1, bow: 0, look: 1 }],
  ['两个臣仆一起走出了宫门', 'gate', 6, { cx: 110, cy: 150, z: 1.2, who: 2, x: 150, x2: 112 }],
  ['第一个抬头看天', 'gate', 7, { cx: 180, cy: 146, z: 1.6, x: 250, up: 1, run: 1 }],
  ['他一路跑，一路喊', 'call', 7, { cx: 250, cy: 160, z: 1.2, x: 230 }],
  ['牛和驴挤进院子', 'yard', 8, { cx: 170, cy: 158, z: 1.1, in: 1, shut: 1 }],
  ['第二个也看了看天', 'field', 7, { cx: 150, cy: 152, z: 1.2, owner: 1, x: 150 }],
  ['太阳照常出来了', 'field', 6, { cx: 200, cy: 130, z: 0.8, owner: 0, kind: 1 }],
  ['把你的手伸向天', 'out', 6, { cx: 206, cy: 130, z: 1.5, mx: 200, storm: 0, calm: 1, up: 1 }],
  ['天边黑了一块', 'field', 7, { cx: 230, cy: 130, z: 0.8, come: 0.7 }],
  ['第一颗冰雹', 'clay', 5, { cx: 200, cy: 176, z: 1.9 }],
  ['接着，满天都是', 'clay', 6, { cx: 200, cy: 150, z: 1, many: 1 }],
  ['雷一声接一声', 'field', 8, { cx: 200, cy: 130, z: 0.8, come: 1, hail: 1, fire: 1, lie: 0.3 }],
  ['田里的人扔下锄头', 'field', 7, { cx: 170, cy: 160, z: 1.35, run: 1, fire: 0.5, lie: 0.6 }],
  ['树枝一根一根折断', 'field', 8, { cx: 330, cy: 150, z: 1.3, run: 2, snap: 1, lie: 1, fire: 0.4 }],
  ['第一个臣仆的屋顶上', 'yard', 7, { cx: 306, cy: 156, z: 1.45, in: 1, shut: 1, storm: 1 }],
  ['第二个臣仆站在自己家门口', 'porch', 7, { cx: 170, cy: 150, z: 1.4 }],
  ['只有歌珊', 'goshen', 7, { cx: 170, cy: 156, z: 1.2 }],
  ['法老派人冒着冰雹', 'gate', 6, { cx: 190, cy: 150, z: 1.2, who: 3, x: 250, storm: 1 }],
  ['法老从宝座上站了起来', 'palace', 6, { cx: 266, cy: 134, z: 1.25, mx: 150, aar: 1, storm: 1, stand: 1, kx: 296 }],
  ['摩西愣了一下', 'palace', 5, { cx: 150, cy: 146, z: 2.3, nod: 0 }],
  ['耶和华是对的', 'palace', 5, { cx: 290, cy: 126, z: 2 }],
  ['法老的话快了起来', 'palace', 7, { cx: 210, cy: 146, z: 1.45, kx: 226, plead: 1 }],
  ['这一次能信吗', 'palace', 6, { cx: 150, cy: 148, z: 2.7, nod: 0.3 }],
  ['他答应去求', 'palace', 6, { cx: 180, cy: 146, z: 1.2, nod: 0, ask: 1 }],
  ['然后他对法老说', 'palace', 6, { cx: 196, cy: 150, z: 2, ask: 0 }],
  ['他还是走进了冰雹里', 'palace', 7, { cx: -140, cy: 146, z: 1.3, mx: -196, walk: 1, face: -1, aar: 0, plead: 0 }],
  ['路边的大麦倒了', 'out', 7, { cx: 110, cy: 150, z: 1.15, mx: 110, walk: 1 }],
  ['泥里还有一片短短的绿', 'out', 6, { cx: 262, cy: 208, z: 2.3, mx: 180 }],
  ['摩西站住了', 'out', 6, { cx: 200, cy: 140, z: 1.6, mx: 200, walk: 0, pray: 1 }],
  ['最后一颗冰雹', 'out', 6, { cx: 216, cy: 214, z: 3, storm: 0, roll: 1 }],
  ['云裂开一道缝', 'out', 7, { cx: 200, cy: 126, z: 0.85, clear: 1 }],
  ['打开院子的门', 'yard', 7, { cx: 130, cy: 156, z: 1.1, in: 1, shut: 0, out: 1 }],
  ['法老也走到窗边', 'window', 7, { cx: 200, cy: 150, z: 1.6 }],
  ['他站了一会儿', 'window', 6, { cx: 140, cy: 160, z: 2, turn: 1 }],
  ['听见宫门关上的声音', 'out', 7, { cx: 90, cy: 140, z: 1, mx: 200, storm: 0, clear: 1, face: -1, shut: 1 }],
  ['他看了看脚边', 'out', 7, { cx: 236, cy: 186, z: 2, face: 1, nod: 0.5 }],
]);

const wrap1 = (x) => ((x % 1) + 1) % 1;
const mod = (n, m) => ((n % m) + m) % m;
/** 本章两个布景以上都用的零件（9、10 章各自留一份，不互相 import） */
function props(S, X, K) {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, flat, sky, palm } = S;
  /** 走路的脚步跟着走过的距离，停下就站好 */
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  /** 牛，头朝右 */
  const cow = (x, y, k, now, { face = 1, go = 0, graze = 0, c = '#9a6440', d = '#754a30' } = {}) => put(x, y, k, () => {
    const st = (u, q, i) => { const w = go ? Math.sin(now * 5 + i * 1.7) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6); limb([[u + w, -1], [u + w + 2, -1]], '#33241f', 5); };
    st(-17, d, 0); st(15, d, 1); oval(-2, -36, 28, 14, c); oval(14, -42, 13, 11, c); oval(-4, -28, 18, 6, '#e8d3b4'); st(-22, c, 2); st(20, c, 3);
    const hy = lerp(-50, -12, graze) + Math.sin(now * 1.1 + x) * 0.8, hx = lerp(39, 36, graze); limb([[20, -40], [hx - 5, hy + 2]], c, 13); oval(hx, hy + 1, 9, 7, c, 0.3); oval(hx + 7, hy + 5, 5, 4.6, '#d9b79a'); limb([[hx - 4, hy - 5], [hx - 8, hy - 15], [hx - 2, hy - 20]], '#f0e4cc', 2.8); limb([[hx, hy - 5], [hx + 4, hy - 16], [hx + 1, hy - 20]], '#f0e4cc', 2.8); oval(hx - 9, hy - 1, 5, 2.4, d, 0.4); limb([[-29, -40], [-34, -26], [-33, -14 + Math.sin(now * 1.7 + x) * 2]], d, 2.6);
  }, 0, face);
  /** 庄稼：lie 0 站着 1 倒了；c 秆的两种颜色，ear 穗的颜色（没有就不画穗） */
  const crop = (x0, x1, y, h, now, { lie = 0, c = ['#a9a24a', '#c4b45a'], ear, step = 8, spread = 8 } = {}) => { for (let x = x0, n = 0; x < x1; x += step, n++) { const i = mod(Math.round(x / step), 200), t = lerp(Math.sin(now * 1.3 + x * 0.03) * 0.1, (RN[i + 9] > 0.25 ? 1 : -1) * (1.25 + RN[i + 40] * 0.3), cl(lie * 1.5 - RN[i + 70] * 0.5)), q = h * (0.8 + RN[i] * 0.35), yy = y + RN[i + 50] * spread, ex = x + Math.sin(t) * q, ey = yy - Math.max(1.5, Math.cos(t) * q); limb([[x, yy], [x + Math.sin(t * 0.6) * q * 0.5, lerp(yy, ey, 0.55)], [ex, ey]], c[i % c.length], 2.4); if (ear) oval(ex, ey - 2, 2.4, 5.6, ear, t); } };
  /** 雨云压过来：come 0 在右边天外 → 1 盖满；a 天暗多少 */
  const storm = (v, now, come, a = come) => { if (come > 0.01) lens(v, 0.25, () => { const o = (1 - cl(come)) * 720; box(-1300 + o, -900, 3400, 880, '#1c2033'); for (let n = -16; n < 26; n++) oval(n * 62 + o + Math.sin(now * 0.3 + n) * 5, -22 + RN[n + 20] * 30, 58, 26 + RN[n + 60] * 16, n % 2 ? '#1c2033' : '#262c42'); for (let n = -16; n < 26; n++) oval(n * 70 + o + 20 + Math.sin(now * 0.24 + n) * 6, -44 + RN[n + 90] * 26, 50, 20, '#333a54'); }); X.dim(0.42 * a, '18,22,44'); };
  /** 冰雹：a 多密；y 地面。落地弹一下 */
  const hail = (now, a, y = 240, n = 110, k = 1) => { for (let i = 0; i < n * cl(a); i++) { const u = wrap1(RN[i] + now * (0.85 + RN[i + 200] * 0.3)), gy = y + RN[i + 100] * 46, x = -400 + RN[i + 300] * 1220, r = (1.7 + RN[i + 60] * 2) * k; const f = u < 0.84 ? u / 0.84 : 1, b = u < 0.84 ? 0 : Math.sin(((u - 0.84) / 0.16) * Math.PI) * 13, px = x + (1 - f) * 70 - (u > 0.84 ? (u - 0.84) * 50 : 0), py = lerp(-190, gy, f) - b; if (u < 0.84) limb([[px, py], [px + 3.4 * k, py - 14 * k]], 'rgba(214,228,244,.34)', r); oval(px, py, r, r, '#eef5fc'); } };
  /** 地上积的冰粒 */
  const ice = (a, y, now, shine = 0, k = 1) => { for (let n = 0; n < 90 * cl(a); n++) { const x = -420 + RN[n + 11] * 1240, yy = y + RN[n + 111] * 60, r = (1.6 + RN[n + 211] * 2.4) * k; oval(x, yy, r * 1.15, r, '#e6eff8'); if (shine > 0.02 && n % 6 === 0) glow(x, yy, 13, shine * (0.45 + 0.4 * Math.sin(now * 2 + n)), '255,246,214'); } };
  /** 从天上落到地上的火，几道轮着来 */
  const fires = (now, a, y = 238, m = 3) => { if (a < 0.02) return; for (let i = 0; i < m; i++) { const T = now * 0.42 + i / m, c = Math.floor(T), u = T - c, seed = mod(c * 13 + i * 37, 400), x = -240 + RN[seed] * 880, e = Math.sin(Math.PI * cl(u / 0.4)); if (e > 0.02) { const pts = [[x + 40 + RN[seed + 1] * 60, -170]]; for (let k = 1; k <= 7; k++) pts.push([lerp(pts[0][0], x, k / 7) + (k < 7 ? (RN[seed + k + 2] - 0.5) * 38 : 0), lerp(-170, y, k / 7)]); fade(e * a, () => { limb(pts, '#e8743a', 7); limb(pts, '#ffd98a', 3.4); }); glow(x, y - 10, 110, 0.6 * e * a, '255,170,90'); } S.blaze(x, y + 2, 26, 26 * a * cl((1 - u) * 1.6), now, a * cl((1 - u) * 2)); } };
  /** 一块埃及的田：天、河、棕榈、地、田埂 */
  const land = (v, now, { kind = 'day', y = 214, c = '#a87d4e', far = 1, sun } = {}) => { sky(kind, v, now, { hills: null, sun: sun === undefined ? [330, 26, 15] : sun }); if (far) X.E.skyline(v, now, 182); lens(v, 0.7, () => box(-1500, 200, 3400, 900, X.mix(c, '#d8b070', 0.35))); lens(v, 1, () => { flat(y, c); for (let n = -16; n < 24; n++) limb([[n * 60, y + 3], [(n * 60 - 200) * 1.8 + 200, 350]], 'rgba(82,50,34,.22)', 2.4); }); };
  /** 摩西：手杖拿在远的那只手里；up 0–1 把手杖举向天 */
  const moses = (x, y, { face = 1, up = 0, rod = 1, ...o } = {}) => { if (up > 0.02) { const hx = lerp(15, 17, up), hy = lerp(-45, -110, up); person('mosesold', x, y, { face, h1: [hx, hy], ...o }); limb([[x + face * (hx - 7 * up), y + hy + lerp(45, 26, up)], [x + face * (hx + 16 * up), y + hy - lerp(48, 58, up)]], '#8a5a34', 3.4); oval(x + face * hx, y + hy, 4, 4, '#a26a44'); return; } if (rod) S.staff(x + face * 17, y - 1, 94); person('mosesold', x, y, { face, ...(rod ? { h2: [17, -46] } : {}), ...o }); };
  /** 法老离开宝座以后站在哪一级台阶上 */
  const stepY = (x) => (x > 266 ? PALACE.dais : x > 251 ? 219 : x > 236 ? 230 : PALACE.floor);
  /** 大殿门口外面的天气 */
  const porch = (f) => { g.save(); g.beginPath(); g.rect(PALACE.door - 46, 66, 92, 164); g.clip(); f(); g.restore(); };
  return { gait, cow, crop, storm, hail, ice, fires, land, moses, stepY, porch };
}
const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...EXODUS_FOLK, ...MORE }), X = exodusStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, wash, sheep, donkey, camel, steed, palm, jar, above, rock } = S;
  const { gait, cow, crop, storm, hail, ice, fires, land, moses, stepY, porch } = props(S, X, K), F = PALACE.floor;
  const BARLEY = { c: ['#b9a84e', '#cbb65c'], ear: '#e3cc74' }, GREEN = { c: ['#5f9a4c', '#7bb05a'], step: 5 };
  /** 树，树枝会一根一根掉下来 */
  const breaking = (x, y, k, t, now) => put(x, y, k, () => {
    poly([[-9, 0], [-6, -70], [6, -70], [11, 0]], '#6a4634');
    [[-1, -62, -1.0, 46, -60], [1, -66, 0.9, 48, 66], [-1, -80, -0.35, 44, -26], [1, -80, 0.3, 42, 34]].forEach(([, by, r, len, gx], i) => { const f = ramp(t * 4.2, i, i + 0.9), a = lerp(r + Math.sin(now * 3 + i) * 0.03, r > 0 ? 1.5 : -1.5, f), bx = lerp(0, gx, f), yy = lerp(by + 14, -4, f * f), ex = bx + Math.sin(a) * len, ey = yy - Math.cos(a) * len; limb([[bx, yy], [ex, ey]], '#6a4634', 6); for (const [u, w, r1] of [[0, 0, 19], [-11, 7, 14], [11, 5, 14]]) oval(ex + u, ey + w * (1 - f), lerp(r1, r1 * 0.8, f), lerp(r1 * 0.86, 6, f), i % 2 ? '#3f7a4c' : '#4f8c56'); });
    limb([[-5, -69], [-2, -77], [1, -70], [5, -78], [6, -69]], '#6a4634', 3);
  });
  const farHands = (now, x, run) => { for (let n = 0; n < 9; n++) X.mite(x + n * 74 + (run ? now * 26 : 0) % 60, 222 + (n % 3) * 4, 0.9, n % 2 ? '#e6d6ae' : '#d2bd8e', now, run ? 1 : 2, n % 2 ? 1 : -1); };

  const pos = {}; // 院子里的人和牲畜上一格站在哪，用来判断在不在走

  return {
    palace: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now), mx = q.walk ? p.mx : q.mx, st = q.storm;
      X.palace(v, now, { lamps: 1, night: st, dark: st * 0.32 });
      lens(v, 1, () => {
        if (st) porch(() => { box(-260, 40, 130, 200, '#39415c'); hail(now, 1, 214, 150); fires(now, 0.8, 226, 2); });
        for (const x of q.mag ? [-104] : [-104, 508]) { limb([[x + 15, F - 2], [x + 15, F - 122]], '#c9a060', 2.6); person('xguard', x, F - 4, { face: x < 0 ? 1 : -1, h1: [15, -52] }); }
        if (!q.guard && !q.runner) [-58, -26, 14, 48].forEach((x, n) => { const turn = q.look ? (n % 2 ? -1 : 1) : 1; person(n === 1 ? 'proud' : 'official', x, F - 6 - (n % 2) * 3, { k: 0.95, face: turn, nod: 0.55 * p.bow, h1: [7, -46], h2: [3, -45], breath: Math.sin(now + n) * 0.4 }); });
        if (q.guard) { const d = ramp(s, 0.6, 1.8); limb([[lerp(-14, 6, d), F - 2], [lerp(-14, 104, d), lerp(F - 120, F + 2, d)]], '#c9a060', 3); person('xguard', -30, F, { h1: [lerp(15, 19, d), lerp(-52, -60, d)], h2: [lerp(4, 13, d), lerp(-40, -54, d)], nod: 0.5 * d, lean: 0.08 * d }); person('xguard', 50, F - 5, { face: -1, k: 0.95, lean: 0.35 * d, nod: 0.3 * d, h1: [10, lerp(-40, -26, d)] }); }
        // 法老
        const kb = Math.sin(now * 1.1) * 0.5;
        if (q.stand) { const x = p.kx, y = stepY(x), step = gait('k', x); person('pharaoh', x, y, { face: -1, step, breath: kb, lean: 0.12 * p.plead, h1: [lerp(9, 30, p.plead), lerp(-42, -62, p.plead)], h2: [lerp(3, 24, p.plead), lerp(-42, -52, p.plead)] }); }
        else { const tap = q.tap ? Math.max(0, Math.sin(cl((s - 1.6) / 1.5) * Math.PI * 4 - 1.2)) * 5 : 0; if (q.away) person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: PALACE.sitH, breath: kb, nod: lerp(0.1, -0.34, ramp(s, 1.8, 3.2)), h1: [15, -45] }); else X.king({ breath: kb, h1: [16, -46 - tap], nod: 0.06 }); }
        if (q.mag) [[392, PALACE.dais, 0], [430, PALACE.dais, 1], [488, F, 2]].forEach(([x, y, n]) => { const d = p.sag; if (n === 1) person('magician', x, y, { face: -1, sit: d, seat: lerp(26, 8, d), lean: 0.4 * d, nod: 0.4 * d, h1: d > 0.5 ? [16, -20] : [8, -48] }); else person('magician', x + (n ? 26 * d : 0), y, { face: n && d > 0.3 ? 1 : -1, lean: (n ? 0.3 : 0.4) * d, nod: 0.45 * d, h1: n ? [12, lerp(-50, -58, d)] : [lerp(10, -22, d), lerp(-50, -70, d)], h2: [6, lerp(-48, -36, d)] }); });
        if (q.runner) { person('hand2', 172, F, { lean: 0.5, nod: 0.2, h1: [12, -34], h2: [16, -30], sit: 0, breath: Math.sin(now * 5) * 1.4 }); }
        // 摩西和亚伦
        const step = q.walk ? gait('m', mx) : null, hold = q.hold ? [[21, -58], [17, -55]] : null, th = q.up ? ramp(s, 0.7, 1.4) : 0;
        if (q.aar) { const ax = mx - 42, ag = q.walk ? gait('a', ax) : null; person('aaron', ax, F - 3, { step: ag, ...(hold ? { h1: hold[0], h2: hold[1] } : { h1: [8, -46], h2: [4, -45] }), nod: q.hold ? 0.15 : 0 }); if (hold) heap(ax + 21, F - 63); }
        if (q.hold) { const h1 = [lerp(21, 24, th), lerp(-58, -112, th)], h2 = [lerp(17, 14, th), lerp(-55, -110, th)]; person('mosesold', mx, F, { step, h1, h2, nod: lerp(0.15, -0.3, th) }); if (th < 0.6) heap(mx + 21, F - 63); if (!q.up) falling(mx - 20, F, now); }
        else if (mx > -300) moses(mx, F, { face: q.face, step, up: 0, nod: q.storm ? (B.at === '摩西抬起头' ? 0.35 * (1 - ramp(s, 0.8, 2)) : p.nod) : q.up ? -0.12 : 0, ...(q.up ? { h1: [lerp(8, 15, p.up), lerp(-42, -112, p.up)] } : q.ask ? { h1: [lerp(6, 40, p.ask), lerp(-40, -70, p.ask)] } : {}), breath: Math.sin(now * 1.2) * 0.5 });
        if (q.soot) { const t = Math.max(0, s - 1.1); for (let n = 0; n < 70; n++) { const u = cl(t * (0.32 + RN[n] * 0.2)), a = -Math.PI * (0.02 + RN[n + 70] * 0.96), r = (1 - (1 - u) ** 3) * (50 + RN[n + 140] * 150); if (t > 0) oval(q.mx + 24 + Math.cos(a) * r * 1.4, F - 112 + Math.sin(a) * r * 0.62 + u * 24 + Math.sin(now + n) * 2, 2 + u * 7 * RN[n + 9], 2 + u * 5 * RN[n + 9], `rgba(${n % 2 ? '92,84,98' : '150,138,146'},${0.75 - u * 0.4})`); } }
      });
      if (st) X.dim(0.12, '14,16,44');
      function heap(x, y) { oval(x, y + 2, 10, 4.6, '#5b5360'); oval(x - 1, y - 0.6, 7, 3.6, '#7d7382'); }
      function falling(x, y, t) { for (let n = 0; n < 12; n++) { const u = wrap1(RN[n + 5] + t * 0.7); oval(x + 40 - u * 26 + RN[n + 15] * 10 - (n % 2) * 40, y - 56 + u * 56, 1.3, 1.3, `rgba(110,100,116,${1 - u * 0.6})`); } }
    },
    herd: ({ now, p, B }) => {
      const v = cam(p, now), e = B.p.empty;
      land(v, now, { kind: e ? 'dawn' : 'day', c: e ? '#93704c' : '#a08a4c' });
      lens(v, 0.85, () => { if (!e) { for (const [x, k, c] of [[-120, 0.7, '#8a5a3c'], [20, 0.72, '#c7a27a'], [420, 0.7, '#6d4a38'], [540, 0.74, '#a87048']]) cow(x, 214, k, now, { graze: 0.5 + 0.5 * Math.sin(now * 0.3 + x), c, face: x > 300 ? -1 : 1 }); for (let n = 0; n < 7; n++) sheep(130 + n * 34, 214 + (n % 2) * 3, 0.66, now, n % 3 ? '#efe6d2' : '#b99a7c', n % 2 ? 1 : -1, 0.5 + 0.5 * Math.sin(now * 0.4 + n)); } });
      lens(v, 1, () => {
        if (!e) { camel(92, 240, 0.94, now); steed(214, 244, 0.92, now, '#a8744c', '#80553a'); donkey(300, 246, 0.95, now, { face: -1 }); cow(380, 250, 0.95, now, { graze: 0.4 + 0.4 * Math.sin(now * 0.4), face: -1 }); cow(-30, 250, 0.95, now, { c: '#d2ab7e', d: '#a8815a' }); return; }
        // 犁：两根扶手、犁头、长辕，牛轭落在地上
        for (let n = 0; n < 7; n++) limb([[-420 + n * 6, 232 + n * 12], [196 + n * 3, 232 + n * 7]], 'rgba(70,42,30,.3)', 3);
        limb([[186, 246], [330, 240]], '#8a5a34', 5); limb([[188, 248], [168, 204]], '#8a5a34', 5); limb([[196, 246], [184, 202]], '#7a4c2c', 4.4); limb([[162, 203], [190, 201]], '#9a6a42', 4); poly([[182, 238], [212, 240], [226, 254], [186, 252]], '#6b5648'); limb([[330, 218], [334, 264]], '#9a6a42', 6); for (const y of [226, 252]) { g.beginPath(); g.ellipse(343, y, 12, 9, 0, 0, Math.PI * 2); g.strokeStyle = '#8a5a34'; g.lineWidth = 3.4; g.stroke(); } g.beginPath(); g.moveTo(336, 262); g.bezierCurveTo(300, 282, 268, 250, 232, 270); g.strokeStyle = '#d8b880'; g.lineWidth = 2.4; g.stroke();
        S.jar(128, 246, 0.7); S.dust(262, now, 0.1);
      });
    },
    pen: ({ s, now, p, B }) => {
      const v = cam(p, now); land(v, now, { kind: 'day', c: '#a88a54', far: 0, sun: [70, 26, 15] });
      lens(v, 0.5, () => { for (let n = -9; n < 15; n++) S.bush(n * 90 + 20, 204, 0.9 + mod(n, 3) * 0.2, n % 2 ? '#7f9a5a' : '#6f8a50'); }); lens(v, 0.75, () => { for (const x of [-250, -130, 470, 600]) X.home(x, 212, 0.55); });
      lens(v, 1, () => {
        const C = ['#9a6440', '#d2ab7e', '#6d4a38', '#b98058', '#8a5a3c']; for (let n = 0; n < 5; n++) cow(178 + n * 62, 228 + (n % 2) * 5, 0.84, now + n, { c: C[n], d: '#6d4a34', face: n % 2 ? -1 : 1, graze: n === 2 ? 0.8 : 0 }); for (let n = 0; n < 5; n++) sheep(168 + n * 66, 243, 0.8, now + n, '#f2ead9', n % 2 ? -1 : 1);
        for (let x = 128; x <= 470; x += 38) limb([[x, 252], [x, 208]], '#7a5236', 5); for (const y of [218, 236]) limb([[124, y], [474, y + 1]], '#9a6e48', 4.4);
        person('slaveold', 506, 246, { face: -1, h1: [14, -44] }); S.staff(492, 245, 86);
        const c = B.p.point ? cl((s - 1) / (B.dur - 1.6)) * 1.7 : 0, k = c > 1 ? (c - 1) / 0.7 : c, step = gait('c', p.x); person('hand2', p.x, 250, { face: B.p.face, step, h1: B.p.point ? [lerp(30, 40, k), -64 - Math.sin(k * Math.PI * 5) * 4 - k * 8] : step === null ? [6, -40] : [14, -56], nod: B.p.point ? 0.1 - k * 0.1 : 0, lean: B.p.face < 0 ? 0.26 : 0.05 });
      });
    },
    kiln: ({ s, now, p }) => {
      const v = cam(p, now); X.brickyard(v, now, { time: 'dusk', work: 0.2, rows: 0, crowd: 0, straw: 0.5 });
      lens(v, 1, () => {
        X.stack(330, 240, 6, 5, 1, 1, 'dusk'); X.stack(-150, 240, 5, 3, 1, 1, 'dusk');
        glow(214, 200, 150, 0.45, '255,150,80'); g.beginPath(); g.moveTo(154, 242); g.lineTo(160, 170); g.quadraticCurveTo(176, 116, 216, 114); g.quadraticCurveTo(258, 116, 272, 170); g.lineTo(278, 242); g.closePath(); g.fillStyle = '#a5653f'; g.fill(); poly([[238, 119], [272, 170], [278, 242], [246, 242]], '#834b30'); for (let r = 0; r < 7; r++) limb([[160 - r * 0.4, 236 - r * 15], [270, 236 - r * 15]], 'rgba(60,30,24,.22)', 1.6); box(200, 104, 32, 14, '#834b30', 3); for (let n = 0; n < 7; n++) { const u = wrap1(n / 7 + now * 0.12); oval(216 + Math.sin(u * 5 + n) * 10 + u * 26, 100 - u * 110, 6 + u * 16, 5 + u * 12, `rgba(70,56,72,${0.4 * (1 - u)})`); }
        g.beginPath(); g.moveTo(178, 242); g.lineTo(178, 212); g.quadraticCurveTo(200, 188, 222, 212); g.lineTo(222, 242); g.closePath(); g.fillStyle = '#2e1a1c'; g.fill(); S.blaze(204, 238, 30, 16, now, 0.9); poly([[150, 246], [170, 234], [196, 236], [214, 246]], '#6a606c'); oval(176, 244, 34, 5, '#5b5360');
        const d = 0.5 + 0.5 * Math.cos(cl((s - 0.4) / 3.4) * Math.PI * 2 + Math.PI), b = Math.max(d, s < 1 ? 0 : 0); person('mosesold', 134, 248, { lean: 0.75 * b, nod: 0.3 * b, h1: [lerp(22, 32, b), lerp(-56, -10, b)], h2: [lerp(18, 28, b), lerp(-53, -9, b)] }); person('aaron', 262, 250, { face: -1, lean: 0.75 * (1 - b) * cl(s), nod: 0.25, h1: [lerp(34, 22, b), lerp(-12, -56, b)], h2: [lerp(30, 18, b), lerp(-10, -53, b)] });
        if (s > 2.4) { oval(156, 189, 9, 4, '#7d7382'); }
      });
    },
    gate: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now); X.river(v, now, { time: q.dawn ? 'dawn' : 'day', boats: !q.storm }); if (q.storm) storm(v, now, 1, 1.2);
      lens(v, 1, () => {
        for (const x of [-58, 78]) { limb([[x + 13, 236], [x + 13, 122]], '#c9a060', 2.4); person('xguard', x, 238, { h1: [13, -52], k: 0.94 }); }
        if (q.who === 1) { const x = 260 - (p.x - 60) * 1.3; moses(x, 250, { face: -1, step: gait('g', x) }); }
        if (q.who === 2) { const up = q.up ? 1 - ramp(s, 2, 2.6) : 0, x = q.up ? lerp(150, 420, ramp(s, 2.6, 6.4)) : p.x; person('proud', p.x2, 250, { step: gait('g2', p.x2), nod: 0 }); person('official', x, 252, { step: gait('g1', x), nod: -0.4 * up, h1: up > 0.1 ? [lerp(8, 20, up), lerp(-42, -96, up)] : s > 2.6 && q.up ? [18, -60] : undefined, lean: q.up && s > 2.6 ? 0.22 : 0 }); }
        if (q.who === 3) { const x = lerp(30, 268, cl(s / B.dur)); ice(1, 236, now); person('hand', x, 252, { step: x * 0.15, lean: 0.3, h1: [6, -112], h2: [-2, -108] }); poly([[x - 26, 252 - 108], [x + 34, 252 - 116], [x + 36, 252 - 111], [x - 24, 252 - 102]], '#9a6a42'); hail(now, 1, 236); fires(now, 0.6, 224, 2); }
        if (q.ash) { for (let n = 0; n < 90; n++) { const u = cl(p.ash * 1.2 - RN[n + 30] * 0.2), x = lerp(10, -420 + RN[n] * 1240, u) + Math.sin(now * 0.4 + n) * 8, y = lerp(150, -40 + RN[n + 100] * 240, u) + Math.sin(now * 0.6 + n * 2) * 5; oval(x, y, 5 + RN[n + 200] * 16, 2 + RN[n + 200] * 5, `rgba(88,78,96,${0.2 + 0.2 * RN[n + 60]})`); } for (let n = 0; n < 3; n++) person(n === 1 ? 'hand2' : 'hand', 120 + n * 52, 250, { face: n % 2 ? -1 : 1, nod: -0.4, h1: n === 1 ? [18, -92] : undefined }); }
      });
      if (q.ash) X.dim(0.24 * p.ash, '70,58,78');
    },
    call: ({ now, p }) => {
      const v = cam(p, now); land(v, now, { kind: 'day', c: '#a08a4c', sun: [120, 24, 15] });
      lens(v, 0.85, () => { crop(-500, 900, 216, 30, now, { ...BARLEY, step: 11 }); farHands(now, -120, 1); });
      lens(v, 1, () => { crop(-520, 900, 236, 36, now, { ...BARLEY, step: 9 }); cow(p.x + 150, 252, 0.92, now, { go: 1 }); person('hand', p.x + 84, 252, { step: gait('w', p.x), h1: [22, -62], lean: 0.12 }); person('official', p.x, 256, { step: gait('o', p.x), lean: 0.2, h1: [lerp(20, 28, 0.5 + 0.5 * Math.sin(now * 3)), -98], h2: [16, -58] }); person('hand2', p.x - 86, 252, { face: 1, step: gait('w2', p.x), lean: 0.12 }); crop(-520, 900, 276, 30, now, { ...BARLEY, step: 9 }); });
    },
    yard: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now), st = q.storm, IN = q.storm ? 1 : q.out ? 1 : p.in, out = p.out;
      land(v, now, { kind: 'day', c: '#b08a5c', sun: st ? null : [60, 26, 15] }); if (st) storm(v, now, 1, 1.1);
      lens(v, 1, () => {
        if (st) fires(now, 0.7, 232, 2); if (st || q.out) ice(1, 232, now, q.out);
        // 房子剖开看得见里面：屋顶、后墙、门柱
        box(196, 96, 300, 144, st ? '#8a5c44' : '#a87650'); if (st) glow(330, 160, 150, 0.5, '255,190,110'); for (let n = 0; n < 12; n++) box(206 + RN[n] * 260, 108 + RN[n + 20] * 110, 18, 2.4, 'rgba(70,40,30,.2)', 1); box(196, 232, 300, 30, '#8c6244'); jar(476, 238, 0.9); jar(456, 239, 0.7); if (st) S.oil(440, 152, 0.8, now); box(430, 153, 22, 4, '#6b452c');
        for (const x of [196, 340, 488]) box(x - 5, 96, 10, 146, '#7a5236'); box(182, 82, 328, 16, '#d8b27e', 2); box(182, 80, 328, 4, '#ecca94'); for (let n = 0; n < 13; n++) oval(196 + n * 25, 98, 3.4, 3.4, '#6b452c');
        const inside = (id, a, b, f) => { const x = lerp(a, b, IN) + (q.out && id < 4 ? -out * (250 - id * 46) : 0); f(x, q.out && id < 4 ? -1 : 1, !st && (Math.abs(x - (pos[id] ?? x)) > 0.04) ? 1 : 0); pos[id] = x; };
        inside(5, -90, 412, (x, f) => person('hand2', x, 240, { step: gait('y5', x), face: st ? -1 : 1, nod: st ? 0.2 : 0 })); inside(4, -40, 372, (x) => person('woman2', x, 240, { step: gait('y4', x), nod: st ? 0.15 : 0, h1: [12, -50] }));
        inside(0, 0, 250, (x, f, go) => cow(x, 243, 0.9, now, { go, face: f })); inside(1, -120, 316, (x, f, go) => donkey(x, 246, 0.95, now, { go, face: f })); inside(2, -190, 280, (x, f, go) => cow(x, 252, 0.84, now, { go, face: f, c: '#d2ab7e', d: '#a8815a' }));
        inside(6, -60, 352, (x) => { person('child', x, 250, { k: 0.68, step: gait('y6', x), h1: [14, -50], h2: [10, -44] }); put(x + 13, 250 - 24, 0.62, () => sheep(0, 0, 1, now)); });
        inside(7, -230, 444, (x) => person('hand', x, 254, { step: gait('y7', x), nod: st ? -0.3 : 0 }));
        // 院墙和大门
        box(-1600, 176, 1650, 66, '#c79a68'); box(-1600, 170, 1650, 8, '#e0bd86'); const o = q.shut ? 1 - ramp(s, 4.6, 6) * 1 : q.out ? ramp(s, 0.4, 1.6) : 1, sh = st ? 0 : o; for (const x of [50, 134]) { box(x - 7, 150, 14, 94, '#8a5f3c', 2); box(x - 10, 144, 20, 8, '#e0bd86', 2); } if (sh < 0.97) { box(57, 160, 70 * (1 - sh), 82, '#8a5a34'); for (let n = 1; n < 5; n++) limb([[57 + n * 14 * (1 - sh), 162], [57 + n * 14 * (1 - sh), 240]], '#6b4228', 1.8); if (sh < 0.1) limb([[54, 200], [131, 200]], '#c98a3c', 5); } else box(126, 160, 9, 82, '#8a5a34');
        if (!st) { const a = q.out ? 1 : 0; person('official', 158, 256, { face: -1, h1: q.out ? [22, -52] : s > 4.4 ? [28, -56] : [26, -86], nod: 0, breath: Math.sin(now * 2) * 0.8 * (1 - a) }); } else person('official', 210, 258, { nod: -0.42, h1: [10, -46] });
        if (st) { hail(now, 0.7, 60, 0); for (let i = 0; i < 46; i++) { const u = wrap1(RN[i] + now * 1.1), x = 176 + RN[i + 40] * 340, y = u < 0.7 ? lerp(-160, 79, u / 0.7) : 79 - Math.sin(((u - 0.7) / 0.3) * Math.PI) * 18; oval(x + (u > 0.7 ? (u - 0.7) * 34 : 0), y, 3, 3, '#eef5fc'); } for (let i = 0; i < 40; i++) { const u = wrap1(RN[i + 80] + now * 1), x = -420 + RN[i + 140] * 600; oval(x, lerp(-160, 240 + RN[i] * 30, u), 2.6, 2.6, '#eef5fc'); } }
      });
    },
    field: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now); land(v, now, { kind: q.kind && q.come < 0.1 ? 'dawn' : 'day', c: '#9a7c48', sun: q.hail ? null : q.kind && q.come < 0.1 ? [90, 120, 20] : [80, 24, 15] }); const come = q.hail ? 1 : p.come; storm(v, now, come, come);
      lens(v, 0.85, () => { crop(-520, 900, 214, 28, now, { ...BARLEY, step: 10, lie: p.lie }); if (q.run < 2) farHands(now, -200, q.run || q.hail); for (const x of [-190, 470, 620]) palm(x, 214, 0.86, now * (1 + p.hail * 3)); if (q.run < 2) for (const [x, c] of [[-60, '#8a5a3c'], [250, '#c7a27a']]) cow(x, 218, 0.7, now, { c, graze: q.come > 0.3 ? 0 : 0.7, go: q.run }); });
      lens(v, 1, () => {
        breaking(346, 238, 1.12, q.snap ? cl(s / (B.dur - 1)) : 0, now); if (q.hail) ice(p.hail, 226, now);
        crop(-520, 300, 246, 38, now, { ...BARLEY, step: 8, lie: p.lie }); crop(392, 900, 246, 38, now, { ...BARLEY, step: 8, lie: p.lie });
        const hoe = (x, y, f, t) => { const b = 0.35 + 0.3 * Math.sin(now * 2.4 + t); person(t ? 'hand2' : 'hand', x, y, { face: f, lean: b, h1: [30, -34 + b * 10], h2: [22, -40 + b * 8] }); limb([[x + f * 16, y - 46 + b * 8], [x + f * 48, y - 8]], '#8a5a34', 3); poly([[x + f * 44, y - 10], [x + f * 56, y - 4], [x + f * 44, y]], '#6b5648'); };
        if (q.run === 1) { [[40, 'hand'], [100, 'hand2'], [170, 'hand']].forEach(([x0, w], n) => { const x = x0 + s * 26; person(w, x, 254 + n * 3, { step: x * 0.16, lean: 0.34, nod: 0.2, h1: [8, -106], h2: [0, -104] }); }); limb([[60, 262], [104, 258]], '#8a5a34', 3); limb([[214, 266], [252, 260]], '#8a5a34', 3); poly([[250, 254], [260, 256], [252, 264]], '#6b5648'); }
        else if (!q.run) { const stop = q.come > 0.3; if (stop) { person('hand', 236, 256, { h1: [12, -96], nod: -0.2 }); person('hand2', 120, 258, { h1: [8, -44], nod: -0.1 }); } else { hoe(236, 256, 1, 0); hoe(q.owner ? 40 : 110, 258, -1, 3); } }
        if (q.owner) { const x = lerp(76, 176, cl(s / B.dur)); person('proud', x, 266, { step: x * 0.13, nod: Math.sin(now * 5) * 0.1 * ramp(s, 1.4, 2) * (1 - ramp(s, 3.4, 4)) - 0.3 * (1 - ramp(s, 1, 1.6)), h1: [2, -44], h2: [-4, -44] }); }
        crop(-520, 900, 290, 30, now, { ...BARLEY, step: 8, lie: p.lie }); if (q.hail) { hail(now, p.hail, 238); fires(now, p.fire, 236); }
      });
    },
    clay: ({ s, now, p, B }) => {
      const v = cam(p, now); land(v, now, { kind: 'day', c: '#a8835a', sun: null }); storm(v, now, 1, 0.9);
      lens(v, 1, () => {
        for (let n = 0; n < 34; n++) { const x = -420 + RN[n] * 1200, y = 222 + RN[n + 40] * 80; limb([[x, y], [x + 18, y + 4], [x + 30, y - 2], [x + 48, y + 5]], 'rgba(82,50,36,.4)', 2); }
        const m = B.p.many, t = m ? 9 : s - 0.7, bounce = t < 0 ? null : t < 0.35 ? [lerp(262, 200, t / 0.35), lerp(-60, 214, (t / 0.35) ** 1.4)] : t < 0.95 ? [200 - (t - 0.35) * 40, 214 - Math.sin(((t - 0.35) / 0.6) * Math.PI) * 44] : t < 1.35 ? [176 - (t - 0.95) * 30, 214 - Math.sin(((t - 0.95) / 0.4) * Math.PI) * 13] : [164 - ramp(t, 1.35, 2.4) * 8, 214]; if (bounce) { const [x, y] = bounce; oval(x, 220, 12, 2.6, 'rgba(50,30,30,.3)'); oval(x, y, 9, 8.4, '#dce9f5'); oval(x - 2, y - 2.4, 5, 4, '#ffffff'); if (t > 0.35) for (let n = 0; n < 7; n++) { const d = cl((t - 0.35) * 1.6); oval(200 + (n - 3) * 9 * d, 216 - Math.sin(d * Math.PI) * (10 + n * 2), 2 * (1 - d), 2 * (1 - d), '#d8b88a'); } }
        if (m) { ice(p.many, 218, now, 0, 1.6); hail(now, p.many * cl(s / 1.6 + 0.1), 218, 130, 1.7); }
      });
    },
    porch: ({ now, p }) => {
      const v = cam(p, now); land(v, now, { kind: 'storm', c: '#6f6656', sun: null, far: 0 }); storm(v, now, 1, 1);
      lens(v, 0.8, () => { crop(200, 900, 216, 24, now, { c: ['#77705a', '#8a8066'], lie: 1 }); fires(now, 0.5, 210, 2); }); for (let n = 0; n < 5; n++) { g.fillStyle = `rgba(206,220,236,${0.1 + 0.02 * Math.sin(now + n)})`; g.fillRect(-1600, -400 + n * 44, 3600, 640); }
      lens(v, 1, () => {
        box(-1600, 236, 3600, 900, '#6a5a4c'); ice(1, 238, now); hail(now, 1, 240, 150, 1.2);
        box(-700, 50, 910, 192, '#b48a64'); box(150, 50, 60, 192, '#95704e'); box(-710, 38, 936, 16, '#d8b27e', 2); box(74, 108, 62, 134, '#ffcf82', 2); glow(106, 180, 100, 0.5); box(66, 98, 78, 12, '#7a5236', 2); box(66, 108, 8, 134, '#7a5236'); box(136, 108, 8, 134, '#7a5236'); box(-60, 112, 40, 34, '#5a3f34', 2);
        person('proud', 122, 244, { nod: 0.05, h1: [20, -68], h2: [4, -42], breath: Math.sin(now * 1.6) * 0.6 }); for (let i = 0; i < 30; i++) { const u = wrap1(RN[i] + now * 1.1); if (u > 0.6) oval(-300 + RN[i + 50] * 520, 37 - Math.sin(((u - 0.6) / 0.4) * Math.PI) * 16, 3, 3, '#eef5fc'); else oval(-300 + RN[i + 50] * 520, lerp(-160, 37, u / 0.6), 3, 3, '#eef5fc'); }
      });
    },
    goshen: ({ now, p }) => {
      const v = cam(p, now); land(v, now, { kind: 'day', c: '#b0804f', far: 0, sun: [60, 26, 15] });
      lens(v, 0.3, () => { const f = Math.max(0, Math.sin(now * 1.3)) ** 6, f2 = Math.max(0, Math.sin(now * 1.7 + 2)) ** 8; for (let n = 0; n < 9; n++) oval(120 + n * 27, 62 + RN[n] * 14, 30, 17, n % 2 ? '#3a4058' : '#4a516c'); poly([[104, 74], [356, 74], [340, 176], [126, 176]], 'rgba(70,78,106,.5)'); glow(180, 90, 90, 0.75 * f, '255,206,140'); glow(290, 84, 90, 0.75 * f2, '255,206,140'); if (f > 0.2) fade(f, () => limb([[186, 76], [176, 110], [190, 128], [180, 172]], '#ffd98a', 3)); if (f2 > 0.2) fade(f2, () => limb([[296, 76], [304, 112], [288, 134], [298, 172]], '#ffd98a', 3)); });
      lens(v, 0.6, () => { box(-1500, 196, 3400, 200, '#c79a66'); for (const x of [-170, -60, 270, 420, 540]) X.home(x, 208, 0.42); for (const x of [-110, 330]) palm(x, 208, 0.7, now); });
      lens(v, 1, () => { S.flat(222, '#b0804f'); for (const x of [-290, HUTS.a - 20, HUTS.b + 24]) X.home(x, 236, 1); for (const x of [146, 268]) jar(x, 240, 0.8); person('slavewoman', HUTS.a - 28, 240, { h1: [12, -52] }); person('slavechild', HUTS.a + 34, 248, { k: 0.66, h1: [26, -74 + Math.sin(now * 2) * 3] }); person('child', HUTS.a + 74, 252, { k: 0.56 }); person('slave', HUTS.b - 6, 240, { face: -1, nod: 0.05 }); person('slavechild', HUTS.b - 42, 250, { k: 0.6, face: -1, h1: [6, -44] }); sheep(214, 254, 0.9, now, '#f2ead9', 1, 0.8); sheep(250, 258, 0.8, now + 2, '#e6dac4', -1, 0.6); });
    },
    out: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now), clr = q.shut || q.nod ? 1 : p.clear, st = q.calm ? 0 : q.clear ? 0 : 1, cover = q.calm ? 0 : 1 - clr * 0.75, mx = q.walk ? p.mx : q.mx;
      land(v, now, { kind: 'day', c: '#94744a', sun: st ? null : [270, 34, 16] });
      lens(v, 0.72, () => { box(-1500, 156, 1476, 62, '#c79a68'); for (let n = 0; n < 44; n++) box(-1490 + n * 34, 148, 20, 9, '#e0bd86'); X.pylon(-20, 218, 0.62, now); const d = q.shut ? ramp(s, 0.8, 2.6) : 0; if (d > 0.01) { box(-20 - 15.6, 218 - 64.6, 15.6 * d, 64.6, '#8a5a34'); box(-20 + 15.6 * (1 - d), 218 - 64.6, 15.8 * d, 64.6, '#7a4c2c'); if (d > 0.95) limb([[-34, 188], [-6, 188]], '#f0b451', 3); } });
      if (!q.calm) storm(v, now, 1 - clr * 0.62, cover);
      if (q.clear) lens(v, 0.6, () => { fade(clr, () => { poly([[180, -160], [270, -160], [420, 240], [60, 240]], 'rgba(255,238,190,.26)'); poly([[210, -160], [240, -160], [320, 240], [150, 240]], 'rgba(255,244,210,.22)'); }); });
      const lie = q.calm ? 0 : 1;
      lens(v, 1, () => {
        if (!q.calm) ice(1, 226, now, clr); crop(-520, 170, 234, 34, now, { ...BARLEY, lie, spread: 5 }); crop(420, 900, 236, 34, now, { ...BARLEY, lie }); if (!q.calm) crop(-300, 150, 272, 26, now, { c: ['#7f9a6a', '#93a878'], ear: '#7f9fd0', lie, step: 9 });
        crop(226, 330, 238, 15, now, { ...GREEN, spread: 10 });
        const pr = q.pray ? p.pray : 0, step = q.walk ? gait('o', mx) : null, o = { face: q.face, step, nod: pr ? -0.4 * pr : q.nod ? p.nod : 0, breath: Math.sin(now * 1.2) * 0.5 };
        if (q.up) { above(mx, 200, 1, now); moses(mx, 250, { ...o, up: p.up, nod: -0.3 }); } else if (pr) { limb([[mx - 26, 252], [mx + 40, 256]], '#8a5a34', 3.4); if (!q.clear) person('mosesold', mx, 250, { ...o, h1: [lerp(10, 33, pr), lerp(-44, -100, pr)], h2: [lerp(4, -30, pr), lerp(-44, -100, pr)] }); else person('mosesold', mx, 250, { ...o, h1: [33, -98], h2: [-30, -98] }); } else moses(mx, 250, o);
        if (q.roll) { const x = lerp(292, mx + 17, ramp(s, 0.6, 2.8)), r = x * 0.2; oval(x, 252, 7, 2, 'rgba(50,30,30,.3)'); oval(x, 248, 5, 4.8, '#dce9f5'); oval(x + Math.cos(r) * 1.6, 247 + Math.sin(r) * 1.6, 2.2, 1.8, '#ffffff'); }
        if (st && q.storm) { hail(now, 1, 238); fires(now, 0.55, 230, 2); } else if (q.roll && s < 1) hail(now, 0.25 * (1 - s), 238);
      });
    },
    window: ({ s, now, p, B }) => {
      const v = cam(p, now); land(v, now, { kind: 'day', c: '#94744a', sun: [300, 60, 14] }); lens(v, 0.5, () => { ice(1, 196, now, 1, 0.8); });
      lens(v, 1, () => {
        const W = '#5a3f66'; box(-1600, -900, 3600, 940, W); box(-1600, 36, 1770, 1000, W); box(332, 36, 1700, 1000, W); box(-1600, 202, 3600, 900, W); box(156, 200, 190, 12, '#dca866', 2); box(158, 36, 12, 166, '#cf7350'); box(332, 36, 12, 166, '#cf7350');
        box(-1600, 2, 3600, 14, '#3b5f8c'); box(-1600, 16, 3600, 4, '#f0b451'); box(-1600, 240, 3600, 700, '#8c4f4a'); box(-1600, 238, 3600, 4, '#3a2440'); for (const x of [-120, 30, 440, 590]) { box(x - 17, 20, 34, 220, x < 0 ? '#a4523a' : '#cf7350'); box(x + 6, 20, 11, 220, '#a4523a'); box(x - 21, 44, 42, 6, '#f0b451'); box(x - 24, 228, 48, 12, '#a4523a', 2); }
        poly([[170, 212], [332, 212], [420, 300], [150, 300]], 'rgba(255,232,180,.16)'); 
        box(158, 28, 186, 12, '#e0a040', 2); box(170, 40, 162, 1, '#fff0c8'); for (let n = 0; n < 7; n++) { const u = wrap1(RN[n] + now * (0.42 + RN[n + 9] * 0.2)), x = 180 + n * 23; oval(x, 41, 2.4, 3, 'rgba(206,228,244,.95)'); if (u > 0.3) { const y = 42 + ((u - 0.3) / 0.7) ** 2 * 154; oval(x, y, 1.9, 3.4, 'rgba(206,228,244,.95)'); } }
        const t = B.p.turn && s > 1.6, x = B.p.turn ? 142 - ramp(s, 2, 5.6) * 74 : lerp(60, 142, ramp(s, 0, 2.2)); person('pharaoh', x, 246, { face: t ? -1 : 1, step: gait('w', x), h1: t ? [7, -42] : x > 138 ? [30, -76] : undefined, nod: t ? 0.16 : 0, breath: Math.sin(now * 1.1) * 0.5 });
      });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
