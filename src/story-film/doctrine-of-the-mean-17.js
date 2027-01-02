// 《中庸》第 17 章的画面：舜的大孝；有大德的人一定得到的四样；上天怎样对待万物；一次又一次的福分。没有情节，只画经文说的。
// 舜 = 紫光加小冠（同第 6 章），父母 = 橙光，有大德的人 = 金光，别人 = 蓝白光。上古只有茅草、夯土、陶器和木头，不画青铜。上天只画从上面照下来的暖光。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LEAF, ORA, PINK, RIPE, RND, THATCH, mod, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '舜真是大孝啊', set: 'son', dur: 7, p: {} },
  { at: '论德行，他是圣人', set: 'sage', dur: 7, p: {} },
  { at: '论地位，他是天子', set: 'throne', dur: 7.5, p: {} },
  { at: '四海之内都归他所有', set: 'seas', dur: 7.5, p: {} },
  { at: '宗庙里祭祀他', set: 'heirs', dur: 8, p: {} },
  { at: '一定会得到相称的地位', set: 'place', dur: 6.5, p: {} },
  { at: '一定会得到相称的俸禄', set: 'grain', dur: 7, p: {} },
  { at: '一定会得到相称的名声', set: 'name', dur: 7, p: {} },
  { at: '一定会得到相称的寿命', set: 'years', dur: 8, p: {} },
  { at: '一定照着它本来的材质', set: 'kinds', dur: 8, p: {} },
  { at: '能长起来的就培育它', set: 'trees', dur: 7, p: {} },
  { at: '自己要倒下的就由它倒下', set: 'trees', dur: 7, p: { fall: 1 } },
  { at: '美德光明显著', set: 'bright', dur: 7, p: {} },
  { at: '他让百姓安乐', set: 'ease', dur: 7.5, p: {} },
  { at: '一次又一次给他', set: 'ease', dur: 8, p: { more: 1 } },
  { at: '一定会受天命', set: 'charge', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { trees: { fall: 0 }, ease: { more: 0 } });

/** 四海中间的大地：边线、屋、树、山 */
const COAST = Array.from({ length: 73 }, (_, n) => { const a = (n / 72) * Math.PI * 2, r = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7) + 0.03 * Math.sin(a * 13 + 2); return [200 + Math.cos(a) * 176 * r, 186 + Math.sin(a) * 70 * r]; });
const PLACES = Array.from({ length: 26 }, (_, n) => { const a = n * 2.4, r = Math.sqrt((n + 1.6) / 28); return [200 + Math.cos(a) * 152 * r, 190 + Math.sin(a) * 54 * r, n % 3, r]; }).sort((a, b) => a[1] - b[1]);
const CROWD = Array.from({ length: 30 }, (_, n) => { const r = n % 3, a = (n / 30) * Math.PI * 2 + r * 0.35; return [200 + Math.cos(a) * (84 + r * 40), 230 + Math.sin(a) * (20 + r * 11), r]; }).sort((a, b) => a[1] - b[1]);

/** 第 18 章之后也用得到：父母的橙光、夯土台、四海与大地、天上的暖光 */
export function world(K) {
  const { ell, fill, g, ink, light, path, seg } = K, { bez, glow, hut, tree } = tools(K);
  const elder = (x, y, r, now, a = 1) => { glow(x, y, r * 7, r * 7, ORA, 0.4 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), ORA, a); };
  /** 夯土台：半宽 w，台面 y，脚 F；正面有台阶 */
  const terrace = (x, y, F, w) => { path([[x - w, y], [x + w, y], [x + w + (F - y) * 0.3, F], [x - w - (F - y) * 0.3, F]]); g.closePath(); fill('#26304e'); ink(PALE, 0.9, 1.2); for (let q = y + 6; q < F; q += 6) seg(x - w - (q - y) * 0.3, q, x + w + (q - y) * 0.3, q, PALE, 0.18, 0.6); for (let q = y + 4; q < F; q += 6) seg(x - 17, q, x + 17, q, GOLD, 0.7, 1.1); };
  /** 上天：只是从上面下来的一片暖光 */
  const heaven = (a, now) => glow(200, -20, 520, 150, GOLD, a * (0.92 + 0.08 * Math.sin(now * 1.1)));
  /** 四面是海，中间一整片大地；k 光铺到了哪里 */
  const seas = (k, now) => {
    g.fillStyle = '#0b1834'; g.fillRect(L, -400, R - L, 1100); for (let r = 0; r < 34; r++) { const y = -84 + r * 12; for (let x = L + (r % 2) * 22; x < R; x += 44) { const q = Math.sin(now * 0.9 + r + x * 0.02) * 3; g.beginPath(); g.moveTo(x - 13, y + q); g.quadraticCurveTo(x - 6, y - 6 + q, x, y + q); g.quadraticCurveTo(x + 6, y - 6 + q, x + 13, y + q); ink('110,150,214', 0.42, 1); } }
    const grow = (m) => COAST.map(([x, y]) => [200 + (x - 200) * m, 186 + (y - 186) * m]); for (const m of [1.13, 1.07]) { path(grow(m + 0.012 * Math.sin(now * 1.4 + m * 40))); g.closePath(); ink(LAMP, 0.45, 1.1); } path(COAST.map(([x, y]) => [x, y + 9])); g.closePath(); fill('#3a2f28'); ink(THATCH, 0.7, 1); path(COAST); g.closePath(); fill('#1b2f3c'); ink(THATCH, 1, 1.6); g.save(); g.clip(); glow(200, 186, 230 * k, 104 * k, GOLD, 0.95 * k); for (const P of [bez(96, 140, 190, 176, 390, 172), bez(60, 200, 180, 238, 370, 214)]) { path(P); ink('76,134,204', 0.95, 3); } g.restore(); if (k > 0.9) { path(COAST); g.closePath(); ink(GOLD, (k - 0.9) * 10, 2.2); }
    for (const [x, y, t, r] of PLACES) { if (Math.hypot((x - 200) / 1.6, y - 176) < 26) continue; const on = ramp(k, r * 0.7, r * 0.7 + 0.25); if (t === 0) hut(x, y + 8, 0.36, 0.1 + 0.9 * on); else if (t === 1) tree(x, y + 8, 0.44, now); else { path([[x - 13, y + 8], [x - 4, y - 7], [x + 1, y - 1], [x + 6, y - 9], [x + 15, y + 8]]); g.closePath(); fill('#22324f'); ink(PALE, 0.85, 1); } } terrace(200, 170, 188, 18);
  };
  /** 手里传的一小把火 */
  const torch = (x, y, now) => { glow(x, y, 40, 40, ORA, 0.7); g.beginPath(); g.moveTo(x - 4, y + 4); g.quadraticCurveTo(x - 5, y - 4, x + Math.sin(now * 6), y - 10); g.quadraticCurveTo(x + 6, y - 3, x + 4, y + 4); g.closePath(); fill('#ffd68a'); seg(x, y + 4, x, y + 11, THATCH, 1, 2); };
  return { elder, terrace, heaven, seas, torch, bez, ell };
}

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { along, basket, desk, dim, dou, glow, ground, home, hut, king, land, mat, millet, one, pot, sage, tree, tuft, village } = tools(K), { elder, terrace, heaven, seas, torch } = world(K);
  /** 茅草顶的敞屋（同第 6 章舜的屋） */
  const shed = (x, F, k) => at(x, F, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-62, -58, 124, 58); fill('#121a33'); for (const q of [-60, -30, 30, 60]) { g.beginPath(); g.rect(q - 2.5, -58, 5, 58); fill('#4a4330'); ink(THATCH, 0.8, 0.9); } path([[-88, -50], [-46, -92], [46, -92], [88, -50]]); g.closePath(); fill('#463d2c'); ink(THATCH, 0.95, 1.3); for (let n = 0; n <= 40; n++) { const q = n / 40; seg(lerp(-45, 45, q), -91, lerp(-86, 86, q), -47 - (n % 3), THATCH, 0.36, 0.6); } seg(-49, -93, 49, -93, THATCH, 1, 3.4); });
  /** 一棵大树：k 大小，lean 歪多少 */
  const big = (x, y, k, now, lean = 0, a = 1, leaf = LEAF) => at(x, y, lean, () => { g.scale(k, k); dim(a, () => { path([[-9, 0], [-5, -22], [-6, -46], [6, -46], [6, -22], [11, 0]]); g.closePath(); fill('#4a3a2c'); ink(THATCH, 0.95, 1.3); for (const [u, v] of [[-26, -58], [26, -60], [-4, -72]]) { path([[0, -42], [u * 0.6, v + 8], [u, v]]); ink(THATCH, 0.95, 3); } const w = Math.sin(now * 0.8 + x); for (const [u, v, r] of [[-30, -62, 17], [30, -64, 17], [-13, -82, 19], [15, -84, 18], [0, -62, 17]]) { ell(u + w, v, r, r * 0.88); fill('#1b3f48'); ink(leaf, 0.95, 1.2); g.beginPath(); g.arc(u + w, v, r * 0.6, 0.2, 1.9); ink(leaf, 0.45, 0.8); } }); });
  return {
    /** 大孝：父母坐在上首，他端饭、端水，一样一样捧过去，在下面陪着 */
    son({ s, now }) {
      const F = 214, k = ramp(s, 1, 5.6); land(F); village(F, now, 215, 0.4); home(200, F, 134, 114); glow(230, F - 30, 80 + 90 * k, 60 + 40 * k, ORA, 0.65); mat(244, F - 6, 44); elder(228, F - 24, lerp(7, 9.5, k), now); elder(262, F - 24, lerp(7, 9.5, k), now); desk(244, F + 14, 34, 12); pot(92, F - 2, 30); pot(114, F - 2, 22);
      const T = [0.4, 2.6, 4.8], D = [[228, F + 14], [246, F + 14], [264, F + 14]]; let x = 152, y = F + 16; T.forEach((t, n) => { const go = ramp(s, t, t + 0.9), back = ramp(s, t + 1.1, t + 1.9), a = lerp(124, D[n][0] - 20, go); if (s >= t) { x = lerp(a, n < 2 ? 124 : 206, back); y = lerp(F + 20, F + 24, back); } if (go > 0) { const h = go > 0.97; (n === 1 ? pot : dou)(h ? D[n][0] : a + 16, h ? D[n][1] : F + 24, n === 1 ? 17 : 19, n === 1 ? 0 : 0.9); } }); king(x, y - 4, 8, now);
    },
    /** 德行：他站在山头，心里一点金长满了，山下的人家都被照亮 */
    sage({ s, now }) {
      const F = 236, k = ramp(s, 0.8, 5.8); sky(1); glow(200, 122, 60 + 300 * k, 50 + 160 * k, GOLD, 0.7 * k); hills(F, L, R, 1); path([[4, F], [44, 214], [70, 206], [104, 178], [128, 172], [160, 146], [178, 140], [222, 140], [246, 152], [270, 160], [300, 190], [334, 200], [362, 220], [396, F]]); g.closePath(); fill('#17223f'); ink(PALE, 0.9, 1.3); for (let n = 0; n < 16; n++) { const x = 130 + n * 9.4, y = 168 + Math.abs(n - 7.5) * 6 + RND[n][0] * 12; tuft(x, y, 0.55, now, 0.5); } ground(F);
      for (const [x, z] of [[30, 0.9], [104, 0.8], [300, 0.8], [372, 0.9], [-60, 1], [-170, 1.1], [-300, 1], [470, 1], [590, 1.1], [730, 1]]) { const on = ramp(k, Math.abs(x - 200) / 700, Math.abs(x - 200) / 700 + 0.3); hut(x, F + 4, z, 0.05 + 0.9 * on); one(x + 34, F + 20, 4.6, 0.1 + 0.9 * on); }
      king(200, 122, 12, now); light(200, 122, lerp(2, 9.5, k), GOLD, 1); for (let n = 0; n < 3; n++) ring(200, 122, 24 + n * 20 * k + Math.sin(now * 1.3 + n), GOLD, k * (0.85 - n * 0.24), 1.4);
    },
    /** 天子：一级一级走上最高的土台，四方的人都朝着他 */
    throne({ s, now }) {
      const F = 226, k = ramp(s, 0.4, 4.6), turn = ramp(s, 3.6, 6.4); land(F); village(F, now, 250, 0.5); terrace(200, F - 17, F, 158); terrace(200, F - 34, F - 17, 118); shed(200, F - 34, 1.35); glow(200, F - 58, 200 * turn, 100 * turn, KING, 0.45); mat(200, F - 39, 30); for (const e of [-1, 1]) for (const [d, y] of [[104, F - 43], [140, F - 26]]) { const X = 200 + e * d; one(lerp(X + e * 90, X, k), y, 5.4, 0.2 + 0.7 * turn); }
      for (let n = 0; n < 11; n++) one(40 + n * 32, F + 30 + (n % 2) * 12 - 5 * turn, 5, 0.2 + 0.7 * turn); king(200, lerp(F + 10, F - 57, k), 10.5, now); for (let n = 0; n < 3; n++) ring(200, F - 57, 26 + n * 18 + Math.sin(now * 1.4 + n), GOLD, turn * (0.7 - n * 0.2), 1.2);
    },
    /** 四海之内：四面都是海，中间一整片大地；光从中间一直铺到每一处海边 */
    seas({ s, now }) { seas(ramp(s, 0.4, 6), now); king(200, 160, 7, now); },
    /** 他不在了，只剩一圈光；子孙一代接一代来祭他，把那团火一个传给一个 */
    heirs({ s, now }) {
      const F = 196, k = cl((s - 0.8) / 6) * 8; land(F); village(F, now, 230, 0.4); tree(24, F + 2, 1.1, now); terrace(104, F - 8, F + 4, 84); shed(104, F - 8, 1.08); glow(104, F - 34, 80, 56, ORA, 0.6); mat(104, F - 12, 24); ring(104, F - 30, 10 + Math.sin(now * 1.2) * 0.5, KING, 0.95, 1.8); ring(104, F - 30, 15, KING, 0.45, 1); path([[96, F - 43], [96, F - 49], [112, F - 49], [112, F - 43]]); g.closePath(); ink(GOLD, 0.8, 1.1); seg(91, F - 50, 117, F - 50, GOLD, 0.8, 1.5); for (const [x, h] of [[70, 18], [138, 18]]) pot(x, F - 9, h); dou(86, F - 9, 15, 0.8); dou(122, F - 9, 15, 0.8);
      const P = Array.from({ length: 9 }, (_, n) => { const t = n / 8; return [lerp(120, 382, t), F + 44 + Math.sin(t * 5) * 13]; }); path(P.map(([x, y]) => [x, y + 11])); ink(GOLD, 0.35, 1.2); P.forEach(([x, y], n) => one(x, y, 6.4, 0.1 + 0.9 * cl(k - n + 0.6))); const i = Math.min(7, Math.floor(k)), q = k - i, [a, b] = P[i], [c, d] = P[i + 1]; torch(lerp(a, c, q), lerp(b, d, q) - 15 - Math.sin(Math.PI * q) * 10, now);
    },
    /** 相称的地位：他在平地上站着，脚下的土一层一层高起来，把他托上去 */
    place({ s, now }) {
      const F = 230, T = [ramp(s, 0.4, 2), ramp(s, 1.9, 3.5), ramp(s, 3.4, 5)], up = (T[0] + T[1] + T[2]) * 17; land(F); village(F, now, 215, 0.5); let y = F; [[150, T[0]], [112, T[1]], [74, T[2]]].forEach(([w, t]) => { if (t > 0.03) { terrace(200, y - 17 * t, y, w); y -= 17 * t; } }); glow(200, F - up - 16, 120 + 60 * T[2], 80, GOLD, 0.45); if (T[2] > 0.5) dim((T[2] - 0.5) * 2, () => mat(200, F - up - 4, 20)); sage(200, F - up - 18, 10, now); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1; one(200 + e * (62 + n * 13), F + 22 + (n % 3) * 9, 5, 0.2 + 0.6 * T[2]); }
    },
    /** 相称的俸禄：古时候的俸禄是粮食。一筐一筐送到门前，堆成了山 */
    grain({ s, now }) {
      const F = 222, S = [[190, 0], [224, 0], [258, 0], [292, 0], [207, 1], [241, 1], [275, 1], [224, 2], [258, 2], [241, 3]]; land(F); village(F, now, 230, 0.5); hut(76, F + 2, 1.75, 0.85); tree(12, F + 2, 1.1, now); glow(240, F - 36, 110, 80, RIPE, 0.1 + 0.4 * ramp(s, 2, 6)); S.forEach(([x, r], n) => { const t = ramp(s, 0.2 + n * 0.5, 1.5 + n * 0.5); if (t <= 0) return; const X = lerp(430, x, t), Y = lerp(F + 34, F + 26 - r * 25, t) - Math.sin(Math.PI * t) * 34 * (r ? 1 : 0.2); ell(X, Y - 17, 15, 9, 0, Math.PI, Math.PI * 2); fill('#e6c480'); ink(RIPE, 1, 1); basket(X, Y, 15.5); if (t < 0.97) one(X + 24, Y - 4 + Math.sin(now * 7 + n), 5, 0.4); }); sage(140, F + 14, 9.5, now);
    },
    /** 相称的名声：他只是坐着，说起他的话从一家传到下一家，越传越远 */
    name({ s, now }) {
      const F = 204, X = 200, reach = 620 * ramp(s, 0.4, 6.4), H = [[126, 1], [274, 1], [54, 0.95], [346, 0.95], [-24, 1], [424, 1], [-110, 0.9], [510, 0.9], [-200, 1], [600, 1], [-300, 0.95], [700, 0.95], [-390, 1], [790, 1]]; land(F); for (const [x] of H) tree(x + (x < 200 ? -38 : 38), F + 2, 0.85, now); H.forEach(([x, k], n) => { const d = Math.abs(x - X), on = cl((reach - d) / 40), u = x + (x < 200 ? 22 : -22), D = x < X ? Math.PI : 0; hut(x, F + 2, k, 0.08 + 0.9 * on); one(u, F + 24, 5, 0.15 + 0.8 * on); if (on > 0) for (const e of [0, 0.5]) { const t = mod(now * 0.5 + e + n * 0.13, 1); g.beginPath(); g.arc(u, F + 22, 8 + t * 22, D - 0.6, D + 0.6); ink(GOLD, on * 0.95 * Math.sin(Math.PI * t), 1.5); } });
      mat(X, F + 40, 30); glow(X, F + 26, 100, 60, GOLD, 0.5); sage(X, F + 26, 10, now); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1), D = e < 0 ? Math.PI : 0; g.beginPath(); g.arc(X, F + 24, 22 + t * 30, D - 0.5, D + 0.5); ink(GOLD, 0.9 * Math.sin(Math.PI * t) * cl(s * 2), 1.5); }
    },
    /** 相称的寿命：身边的小树苗长成老树，花开过、叶黄过，他的光还在 */
    years({ s, now }) {
      const F = 222, k = ramp(s, 0.2, 7), col = k > 0.97 ? LEAF : [PINK, LEAF, ORA][Math.floor(mod(k * 6, 3))], a = mod(k * 2.28, 1); sky(1); moon(lerp(-30, 430, a), 96 - Math.sin(Math.PI * a) * 66, 1); hills(F, L, R, 1); ground(F); village(F, now, 210, 0.5); big(238, F + 4, lerp(0.22, 1.9, k), now, 0, 1, col); for (let n = 0; n < 12; n++) { const [u, , c] = RND[n + 9], t = mod(now * 0.2 + c, 1); if (k > 0.2) { ell(180 + u * 130 - t * 24, F - 100 + t * 104, 1.9, 1.5); fill(`rgba(${col},${0.9 * Math.sin(Math.PI * t)})`); } } hut(76, F + 2, 1.35, 0.8); mat(160, F + 26, 30); glow(160, F + 12, 100, 70, GOLD, 0.5); sage(160, F + 11, 10, now);
    },
    /** 照着本来的材质：同样的光落下来，松子长成松，谷子长成谷，葫芦爬成藤，草还是草 */
    kinds({ s, now }) {
      const F = 218, k = ramp(s, 1, 7), fall = ramp(s, 0, 1.4); sky(1); heaven(0.5, now); hills(F, L, R, 1); g.fillStyle = '#2c241f'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, THATCH, 0.9, 1.4); for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 100]; ell(L + a * (R - L), F + 8 + b * 74, 1 + c * 2, 0.8 + c); fill('rgba(190,160,130,0.28)'); }
      for (const m of [-1, 0, 1]) { const o = m * 400, S = [62, 158, 252, 344]; S.forEach((x, n) => { const X = x + o, y = lerp(20, F + 13, fall * fall); ell(X, y, [4, 2.4, 5, 1.8][n], [3, 2.4, 3.4, 1.4][n]); fill(['#a87442', '#e6c480', '#d8d0a0', '#9ab88a'][n]); if (fall < 1) glow(X, y, 26, 26, GOLD, 0.5); if (k > 0.05) for (const e of [-1, 0, 1]) { path([[X, F + 13], [X + e * 9 * k, F + 13 + 13 * k], [X + e * 15 * k, F + 13 + 30 * k]]); ink('214,190,150', 0.7, 1); } });
        if (k > 0.03) at(S[0] + o, F, 0, () => { g.scale(k, k); seg(0, 0, 0, -132, THATCH, 1, 6); for (const [y, e, w] of [[-52, -1, 34], [-60, 1, 38], [-84, -1, 30], [-96, 1, 28], [-124, -1, 16], [-132, 1, 18]]) { path([[0, y + 10], [e * w * 0.7, y]]); ink(THATCH, 1, 2.6); ell(e * w * 0.75, y - 4, w * 0.72, 9); fill('#1b3f48'); ink(LEAF, 0.95, 1.2); for (let n = -3; n <= 3; n++) seg(e * w * 0.75 + n * w * 0.17, y - 1, e * w * 0.75 + n * w * 0.2, y - 10, LEAF, 0.6, 0.8); } });
        for (let n = 0; n < 5; n++) millet(S[1] + o - 18 + n * 9, F, 2.6 * k, now);
        for (const e of [-1, 1]) seg(S[2] + o + e * 28, F, S[2] + o + e * 28, F - 82, THATCH, 0.9, 2.4); seg(S[2] + o - 34, F - 82, S[2] + o + 34, F - 82, THATCH, 0.9, 2.4); { const V = [[0, 0], [-10, -20], [-26, -40], [-25, -66], [-14, -86], [6, -80], [22, -88], [32, -76]].map(([u, v]) => [S[2] + o + u, F + v]), N = Math.max(2, Math.round(k * 28)), P = Array.from({ length: 29 }, (_, n) => along(V, n / 28)).slice(0, N); path(P); ink(LEAF, 1, 2); P.forEach(([u, v], n) => { if (n % 3 === 1) { ell(u + (n % 2 ? 6 : -6), v - 3, 6, 4.6); fill('#24524e'); ink(LEAF, 0.95, 1); } }); for (const [u, q] of [[-13, 0.6], [8, 0.75], [22, 0.88]]) { const h = ramp(k, q, 1); if (h > 0) { const U = S[2] + o + u; seg(U, F - 82, U, F - 74, LEAF, 1, 1.2); ell(U, F - 72 + 4 * h, 4.4 * h, 5 * h); fill('#cfc890'); ink(GOLD, 0.9, 1); ell(U, F - 72 + 15 * h, 7.4 * h, 8 * h); fill('#cfc890'); ink(GOLD, 0.9, 1); } } } // 葫芦藤爬在架子上
        for (let n = 0; n < 7; n++) tuft(S[3] + o - 26 + n * 9, F, 1.7 * k * (0.8 + 0.2 * (n % 2)), now, 0.95); }
    },
    /** 栽得正的，越长越高；根松了、自己歪着的，由它倒下 */
    trees({ s, now, B }) {
      const F = 216, T = B.p.fall, k = T ? 1 : ramp(s, 0.4, 6), f = T ? cl((s - 1) / 3.2) ** 2.4 : 0; sky(1); heaven(0.6, now); hills(F, L, R, 1); ground(F); hut(-150, F + 2, 1, 0.6); hut(560, F + 2, 1, 0.6); for (const x of [-60, -260, -360, 460, 660, 770]) tree(x, F + 2, 1.1, now);
      ell(116, F + 5, lerp(26, 44, k), 7); fill('#4a3a2c'); ink(THATCH, 0.95, 1.1); glow(116, F - 80, 110 * k, 110 * k, GOLD, 0.45); big(116, F + 4, lerp(0.7, 1.72, k), now); for (let n = 0; n < 18; n++) { const [a, , c] = RND[n + 30], t = mod(now * 0.16 + c, 1); ell(60 + a * 116, lerp(10, F - 6, t), 1.4, 1.4); fill(`rgba(255,226,158,${0.9 * Math.sin(Math.PI * t)})`); }
      // 根松了的那一棵
      ell(276, F + 4, 22, 5); fill('#0b1022'); ink(THATCH, 0.8, 1); for (const [u, v] of [[-22, -9], [-14, 4], [12, 5]]) { path([[276, F + 2], [276 + u * 0.6, F + v - 6 - 12 * f], [276 + u, F + v - 14 * f]]); ink(THATCH, 0.9, 2); } big(276, F + 2, 1.05, now * (1 - f), lerp(0.36 + (T ? 0 : 0.03 * Math.sin(now * 1.3)), 1.42, f), lerp(0.95, 0.75, f), '150,150,120'); if (T && s > 4) for (let n = 0; n < 9; n++) { const q = cl((s - 4) / 1.6), e = RND[n][0]; ell(310 + n * 8 + (e - 0.5) * 20, F - 4 - Math.sin(Math.PI * q) * (10 + e * 16), 5 + 7 * q, 3 + 3 * q); fill(`rgba(${PALE},${0.35 * (1 - q)})`); } if (T) for (let n = 0; n < 6; n++) at(300 + n * 14, F + 5 + (n % 3) * 7, n, () => { ell(0, 0, 4.4, 2); fill(`rgba(150,150,120,${ramp(s, 4.2, 5)})`); });
    },
    /** 美德光明显著：天黑着，他从村口走进来，走到哪里，哪里就亮 */
    bright({ s, now }) {
      const F = 200, X = lerp(-30, 250, ramp(s, 0.2, 6)), f = (x) => F + 40 + Math.sin(x * 0.014) * 6; sky(0.8); hills(F, L, R, 0.7); ground(F); for (let n = -5; n < 9; n++) { const x = 38 + n * 82, on = ramp(X, x - 60, x + 10); hut(x, F + 2, 1.05, 0.03 + 0.97 * on); glow(x, F - 16, 60 * on, 44 * on, GOLD, 0.45); tree(x + 41, F + 2, 0.9, now, 0.45 + 0.55 * on); one(x + 16, F + 20, 4.8, on, 0.4 + 0.6 * on); } const P = []; for (let x = L; x <= X; x += 10) P.push([x, f(x) + 12]); path(P); ink(GOLD, 0.3, 8); path(P); ink(GOLD, 0.95, 2.4); glow(X, f(X), 190, 90, GOLD, 0.75); sage(X, f(X), 11, now); for (let n = 0; n < 2; n++) ring(X, f(X), 30 + n * 14 + Math.sin(now * 1.5 + n), GOLD, 0.6 - n * 0.25, 1.2);
    },
    /** 百姓安乐，围着他坐下，吃的喝的都有；第二刻，天上的福分落下来，一层，又一层，又一层 */
    ease({ s, now, B }) {
      const F = 186, T = B.p.more, k = T ? 1 : ramp(s, 0.4, 5.4), W = T ? [ramp(s, 0.2, 2.2), ramp(s, 2.4, 4.4), ramp(s, 4.6, 6.8)] : [0, 0, 0], sum = W[0] + W[1] + W[2]; sky(1); heaven(0.32 + 0.12 * sum, now); hills(F, L, R, 1); ground(F); village(F, now, 150, 0.3 + 0.6 * k); glow(200, 226, 140 + 50 * sum, 60 + 14 * sum, GOLD, 0.45 + 0.1 * sum);
      const draw = ([x, y, r], n) => { const e = r * 0.15 + RND[n][0] * 0.2, t = ramp(k, e, 0.5 + e), X = lerp(200 + (x - 200) * 1.7, x, t), Y = lerp(230 + (y - 230) * 1.4, y, t); one(X, Y, 5, 0.1 + 0.9 * t); if (n % 3 === 0 && t > 0.9) dou(X + 11, Y + 9, 10, 0.9, (t - 0.9) * 10); }; CROWD.filter((c) => c[1] < 230).forEach(draw); mat(200, 238, 28); sage(200, 224, 10.5 + sum, now); for (let n = 0; n < 3; n++) ring(200, 224, 28 + n * 11, GOLD, W[n], 1.8); CROWD.filter((c) => c[1] >= 230).forEach(draw);
      W.forEach((w, m) => { if (w > 0 && w < 1) for (let n = 0; n < 17; n++) { const u = (n - 8) / 8, y = lerp(-80, 214, w) + (RND[n + m * 17][0] - 0.5) * 90 * (1 - w); light(200 + u * lerp(170, 34, w), y, 3, GOLD, Math.sin(Math.PI * w) ** 0.5); } });
    },
    /** 受天命：天上的光照到他身上，他走上土台，头上有了冠，金光里透出紫 */
    charge({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 4.2), c = ramp(s, 4.2, 6.4), y = lerp(F + 24, F - 56, k); sky(1); heaven(0.35 + 0.65 * c, now); hills(F, L, R, 1); ground(F); village(F, now, 250, 0.6); terrace(200, F - 18, F, 150); terrace(200, F - 36, F - 18, 104); mat(200, F - 40, 30); glow(200, F - 56, 60 + 180 * c, 50 + 100 * c, GOLD, 0.6); for (let n = 0; n < 24; n++) { const [a, , z] = RND[n + 50], t = mod(now * 0.17 + z, 1); ell(150 + a * 100, lerp(-60, 128, t), 1.6, 1.6); fill(`rgba(255,226,158,${c * Math.sin(Math.PI * t)})`); }
      if (c < 1) dim(1 - c, () => sage(200, y, 11, now)); if (c > 0) { king(200, y, 11.5, now, c); light(200, y, 6, GOLD, c); for (let n = 0; n < 3; n++) ring(200, y, 27 + n * 16, GOLD, c * (0.85 - n * 0.25), 1.4); } for (let n = 0; n < 13; n++) one(20 + n * 30, F + 32 + (n % 2) * 13 - 4 * c, 5, 0.3 + 0.7 * c);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
