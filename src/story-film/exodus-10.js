// 《出埃及记》第 10 章，「讲成故事」的写法：蝗虫、黑暗、讨价还价。法老一次让一步，每次都要扣下一样；摩西一个人也不留下，一只蹄子也不留下。
// 人是平涂的（people.js），长相在 bible-stage.js，大殿、宫门、土屋在 exodus-stage.js；上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { EXODUS_FOLK, HUTS, PALACE, exodusStage } from './exodus-stage.js';

const MORE = {
  proud: { ...EXODUS_FOLK.official, top: '#d8a878', cloth: '#d8a878', shade: '#b4865a', sash: '#a8322c', skin: '#a0653f' },
  hand: { ...EXODUS_FOLK.official, top: '#d3c3a2', cloth: '#ead9b4', shade: '#c8b48a', sash: '#a8683f', edge: '#d8c39a', skin: '#a26a44', gown: 0 },
  farmer: { ...EXODUS_FOLK.official, top: '#c9a878', cloth: '#c9a878', shade: '#a58558', sash: '#5f7f5a', edge: '#d8c39a', skin: '#94603d', gown: 0 },
  prince: { ...EXODUS_FOLK.official, top: '#f7f2e4', cloth: '#f7f2e4', shade: '#d9d1ba', sash: '#e0a040', edge: '#f0b451', skin: '#a56b45' },
};
const START = {
  field: { cx: 200, cy: 140, z: 0.8 },
  road: { cx: 200, cy: 150, z: 0.95, mx: -60, face: 1, beam: 0, nod: 0 },
  palace: { cx: 200, cy: 140, z: 0.85, mx: 148, walk: 0, aar: 0, ask: 0, face: 1, off: 1, fwd: 0, kx: 324, stand: 0, plead: 0, point: 0, lean: 0, away: 0, bug: 0, bugs: 0, night: 0, dark: 0, lamp: 0, spear: 0, bow: 0, nod: 0, peek: 0, scan: 0, grip: 0 },
  crowd: { cx: 40, cy: 160, z: 1.35 },
  leave: { cx: 200, cy: 150, z: 0.95, free: 0 },
  out: { cx: 200, cy: 140, z: 0.85, up: 0, pray: 0, bugs: 0, bare: 0, d: 0, hand: 0, beam: 0, wind: 0 },
  farm: { cx: 200, cy: 140, z: 0.85, time: 0, wind: 0, door: 0, x: 40, cloud: 0, one: 0, bugs: 0, eat: 0, mat: 0, lift: 0, west: 0 },
  room: { cx: 200, cy: 150, z: 0.95 },
  gate: { cx: 200, cy: 150, z: 0.9 },
  sea: { cx: 200, cy: 130, z: 0.9, go: 0 },
  bare: { cx: 200, cy: 130, z: 1.2, dusk: 0 },
  yard: { cx: 200, cy: 150, z: 1.05, d: 0, call: 0 },
  rooms: { cx: 200, cy: 150, z: 1.15, d: 0.6 },
  goshen: { cx: 200, cy: 150, z: 0.9 },
  hoof: { cx: 200, cy: 150, z: 1, who: 0 },
};
export const BEATS = chain(START, [
  ['冰雹过后', 'field', 7, { cx: 210, cy: 160, z: 1.2 }],
  ['摩西又要去见法老了', 'road', 7, { cx: 150, cy: 152, z: 1.15, mx: 140 }],
  ['是我让他的心和他臣仆的心硬起来', 'road', 6, { cx: 146, cy: 134, z: 1.6, mx: 140, beam: 1, nod: -0.35 }],
  ['玩泥巴', 'road', 7, { cx: 262, cy: 172, z: 1.55, mx: 330, beam: 0, face: -1, nod: 0.25 }],
  ['大殿里，他和哥哥亚伦', 'palace', 6, { cx: 210, cy: 140, z: 1.1, mx: 148, aar: 1, ask: 1 }],
  ['明天我就让蝗虫进到你的境内', 'palace', 6, { cx: 158, cy: 152, z: 2.1 }],
  ['转身就走了', 'palace', 6, { cx: -40, cy: 146, z: 1.1, mx: -150, walk: 1, face: -1, ask: 0 }],
  ['他一走，法老的臣仆开口了', 'palace', 7, { cx: 190, cy: 150, z: 1.45, mx: -900, walk: 0, aar: 0, fwd: 1 }],
  ['埃及已经毁了', 'palace', 5, { cx: 150, cy: 150, z: 2.1 }],
  ['一个一个看过去', 'palace', 6, { cx: 300, cy: 140, z: 2, scan: 1 }],
  ['摩西还没来得及高兴', 'palace', 7, { cx: 215, cy: 142, z: 1.15, mx: 148, aar: 1, fwd: 0, face: 1, scan: 0, lean: 0.6 }],
  ['我们要带着年轻的和年老的去', 'palace', 6, { cx: 150, cy: 150, z: 1.9, ask: 1, lean: 0 }],
  ['拄着棍子的老人', 'crowd', 8, { cx: 330, cy: 162, z: 1.35 }],
  ['法老的脸沉了下来', 'palace', 5, { cx: 300, cy: 146, z: 1.9, mx: 148, aar: 1, ask: 0, point: 1, lean: 1 }],
  ['你们男人去事奉耶和华吧', 'leave', 8, { cx: 190, cy: 156, z: 1.15 }],
  ['两支矛横过来', 'palace', 6, { cx: 60, cy: 150, z: 1.4, mx: 6, walk: 1, face: -1, aar: 1, spear: 1, point: 1 }],
  ['叫蝗虫来', 'out', 6, { cx: 206, cy: 128, z: 1.4, up: 1, beam: 1 }],
  ['门板一直在响', 'farm', 7, { cx: 180, cy: 146, z: 1, time: 1, wind: 1 }],
  ['一个农夫推开门', 'farm', 7, { cx: 190, cy: 134, z: 0.95, time: 2, wind: 0.3, door: 1, x: 96, cloud: 0.35 }],
  ['一只蝗虫落在他的袖子上', 'farm', 6, { cx: 112, cy: 184, z: 3, wind: 0.2, cloud: 0.5, one: 1 }],
  ['他把它拍掉', 'farm', 5, { cx: 118, cy: 168, z: 2, one: 2, cloud: 0.8, bugs: 0.2 }],
  ['它们盖满了整个地面', 'farm', 7, { cx: 200, cy: 130, z: 0.8, one: 0, cloud: 1, bugs: 1, eat: 0.3 }],
  ['他抓起一张席子', 'farm', 6, { cx: 230, cy: 170, z: 1.6, x: 214, mat: 1, eat: 0.5 }],
  ['屋里也有', 'room', 7, { cx: 200, cy: 160, z: 1.3 }],
  ['农夫掀开席子', 'farm', 7, { cx: 246, cy: 186, z: 1.9, x: 214, mat: 1, lift: 1, eat: 1, bugs: 0.35, cloud: 0.6, time: 2, door: 1, wind: 0 }],
  ['跑腿的人踩在蝗虫上', 'gate', 6, { cx: 170, cy: 156, z: 1.3 }],
  ['他肩上趴着一只蝗虫', 'palace', 6, { cx: 306, cy: 132, z: 2.6, mx: 148, aar: 1, bugs: 1, bug: 1, stand: 1, kx: 300 }],
  ['现在求你饶恕我的罪', 'palace', 5, { cx: 200, cy: 146, z: 1.4, kx: 230, plead: 1 }],
  ['冰雹那天，摩西也听过', 'palace', 6, { cx: 150, cy: 148, z: 2.6, nod: 0.25 }],
  ['他没有问这次算不算数', 'out', 6, { cx: 200, cy: 146, z: 1.6, up: 0, pray: 1, bugs: 1, bare: 1 }],
  ['耶和华把风转了过来', 'farm', 6, { cx: 190, cy: 150, z: 1.1, time: 0, wind: 1, west: 1, x: 170, eat: 1, bugs: 0.6, cloud: 0.8, door: 1 }],
  ['掉进红海里', 'sea', 8, { cx: 220, cy: 146, z: 0.9, go: 1 }],
  ['天干净了，地也干净了', 'bare', 7, { cx: 200, cy: 130, z: 0.7 }],
  ['但耶和华让法老的心硬起来，他不放', 'palace', 6, { cx: 290, cy: 146, z: 1.7, mx: -900, aar: 0, away: 1 }],
  ['让黑暗临到埃及地', 'out', 6, { cx: 200, cy: 132, z: 1.5, hand: 1, bare: 1, beam: 1 }],
  ['太阳还在天上，光', 'out', 7, { cx: 230, cy: 110, z: 0.9, d: 0.85, beam: 0 }],
  ['正端着一碗水', 'yard', 7, { cx: 118, cy: 172, z: 1.9, d: 0.72 }],
  ['隔壁有人答应', 'yard', 7, { cx: 200, cy: 158, z: 1.25, d: 0.78, call: 1 }],
  ['一天，两天，三天', 'rooms', 9, { cx: 200, cy: 158, z: 0.8, d: 0.84 }],
  ['也不知道旁边还有没有人', 'palace', 7, { cx: 312, cy: 146, z: 1.6, mx: -900, night: 1, dark: 1, grip: 1 }],
  ['早上还是早上', 'goshen', 7, { cx: 210, cy: 160, z: 1.2 }],
  ['大殿里点着一盏灯', 'palace', 6, { cx: 280, cy: 150, z: 1.7, night: 1, dark: 0.6, lamp: 1, mx: 148, lean: 0.5 }],
  ['只是你们的羊群牛群要留下', 'palace', 6, { cx: 224, cy: 146, z: 1.15, point: 0.6 }],
  ['孩子可以去了', 'leave', 6, { cx: 190, cy: 160, z: 1.3, free: 1 }],
  ['要点头吗', 'palace', 6, { cx: 150, cy: 148, z: 2.5, night: 1, dark: 0.6, lamp: 1, mx: 148 }],
  ['一只蹄子也不留下', 'hoof', 7, { cx: 262, cy: 232, z: 2.9 }],
  ['该献哪一只', 'hoof', 7, { cx: 196, cy: 160, z: 1.15, who: 1 }],
  ['法老等着他让一步', 'palace', 6, { cx: 236, cy: 142, z: 1.35, night: 1, dark: 0.6, lamp: 1, mx: 148, lean: 0.8 }],
  ['法老的手抓紧了扶手', 'palace', 5, { cx: 304, cy: 172, z: 3, grip: 1, lean: 0 }],
  ['给我走开', 'palace', 6, { cx: 256, cy: 130, z: 1.6, grip: 0, stand: 1, kx: 290, point: 1 }],
  ['喊声在柱子中间转了一圈', 'palace', 6, { cx: 150, cy: 124, z: 0.8, bow: 1, point: 0 }],
  ['摩西没有低头', 'palace', 6, { cx: 146, cy: 150, z: 2.7 }],
  ['我不会再见你的面了', 'palace', 6, { cx: 220, cy: 140, z: 1.45 }],
  ['九场灾了', 'bare', 7, { cx: 200, cy: 140, z: 0.9, dusk: 1 }],
  ['一个孩子探出头来', 'palace', 7, { cx: 376, cy: 150, z: 2.1, night: 1, dark: 0.6, lamp: 1, mx: 148, stand: 1, kx: 290, bow: 1, peek: 1 }],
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
  const { g } = K, S = bibleStage(K, { ...EXODUS_FOLK, ...MORE }), X = exodusStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, sheep, donkey, palm, jar, above, sky } = S;
  const { gait, cow, crop, land, moses, stepY } = props(S, X, K), F = PALACE.floor;
  const BARLEY = { c: ['#9c8a52', '#ab985c'], ear: '#b8a468' }, GREEN = { c: ['#5f9a4c', '#7bb05a'], step: 5 };
  /** 近看的一只蝗虫，头朝右，脚在 y */
  const bug = (x, y, k, now, { rot = 0, face = 1 } = {}) => put(x, y, k, () => { limb([[-3, -3], [-8, -10], [-12, 0]], '#6b4a22', 1.8); limb([[2, -3], [4, 0]], '#6b4a22', 1.3); limb([[6, -3], [8, 0]], '#6b4a22', 1.3); poly([[-15, -3], [-10, -7], [6, -8], [8, -3], [0, -1.6]], '#a87a34'); poly([[-16, -5], [2, -9], [5, -6]], '#d0a24e'); oval(9, -5.6, 4.2, 3.8, '#8a6228'); oval(10.4, -6.6, 1.2, 1.2, '#2a1a14'); const q = Math.sin(now * 3 + x) * 1.6; limb([[11, -8.6], [17, -14 + q]], '#6b4a22', 0.9); limb([[10, -9], [14, -16 - q]], '#6b4a22', 0.9); }, rot, face);
  /** 飞着的一群：a 多密，dir 往哪边飞 */
  const flying = (now, a, { y0 = -90, y1 = 250, dir = -1, n = 150, k = 1 } = {}) => { for (let i = 0; i < n * cl(a); i++) { const u = wrap1(RN[i] + now * (0.1 + RN[i + 150] * 0.14)), x = dir < 0 ? lerp(840, -420, u) : lerp(-420, 840, u), y = lerp(y0, y1, RN[i + 300]) + Math.sin(now * 2.4 + i) * 7, w = Math.sin(now * 16 + i) * 2.6 * k, z = k * (0.7 + RN[i + 40] * 0.8); limb([[x - 4 * z, y], [x + 4 * z, y - dir * 0.6]], i % 3 ? '#7a5424' : '#94692e', 2.6 * z); limb([[x, y - 1], [x + dir * -3 * z, y - 4 * z - w]], 'rgba(226,196,132,.75)', 1.8 * z); } };
  /** 落在地上的：a 多密，盖在 y0–y1 */
  const settled = (now, a, y0, y1, { x0 = -420, x1 = 840, n = 210, k = 1 } = {}) => { for (let i = 0; i < n * cl(a); i++) { const x = lerp(x0, x1, RN[(i * 3 + 7) % 599]), y = lerp(y0, y1, RN[(i * 5 + 90) % 599]), hop = Math.max(0, Math.sin(now * (1.4 + RN[i]) + i * 3) - 0.93) * 90, f = i % 2 ? 1 : -1; limb([[x - 5 * k * f, y - hop], [x + 4 * k * f, y - 1.4 * k - hop]], ['#7a5424', '#94692e', '#a87a34'][i % 3], 3.2 * k); } };
  /** 天边那片褐色的云：a 0 远远一条 → 1 盖满天 */
  const swarm = (v, now, a) => { if (a <= 0.01) return; lens(v, 0.25, () => { const o = (1 - cl(a)) * 330; for (let n = 0; n < 34; n++) { const x = -260 + n * 28 + o * 1.35 + Math.sin(now * 0.8 + n) * 7, y = 70 - 70 * cl(a) + RN[n] * 90 + Math.sin(now * 0.6 + n * 2) * 6; oval(x, y, 58, 18 + RN[n + 40] * 20, `rgba(${n % 2 ? '112,78,38' : '136,98,52'},${0.24 + 0.2 * a})`); } for (let n = 0; n < 120; n++) { const x = -260 + RN[n + 5] * 960 + o * 1.35 + Math.sin(now * 2 + n) * 12, y = 34 - 60 * cl(a) + RN[n + 130] * 130 + Math.cos(now * 2.3 + n) * 7; box(x, y, 3.4, 1.6, '#5c3f1c'); } }); };
  /** 风：dir -1 从东（右）往西，1 从西往东 */
  const gust = (now, a, dir, c = '240,226,190') => { if (a < 0.02) return; for (let n = 0; n < 24; n++) { const u = wrap1(RN[n] + now * (0.42 + RN[n + 30] * 0.3)), x = dir < 0 ? lerp(860, -480, u) : lerp(-480, 860, u), y = -70 + RN[n + 60] * 310; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - dir * 40, y - 7, x - dir * (76 + RN[n] * 40), y + 3); g.strokeStyle = `rgba(${c},${0.36 * a * Math.sin(Math.PI * u)})`; g.lineWidth = 1.8; g.lineCap = 'round'; g.stroke(); } };
  const bent = (x, y, k, now, w) => put(x, y, k, () => palm(0, 0, 1, now * (1 + Math.abs(w) * 4)), w * (0.3 + 0.04 * Math.sin(now * 5 + x)));
  /** 果树：leaf 1 满树叶子和果子 → 0 光枝 */
  const orchard = (x, y, k, leaf, c = 0) => put(x, y, k, () => { const w = c ? '#5a4238' : '#6a4634'; poly([[-8, 0], [-5, -60], [5, -60], [10, 0]], w); for (const [a, b, d, e] of [[-1, -54, -26, -86], [1, -56, 28, -84], [0, -58, 4, -100], [-14, -70, -30, -68], [14, -70, 36, -66], [2, -80, -12, -106]]) limb([[a, b], [d, e]], w, 4.4); if (leaf > 0.03) { for (const [u, h, r] of [[-26, -84, 20], [28, -82, 20], [2, -100, 25], [-12, -88, 19], [16, -90, 18]]) oval(u, h, r * 1.1 * leaf, r * leaf, h < -86 ? '#4f8c56' : '#3f7a4c'); if (leaf > 0.7) for (const [u, h] of [[-30, -78], [-12, -96], [8, -84], [24, -90], [34, -74], [0, -110]]) oval(u, h, 4, 4, '#d9663a'); } });
  /** 蝗虫吃过以后的远处：金字塔和河还在，棕榈只剩光杆 */
  const stub = (x, y, k) => put(x, y, k, () => { limb([[0, 0], [3, -46], [11, -92]], '#7d6048', 8); for (const [u, w] of [[-20, -98], [-10, -112], [12, -116], [30, -108], [36, -92]]) limb([[11, -92], [u, w]], '#7d6048', 2.4); });
  const bareFar = (v, now, night = 0) => { lens(v, 0.3, () => { for (const [x, w, h] of [[20, 74, 62], [96, 50, 42], [420, 60, 50]]) { poly([[x - w, 186], [x, 182 - h], [x + w, 186]], night ? '#c49a80' : '#d9b98c'); poly([[x + w * 0.16, 186], [x, 182 - h], [x + w, 186]], night ? '#a57c68' : '#bd9870'); } box(-1500, 182, 3400, 300, night ? '#a5805f' : '#cdb480'); }); lens(v, 0.5, () => { box(-1500, 188, 3400, 18, '#5aa0b4'); for (let n = -10; n < 16; n++) limb([[n * 90 + Math.sin(now * 0.6 + n) * 8, 196], [n * 90 + 30 + Math.sin(now * 0.6 + n) * 8, 196]], 'rgba(240,250,250,.5)', 1.6); for (let n = -7; n < 12; n++) stub(n * 118 + 30, 190, 0.42 + mod(n, 3) * 0.06); }); lens(v, 0.7, () => box(-1500, 200, 3400, 900, night ? '#8f6a52' : '#b8915f')); };
  /** 吃光了的地 */
  const stripped = (v, now, o) => { land(v, now, { ...o, far: 0 }); bareFar(v, now, o.kind === 'dusk'); lens(v, 1, () => { S.flat(214, o.c); for (let n = -16; n < 24; n++) limb([[n * 60, 217], [(n * 60 - 200) * 1.8 + 200, 350]], 'rgba(82,50,34,.22)', 2.4); }); };
  const smallTree = (x, y, k, leaf) => orchard(x, y, k, leaf, 1);

  return {
    field: ({ now, p }) => {
      const v = cam(p, now); land(v, now, { kind: 'day', c: '#94744a', sun: [90, 26, 15] });
      lens(v, 0.85, () => { crop(-520, 900, 212, 24, now, { ...BARLEY, lie: 1, step: 10 }); smallTree(-150, 214, 0.8, 1); smallTree(480, 214, 0.86, 1); });
      lens(v, 1, () => { crop(-520, 140, 240, 32, now, { ...BARLEY, lie: 1 }); crop(150, 330, 236, 20, now, { ...GREEN, spread: 14 }); orchard(330, 240, 1.1, 1); crop(390, 900, 244, 32, now, { ...BARLEY, lie: 1 }); person('farmer', 118, 252, { lean: 0.5, nod: 0.3, h1: [34, -22 + Math.sin(now * 1.4) * 2], h2: [28, -24] }); crop(140, 330, 262, 20, now, { ...GREEN, spread: 14 }); });
    },
    road: ({ now, p, B }) => {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'dawn', lit: 0.3 });
      lens(v, 1, () => {
        if (p.beam > 0.02) above(p.mx, 200, p.beam, now);
        oval(228, 262, 46, 7, '#6b4632'); oval(220, 261, 30, 4, '#825a40'); for (const [x, h] of [[212, 8], [226, 12], [240, 7]]) poly([[x - 8, 262], [x - 4, 262 - h], [x + 4, 262 - h], [x + 8, 262]], '#7d553c');
        const t = Math.sin(now * 2.2); person('slavechild', 192, 264, { k: 0.66, sit: 1, seat: 12, legs: 'cross', lean: 0.4, nod: 0.3, h1: [30, -10 - t * 4], h2: [24, -8 + t * 4] }); person('child', 268, 266, { k: 0.62, face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.35, nod: 0.3, h1: [30, -12 + t * 4], h2: [24, -8] }); person('slavechild', 246, 252, { k: 0.56, face: -1, lean: 0.3, nod: 0.3, h1: [18, -30 + t * 2] });
        const step = gait('m', p.mx); moses(p.mx, 246, { face: step === null ? B.p.face : 1, step, nod: step === null || B.p.beam ? p.nod : 0 });
      });
    },
    palace: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now), mx = q.walk ? p.mx : q.mx;
      X.palace(v, now, { lamps: q.dark > 0.3 ? 0 : 1, night: q.night, dark: q.dark });
      lens(v, 1, () => {
        // 宝座后面的帘子
        const pk = q.peek ? ramp(s, 1.4, 3) : 0; if (pk > 0) person('prince', lerp(420, 398, pk), PALACE.dais, { k: 0.66, face: -1, lean: 0.16 * pk, h1: [14, -52] });
        const cw = Math.sin(now * 0.9) * 1.4 - pk * 5; poly([[406, 66], [450, 66], [450, 207], [406 + cw, 207]], '#8f3338'); for (let n = 0; n < 4; n++) limb([[414 + n * 10, 68], [414 + n * 10 + cw * (1 - n / 4), 205]], '#6f252e', 2.6); limb([[406 + cw, 203], [450, 203]], '#f0b451', 3); limb([[400, 66], [456, 66]], '#e0a040', 4);
        for (const x of [-104, 508]) { limb([[x + 15, F - 2], [x + 15, F - 122]], '#c9a060', 2.6); person('xguard', x, F - 4, { face: x < 0 ? 1 : -1, h1: [15, -52] }); }
        if (q.bugs) settled(now, 1, 228, 262, { n: 120 });
        const lead = q.fwd ? ramp(s, 0.2, 1.6) : 0;
        if (!q.spear) [-58, -26, 14, 48].forEach((x, n) => { const f = q.fwd && n > 1 ? (B.at === '他一走，法老的臣仆开口了' ? lead : 1) : 0, x1 = x + f * (n === 3 ? 122 : 84); person(n === 1 || n === 3 ? 'proud' : 'official', x1, F - 6 - (n % 2) * 3 + f * 5, { k: 0.95 + f * 0.05, step: gait('of' + n, x1), nod: 0.55 * p.bow, h1: f ? (n === 3 ? [28, -64 + Math.sin(now * 2.6) * 3] : [30, -56 + Math.sin(now * 1.3) * 3]) : [7, -46], h2: f ? [18, -52] : [3, -45], breath: Math.sin(now + n) * 0.4 }); });
        // 法老
        const kb = Math.sin(now * 1.1) * 0.5;
        if (q.stand) { const x = p.kx, y = stepY(x), pt = p.point, pl = p.plead; person('pharaoh', x, y, { face: -1, step: gait('k', x), breath: kb, lean: 0.12 * pl + 0.1 * pt, h1: [lerp(lerp(9, 30, pl), 44, pt), lerp(lerp(-42, -62, pl), -80, pt)], h2: [lerp(3, 24, pl), lerp(-42, -52, pl)] }); if (q.bug) bug(x + 6, y - 84, 0.62, now, { face: -1, rot: 0.12 }); }
        else { const nod = q.scan ? 0.16 * Math.sin(cl((s - 1) / 4) * Math.PI * 3) : q.away ? lerp(0.1, -0.34, ramp(s, 1.4, 3)) : 0.04 + 0.1 * p.lean, gr = q.grip ? 0.6 + 0.4 * Math.sin(now * 9) * cl(2 - s / 3) : 0; X.king({ breath: kb, nod, lean: 0.24 * p.lean, h1: p.point > 0.02 ? [lerp(16, 42, p.point), lerp(-46, -62, p.point)] : [16 + gr * 0.8, -46], h2: q.grip ? [14 + gr, -45] : undefined }); }
        if (q.lamp) { limb([[240, F - 40], [230, F]], '#6b452c', 3.4); limb([[240, F - 40], [250, F]], '#6b452c', 3.4); box(226, F - 44, 28, 5, '#9a6a42', 2); }
        // 摩西和亚伦
        if (mx > -300) { const step = q.walk ? gait('m', mx) : null; if (q.aar) { const ax = mx + (q.face < 0 && q.walk ? 42 : -42); person('aaron', ax, F - 3, { face: q.face, step: q.walk ? gait('a', ax) : null, h1: [8, -46], h2: [4, -45] }); } moses(mx, F, { face: q.face, step, nod: p.nod, ...(q.ask ? { h1: [lerp(6, 40, p.ask), lerp(-40, -70, p.ask)] } : {}), breath: Math.sin(now * 1.2) * 0.5 }); }
        if (q.spear) { const d = ramp(s, 0.2, 1.2), x = mx + 98; person('xguard', x + 32, F - 3, { face: -1, step: gait('g2', x), lean: 0.12, h1: [26, -66], h2: [8, -62] }); limb([[x + 52, F - 60], [x + lerp(16, -52, d), F - lerp(120, 78, d)]], '#d8b777', 3.2); person('xguard', x, F + 2, { face: -1, step: gait('g1', x), lean: 0.12, h1: [26, -52], h2: [8, -50] }); limb([[x + 22, F - 46], [x + lerp(-10, -76, d), F - lerp(110, 58, d)]], '#d8b777', 3.2); }
        if (q.bugs) { settled(now, 1, 206, 210, { x0: 270, x1: 440, n: 16 }); flying(now, 0.25, { y0: 40, y1: 230 }); }
      });
      if (q.dark) { X.dim(q.lamp ? 0.34 : 0.62, '8,8,28'); if (q.lamp) lens(v, 1, () => { glow(240, F - 60, 210, 0.42, '255,190,110'); S.oil(238, F - 45, 0.9, now); }); }
    },
    crowd: ({ now, p }) => {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'day', lit: 0 });
      lens(v, 1, () => {
        person('slave', -40, 246); person('slavewoman', 8, 248, { h1: [14, -52] });
        S.staff(92, 250, 78); person('slaveold', 74, 251, { lean: 0.28, nod: 0.16, h1: [18, -58], breath: Math.sin(now) * 0.6 }); person('slavechild', 118, 254, { k: 0.66, face: -1, h1: [18, -60] });
        person('slavewoman', 192, 250, { h1: [20, -56], h2: [16, -48], nod: 0.32 }); put(192 + 17, 250 - 62 + Math.sin(now * 1.4), 1, () => { oval(0, 0, 13, 7.4, '#efe6d2', -0.25); oval(9, -4, 5, 5, '#b57c55'); oval(8, -6.4, 4.6, 3, '#2a1a18'); });
        person('child', 262, 256, { k: 0.72, sit: 0, lean: 0.5, nod: 0.3, h1: [26, -30], h2: [20, -28] }); sheep(300, 258, 0.56, now, '#fbf5e6', -1); sheep(346, 258, 1.05, now, '#f2ead9', -1, 0.2); person('slave2', 402, 250, { face: -1, h1: [14, -46] }); cow(470, 252, 0.95, now, { face: -1 }); person('woman2', 540, 250, { face: -1 });
      });
    },
    leave: ({ s, now, p, B }) => {
      const v = cam(p, now), fr = B.p.free; X.slavehuts(v, now, { time: 'day', lit: 0 });
      lens(v, 1, () => {
        const x = lerp(150, 60, cl(s / B.dur)), back = ramp(s, 3, 4);
        [['slave', 0], ['foreman', -46], ['slave2', -96]].forEach(([w, o], n) => person(w, x + o, 250 + (n % 2) * 6, { face: !fr && n === 0 && back > 0.5 ? 1 : -1, step: !fr && n === 0 && back > 0.5 ? null : (x + n * 9) * 0.13, h1: !fr && n === 0 && back > 0.5 ? [28, -84] : fr && n < 2 ? [-6, -40] : undefined }));
        if (fr) { person('slavechild', x + 26, 258, { k: 0.66, face: -1, step: x * 0.2, h1: [20, -58] }); person('child', x - 22, 262, { k: 0.6, face: -1, step: x * 0.2 + 1, h1: [20, -56] }); person('slavewoman', x + 62, 252, { face: -1, step: x * 0.13 + 2 }); cow(330, 250, 0.95, now, { face: -1 }); cow(396, 256, 0.9, now, { face: -1, c: '#d2ab7e', d: '#a8815a' }); sheep(300, 262, 0.95, now, '#f2ead9', -1); sheep(352, 266, 0.95, now + 1, '#e6dac4', -1); }
        else { person('slavewoman', 338, 248, { face: -1, h1: [22, -66] }); person('slavechild', 306, 258, { k: 0.68, face: -1, h1: [32, -88 + Math.sin(now * 3) * 4] }); person('child', 370, 258, { k: 0.6, face: -1, h1: [26, -66] }); }
        limb([[204, 262], [290, 164]], '#d8b777', 3.4); limb([[288, 262], [206, 164]], '#d8b777', 3.4); person('xguard', 214, 256, { face: 1, h1: [20, -58], h2: [14, -50] }); person('xguard', 284, 260, { face: -1, h1: [22, -58], h2: [14, -50] });
      });
    },
    out: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now); (q.bare ? stripped : land)(v, now, { kind: 'day', c: q.bare ? '#a07c54' : '#94744a', sun: [290, 34, 16] }); if (q.bugs) swarm(v, now, 1);
      lens(v, 0.85, () => { smallTree(-60, 214, 0.8, q.bare ? 0 : 1); smallTree(420, 214, 0.86, q.bare ? 0 : 1); });
      lens(v, 1, () => {
        if (!q.bare) { crop(-520, 160, 238, 24, now, { ...BARLEY, lie: 1 }); crop(236, 900, 236, 20, now, { ...GREEN, spread: 14 }); } else for (let n = 0; n < 60; n++) { const x = -480 + n * 22; limb([[x, 238 + RN[n] * 22], [x + (RN[n + 9] - 0.5) * 5, 231 + RN[n] * 22]], '#7a5c3c', 2.2); }
        if (q.bugs) settled(now, 1, 226, 276); if (p.beam > 0.02) above(200, 200, p.beam, now);
        if (q.pray) { limb([[172, 254], [240, 257]], '#8a5a34', 3.4); const pr = p.pray; person('mosesold', 200, 250, { nod: -0.4 * pr, h1: [lerp(10, 33, pr), lerp(-44, -100, pr)], h2: [lerp(4, -30, pr), lerp(-44, -100, pr)] }); } else moses(200, 250, { up: p.up, nod: -0.3 * Math.max(p.up, p.hand), ...(p.hand > 0.02 ? { h1: [lerp(8, 18, p.hand), lerp(-42, -112, p.hand)] } : {}), breath: Math.sin(now * 1.2) * 0.5 });
        if (q.bugs) flying(now, 0.7);
      });
      X.dim(p.d, '5,5,16'); if (p.d > 0.05) lens(v, 0.14, () => oval(290, 34, 16, 16, `rgba(255,238,190,${0.8 * (1 - p.d) * cl(p.d * 6)})`));
    },
    farm: ({ s, now, p, B }) => {
      const q = B.p, v = cam(p, now), kind = ['day', 'night', 'dawn'][q.time], dir = q.west ? 1 : -1, w = p.wind * dir, eat = q.eat >= 1 ? 1 : p.eat, leaf = cl(1 - eat * 1.05);
      (q.eat > 0.9 ? stripped : land)(v, now, { kind, c: q.time === 1 ? '#4a4048' : X.mix('#94744a', '#a07c54', eat), sun: q.time === 1 ? [90, 20, 13] : q.time === 2 ? [90, 130, 20] : [90, 26, 15] }); swarm(v, now, p.cloud);
      lens(v, 0.85, () => { for (const x of [-190, 440, 600]) q.eat > 0.9 ? stub(x, 214, 0.86) : bent(x, 214, 0.86, now, w); smallTree(530, 216, 0.8, leaf); if (q.bugs) settled(now, p.bugs, 212, 222, { n: 90, k: 0.8 }); });
      lens(v, 1, () => {
        const nt = q.time === 1, c = nt ? '#5a4c5c' : '#c79a68', d = nt ? '#463a4c' : '#a67c50', o = q.door ? 1 : 0.12 + 0.1 * Math.max(0, Math.sin(now * 11));
        box(-260, 116, 330, 128, c); box(44, 116, 26, 128, d); box(-268, 106, 346, 12, nt ? '#6b5b68' : '#e0bd86', 2); box(-6, 142, 38, 102, nt ? '#ffcf82' : '#4a352c'); if (nt) glow(12, 200, 60, 0.3); box(-6, 142, 38 * (1 - o), 102, nt ? '#4a3634' : '#8a5a34'); if (o > 0.9) box(-14, 142, 9, 102, '#8a5a34'); box(-120, 148, 40, 26, nt ? '#ffcf82' : '#4a352c', 2);
        orchard(358, 242, 1.1, leaf); if (leaf > 0.04) crop(230, 316, 242, 20 * leaf, now * (1 + p.wind * 3), { ...GREEN, spread: 12, step: 4 });
        if (eat > 0.9) for (let n = 0; n < 20; n++) limb([[230 + n * 4.4, 246 + RN[n] * 10], [231 + n * 4.4, 241 + RN[n] * 10]], '#7a5c3c', 1.8);
        if (q.bugs) { settled(now, p.bugs, 232, 280); if (eat < 0.95) for (let n = 0; n < 26 * p.bugs; n++) bug(320 + RN[n] * 78, 242 - 60 - RN[n + 30] * 60, 0.5, now, { rot: RN[n + 60] * 6 }); }
        const fx = p.x, step = gait('f', fx), fly = q.one === 2 ? ramp(s, 0.5, 1) : 0;
        if (!nt) { let h1, h2, lean = 0, nod = 0; if (q.one === 1) { h1 = [26, -60]; nod = 0.4; } else if (q.one === 2) { h1 = [26, -60]; h2 = [lerp(14, 30, fly), lerp(-50, -64, fly)]; nod = 0.4; } else if (q.mat) { lean = q.lift ? lerp(0.6, 0.3, p.lift) : 0.55; h1 = [34, q.lift ? lerp(-26, -50, p.lift) : -34]; h2 = [28, q.lift ? lerp(-24, -46, p.lift) : -30]; nod = 0.4; } else if (q.west && q.wind) { lean = -0.05 + 0.32; h1 = [22, -94]; } else if (q.bugs) { h1 = [16, -100]; h2 = [10, -98]; nod = 0.2; } else { h1 = [22, -94]; nod = -0.05; }
          if (q.mat) { const lf = p.lift, y = 236; if (q.lift) poly([[250, lerp(230, 198, lf)], [326, 252], [318, 260], [244, lerp(238, 206, lf)]], '#cdb27a'); else poly([[234, y - 6], [318, y - 8], [328, y + 18], [226, y + 20]], '#cdb27a'); for (let n = 1; n < 7; n++) q.lift ? limb([[250 + n * 11, lerp(230, 198, lf) + n * lerp(3, 7.6, lf)], [245 + n * 11, lerp(238, 206, lf) + n * lerp(3, 7.6, lf)]], '#a88c56', 1.4) : limb([[234 + n * 12, y - 6], [227 + n * 14, y + 19]], '#a88c56', 1.4); if (!q.lift) settled(now, 1, y - 2, y + 16, { x0: 236, x1: 318, n: 34 }); }
          if (q.west && !q.mat) person('farmer', fx, 250, { face: -1, lean: 0.42, nod: 0.2, h1: [18, -96], h2: [16, -56], step: null }); else person('farmer', fx, 250, { step, lean, nod, h1, h2, breath: Math.sin(now * 1.3) * 0.5 });
          if (q.one === 1) { const t = ramp(s, 1.2, 2.2); bug(fx + lerp(150, 20, t), 250 - lerp(150, 61, t) - Math.sin(t * Math.PI) * 14, 0.62, now, { face: -1 }); } if (q.one === 2) { bug(fx + 20 + fly * 90, 189 + fly * 62, 0.62, now, { face: -1, rot: fly * 5 }); for (let n = 0; n < 7; n++) { const t = ramp(s, 1.4 + n * 0.25, 2.1 + n * 0.25), [tx, ty] = [[22, -61], [2, -76], [-5, -60], [6, -48], [4, -30], [-4, -84], [10, -20]][n]; bug(fx + tx + (1 - t) * 160, 250 + ty - (1 - t) * 100, 0.56, now, { face: -1 }); } }
          if (q.bugs && !q.one && !q.west && !q.lift) for (const [tx, ty] of [[2, -70], [-6, -56], [5, -34], [-5, -90]]) bug(fx + tx, 250 + ty, 0.5, now); }
        if (q.bugs) flying(now, p.bugs, { dir, n: 170 }); gust(now, p.wind, dir, nt ? '190,200,230' : '240,226,190');
      });
      if (q.time !== 1) X.dim(0.42 * cl(p.cloud * 1.2 - 0.3) * (q.lift ? 0.4 : 1), '54,34,14');
    },
    room: ({ now, p }) => {
      const v = cam(p, now);
      lens(v, 0.8, () => { box(-1600, -900, 3800, 2400, '#a87a56'); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1800, -40 + RN[n + 50] * 230, 22, 2.6, 'rgba(80,48,34,.2)', 1); box(-1600, 34, 3800, 9, '#6b452c'); for (let n = -14; n < 24; n++) box(n * 62, 14, 14, 24, '#7a5236'); box(222, 74, 58, 50, '#5a4a3a', 2); g.save(); g.beginPath(); g.rect(226, 78, 50, 42); g.clip(); box(226, 78, 50, 42, '#b08a50'); flying(now, 0.9, { y0: 74, y1: 122, n: 260, k: 0.7 }); g.restore(); });
      lens(v, 1, () => {
        box(-1600, 236, 3800, 900, '#8a6042');
        // 灶、锅、床、墙上的架子
        poly([[40, 244], [48, 188], [118, 188], [126, 244]], '#7a4c38'); box(66, 214, 34, 30, '#2e1a1c', 8); oval(83, 184, 30, 6, '#3a2a2a'); poly([[54, 184], [112, 184], [104, 162], [62, 162]], '#4a3836'); oval(83, 162, 22, 5, '#6b5450');
        box(262, 206, 180, 10, '#8a5a34', 2); for (const x of [268, 428]) box(x, 206, 8, 40, '#6b4228'); box(262, 194, 180, 14, '#e6d8b8', 5); box(398, 178, 38, 18, '#c98a4a', 6); limb([[-60, 130], [36, 130]], '#6b4228', 6); jar(-40, 128, 0.7); jar(-6, 128, 0.6); jar(170, 242, 0.9);
        for (let n = 0; n < 16; n++) bug(268 + RN[n + 4] * 168, 196 - RN[n + 44] * 3, 0.7, now, { face: n % 2 ? 1 : -1 }); for (let n = 0; n < 8; n++) bug(56 + RN[n + 14] * 56, 166 + RN[n + 24] * 20, 0.66, now, { face: n % 2 ? 1 : -1 }); for (let n = 0; n < 9; n++) bug(-50 + n * 22 + RN[n] * 8, n < 5 ? 128 : 100 + RN[n] * 60, 0.6, now, { rot: n < 5 ? 0 : 1.5 }); for (let n = 0; n < 20; n++) bug(-300 + RN[n + 70] * 900, 246 + RN[n + 90] * 30, 0.8, now, { face: n % 2 ? 1 : -1 });
        person('egyptwoman', 216, 252, { face: -1, lean: 0.1, nod: 0.2, h1: [16, -98 + Math.sin(now * 5) * 5], h2: [22, -62 + Math.sin(now * 5 + 2) * 6] }); person('child', 246, 256, { k: 0.62, face: -1, nod: 0.3, h1: [8, -92], h2: [4, -90] }); flying(now, 0.35, { y0: 40, y1: 230 });
      });
      X.dim(0.16, '54,34,14');
    },
    gate: ({ s, now, p, B }) => {
      const v = cam(p, now); stripped(v, now, { kind: 'day', c: '#b58d62', sun: [300, 26, 15] }); swarm(v, now, 1);
      lens(v, 1, () => { X.pylon(10, 230, 0.98, now); stub(-190, 232, 1); stub(200, 232, 0.86); settled(now, 1, 228, 276, { n: 300 }); const x = lerp(30, 280, cl(s / B.dur)), sl = Math.sin(x * 0.09); person('hand', x, 254, { step: x * 0.17, lean: 0.2 + 0.24 * sl, h1: [22, -70 - sl * 16], h2: [-18, -72 + sl * 16] }); flying(now, 0.8); });
      X.dim(0.24, '54,34,14');
    },
    sea: ({ s, now, p, B }) => {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#8a5f78', '#6e4a66'], sun: [60, 128, 20], y: 176 });
      const t = cl((s + 0.6) / (B.dur + 0.6)) * 0.8;
      lens(v, 0.6, () => { S.sea(0, now, { storm: 0.12, base: 178 }); S.sea(1, now, { storm: 0.16, base: 180 }); });
      lens(v, 0.8, () => { for (let n = 0; n < 40; n++) { const u = cl(t * 1.5 - RN[n] * 0.5), x = lerp(-260 + RN[n + 20] * 480, 170 + RN[n + 60] * 330, u), y = lerp(-30 + RN[n + 90] * 90, 214, u ** 2.2); if (u < 0.99) oval(x, y, 52 * (1 - u * 0.6), 16 * (1 - u * 0.5), `rgba(112,78,38,${0.42 * (1 - u * 0.5)})`); } for (let n = 0; n < 260; n++) { const u = cl(t * 1.6 - RN[n] * 0.6), x = lerp(-300 + RN[n + 140] * 560, 130 + RN[n + 280] * 420, u) + Math.sin(now * 3 + n) * 8, y = lerp(-60 + RN[n + 200] * 170, 218 + RN[n + 60] * 26, u ** 2) + Math.cos(now * 3 + n) * 5 * (1 - u); if (u < 0.98) limb([[x - 4, y - 1], [x + 4, y + 1 + u * 3]], n % 2 ? '#5c3f1c' : '#7a5424', 2.4); else if (u < 1) S.oval(x, 220, 5, 1.6, 'rgba(240,246,250,.7)'); } });
      lens(v, 0.9, () => { S.sea(2, now, { storm: 0.2, base: 190 }); for (let n = 0; n < 16; n++) { const u = wrap1(RN[n] + now * 0.6), x = 130 + RN[n + 30] * 420, a = t > 0.3 && t < 0.98 ? 1 : 0; if (a) limb([[x - 8 * u, 222 + (n % 3) * 7], [x, 219 + (n % 3) * 7 - 5 * (1 - u)], [x + 8 * u, 222 + (n % 3) * 7]], `rgba(236,244,248,${0.7 * (1 - u)})`, 2); } });
      lens(v, 1, () => { for (let n = 0; n < 90; n++) { if (RN[n + 11] > t * 1.3) continue; const x = 60 + RN[n + 100] * 520, k = n % 3; limb([[x - 4, 0], [x + 4, 0]].map(([u]) => [u, S.seaY(u, 2, now, 0.2, 190) + 3 + k * 4]), '#5c3f1c', 2.4); } S.sea(3, now, { storm: 0.2, base: 204 }); S.sea(4, now, { storm: 0.2, base: 212 }); poly([[-1500, 1000], [-1500, 218], [-120, 222], [-40, 236], [30, 262], [90, 1000]], '#c29a6c'); gust(now, 1 - ramp(s, B.dur - 1.6, B.dur), 1); });
    },
    bare: ({ now, p, B }) => {
      const k = B.p.dusk, v = cam(p, now); stripped(v, now, { kind: k ? 'dusk' : 'day', c: k ? '#7d5a48' : '#b08a5e', sun: k ? [300, 140, 20] : [300, 26, 15] });
      lens(v, 0.75, () => { for (const x of [-280, -110, 90, 262, 450, 640]) smallTree(x, 212, 0.62, 0); }); lens(v, 1, () => { for (const [x, c] of [[-150, 1], [120, 1.15], [356, 1.05], [560, 1.1]]) smallTree(x, 246, c, 0); for (let n = 0; n < 70; n++) { const x = -560 + n * 22; limb([[x, 240 + RN[n] * 40], [x + (RN[n + 9] - 0.5) * 5, 234 + RN[n] * 40]], k ? '#5c4038' : '#8a6844', 2.2); } S.dust(256, now, 0.14); });
    },
    yard: ({ s, now, p, B }) => {
      const c = B.p.call, v = cam(p, now); land(v, now, { kind: 'day', c: '#a87f58', far: 0, sun: null });
      lens(v, 0.8, () => { box(-1500, 128, 3400, 92, '#b88d60'); box(-1500, 122, 3400, 8, '#d8b27e'); for (const x of [-60, 330]) { box(x, 150, 34, 70, '#4a352c', 2); } });
      lens(v, 1, () => {
        jar(56, 244, 0.9); jar(36, 246, 0.7); jar(330, 244, 0.9); const stop = ramp(s, 1.4, 2), x = c ? 118 : lerp(70, 118, ramp(s, 0, 2.2)), sp = c ? 0 : Math.sin(now * 2) * 0.8;
        person('egyptwoman', x, 250, { step: c ? null : gait('w', x), rim: 0.5 * p.d, rimC: '96,110,170', nod: c ? -0.05 : 0.3 * stop, h1: c ? [36, -64 + sp] : [25, -58], h2: c ? [16, -46] : [21, -55] }); if (c) { poly([[x + 8, 208], [x + 28, 208], [x + 23, 217], [x + 13, 217]], '#c2713f'); } else { poly([[x + 11, 250 - 66], [x + 37, 250 - 66], [x + 31, 250 - 55], [x + 17, 250 - 55]], '#c2713f'); oval(x + 24, 250 - 66, 13, 3, '#8fc4d8'); }
        box(190, 148, 20, 98, '#c79a68'); box(186, 142, 28, 8, '#e0bd86', 2); person('hand', 286, 250, { face: -1, rim: 0.5 * p.d, rimC: '96,110,170', h1: c ? [36, -70 - sp] : [8, -42], h2: c ? [24, -52] : undefined, lean: c ? 0.08 : 0 });
      });
      X.dim(p.d, '7,8,26');
    },
    rooms: ({ now, p }) => {
      const v = cam(p, now); S.wash(['#0b0d22', '#12142c', '#1a1c38']);
      lens(v, 1, () => {
        S.flat(238, '#4a3a40'); for (let n = -2; n < 5; n++) { const x = n * 150 - 40; box(x, 104, 150, 136, n % 2 ? '#8a6a58' : '#7d5f54'); box(x, 96, 150, 10, '#a88468'); box(x - 5, 96, 10, 144, '#5a4038'); box(x + 58, 126, 30, 24, '#15162e', 2); }
        const sit = { sit: 1, seat: 12, legs: 'cross', rim: 0.7, rimC: '110,124,186' }, b = Math.sin(now * 0.8) * 0.8;
        person('egyptwoman', 28, 236, { ...sit, nod: 0.3, breath: b }); person('child', 58, 238, { ...sit, k: 0.66, face: -1, nod: 0.3 }); person('farmer', 176, 236, { ...sit, face: -1, nod: 0.45, lean: 0.2, breath: -b }); person('proud', 326, 236, { ...sit, nod: 0.1, h1: [34, -34], breath: b }); person('official', 366, 236, { ...sit, face: 1, nod: 0.3 }); person('hand', -110, 236, { ...sit, nod: 0.4 }); person('hand', 490, 236, { ...sit, nod: 0.4, face: -1 }); S.oil(212, 238, 0.7, now, 0); jar(246, 238, 0.8);
      });
      X.dim(p.d - 0.26, '6,7,24');
    },
    goshen: ({ now, p }) => {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'day', lit: 0 });
      lens(v, 1, () => { const w = Math.sin(now * 0.55), x = 200 + w * 92, f = Math.cos(now * 0.55) > 0 ? 1 : -1, st = now * 7; person('slavewoman', HUTS.a - 6, 242, { h1: [14, -50] }); person('slaveold', HUTS.b + 8, 242, { face: -1, nod: 0.1 }); put(x + f * 44, 256 - Math.abs(Math.sin(now * 6)) * 5, 1, () => sheep(0, 0, 0.95, now, '#fbf5e6', f)); person('slavechild', x, 260, { k: 0.7, face: f, step: st, lean: 0.24, h1: [32, -62] }); person('child', x - f * 40, 264, { k: 0.62, face: f, step: st + 1, lean: 0.2, h1: [28, -80] }); });
    },
    hoof: ({ now, p, B }) => {
      const v = cam(p, now); land(v, now, { kind: 'dawn', c: '#c29a68', far: 0, sun: [310, 128, 20] }); const go = now * 34;
      lens(v, 0.4, () => S.ridge(204, 22, '#b07a68', 0.012, 2)); lens(v, 1, () => {
        S.flat(222, '#c29a68'); for (let n = 0; n < 40; n++) { const x = mod(RN[n] * 1400 - go, 1400) - 500; oval(x, 230 + RN[n + 40] * 50, 9 + RN[n + 80] * 12, 2, 'rgba(120,80,50,.28)'); }
        for (let n = 0; n < 5; n++) sheep(-60 + n * 118, 232, 0.86, now + n, n % 2 ? '#e6dac4' : '#f2ead9'); if (B.p.who) { person('slave', 60, 240, { step: now * 4 }); person('slavechild', 318, 242, { k: 0.66, step: now * 5 }); }
        cow(120, 250, 1, now, { go: 1 }); cow(270, 252, 1, now + 0.7, { go: 1, c: '#d2ab7e', d: '#a8815a' }); cow(400, 250, 1, now + 1.3, { go: 1, c: '#6d4a38', d: '#4f3428' }); cow(-60, 252, 1, now + 2, { go: 1 });
        if (B.p.who) { const x = 200; S.staff(x + 17, 257, 94); person('mosesold', x, 258, { step: now * 4, h2: [17, -46], nod: 0.15 + 0.16 * Math.sin(now * 0.9), h1: [30, -46] }); }
        for (let n = 0; n < 6; n++) { if (!B.p.who && n > 1 && n < 5) continue; const x = -90 + n * 104 + (n % 2) * 20; put(x, 268 - Math.abs(Math.sin(now * 5 + n)) * 2.4, 1, () => sheep(0, 0, 0.95, now + n, n % 3 ? '#fbf5e6' : '#b99a7c')); } S.dust(262, now, 0.14);
      });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
