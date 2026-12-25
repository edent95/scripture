// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《民数记》第 23 章故事版的画面：两次筑七座坛，巴兰两次开口都是祝福，巴勒又带他换到第三个地方。
// 光色同第 22 章：巴兰 暗橙，巴勒 大一点的青光加地上的金额带，摩押首领 青，以色列人 蓝白。给巴兰的话 = 从上面落下来的暖白光粒。
//
// ── 第 24 章也用的零件：import { beastProps }；const Z = beastProps(K);  // 连同 numbers-22 的 heightProps(K) 全部 ──
//   Z.cat(x, y, k, { lie, mane, now, dir })  狮子，头朝右，爪在 y；lie 1 卧着 → 0 站起，mane 有没有鬃毛
//   Z.wild(x, y, k, { t, step, low })  野牛，头朝右，两只长角朝前；low 头压低
//   Z.plainCamp(now, { k, y, a, lit })  山下平原上一大片营；Z.drops(x0, y0, x1, y1, now, a, n, c, w)  落下来的光粒
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { CORE, SAND, STRAW, WOOD } from './exodus-1.js';
import { camp12 } from '../numbers-2.js';
import { MOAB } from './numbers-21.js';
import { BALAAM, heightProps } from './numbers-22.js';

const FUR = '240,206,150', WET = '150,206,255';
const RND = (() => { const r = seeded(2323); return Array.from({ length: 1200 }, () => r()); })();

export function beastProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, P = heightProps(K), { camps, shape } = P;
  const limb = (pts, w, c, e) => { for (const [q, z] of [[e, w + 2.8], [c, w]]) for (let n = 1; n < pts.length; n++) seg(...pts[n - 1], ...pts[n], q, 1, z * (n > 1 ? 0.82 : 1)); };
  const cat = (x, y, k, { lie = 0, mane = 1, now = 0, dir = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); const D = lie * 24, C = '#a8763c', C2 = '146,98,50', wag = Math.sin(now * 1.3) * 4;
    shape([[-38, -44 + D], [-60, -40 + D, -60, -58 + D * 0.8], [-61, -72 + D * 0.8, -72 + wag * 0.4, -76 + D * 0.8 + wag]]); ink(FUR, 1, 4.6); shape([[-38, -44 + D], [-60, -40 + D, -60, -58 + D * 0.8], [-61, -72 + D * 0.8, -72 + wag * 0.4, -76 + D * 0.8 + wag]]); ink(C2, 1, 2.4); shape([[-70 + wag * 0.4, -72 + D * 0.8 + wag], [-82 + wag * 0.4, -74 + D * 0.8 + wag, -80 + wag * 0.4, -86 + D * 0.8 + wag], [-70 + wag * 0.4, -86 + D * 0.8 + wag, -70 + wag * 0.4, -72 + D * 0.8 + wag]]); g.closePath(); fill('#5a3820'); ink(FUR, 1, 1);
    const fore = (h, c) => limb([[h, -30 + D], [lerp(h + 1, h + 9, lie), lerp(-14, -5, lie)], [lerp(h, h + 30, lie), -3], [lerp(h + 6, h + 37, lie), -2.4]], 9, c, FUR), hind = (h, c) => limb([[h, -32 + D], [lerp(h - 7, h + 14, lie), lerp(-18, -8, lie)], [lerp(h - 3, h - 2, lie), lerp(-3, -4, lie)], [lerp(h + 5, h + 16, lie), -2.6]], 10.5, c, FUR);
    fore(16, '112,76,42'); hind(-20, '112,76,42');
    shape([[-42, -44 + D], [-36, -58 + D, -14, -54 + D], [6, -52 + D, 24, -58 + D], [40, -56 + D, 38, -38 + D], [34, -22 + D, 14, -23 + D], [-10, -27 + D, -22, -22 + D], [-42, -22 + D, -42, -44 + D]]); g.closePath(); fill(C); ink(FUR, 1, 1.6);
    fore(24, C2); hind(-28, C2); shape([[-36, -46 + D], [-20, -52 + D, -16, -34 + D]]); ink(FUR, 0.5, 1); shape([[12, -46 + D], [18, -34 + D, 14, -26 + D]]); ink(FUR, 0.4, 1);
    if (mane) { const E = []; for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU, r = (n % 2 ? 0.98 : 0.84) + RND[n + 600] * 0.12; E.push([34 + Math.cos(t) * 27 * r - Math.max(0, -Math.cos(t)) * 5, -56 + D + Math.sin(t) * 28 * r + 3 + Math.sin(now * 1.4 + n) * 0.7]); } path(E); g.closePath(); fill('#5e3a20'); ink(FUR, 0.9, 1.3); for (let n = 0; n < 16; n++) { const t = 0.6 + (n / 16) * 5; seg(36 + Math.cos(t) * 14, -57 + D + Math.sin(t) * 14, 34 + Math.cos(t + 0.1) * 21, -55 + D + Math.sin(t + 0.1) * 21, '196,136,76', 0.7, 1.2); } }
    else { shape([[20, -58 + D], [30, -72 + D, 44, -72 + D], [44, -48 + D, 34, -36 + D]]); g.closePath(); fill(C); ink(FUR, 1, 1.4); shape([[20, -56 + D], [32, -50 + D, 34, -38 + D]]); ink('168,118,60', 1, 5); }
    for (const e of [30, 38]) { shape([[e - 1, -70 + D], [e - 2, -80 + D, e + 5, -79 + D], [e + 9, -76 + D, e + 6, -69 + D]]); g.closePath(); fill('#8a5c30'); ink(FUR, 1, 1.1); }
    shape([[30, -64 + D], [36, -75 + D, 48, -71 + D], [54, -66 + D, 62, -63 + D], [68, -60 + D, 66, -54 + D], [63, -47 + D, 52, -46 + D], [38, -44 + D, 32, -52 + D], [28, -58 + D, 30, -64 + D]]); g.closePath(); fill(C); ink(FUR, 1, 1.5); shape([[60, -63.6 + D], [68, -63 + D, 66, -57.6 + D], [62, -58 + D, 60, -63.6 + D]]); g.closePath(); fill('#33211a'); shape([[65, -56 + D], [60, -54.4 + D, 54, -50.6 + D]]); ink('60,36,24', 1, 1.4); shape([[45, -64.6 + D], [48.5, -67.4 + D, 52, -64 + D]]); g.closePath(); fill('#ffe0a0'); ell(49, -65 + D, 1.1, 1.3); fill('#1a1210'); for (const v of [0, 2.4]) seg(58, -56 + D + v, 50, -57 + D + v * 1.8, FUR, 0.5, 0.6);
  });
  const wild = (x, y, k, { t = 0, step = 0, low = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const E = '226,206,196', C = '#3c2a2a'; const leg = (h, ph, c, f) => { const w = Math.sin(t + ph) * 10 * step, u = Math.max(0, Math.cos(t + ph)) * 6 * step; limb([[h, -38], [h + w * 0.4 + (f ? 2 : -4), -18 - u * 0.4], [h + w, -3 - u]], 9, c, E); path([[h + w - 5, 0 - u], [h + w - 4, -5 - u], [h + w + 4, -5 - u], [h + w + 6, 0 - u]]); g.closePath(); fill('#14100f'); ink(E, 0.8, 0.8); };
    shape([[-50, -58], [-60, -44, -56, -22]]); ink(E, 1, 2); ell(-56, -18, 3, 6); fill('#14100f'); ink(E, 0.8, 0.8); leg(22, 3.3, '40,28,28', 1); leg(-34, 2.4, '40,28,28', 0);
    at(30, -58, low * 0.34, () => { const horn = (d, c) => { const H = [[16 + d, -20], [20 + d, -38, 38 + d, -38], [50 + d, -36, 56 + d, -50]]; shape(H); ink('74,54,40', 1, 7); shape(H); ink(c, 1, 4.6); }; horn(-6, '168,150,128'); shape([[-14, -10], [0, -28, 18, -24], [32, -18, 40, 2], [46, 14, 38, 18], [28, 20, 20, 10], [10, 14, -4, 26], [-18, 10, -14, -10]]); g.closePath(); fill(C); ink(E, 1, 1.7); shape([[32, 6], [42, 6, 43, 13], [38, 20, 30, 17], [28, 10, 32, 6]]); g.closePath(); fill('#b9a498'); ell(39, 11, 1.6, 1.2); fill('#1a1212'); ell(20, -7, 2.6, 2.4); fill('#d9c8bc'); ell(20.6, -7, 1.7, 1.8); fill('#120c0c'); shape([[8, -16], [-6, -20, -12, -12], [-2, -8, 8, -12]]); g.closePath(); fill(C); ink(E, 1, 1.1); horn(0, '236,222,196'); for (let n = 0; n < 6; n++) seg(8 + n * 2.6, -22, 9 + n * 2.6, -14 + (n % 2) * 3, '110,84,76', 1, 1.6); });
    shape([[-52, -60], [-40, -72, -16, -68], [6, -70, 20, -84], [38, -88, 44, -68], [48, -44, 34, -34], [10, -24, -14, -30], [-34, -28, -46, -34], [-56, -44, -52, -60]]); g.closePath(); fill(C); ink(E, 1, 1.8); path([[-44, -66], [-16, -64], [8, -66], [24, -78]]); ink('150,120,104', 0.8, 1.6); shape([[26, -72], [36, -56, 28, -38]]); ink(E, 0.35, 1); leg(30, 0.2, '60,42,42', 1); leg(-40, 0.9, '60,42,42', 0);
  });
  const plainCamp = (now, { y = 178, k = 0.3, a = 1, lit = 0.8, rows = 4, x = 200, w = 900, n = 15, fires = 1 } = {}) => { for (let r = 0; r < rows; r++) camps(x + (r % 2) * 20, y + r * 20, w, 0, 1, { k: k * (0.86 + r * 0.16), n: Math.max(3, n - r), lit, a, seed: r * 31, fires: fires && r % 2, now }); };
  const drops = (x0, y0, x1, y1, now, a = 1, n = 26, c = CORE, w = 60) => { for (let m = 0; m < n; m++) { const t = (now * 0.17 + RND[m]) % 1; ell(lerp(x0, x1, t) + (RND[m + 30] - 0.5) * w, lerp(y0, y1, t), 1.9, 1.9); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  return { ...P, cat, drops, plainCamp, wild };
}

export const BEATS = [
  ['给我筑七座坛', 'build', 7.5], ['巴勒照做了', 'burn', 7.5], ['巴兰叫巴勒站在祭物旁边', 'bare', 7.5], ['上帝迎见了他', 'word', 7],
  ['先说自己怎样', 'cannot', 7.5], ['他从岩石顶上望下去', 'alone', 7.5], ['谁能数清雅各的尘土', 'dust', 8], ['愿我死像正直人那样死', 'upright', 7.5],
  ['你对我做了什么', 'what', 7], ['请你跟我到另一个地方去', 'edge', 7.5], ['他带巴兰上了毗斯迦山顶', 'pisgah', 7.5], ['巴兰再到一边去', 'back', 7],
  ['上帝不是人，不会说谎', 'keeps', 8], ['我领受的是祝福', 'blessed', 7.5], ['他当中有向王欢呼的声音', 'king', 7.5], ['像野牛的角', 'ox', 7.5], ['在雅各当中没有法术', 'omens', 7.5], ['这一族像母狮起身', 'lion', 8],
  ['你既然不咒诅他们', 'neither', 7], ['我带你到另一个地方去', 'peor', 7.5], ['在那里又筑了七座坛', 'again', 8],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, light, path, seg, sky } = K, Z = beastProps(K), C12 = camp12(K), { balak, camps, cat, circlet, drops, dull, earth, fade, far, glow, land, ledge, mass, mount, one, ox, plainCamp, plant, pot, prints, river, seven, shape, sheep, shrub, spark, town, trail, up, wild } = Z;
  const crags = (y, n = 5, seed = 0, c = '#26253f') => { for (let m = 0; m < n; m++) mount(L + ((m + 0.5 + (RND[m + seed] - 0.5) * 0.5) / n) * (R - L), y + 2, 90 + RND[m + seed + 9] * 60, 34 + RND[m + seed + 18] * 34, c); };
  const bal = (x, y, r = 9, now = 0, a = 1) => one(x, y, BALAAM, r, a, now);
  const princes = (x, y, n = 4) => { for (let m = 0; m < n; m++) light(x + (RND[m + 12] - 0.5) * 60 + m * 10, y + (RND[m + 22] - 0.5) * 26, 5, MOAB, 1); };
  const plainG = (y, c = '#3c3a40') => { g.fillStyle = c; g.fillRect(L, y, R - L, 900); seg(L, y, R, y, SAND, 0.6, 1.1); };
  return {
    build: ({ s, now }) => {
      // 山头上一块块石头垒起来，成了七座坛；牛羊在旁边等着
      const q = ramp(s, 0.2, 6); sky(0.4); dawn(0.9); far(120, 0.6); plainG(124, '#40383e'); camps(430, 136, 240, 12, 2, { k: 0.16, n: 9 }); ledge([[L, 160], [-60, 150, 100, 156], [260, 160, 420, 152], [600, 148, R, 158]], '#3e3444'); seven(200, 206, 1, { built: q }); bal(60, 238, 9, now); balak(120, 248, now); princes(150, 262, 3); ox(334, 264, 0.8, 0); sheep(270, 270, 0.85, 0); ox(470, 250, 0.8, 0); sheep(420, 262, 0.8, 0); ox(-60, 240, 0.8, 0); sheep(-120, 258, 0.8, 0);
    },
    burn: ({ s, now }) => {
      // 七座坛一座座点着，七道烟升上去
      const q = ramp(s, 0.2, 5.4); sky(0.7); dawn(0.5); far(120, 0.6); plainG(124, '#38313a'); ledge([[L, 160], [-60, 150, 100, 156], [260, 160, 420, 152], [600, 148, R, 158]], '#392f42'); glow(200, 176, 220, 0.4 * q, '255,170,90'); seven(200, 220, 1.04, { fire: q, now }); balak(156, 260, now); bal(236, 262, 9, now);
    },
    bare: ({ s, now }) => {
      // 巴勒留在坛边；巴兰一个人往光秃的山头走上去
      const q = ramp(s, 0.4, 6.8); sky(0.8); dawn(0.4); far(150, 0.5); mount(300, 204, 190, 142, '#3a3046'); trail(300, 204, 190, 142); earth(202, '#33293a', SAND, 0.6); seven(76, 238, 0.56, { fire: 1, now }); balak(72, 262, now); princes(-10, 262, 3); const Q = up(300, 204, 190, 142), [x, y] = Q(q * 0.9), [px, py] = [170, 246]; if (q < 0.12) bal(lerp(px, x, q / 0.12), lerp(py, y - 6, q / 0.12), 8, now); else bal(x, y - 6, 7.6, now);
    },
    word: ({ s, now }) => {
      // 山头上，光迎下来，话一粒粒落到巴兰这里
      const a = ramp(s, 0.2, 3.6); sky(1); dawn(0.12); glow(200, 50, 200, 0.7 * a, CORE); far(196, 0.4); ledge([[L, 262], [-100, 250, 20, 244], [90, 226, 150, 222], [220, 218, 280, 228], [360, 244, 460, 250], [620, 262, R, 258]], '#2e2742'); drops(200, 10, 200, 204, now, a, 44, CORE, 90); bal(200, 210, lerp(9, 11, a), now); glow(200, 210, 60, 0.8 * ramp(s, 2.4, 5.6), CORE); for (const [x, y] of [[92, 236], [296, 240], [380, 258]]) shrub(x, y, 0.8);
    },
    cannot: ({ s, now }) => {
      // 山崖上的巴兰对着营；暗沉的咒诅落不到营上，在半路就散了，变成亮的
      const a = ramp(s, 0.4, 4.6); sky(0.9); dawn(0.24); far(118, 0.5); plainG(122); glow(290, 196, 150, 0.35 + 0.4 * a, '255,226,160'); plainCamp(now, { x: 330, w: 520, y: 168, n: 11, k: 0.32 }); ledge([[L, 120], [-60, 112, 30, 118], [92, 124, 108, 146], [116, 190, 104, 226], [100, 270, 120, 330], [120, 700, 120, 700]], '#30283f'); g.fillStyle = '#3c3a40'; bal(70, 100, 11, now); balak(20, 108, now, 1, -1); for (let n = 0; n < 40; n++) { const t = (now * 0.24 + RND[n]) % 1, x = lerp(84, 300, t), y = lerp(104, 210, t) - Math.sin(Math.PI * t) * 30 + (RND[n + 40] - 0.5) * 50 * t, k = t > 0.45; ell(x, y, k ? 2.2 : 3, k ? 2.2 : 3); fill(k ? `rgba(255,228,170,${a * Math.sin(Math.PI * t)})` : `rgba(116,92,140,${(1 - 0.6 * a) * Math.sin(Math.PI * t * 2.2)})`); }
    },
    alone: ({ s, now }) => {
      // 从高处望：别的族的城一座座在四边，中间这一片营自己住着
      const a = ramp(s, 0.6, 5); sky(0.5); dawn(0.5); crags(98, 6, 30); plainG(98, '#39363c'); for (const [x, y, k, c, l] of [[40, 130, 0.34, '#2c4a50', MOAB], [360, 126, 0.32, '#4a2f38', '236,150,116'], [20, 252, 0.44, '#4c3238', '226,140,120'], [384, 250, 0.44, '#45472e', '188,204,120'], [-120, 180, 0.4, '#3a3a58', PALE], [540, 180, 0.4, '#3a3a58', PALE], [200, 112, 0.26, '#3a3a58', PALE]]) fade(1 - 0.35 * a, () => town(x, y, k, { c, l, now, lit: 0.6 })); glow(200, 194, 118, 0.25 + 0.55 * a, '255,226,160'); camps(200, 164, 170, 60, 5, { k: 0.3, n: 6, lit: 0.6 + 0.4 * a, fires: 1, now }); mass(200, 196, 80, 30, 26, { r: 2.2, seed: 40, a: 0.8 });
    },
    dust: ({ s, now }) => {
      // 光点像尘土扬起来，越来越多，和天上的星连成一片，数不过来
      const q = ramp(s, 0.2, 7); sky(1); dawn(0.12); far(214, 0.4); earth(220, '#2a243a', SAND, 0.6); plainCamp(now, { y: 232, rows: 2, k: 0.34 }); const N = Math.round(60 + 640 * q); for (let n = 0; n < N; n++) { const x = L + ((n * 0.6180339) % 1) * (R - L), h = RND[n % 1190] ** 1.5, y = 232 - h * 230 * lerp(0.2, 1, q) + Math.sin(now * 0.5 + n) * 2; const r = 1.1 + RND[(n * 3) % 1190] * 1.6; ell(x + Math.sin(now * 0.2 + n * 1.7) * 4, y, r, r); fill(`rgba(${n % 5 ? LAMP : '255,232,180'},${0.5 + 0.5 * RND[(n * 7) % 1190]})`); }
    },
    upright: ({ s, now }) => {
      // 一条长路的尽头，一点光安安静静地没入晚霞，路上脚印还亮着
      const q = ramp(s, 0.2, 7); sky(0.4); dawn(1); far(160, 0.4); glow(290, 158, 190, 0.8, '255,206,140'); earth(164, '#3a2e3c', SAND, 0.7); const W = (t) => [lerp(40, 290, t) + Math.sin(t * 5) * 22 * (1 - t), lerp(268, 170, t ** 0.7)]; path(Array.from({ length: 50 }, (_, n) => W(n / 49))); ink('150,120,96', 0.8, 9); path(Array.from({ length: 50 }, (_, n) => W(n / 49))); ink('112,86,74', 1, 7); for (let n = 0; n < 26; n++) { const t = n / 26; if (t > q) break; const [x, y] = W(t), k = 1 - t * 0.6; ell(x + (n % 2 ? 2.4 : -2.4) * k, y, 2.4 * k, 1.5 * k); fill('#ffe2a8'); } const [x, y] = W(q); light(x, y - 5, lerp(9, 4.6, q), PALE, 1); glow(x, y - 5, 40, 0.6, '255,232,190'); bal(84, 196, 8, now); for (const X of [30, 356]) shrub(X, 226, 1);
    },
    what: ({ s, now }) => {
      // 巴勒急得火星乱冒，冲着巴兰；坛上的火低下去了；山下的营还是亮的
      const a = ramp(s, 0.2, 2.4), q = ramp(s, 0.2, 3); sky(0.9); dawn(0.24); far(110, 0.5); plainG(114); camps(200, 128, 420, 22, 3, { k: 0.2, n: 15 }); glow(200, 142, 150, 0.4, '255,226,160'); ledge([[L, 176], [-60, 170, 100, 178], [260, 184, 420, 174], [600, 168, R, 178]], '#352c42'); seven(96, 208, 0.66, { fire: 1 - 0.9 * q, now }); const X = lerp(96, 236, q); glow(X, 238, 90, 0.5 * a, MOAB); balak(X, 238, now, 1, -1); for (let n = 0; n < 50; n++) { const t = (now * 0.55 + RND[n]) % 1, z = (RND[n + 50] - 0.5) * 2.2; ell(X + Math.cos(z) * (14 + t * 92), 238 + Math.sin(z) * (14 + t * 54), 2.2, 2.2); fill(`rgba(${n % 3 ? MOAB : '255,150,110'},${a * (1 - t)})`); } bal(330, 238, 10, now);
    },
    edge: ({ s, now }) => {
      // 换到山梁后头去看：大半个营被山挡住，只露出一条边
      const q = ramp(s, 0.6, 5.6); sky(0.6); dawn(0.5); far(108, 0.5); plainG(112); glow(200, 160, 140, 0.3, '255,226,160'); camps(210, 132, 380, 60, 5, { k: 0.26, n: 10, fires: 1, now }); const X = lerp(-560, 0, q); path([[L - 700, 330], [L - 700, 100], [X - 200, 92], [X - 40, 104], [X + 90, 84], [X + 190, 96], [X + 250, 128], [X + 288, 160], [X + 322, 214], [X + 372, 330]]); g.closePath(); fill('#2f2842'); ink(SAND, 1, 1.7); for (let n = 0; n < 9; n++) { path([[X - 260 + n * 58, 110 + (n % 3) * 9], [X - 250 + n * 60, 170], [X - 266 + n * 64, 260]]); ink(SAND, 0.28, 1); } ledge([[L, 250], [40, 242, 200, 246], [420, 250, R, 244]], '#3a3046'); balak(130, 262, now, 1, -1); bal(176, 264, 9, now);
    },
    pisgah: ({ s, now }) => {
      // 更高的一座山，山顶上又是七座坛、七处火
      const q = ramp(s, 0, 3.4), b = ramp(s, 2, 6.6); sky(0.8); dawn(0.35); far(190, 0.5); plainG(196, '#332f38'); camps(420, 208, 240, 20, 3, { k: 0.2, n: 7 }); path([[-60, 330], [-20, 250], [16, 224], [40, 176], [66, 160], [88, 128], [200, 120], [310, 126], [334, 160], [360, 182], [384, 236], [420, 262], [450, 330]]); g.closePath(); fill('#3a3046'); ink(SAND, 1, 1.7); for (let n = 0; n < 11; n++) { path([[90 + n * 22, 132], [70 + n * 27, 190], [40 + n * 33, 290]]); ink(SAND, 0.24, 1); } const W = (t) => [200 + Math.sin(t * 9) * lerp(120, 60, t), lerp(296, 134, t)]; path(Array.from({ length: 60 }, (_, n) => W(n / 59))); ink(SAND, 0.5, 2); seven(200, 126, 0.62, { built: b, fire: ramp(b, 0.5, 1), now }); const [x, y] = W(q), [x2, y2] = W(Math.max(0, q - 0.06)); one(x + 20 * q, y, MOAB, 8, 1, now); bal(x2 - 14 * q, y2 + 4, 7, now);
    },
    back: ({ s, now }) => {
      // 光在一边把话给了巴兰；他带着话走回坛边，巴勒正等着问
      const a = ramp(s, 0, 1.4) * (1 - 0.7 * ramp(s, 2.6, 5)), q = ramp(s, 2, 5.6); sky(1); dawn(0.16); far(140, 0.4); ledge([[L, 176], [-60, 168, 100, 176], [260, 186, 420, 174], [600, 168, R, 176]], '#322a40'); glow(326, 60, 140, 0.7 * a, CORE); drops(326, 10, 326, 196, now, a, 26, CORE, 60); seven(74, 216, 0.6, { fire: 1, now }); balak(110, 242, now, 1, -1); princes(20, 256, 3); const X = lerp(326, 176, q), Y = lerp(204, 240, q); bal(X, Y, 10, now); glow(X, Y, 46, 0.7 * cl(s - 1), CORE); if (q > 0.8) for (let n = 0; n < 14; n++) { const t = (now * 0.5 + RND[n]) % 1; ell(lerp(122, 164, t), 240 - Math.sin(Math.PI * t) * 14 + (RND[n + 8] - 0.5) * 12, 2, 2); fill(`rgba(${MOAB},${Math.sin(Math.PI * t)})`); }
    },
    keeps: ({ s, now }) => {
      // 话落到地里，就真的长出来：发芽，抽枝，结了果
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 2, 7); sky(0.8); dawn(0.3 + 0.4 * b); far(150, 0.5); earth(160, '#3a2f36', SAND, 0.7); drops(200, 0, 200, 226, now, a * (1 - 0.5 * b), 60, CORE, 330); for (let n = 0; n < 9; n++) { path([[L, 180 + n * 13], [60, 178 + n * 13], [240, 181 + n * 13], [R, 178 + n * 13]]); ink('24,16,22', 0.5, 1.4); } for (const [n, [k, x, y, z]] of [['fig', 84, 226, 1.5], ['pome', 324, 224, 1.4], ['wheat', 150, 246, 1.4], ['vine', 236, 250, 1.24], ['wheat', 296, 262, 1.4], ['wheat', 30, 258, 1.4], ['pome', -60, 230, 1.4], ['fig', 470, 232, 1.5], ['vine', 580, 240, 1.2], ['wheat', 396, 256, 1.4]].entries()) { const t = ramp(b, (n % 5) * 0.08, 0.6 + (n % 5) * 0.08); if (t > 0) at(x, y, 0, () => { g.scale(1, t); plant(k, 0, 0, z * (0.4 + 0.6 * t), now); }); else { ell(x, y, 3, 2); fill('#ffe2a8'); } }
    },
    blessed: ({ s, now }) => {
      // 光从上面经过巴兰，往下流到营里；巴勒伸出的暗影拦不住
      const a = ramp(s, 0.2, 3), b = ramp(s, 2, 6.4); sky(1); dawn(0.12); far(130, 0.5); plainG(134, '#2f2c36'); glow(280, 214, 150, 0.7 * b, '255,226,160'); plainCamp(now, { x: 340, w: 480, y: 188, k: 0.36, rows: 4, n: 9, lit: 0.4 + 0.6 * b }); ledge([[L, 136], [-40, 128, 60, 136], [128, 142, 140, 172], [146, 220, 130, 260], [128, 300, 140, 700]], '#30283f'); bal(98, 118, 11, now); drops(98, -10, 98, 108, now, a, 30, CORE, 30); const S = [[104, 122], [150, 122, 176, 160], [200, 200, 300, 214]]; for (const [w, o] of [[22, 0.12], [12, 0.22], [4, 0.6]]) { shape(S); ink('255,232,180', o * b, w); } for (let n = 0; n < 30; n++) { const t = (now * 0.3 + RND[n]) % 1; ell(lerp(104, 310, t), 122 + 96 * t ** 0.8 + (RND[n + 40] - 0.5) * 18, 2, 2); fill(`rgba(${CORE},${b * Math.sin(Math.PI * t)})`); } balak(30, 122, now, 1, -1);
    },
    king: ({ s, now }) => {
      // 全营的正中间是会幕，光在那里；四面八方的欢呼一齐涌向它
      const a = ramp(s, 0.4, 5); const V = C12.ground({ x: 200, y: 176, k: 1.04 }); sky(0.7); dawn(0.3); C12.whole(V, now, { a: 1, flag: 0, lit: 0.5 + 0.5 * a, fire: 1 }); glow(200, 158, 96, 0.4 + 0.5 * a, CORE); for (let n = 0; n < 90; n++) { const t = (now * 0.24 + RND[n]) % 1, z = RND[n + 100] * TAU, d = lerp(190, 26, t); ell(200 + Math.cos(z) * d, 178 + Math.sin(z) * d * 0.46 - Math.sin(Math.PI * t) * 34, 2.1, 2.1); fill(`rgba(255,230,170,${a * Math.sin(Math.PI * t)})`); }
    },
    ox: ({ s, now }) => {
      // 一头大野牛长角朝前冲出来，后面埃及的金字塔越来越远，一群光跟在它后头
      const q = ramp(s, 0, 6); sky(0.6); dawn(0.8); far(140, 0.5); earth(146, '#43343a', SAND, 0.7); const P = lerp(70, 34, q); Z.pyramid(P, 148, lerp(0.8, 0.56, q)); Z.pyramid(P - 90, 148, lerp(1, 0.7, q)); const X = lerp(70, 214, q); mass(X - 190, 206, 130, 40, 110, { r: 3.2, seed: 200 }); for (let n = 0; n < 24; n++) { const t = (now * 0.7 + RND[n]) % 1; ell(X - 50 - t * 70, 262 - t * 26 * RND[n + 30], 4 + t * 9, 3 + t * 6); fill(`rgba(${SAND},${0.3 * (1 - t) * (q < 1 ? 1 : 0.35)})`); } glow(X + 40, 150, 110, 0.4 * q, CORE); wild(X, 266, 1.7, { t: now * 7, step: q < 1 ? 1 : 0, low: 0.8 - 0.8 * q });
    },
    omens: ({ s, now }) => {
      // 占卜用的签子、泥肝、骨头、油碗，散成了灰；话直接从光里来
      const b = ramp(s, 1.4, 4.4), a = ramp(s, 3.4, 6.6); sky(1); dawn(0.14); far(120, 0.5); earth(126, '#2a243a', SAND, 0.5); glow(200, 40, 190, 0.7 * a, CORE); if (b < 1) fade(1 - b, () => { shape([[30, 236], [200, 226, 372, 236], [390, 262, 200, 272], [20, 264, 30, 236]]); g.closePath(); fill('#5a3a3c'); ink(STRAW, 0.8, 1.3); for (let n = 0; n < 6; n++) at(84 + n * 5, 250 - (n % 3) * 4, -1.1 + RND[n] * 1.6, () => { seg(0, 14, 0, -20, '196,150,96', 1, 2.6); seg(-2, -14, 2, -16, '90,50,40', 1, 1.2); }); shape([[158, 254], [160, 236, 180, 236], [206, 238, 208, 250], [196, 260, 176, 258], [162, 260, 158, 254]]); g.closePath(); fill('#9a6a50'); ink('240,200,170', 1, 1.3); for (let n = 0; n < 9; n++) { ell(168 + (n % 5) * 8, 243 + Math.floor(n / 5) * 7, 1.1, 1.1); fill('#40261e'); } for (const [x, y, r] of [[246, 250, 0.3], [262, 244, -0.5], [256, 258, 0.9]]) at(x, y, r, () => { path([[-6, -3], [-2, -4], [3, -3], [7, -4], [6, 3], [1, 2.4], [-4, 4], [-7, 2]]); g.closePath(); fill('#d8ccba'); ink('255,246,226', 1, 0.9); }); shape([[298, 236], [302, 256, 322, 256], [342, 256, 346, 236]]); fill('#7a4f3c'); ink(STRAW, 1, 1.3); ell(322, 236, 24, 6); fill('#c89a4a'); ink(STRAW, 1, 1.2); ell(316, 235, 6, 2); fill('#e8c880'); }); if (b > 0) for (let n = 0; n < 90; n++) { const t = cl(b * 1.5 - RND[n] * 0.5); if (t <= 0 || t >= 1) continue; ell(60 + RND[n + 100] * 290 + t * 60, 256 - RND[n + 200] * 20 - t * 50, 1.8, 1.4); fill(`rgba(190,170,170,${Math.sin(Math.PI * t)})`); } drops(200, 0, 200, 236, now, a, 60, CORE, 260); if (a > 0) mass(200, 240, 260, 28, 130, { r: 3.4 * a, seed: 330 });
    },
    lion: ({ s, now }) => {
      // 母狮先站起来，公狮跟着抬身站直
      const a = ramp(s, 0.6, 3), b = ramp(s, 2.6, 5.8); sky(0.5); dawn(0.9); far(150, 0.5); glow(230, 150, 170, 0.5, '255,196,120'); earth(156, '#453640', SAND, 0.7); for (let n = 0; n < 22; n++) { const x = L + RND[n + 60] * (R - L), y = 174 + RND[n + 90] * 30; for (let m = 0; m < 4; m++) { shape([[x + m * 2, y], [x + m * 3, y - 8, x + m * 4 - 3 + Math.sin(now + n), y - 16]]); ink('206,180,110', 0.9, 1.2); } } cat(92, 218, 1.25, { lie: 1 - a, mane: 0, now }); cat(226, 268, 1.95, { lie: 1 - b, now }); camps(520, 170, 200, 16, 2, { k: 0.24, n: 5 });
    },
    neither: ({ s, now }) => {
      // 坛上的火都成了余烬；巴勒背过身去，巴兰那边的光粒照样往下落
      const q = ramp(s, 0.6, 4.6); sky(1); dawn(0.12); far(140, 0.4); ledge([[L, 172], [-60, 166, 100, 172], [260, 180, 420, 170], [600, 164, R, 172]], '#2f2840'); seven(200, 206, 0.9, { fire: 1 - ramp(s, 0.6, 4), now }); for (const [n, x] of [66, 114, 158, 204, 248, 294, 340].entries()) glow(x, 178 + (n % 2) * 14, 16, 0.7 * (0.6 + 0.4 * Math.sin(now * 2 + n)), '255,120,60'); balak(lerp(236, 44, q), 252, now, 1, -1); drops(296, 40, 296, 240, now, 1, 24, CORE, 50); bal(296, 248, 10, now); glow(296, 248, 50, 0.6, CORE);
    },
    peor: ({ s, now }) => {
      // 两个人沿着山梁走到第三座山顶；底下是空荡荡的荒野
      const q = ramp(s, 0, 6.6); sky(0.5); dawn(0.8); far(130, 0.4); g.fillStyle = '#4a3a40'; g.fillRect(L, 134, R - L, 700); for (let n = 0; n < 9; n++) { path(Array.from({ length: 40 }, (_, i) => [L + i * 33, 142 + n * n * 1.9 + Math.sin(i * 0.8 + n * 2.1) * (1 + n * 0.5)])); ink(SAND, 0.4, 1); } for (let n = 0; n < 16; n++) mount(L + RND[n] * (R - L), 146 + RND[n + 60] * 40, 14 + RND[n + 90] * 20, 5 + RND[n + 120] * 9, '#3c2f3a'); const H = [[L, 300], [-60, 276], [30, 262], [96, 236], [150, 240], [196, 198], [240, 192], [276, 150], [318, 138], [366, 142], [392, 190], [430, 240], [470, 330]]; path([...H, [L, 330]]); g.closePath(); fill('#30283f'); ink(SAND, 1, 1.7); for (let n = 0; n < 9; n++) { path([[110 + n * 32, 250 - n * 11], [116 + n * 34, 290 - n * 6], [104 + n * 36, 330]]); ink(SAND, 0.24, 1); } const W = (t) => { const x = lerp(0, 344, cl(t)); let i = 1; while (H[i + 1][0] < x) i++; const f = (x - H[i][0]) / (H[i + 1][0] - H[i][0]); return [x, lerp(H[i][1], H[i + 1][1], f) - 9]; }; const [a, b] = W(0.1 + q * 0.9), [c, d] = W(q * 0.88); one(a, b, MOAB, 9.4, 1, now); bal(c, d, 8, now); for (let n = 0; n < 3; n++) { const [x, y] = W(q * 0.88 - 0.08 - n * 0.05); if (x > 0) light(x, y + 3, 4.4, MOAB, 1); }
    },
    again: ({ s, now }) => {
      // 夜里，第三个山头，七处火又一次亮起来，映着荒野
      const b = ramp(s, 0, 3), f = ramp(s, 2.6, 7); sky(1); dawn(0.06); far(110, 0.4); g.fillStyle = '#231f30'; g.fillRect(L, 114, R - L, 700); for (let n = 0; n < 8; n++) { path(Array.from({ length: 40 }, (_, i) => [L + i * 33, 122 + n * n * 1.6 + Math.sin(i * 0.8 + n * 2.1) * (1 + n * 0.5)])); ink(SAND, 0.28, 1); } camps(330, 136, 120, 8, 2, { k: 0.15, n: 6 }); ledge([[L, 220], [-80, 200, 40, 196], [140, 186, 220, 188], [340, 194, 420, 212], [560, 236, R, 230]], '#2c2540'); glow(200, 200, 230, 0.5 * f, '255,160,80'); seven(196, 226, 1.0, { built: 0.3 + 0.7 * b, fire: f, now }); balak(150, 264, now, 1, -1); bal(250, 262, 9.4, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
